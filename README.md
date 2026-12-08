# Termo de Responsabilidade — Prefeitura de Cubatão

## Executar no VS Code
1. Extraia `Termo_Responsabilidade_Email_PMC.zip`.
2. Abra a pasta `Termo_Responsabilidade_Email_PMC` no VS Code.
3. Com a extensão Live Server instalada, clique com o botão direito em `index.html` e escolha **Open with Live Server**. Também é possível usar qualquer servidor estático. Não é necessário instalar pacotes JavaScript.
4. Preencha com dados fictícios, clique para baixar `Termo_Responsabilidade_Email.pdf`. Selecione um PDF na etapa de envio.

## Arquivos
- `index.html`: formulário baseado na aba visível da planilha.
- `style.css`: layout, cores, tipografia e adaptação para telas pequenas.
- `config.js`: organograma e endpoint.
- `app.js`: validações, máscaras, cascata e envio.
- `pdf.js`: geração local do PDF A4 paisagem de alta resolução.
- `assets/logo.webp`: logotipo fornecido.
- `PROMPT.txt`: especificação completa do projeto.

## Preenchimento
Selecione Servidor ou Estagiário antes de informar a matrícula. O prefixo PMC ou EST9000 é fixo e o usuário digita somente 12345/6 ou 123, respectivamente. Ao digitar seis dígitos na matrícula do servidor ou do chefe, a barra é inserida automaticamente após o quinto (123456 → 12345/6). A matrícula de estagiário mantém três dígitos após EST9000. O órgão de lotação e o setor são obrigatórios; o setor é filtrado pelo órgão selecionado. A declaração de ciência permanece como texto, sem checkbox. A função é um campo livre obrigatório em maiúsculas. O PDF contém a matrícula completa e não repete a identificação do responsável pela conta no final.

## Antes da implantação
O catálogo foi importado de “Organograma do projeto.pdf”: 25 órgãos e 593 setores. Códigos e descrições foram preservados, inclusive repetições. Mantenha `demonstracao: true` até a configuração e validação de todos os dados oficiais e do backend. A aplicação não faz armazenamento persistente local. O PDF é produzido como imagem de alta resolução em um documento A4 paisagem, sem texto selecionável. Calibri é utilizada se instalada; caso contrário, usa Carlito ou Arial. Nenhuma fonte é distribuída.

## Contrato proposto para integração
Em `config.js`, configure `endpoint` com URL HTTPS municipal (idealmente mesma origem) e altere `demonstracao` para `false` somente quando o serviço estiver pronto. O navegador enviará `POST multipart/form-data` com:
- `termo`: arquivo PDF assinado;
- `dados`: JSON contendo os dados do formulário, a lotação (array com órgão e setor) e data.

A API deve retornar HTTP 2xx com JSON `{"recebido":true}` apenas após validar e armazenar o documento. Em falha, retornar código de erro. Para outra origem, configurar CORS e autenticação adequadamente. Nenhum arquivo será enviado no modo demonstração.

O front-end não verifica a presença nem a autenticidade das assinaturas: verifica somente extensão e prefixo PDF. O servidor precisa validar o documento e os dados, autorizar o acesso, conferir as assinaturas conforme o procedimento municipal, armazenar de forma segura e definir políticas de retenção e tratamento de dados pessoais. O front-end não impõe limite de tamanho do PDF; eventuais limites operacionais do servidor devem ser definidos na integração.

## Referência
Aba visível “Formulário” do XLSX fornecido. Foram preservadas as três cláusulas e a referência ao decreto conforme o documento, sem revisão jurídica. A observação final foi ajustada para indicar os campos obrigatórios. O desenho foi adaptado para a web e a inclusão dos campos da chefia.

## Revisão de auditoria — 04/12/2026
- Base: commit `b092dd50b0d64bfc1ae8c3d5de8b42d68c93af0a`; os oito hashes do ZIP original conferem com o GitHub. A revisão foi incorporada à versão de entrega.
- Validação explícita de formatos, colagem de matrícula completa e preservação de zeros; valores excessivos são rejeitados, não truncados. Os limites de 160 caracteres e 30 dígitos já existiam.
- Formulário com proteção contra submissão nativa (CSP e método POST), aviso de indisponibilidade, estados de foco, feedback de validação e textos integrais das opções quando o select não comporta o nome.
- PDF com escala mínima de 85% do layout base; se não couber, emissão interrompida com orientação. Não há limite de tamanho para o arquivo PDF assinado no front-end.
- Para segurança de produção: configurar cabeçalhos HTTP de CSP, frame-ancestors, HSTS e cache conforme infraestrutura municipal; restringir connect-src ao endpoint autorizado; validar e proteger o recebimento no servidor. O formulário não comprova assinatura nem correspondência do PDF enviado com o gerado.
- Testes com Chromium em página em memória, dados de teste, Poppler e comparação com a referência. WCAG integral, dispositivos reais, API e impressão física ainda não validados. Sem dependências novas.

## Entrega à equipe de hospedagem — 08/12/2026
- Distribuição: `Termo_Responsabilidade_Email_PMC.zip`. Extraia a pasta e publique `index.html`, `style.css`, `app.js`, `pdf.js`, `config.js` e `assets/logo.webp`, preservando os caminhos relativos. `README.md` e `PROMPT.txt` são documentação interna e não precisam ficar acessíveis no site.
- Não há build, Node.js, banco de dados ou dependências para executar o front-end. Use servidor web estático com HTTPS, arquivos UTF-8 e `index.html` como entrada. Teste em ambiente de homologação, somente com dados fictícios.
- Não publique termos preenchidos, planilhas de referência, dados pessoais ou credenciais no repositório ou na raiz pública. O GitHub atual é público; mantenha arquivos sensíveis fora dele.
- O pacote é front-end, não um sistema de armazenamento pronto. Mantenha `demonstracao: true` e `endpoint: ''` enquanto não existir API homologada. Após a integração, restrinja a CSP (`connect-src`) à origem autorizada, configure cabeçalhos HTTP e valide o fluxo completo, inclusive assinaturas, autorização, armazenamento e retorno de recebimento. Não use GitHub Pages como armazenamento de termos.
- Alteração de 08/12/2026: máscara automática da matrícula do chefe com seis dígitos, também refletida no PDF e nos dados de envio. Os demais formatos e o organograma permanecem inalterados.
