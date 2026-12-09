# termo-email-cubatao — versão HTML com envio por e-mail

Branch independente `html-email`. A branch `main` mantém o fluxo de integração com servidor.

## Uso
Baixe e abra `index.html` no navegador ou hospede somente esse arquivo em um servidor estático HTTPS. O CSS, o JavaScript, o organograma e o logotipo estão incorporados. Não há instalação, dependências, API, upload, banco de dados ou build.

1. Preencha os dados e baixe `Termo_Responsabilidade_Email.pdf`.
2. Assine o termo digitalmente ou imprima, assine e digitalize em PDF. Somente o usuário assina.
3. Envie o PDF assinado como anexo de uma mensagem para **informatica@cubatao.sp.gov.br**.
4. Use exatamente o assunto **Termo de Responsabilidade E-mail Coporativo**, conforme especificação.
5. Os botões Copiar e-mail e Copiar assunto ficam no final da página. Se a cópia automática for bloqueada, o campo é selecionado para cópia manual.

## Regras preservadas
- Servidor: 5 dígitos, sem prefixo; estagiário: EST9000 + 3 dígitos; aprendiz: CAMP + 4 dígitos.
- Dados da chefia obrigatórios, sem assinatura da chefia; máscara da matrícula da chefia mantida.
- 25 órgãos, 593 setores; seleção dependente; CPF, telefone, nome e função validados.
- Declaração de ciência sem checkbox; PDF A4 paisagem com data e assinatura única. A geração local usa o mesmo gerador rasterizado da branch main, com fonte Calibri quando disponível.

## Segurança e homologação
Nenhum dado é transmitido pelo formulário. O envio por e-mail é manual, em cliente de e-mail separado; o sistema não verifica a assinatura, não anexa o PDF automaticamente nem confirma entrega. A política CSP bloqueia conexões de rede e autoriza somente os scripts e estilos incorporados por hash. Se editar os scripts ou CSS, recalcule seus hashes CSP. Não publique termos preenchidos no GitHub. Antes de disponibilizar aos servidores, o TI deve homologar o documento, o endereço de recebimento, a proteção dos dados na caixa de e-mail, os controles de acesso, retenção e tratamento seguro dos anexos.

Testes laboratoriais: Chromium com HTML carregado em memória, três vínculos e downloads, 25 órgãos e 593 setores, 8 larguras de viewport (320–2560px), ausência de requisições HTTP automáticas, eventos de cópia dos dois textos e seleção manual simulando falha de cópia. A navegação por file:// foi bloqueada pelo ambiente de testes; a abertura local e a área de transferência em dispositivos reais ainda devem ser homologadas.
