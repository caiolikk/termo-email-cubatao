# Termo de Responsabilidade — Prefeitura de Cubatão

## Executar no VS Code
1. Extraia `Termo_Responsabilidade_Email_PMC.zip`.
2. Abra a pasta `Termo_Responsabilidade_Email_PMC` no VS Code.
3. Com a extensão Live Server instalada, clique com o botão direito em `index.html` e escolha **Open with Live Server**. Também é possível usar qualquer servidor estático. Não é necessário instalar pacotes JavaScript.
4. Preencha com dados fictícios, aceite as responsabilidades e clique para baixar `Termo_Responsabilidade_Email.pdf`. Selecione um PDF na etapa de envio.

## Arquivos
- `index.html`: formulário baseado na aba visível da planilha.
- `style.css`: layout, cores, tipografia e adaptação para telas pequenas.
- `config.js`: organograma e endpoint.
- `app.js`: validações, máscaras, cascata e envio.
- `pdf.js`: geração local do PDF A4 paisagem de alta resolução.
- `assets/logo.webp`: logotipo fornecido.
- `PROMPT.txt`: especificação completa do projeto.

## Preenchimento
Selecione Servidor ou Estagiário antes de informar a matrícula. O prefixo PMC ou EST9000 é fixo e o usuário digita somente 12345/6 ou 123, respectivamente. A função é um campo livre obrigatório em maiúsculas. O PDF contém a matrícula completa e não repete a identificação do responsável pela conta no final.

## Antes da implantação
O catálogo contém somente dados de exemplo; substitua pelo organograma oficial. Mantenha `demonstracao: true` até a configuração e validação de todos os dados oficiais e do backend. A aplicação não faz armazenamento persistente local. O PDF é produzido como imagem de alta resolução em um documento A4 paisagem, sem texto selecionável. Calibri é utilizada se instalada; caso contrário, usa Carlito ou Arial. Nenhuma fonte é distribuída.

## Contrato proposto para integração
Em `config.js`, configure `endpoint` com URL HTTPS municipal (idealmente mesma origem) e altere `demonstracao` para `false` somente quando o serviço estiver pronto. O navegador enviará `POST multipart/form-data` com:
- `termo`: arquivo PDF assinado;
- `dados`: JSON contendo os dados do formulário, a hierarquia de lotação, data e aceite.

A API deve retornar HTTP 2xx com JSON `{"recebido":true}` apenas após validar e armazenar o documento. Em falha, retornar código de erro. Para outra origem, configurar CORS e autenticação adequadamente. Nenhum arquivo será enviado no modo demonstração.

O front-end não verifica a presença nem a autenticidade das assinaturas: verifica somente extensão e prefixo PDF. O servidor precisa validar o documento e os dados, autorizar o acesso, conferir as assinaturas conforme o procedimento municipal, armazenar de forma segura e definir políticas de retenção e tratamento de dados pessoais. O front-end não impõe limite de tamanho do PDF; eventuais limites operacionais do servidor devem ser definidos na integração.

## Referência
Aba visível “Formulário” do XLSX fornecido. Foram preservadas as três cláusulas e a referência ao decreto conforme o documento, sem revisão jurídica. A observação final foi ajustada para distinguir campos obrigatórios dos níveis de lotação opcionais. O desenho foi adaptado para a web e a inclusão dos campos da chefia.
