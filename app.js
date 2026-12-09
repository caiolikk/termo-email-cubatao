'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const config = window.PMC_CONFIG;
  const form = $('termo'), upload = $('formEnvio');
  const fields = [...form.querySelectorAll('input,select')];
  const digits = value => value.replace(/\D/g, '');
  const normalize = value => value.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleUpperCase('pt-BR');
  const formats = {
    servidor: {prefix: '', count: 5, pattern: /^\d{5}$/, example: '12345'},
    estagiario: {prefix: 'EST9000', count: 3, pattern: /^\d{3}$/, example: '123'},
    aprendiz: {prefix: 'CAMP', count: 4, pattern: /^\d{4}$/, example: '1234'}
  };
  let snapshot = null, busy = false, sending = false;
  const status = (id, message) => { $(id).textContent = message; };
  const dateNow = () => new Intl.DateTimeFormat('pt-BR', {timeZone:'America/Sao_Paulo', day:'2-digit', month:'2-digit', year:'numeric'}).format(new Date());
  function showDate(value = dateNow()) {
    $('data').textContent = value;
    $('data').dateTime = value.split('/').reverse().join('-');
  }
  function options(id, items, placeholder) {
    $(id).replaceChildren(new Option(placeholder, ''), ...items.map((item, i) => new Option(typeof item === 'string' ? item : item.nome, String(i))));
  }
  function selected(items, id) {
    const value = $(id).value;
    return /^\d+$/.test(value) ? items[Number(value)] ?? null : null;
  }
  function lotacao() {
    const orgao = selected(config.lotacoes, 'orgao');
    const setor = selected(orgao?.setores || [], 'setor');
    return orgao && setor ? [orgao.nome, setor] : null;
  }
  function mostrarSelecao(id) {
    const el=$(id), preview=$(id+'Texto');
    const text=el.value ? el.selectedOptions[0]?.textContent || '' : '';
    preview.textContent=text;preview.hidden=!text;
    // Only display the full description if the closed native select clips it.
    if(text){const canvas=document.createElement('canvas'),context=canvas.getContext('2d');const style=getComputedStyle(el);context.font=`${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;preview.hidden=context.measureText(text).width<=el.clientWidth-38;}
  }
  function atualizarSetores(announce = true) {
    const orgao = selected(config.lotacoes, 'orgao');
    const setores = orgao?.setores || [];
    options('setor', setores, orgao ? (setores.length ? 'Selecione o setor' : 'Nenhum setor cadastrado') : 'Selecione o órgão primeiro');
    $('setor').disabled = !setores.length;
    mostrarSelecao('orgao');mostrarSelecao('setor');
    if (announce) status('campoStatus', orgao ? `${setores.length} setor(es) disponível(is). ${setores.length ? 'Selecione o setor.' : 'Consulte a unidade responsável antes de emitir.'}` : 'Selecione primeiro o órgão.');
  }
  function cpfMask(value) {
    if (!/^[\d.\s-]*$/.test(value)) return value;
    const n = digits(value);
    if (n.length > 11) return value;
    return n.slice(0,3)+(n.length>3?'.'+n.slice(3,6):'')+(n.length>6?'.'+n.slice(6,9):'')+(n.length>9?'-'+n.slice(9):'');
  }
  function validCPF(value) {
    if (!/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(value)) return false;
    const n = digits(value);
    if (/^(\d)\1{10}$/.test(n)) return false;
    for (let k=9;k<=10;k++) {
      let sum=0;
      for(let i=0;i<k;i++) sum+=Number(n[i])*(k+1-i);
      if((sum*10%11)%10!==Number(n[k]))return false;
    }
    return true;
  }
  function phoneMask(value) {
    if (!/^[\d()\s-]*$/.test(value)) return value;
    const n=digits(value);
    if(n.length>11)return value;
    if(n.length<=2)return n?'('+n:'';
    const r=n.slice(2),cut=r.length===9?5:4;
    return `(${n.slice(0,2)}) ${r.slice(0,cut)}${r.length>cut?'-'+r.slice(cut):''}`;
  }
  // Preserve the position relative to digits while masks add punctuation.
  function bindMask(id, formatter, numeric = false) {
    const input=$(id);
    function apply(event) {
      if(event?.isComposing)return;
      const old=input.value, pos=input.selectionStart ?? old.length;
      const next=formatter(old);
      if(next===old)return;
      let cursor=next.length;
      if(pos<old.length) {
        if(numeric){const count=digits(old.slice(0,pos)).length;cursor=0;let seen=0;while(cursor<next.length&&seen<count){if(/\d/.test(next[cursor]))seen++;cursor++;}}
        else cursor=formatter(old.slice(0,pos)).length;
      }
      input.value=next;
      input.setSelectionRange(Math.min(cursor,next.length),Math.min(cursor,next.length));
    }
    input.addEventListener('input',apply);
    input.addEventListener('compositionend',apply);
  }
  function formatMatricula(value) {
    const f=formats[$('vinculo').value];
    if(!f)return value;
    let raw=value.trim();
    if(f.prefix&&raw.toUpperCase().startsWith(f.prefix))raw=raw.slice(f.prefix.length);
    // Leave malformed or overlong values visible; validation must reject them, not truncate.
    if(!/^\d*$/.test(raw)||raw.length>f.count)return value;
    return raw;
  }
  function formatChefeMatricula(value) {
    if (!/^\d*(?:\/\d*)?$/.test(value)) return value;
    const n = digits(value);
    if (n.length === 6) return n.slice(0,5) + '/' + n.slice(5);
    // Preserve other numeric identifiers and zeros; remove a mask separator when editing.
    if (/^\d{5}\/\d*$/.test(value)) return n;
    return value;
  }
  function configurarMatricula() {
    const f=formats[$('vinculo').value],input=$('matricula');
    input.value=''; input.setCustomValidity(''); input.removeAttribute('aria-invalid');
    input.disabled=!f;
    $('prefixo').hidden=!f?.prefix; $('prefixo').textContent=f?.prefix||'';
    input.placeholder=f?.example||'Selecione o vínculo';
    status('exemplo-matricula',f?(f.prefix?`Prefixo fixo ${f.prefix}. Digite ${f.example} (${f.count} dígitos).`:`Digite ${f.example} (exatamente ${f.count} dígitos, sem prefixo).`):'Selecione o vínculo para informar a matrícula.');
  }
  function invalidate() {
    if(!snapshot)return;
    snapshot=null; $('envio').hidden=true; $('arquivo').value='';
    status('envioStatus','');status('geracaoStatus','Dados alterados. Gere e assine um novo PDF antes do envio. A seleção do arquivo anterior foi descartada.');
  }
  function invalid(id,message) {
    const el=$(id);el.setCustomValidity(message);el.setAttribute('aria-invalid','true');
    el.reportValidity();return false;
  }
  function validate() {
    fields.forEach(e=>{e.setCustomValidity('');e.removeAttribute('aria-invalid');});
    if(!form.reportValidity())return false;
    const f=formats[$('vinculo').value];
    if(!f)return invalid('vinculo','Selecione Servidor, Estagiário ou Aprendiz.');
    if(!f.pattern.test($('matricula').value))return invalid('matricula',(f.prefix?`Informe a matrícula no formato ${f.example}, sem repetir o prefixo ${f.prefix}.`:`Informe exatamente ${f.count} dígitos, sem prefixo, barra ou dígito adicional.`));
    for(const id of ['nome','funcao','chefeNome']) {
      const value=normalize($(id).value);
      if(!value || !/\p{L}/u.test(value))return invalid(id,'Informe um texto com pelo menos uma letra.');
      if(value.length>160)return invalid(id,'Use até 160 caracteres; nenhum texto será cortado automaticamente.');
      if(/[\p{Cc}]/u.test(value))return invalid(id,'Remova caracteres de controle.');
      $(id).value=value;
    }
    if(!lotacao())return invalid('orgao','Selecione um órgão e um setor válido. Se não houver setores, consulte a unidade responsável.');
    for(const id of ['cpf','chefeCpf'])if(!validCPF($(id).value))return invalid(id,'Informe um CPF válido com 11 dígitos.');
    if(!/^\(\d{2}\) \d{4,5}-\d{4}$/.test($('telefone').value))return invalid('telefone','Informe o DDD e telefone com 8 ou 9 dígitos.');
    if(!/^(?:\d{1,5}|\d{7,30}|\d{5}\/\d)$/.test($('chefeMatricula').value))return invalid('chefeMatricula','Informe uma matrícula numérica (até 30 dígitos); seis dígitos serão formatados como 12345/6.');
    return true;
  }
  function getData() {
    const d={};
    for(const id of ['nome','matricula','cpf','funcao','telefone','chefeNome','chefeMatricula','chefeCpf'])d[id]=$(id).value;
    d.matricula=formats[$('vinculo').value].prefix+d.matricula;
    return {...d,vinculo:$('vinculo').value,lotacao:lotacao(),data:dateNow()};
  }
  function lock(controls) {
    const previous=controls.map(e=>e.disabled);
    controls.forEach(e=>e.disabled=true);
    return ()=>controls.forEach((e,i)=>e.disabled=previous[i]);
  }
  // Prevent native submission even if initialization fails; the HTML also disables it via CSP.
  form.addEventListener('submit',async event=>{
    event.preventDefault();if(busy||sending||!validate())return;
    busy=true;
    let generated=false;
    const unlock=lock([...fields,$('gerar'),$('arquivo'),$('enviar')]);
    form.setAttribute('aria-busy','true');status('geracaoStatus','Gerando PDF…');
    try {
      const data=getData();
      const pdf=await window.gerarPDF(data);
      const changed=!snapshot||JSON.stringify(snapshot)!==JSON.stringify(data);
      const url=URL.createObjectURL(pdf),a=document.createElement('a');
      try {a.href=url;a.download='Termo_Responsabilidade_Email.pdf';document.body.append(a);a.click();}
      finally {a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);}
      if(changed){$('arquivo').value='';status('envioStatus','');}
      snapshot=data;generated=true;showDate(data.data);$('envio').hidden=false;
      status('geracaoStatus','PDF gerado. Assine o termo e selecione o arquivo assinado abaixo.');
    } catch(error) {
      status('geracaoStatus',error?.code==='PDF_LAYOUT'?'Os dados não cabem no modelo com legibilidade adequada. Nenhum PDF foi emitido. Consulte a unidade responsável; não abrevie dados oficiais.':'Não foi possível gerar o PDF. Seus dados foram mantidos; tente novamente.');
    } finally {unlock();if(generated)$('enviar').disabled=false;form.removeAttribute('aria-busy');busy=false;}
  });
  async function checkPDF(file) {
    if(!file||!/\.pdf$/i.test(file.name)||file.size<5)return false;
    return new TextDecoder().decode(await file.slice(0,5).arrayBuffer())==='%PDF-';
  }
  upload.addEventListener('submit',async event=>{
    event.preventDefault();if(sending||busy||!snapshot)return;
    const file=$('arquivo').files[0];sending=true;
    const unlock=lock([...fields,$('gerar'),$('arquivo'),$('enviar')]);
    upload.setAttribute('aria-busy','true');
    let received=false;
    try {
      if(!await checkPDF(file)){status('envioStatus','Selecione um arquivo com extensão .pdf e cabeçalho PDF.');return;}
      if(config.demonstracao||!config.endpoint){status('envioStatus','Cabeçalho PDF identificado. Nenhum arquivo foi enviado: integração municipal pendente. A assinatura não foi verificada.');return;}
      const endpoint=new URL(config.endpoint,location.href);
      if(endpoint.protocol!=='https:'||endpoint.username||endpoint.password)throw Error('Endpoint inválido');
      const body=new FormData();body.append('termo',file,'Termo_Responsabilidade_Email.pdf');body.append('dados',JSON.stringify(snapshot));
      status('envioStatus','Enviando…');
      const response=await fetch(endpoint,{method:'POST',body,credentials:'same-origin',redirect:'error',referrerPolicy:'no-referrer',cache:'no-store'});
      if(!response.ok||(await response.json()).recebido!==true)throw Error('Recebimento não confirmado');
      status('envioStatus','Termo recebido pelo servidor.');$('arquivo').value='';snapshot=null;received=true;
    }catch(error){status('envioStatus','Não foi possível confirmar o recebimento. O arquivo selecionado foi mantido; tente novamente.');}
    finally{unlock();if(received)$('enviar').disabled=true;upload.removeAttribute('aria-busy');sending=false;}
  });
  // Fail closed when configuration or generator is unavailable.
  if(!config||!Array.isArray(config.lotacoes)||!config.lotacoes.length||typeof window.gerarPDF!=='function'){
    status('geracaoStatus','Formulário indisponível. Recarregue a página ou consulte a unidade responsável.');return;
  }
  options('orgao',config.lotacoes,'Selecione o órgão');atualizarSetores(false);
  $('orgao').addEventListener('change',()=>atualizarSetores());
  $('setor').addEventListener('change',()=>mostrarSelecao('setor'));
  if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(()=>{mostrarSelecao('orgao');mostrarSelecao('setor');});observer.observe($('orgao'));observer.observe($('setor'));}
  $('vinculo').addEventListener('change',configurarMatricula);configurarMatricula();
  ['nome','funcao','chefeNome'].forEach(id=>bindMask(id,v=>v.toLocaleUpperCase('pt-BR')));
  ['cpf','chefeCpf'].forEach(id=>bindMask(id,cpfMask,true));
  bindMask('telefone',phoneMask,true);bindMask('matricula',formatMatricula,true);
  bindMask('chefeMatricula',formatChefeMatricula,true);
  form.addEventListener('input',event=>{event.target.setCustomValidity?.('');event.target.removeAttribute('aria-invalid');invalidate();showDate();});
  form.addEventListener('change',event=>{event.target.setCustomValidity?.('');event.target.removeAttribute('aria-invalid');invalidate();showDate();});
  form.addEventListener('invalid',event=>{event.target.setAttribute('aria-invalid','true');status('geracaoStatus',`${event.target.labels?.[0]?.textContent||'Campo'} ${event.target.validationMessage}`);},true);
  $('arquivo').addEventListener('change',()=>status('envioStatus',''));
  showDate();
  if(config.demonstracao||!config.endpoint){$('configAviso').hidden=false;status('configAviso','Modo de demonstração. Use somente dados fictícios. O envio ao servidor está desativado.');}
  $('gerar').disabled=false;
})();
