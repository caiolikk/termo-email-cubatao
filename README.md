# termo-email-cubatao

Termo de Responsabilidade de E-mail Corporativo — Prefeitura Municipal de Cubatão.

## Execução e hospedagem
Extraia `termo-email-cubatao.zip`. Abra a pasta `termo-email-cubatao` no VS Code e execute `index.html` com Live Server ou outro servidor web estático. Não há build, Node.js, banco de dados, bibliotecas externas ou dependências de execução.

Para homologação, publique `index.html`, `style.css`, `app.js`, `pdf.js`, `config.js` e `assets/logo.webp` em servidor HTTPS, preservando os caminhos relativos e a codificação UTF-8. `README.md` e `PROMPT.txt` são documentação; mantenha-os fora da raiz pública. Utilize somente dados fictícios até a integração e a homologação.

## Regras de negócio
- Servidor: exatamente 5 dígitos, sem prefixo (12345). Estagiário: EST9000 + 3 dígitos (EST9000123). Aprendiz: CAMP + 4 dígitos (CAMP1234). Preserve zeros à esquerda; não aceite barras nem dígitos excedentes na matrícula do usuário. Trocar vínculo limpa a matrícula.
- A matrícula da chefia continua com a regra anterior: seis dígitos recebem barra após o quinto. Os dados da chefia continuam obrigatórios; somente o usuário assina.
- Nome e função em maiúsculas; CPF validado; telefone com DDD. Órgão e setor obrigatórios e dependentes (25 órgãos, 593 setores, conforme organograma fornecido). Declaração de ciência sem checkbox.
- O PDF é gerado localmente em A4 paisagem como imagem de alta resolução, com nome `Termo_Responsabilidade_Email.pdf`. Calibri é utilizada se instalada; há fontes alternativas. Não há texto selecionável. A geração é interrompida se os dados não couberem com escala mínima de 85% do modelo. A assinatura é externa (digital ou física digitalizada).

## Integração com o servidor municipal
Mantenha `demonstracao: true` e `endpoint: ''` em `config.js` até homologar o backend. A API deve receber `POST multipart/form-data` via HTTPS, preferencialmente na mesma origem:
- `termo`: arquivo PDF assinado, nome `Termo_Responsabilidade_Email.pdf`;
- `dados`: JSON com `nome`, `matricula` (string), `cpf`, `funcao`, `telefone`, `chefeNome`, `chefeMatricula`, `chefeCpf`, `vinculo` (`servidor`, `estagiario` ou `aprendiz`), `lotacao` (array com órgão e setor) e `data` (DD/MM/AAAA).

Após validação e armazenamento bem-sucedidos, retornar HTTP 2xx com JSON `{"recebido":true}`. Para falhas, retornar status HTTP apropriado. O front-end usa credenciais de mesma origem, rejeita redirecionamentos e não confirma envio sem esse retorno. Para integração entre origens, avaliar CORS e autenticação; a mesma origem é recomendada.

O front-end verifica somente extensão e cabeçalho do PDF, não a assinatura, seu conteúdo ou correspondência com os dados. O TI deve implementar autenticação/autorização conforme política institucional, validação de todos os dados e do PDF, verificação da assinatura do usuário, proteção contra uploads maliciosos, armazenamento restrito fora da raiz pública, controle de acesso, retenção, auditoria sem exposição de dados pessoais e backups. Não há limite de tamanho imposto pelo front-end; limites operacionais seguros devem ser definidos pelo servidor. Não inserir credenciais no código, não versionar documentos preenchidos e não usar GitHub como armazenamento.

## Homologação e publicação
1. Configurar HTTPS e cabeçalhos HTTP de segurança (CSP, frame-ancestors, HSTS e cache conforme infraestrutura). Restringir connect-src à API autorizada em index.html e na política do servidor.
2. Validar o formulário, as três matrículas, o PDF, assinatura, upload e erros da API, incluindo acesso não autorizado. Confirmar a integridade do organograma e a fidelidade documental com a unidade responsável.
3. Somente após validação técnica e institucional, definir endpoint, desativar demonstração e liberar o link oficial aos usuários. Manter o código-fonte e histórico de versões em repositório controlado pelo TI.

## Limitações
Aplicação front-end sem backend implementado. O envio real, a verificação de assinatura, a proteção no servidor e a homologação são pendentes. Auditorias anteriores foram laboratoriais em Chromium; não equivalem a certificação de WCAG, LGPD ou validade jurídica. As três cláusulas do termo original e a declaração de ciência foram preservadas. A versão não deve receber dados reais enquanto estiver em demonstração.
