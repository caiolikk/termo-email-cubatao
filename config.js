/* Substitua o catálogo fictício pelo organograma oficial antes da publicação. */
window.PMC_CONFIG = {
  demonstracao: true,
  endpoint: '', // URL HTTPS do serviço municipal de recebimento (POST multipart/form-data)
  lotacoes: [
    { nome: 'SECRETARIA NOVA (EXEMPLO)', departamentos: [
      { nome: 'DEPARTAMENTO NOVO (EXEMPLO)', divisoes: [
        { nome: 'DIVISÃO DE EXEMPLO', servicos: ['SERVIÇO DE EXEMPLO'] }
      ] }
    ] }
  ]
};
