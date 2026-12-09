# termo-email-cubatao — HTML com envio por e-mail

Branch `html-email`. Abra `index.html` no navegador ou hospede o arquivo em servidor estático HTTPS. CSS, JavaScript, logotipo e organograma estão incorporados. Sem API, dependências, build ou upload.

## Modalidades
- **Termo Individual:** vínculo, matrícula, nome, CPF, órgão, setor, função, e-mail corporativo individual e telefone. Somente o usuário assina. Nenhum dado de chefia é exigido ou incluído neste PDF.
- **Termo Setorial:** órgão, setor, e-mail corporativo do setor, telefone do setor e nome, matrícula e CPF do chefe do setor, que assina como responsável. A matrícula do chefe deve conter exatamente cinco dígitos, sem prefixo ou barra, preservando zeros à esquerda.
- Validação de formato do e-mail; existência da conta e titularidade dependem da verificação institucional. Ao mudar o tipo, e-mail e telefone são limpos para evitar associação indevida.
- Servidor: cinco dígitos, sem prefixo. Estagiário: EST9000 + três dígitos. Aprendiz: CAMP + quatro dígitos. Preservação de zeros à esquerda.
- Organograma: 25 órgãos e 593 setores. Nome e função em maiúsculas, CPF validado, seleção dependente, sem checkbox de ciência.

## Emissão e envio
Baixe `Termo_Responsabilidade_Email.pdf`, em uma página A4 vertical, assine digitalmente ou imprima, assine e digitalize em PDF. Envie manualmente para **informatica@cubatao.sp.gov.br**, assunto **Termo de Responsabilidade E-mail Coporativo**. Os botões de copiar permanecem ao final da página. A aplicação não envia mensagens nem verifica assinatura ou entrega.

A geração utiliza o modelo rasterizado com fonte Calibri quando disponível. Se os dados não couberem com legibilidade adequada, a emissão é interrompida, sem truncar os campos. O conteúdo das cláusulas e declaração de ciência foi preservado.

## Segurança e homologação
Nenhum dado é transmitido pelo formulário. CSP por hashes de scripts e CSS; recalcule-os ao modificar conteúdo incorporado. Não versione documentos preenchidos. A homologação institucional dos dois termos, o controle de acesso à caixa de e-mail e a proteção dos anexos cabem ao TI. Testes de laboratório com Chromium em memória: quatro downloads (três vínculos individuais e setorial), A4 vertical de uma página, dados extensos, validação de e-mail inválido, campos inativos desabilitados, troca de tipo, oito larguras de 320 a 2560 px e catálogo integral. A navegação file:// foi bloqueada pelo ambiente de teste.
