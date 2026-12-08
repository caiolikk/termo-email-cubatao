/* PDF A4 paisagem, sem dependências. A imagem de alta resolução preserva a fonte e o layout do navegador. */
window.gerarPDF = async function(dados) {
  const W=1123,H=794,M=30,R=W-M, azul='#315c94';
  const canvas=document.createElement('canvas'); canvas.width=W*3; canvas.height=H*3;
  const c=canvas.getContext('2d'); c.scale(3,3);
  c.fillStyle='white';c.fillRect(0,0,W,H);
  const font=(size=15,bold=false,italic=false,family='Calibri, Carlito, Arial, sans-serif')=>{c.font=`${italic?'italic ':''}${bold?'bold ':''}${size}px ${family}`;};
  const line=(x,y,x2,y2)=>{c.strokeStyle='#000';c.lineWidth=1;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke();};
  const text=(s,x,y,opts={})=>{font(opts.size||15,opts.bold,opts.italic,opts.family);c.fillStyle=opts.color||'#000';c.textBaseline='top';c.textAlign=opts.align||'left';c.fillText(s,x,y);};
  function wrap(s,maxWidth){const out=[];let current='';for(const word of String(s).split(/\s+/)){let v=current?current+' '+word:word;if(c.measureText(v).width<=maxWidth){current=v;continue;}if(current){out.push(current);current='';}let rest=word;while(c.measureText(rest).width>maxWidth){let i=1;while(i<rest.length&&c.measureText(rest.slice(0,i+1)).width<=maxWidth)i++;out.push(rest.slice(0,i));rest=rest.slice(i);}current=rest;}if(current)out.push(current);return out.length?out:[''];}
  function paragraph(s,x,y,width,opts={}){font(opts.size||15,opts.bold,opts.italic,opts.family);const lines=wrap(s,width);for(const l of lines){text(l,x,y,opts);y+=(opts.size||15)+3;}return y;}
  const logo=document.getElementById('logo');if(!logo.complete)await logo.decode();if(!logo.naturalWidth)throw Error('Não foi possível carregar o logotipo.');
  let y=0;
  function render(){
    y=18;const logoW=280,logoH=logoW*logo.naturalHeight/logo.naturalWidth;c.drawImage(logo,(W-logoW)/2,y,logoW,logoH);y+=logoH+8;
    text('TERMO DE RESPONSABILIDADE',W/2,y,{bold:true,align:'center',family:'Verdana, Calibri, sans-serif'});y+=19;
    text('CADASTRO DE USUÁRIO DO E-MAIL CORPORATIVO',W/2,y,{bold:true,align:'center',family:'Verdana, Calibri, sans-serif'});y+=28;
    text('Informe a matrícula do usuário:',M,y);c.strokeStyle='#000';c.strokeRect(M+218,y-3,126,22);text(dados.matricula,M+281,y,{bold:true,color:azul,align:'center'});text('Ex.: PMC12345/6 ou EST9000123',M+355,y,{size:13});y+=27;
    text('OBRIGATÓRIO QUE OS CAMPOS SEJAM DIGITADOS',M,y,{bold:true});y+=22;
    const rows=[['Nome (*):',dados.nome],['CPF (*):',dados.cpf],['Órgão de Lotação (*):',dados.lotacao[0]],['Setor (*):',dados.lotacao[1]],['Função (*):',dados.funcao],['Telefone para contato (*):',dados.telefone]];
    function row(label,value){font(15,true);const lines=wrap(value,R-M-220);const h=Math.max(25,lines.length*18+8);c.strokeStyle='#000';c.strokeRect(M,y,R-M,h);line(M+205,y,M+205,y+h);text(label,M+6,y+5);lines.forEach((l,i)=>text(l,M+212,y+5+i*18,{bold:true,color:azul}));y+=h;}
    rows.forEach(r=>row(...r));y+=15;
    text('Responsabilidades:',M,y,{bold:true});y+=20;
    for(const p of document.querySelectorAll('.clausula'))y=paragraph(p.textContent,M,y,R-M)+7;
    text('O Decreto Municipal acima citado encontra-se disponível na íntegra em:',M,y);y+=18;
    text('http://qr.cubatao.sp.gov.br/dgtt/nps',M,y,{color:'#0000ff'});font();line(M,y+15,M+c.measureText('http://qr.cubatao.sp.gov.br/dgtt/nps').width,y+15);y+=23;
    y=paragraph(document.querySelector('.declaracao strong').textContent,M,y,R-M,{bold:true})+11;
    row('Nome do Chefe do setor (*):',dados.chefeNome);row('Matrícula do Chefe (*):',dados.chefeMatricula);row('CPF do Chefe (*):',dados.chefeCpf);y+=12;
    text('Cubatão, '+dados.data,R,y,{bold:true,color:azul,align:'right'});y+=48;
    line(M,y,M+420,y);line(R-420,y,R,y);y+=5;text('Assinatura do Chefe',M,y);text('Assinatura do Usuário',R-420,y);y+=25;
    const start=y;y=paragraph('Observações:',M+7,y+5,R-M-14,{size:13,italic:true});y=paragraph('Todos os campos obrigatórios devem ser preenchidos corretamente e não serão aceitos termos sem assinatura dos responsáveis.',M+7,y,R-M-14,{size:13,italic:true})+5;c.strokeStyle='#000';c.strokeRect(M,start,R-M,y-start);
  }
  // Mede a altura antes da renderização final; conteúdo longo é ajustado à área imprimível.
  render();const scale=Math.min(1,(H-20)/y);if(scale<0.85){const error=new Error("Modelo não comporta os dados");error.code="PDF_LAYOUT";throw error;}c.setTransform(3,0,0,3,0,0);c.fillStyle='#fff';c.fillRect(0,0,W,H);c.translate((W-W*scale)/2,0);c.scale(scale,scale);render();
  const image=new Uint8Array(await (await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('Falha na imagem do PDF.')),'image/jpeg',0.96))).arrayBuffer());
  const enc=new TextEncoder(), chunks=[], offsets=[0];let pos=0;
  function add(x){const b=typeof x==='string'?enc.encode(x):x;chunks.push(b);pos+=b.length;}
  function obj(n,content){offsets[n]=pos;add(`${n} 0 obj\n`);add(content);add('\nendobj\n');}
  add('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 841.89 595.28] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
  offsets[4]=pos;add(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.length} >>\nstream\n`);add(image);add('\nendstream\nendobj\n');
  const stream='q\n841.89 0 0 595.28 0 0 cm\n/Im0 Do\nQ\n';obj(5,`<< /Length ${enc.encode(stream).length} >>\nstream\n${stream}endstream`);
  const xref=pos;add('xref\n0 6\n0000000000 65535 f \n');for(let i=1;i<=5;i++)add(String(offsets[i]).padStart(10,'0')+' 00000 n \n');add(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(chunks,{type:'application/pdf'});
};
