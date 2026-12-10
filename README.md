# termo-email-cubatao — HTML com envio por e-mail

Branch `html-email`. Abra `index.html` no navegador ou hospede o arquivo em servidor estático HTTPS. CSS, JavaScript, logotipo e organograma estão incorporados. Sem API, dependências, build ou upload.

## Modalidades
- **Termo Individual:** órgão, setor, vínculo, matrícula, nome, CPF, função, e-mail corporativo individual, telefone e ramal opcional. Somente o usuário assina. Nenhum dado de chefia é exigido ou incluído neste PDF.
- **Termo Setorial:** órgão, setor, e-mail corporativo do setor, telefone e ramal opcional do setor e nome, matrícula e CPF do chefe do setor, que assina como responsável. A matrícula do chefe deve conter exatamente cinco dígitos, sem prefixo ou barra, preservando zeros à esquerda.
- Domínio fixo @cubatao.sp.gov.br, com validação da parte local; existência da conta e titularidade dependem da verificação institucional. Ao mudar o tipo, e-mail, telefone e ramal são limpos para evitar associação indevida. CPF com máscara de 11 dígitos (14 caracteres) e dígitos verificadores; telefone com DDD e 8 ou 9 dígitos. Ramal opcional, até 10 dígitos.
- Servidor: cinco dígitos, sem prefixo. Estagiário: EST9000 + três dígitos. Aprendiz: CAMP + quatro dígitos. Preservação de zeros à esquerda.
- Organograma: 25 órgãos e 593 registros de setor. Pesquisa por trechos, sem distinção de acentos, com seleção dependente; códigos dos setores preservados no catálogo, omitidos na interface e no PDF. Três registros de nomes idênticos no mesmo órgão são consolidados apenas na lista de opções, sem exclusão no catálogo. Nome e função em maiúsculas, sem checkbox de ciência.

## Emissão e envio
Baixe `Termo_Responsabilidade_Email.pdf`, em uma página A4 vertical, assine digitalmente ou imprima, assine e digitalize em PDF. Envie manualmente para **informatica@cubatao.sp.gov.br**, assunto **Termo de Responsabilidade E-mail Corporativo Prefeitura de Cubatão**. Anexe o PDF assinado e deixe o corpo da mensagem em branco. Os campos de assunto e destinatário têm a mesma altura e os botões de copiar permanecem ao final da página. A aplicação não envia mensagens nem verifica assinatura ou entrega.

A geração utiliza o modelo rasterizado com fonte Calibri quando disponível. Se os dados não couberem com legibilidade adequada, a emissão é interrompida, sem truncar os campos. O conteúdo das cláusulas e declaração de ciência foi preservado.

## Segurança e homologação
Nenhum dado é transmitido pelo formulário. CSP por hashes de scripts e CSS; recalcule-os ao modificar conteúdo incorporado. Não versione documentos preenchidos. A homologação institucional dos dois termos, o controle de acesso à caixa de e-mail e a proteção dos anexos cabem ao TI. Testes de laboratório com Chromium em memória: geração individual e setorial em A4 vertical de uma página; pesquisa por órgão/setor, validação de e-mail, CPF e telefone, ramal, seleção dependente, oito larguras de 320 a 2560 px, catálogo integral e cópia de assunto/destinatário com clipboard simulado. A navegação file:// foi bloqueada pelo ambiente de teste.
