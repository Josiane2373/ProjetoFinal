// Dados de demonstração. Todas as empresas são fictícias.
// As datas são calculadas a partir de hoje, para o painel sempre mostrar
// exemplos de documentos vencidos, em atenção e em dia.
function gerarExemplos() {
  const exemplos = [
    ["Padaria Pão Dourado Ltda", "Alvará Sanitário", -12, "Protocolo de renovação pendente"],
    ["Clínica Sorriso Leve", "Certificado Digital", 18, "e-CNPJ A1"],
    ["Mercadinho Bom Preço ME", "AVCB", 45, "Agendar vistoria"],
    ["Oficina Roda Viva Ltda", "Alvará de Funcionamento", 9, ""],
    ["Studio Bella Forma", "Alvará Sanitário", 130, ""],
    ["Restaurante Sabor da Serra", "AVCB", 610, ""],
    ["Farmácia Vida Plena", "Certificado Digital", -3, "e-CNPJ A3, token"],
    ["Pet Shop Patas Felizes", "Alvará de Funcionamento", 240, ""],
  ];

  const hoje = new Date();
  return exemplos.map(([empresa, tipo, dias, observacao], indice) => {
    const data = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + dias);
    const vencimento = [
      data.getFullYear(),
      String(data.getMonth() + 1).padStart(2, "0"),
      String(data.getDate()).padStart(2, "0"),
    ].join("-");
    return { id: indice + 1, empresa, tipo, vencimento, observacao };
  });
}
