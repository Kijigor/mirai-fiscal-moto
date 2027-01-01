import { Type, Schema } from "@google/genai";

/**
 * MIRAI Fiscal Moto — Schema Unificado (Edição Uruçuí - PI • 2027)
 * Compatível com @google/genai (gemini-2.5-flash)
 */
export const fiscalMotoSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    tipoDocumento: {
      type: Type.STRING,
      enum: ["COMPRA_ESTADUAL_PI", "COMPRA_INTERESTADUAL_DIFAL", "ORDEM_SERVICO_MISTA", "VENDA_PECAS"],
    },
    emitente: { type: Type.STRING },
    ufEmitente: { type: Type.STRING, description: "Sigla UF de origem (ex: PI, SP, CE)" },
    numeroNotaOuOS: { type: Type.STRING },
    dataEmissao: { type: Type.STRING },
    itensMercadoria: {
      type: Type.ARRAY,
      description: "Peças, óleos, pneus e acessórios físicos (NF-e/NFC-e SEFAZ-PI)",
      items: {
        type: Type.OBJECT,
        properties: {
          cProd: { type: Type.STRING },
          xProd: { type: Type.STRING },
          ncm: { type: Type.STRING },
          cfop: { type: Type.STRING },
          cstOuCsosn: { type: Type.STRING },
          qCom: { type: Type.NUMBER },
          vUnCom: { type: Type.NUMBER },
          vProdItem: { type: Type.NUMBER },
          possuiST: { type: Type.BOOLEAN },
        },
        required: ["xProd", "qCom", "vUnCom", "vProdItem"],
      },
    },
    itensServico: {
      type: Type.ARRAY,
      description: "Mão de obra de oficina em Uruçuí-PI (NFS-e LC 116 item 14.01.01)",
      items: {
        type: Type.OBJECT,
        properties: {
          descricaoServico: { type: Type.STRING },
          codigoTribNacional: { type: Type.STRING, description: "Padrão 14.01.01" },
          valorServico: { type: Type.NUMBER },
        },
        required: ["descricaoServico", "valorServico"],
      },
    },
    tributos: {
      type: Type.OBJECT,
      properties: {
        vICMS: { type: Type.NUMBER },
        vST: { type: Type.NUMBER },
        vIPI: { type: Type.NUMBER },
        vFrete: { type: Type.NUMBER },
        vCBS_2027: { type: Type.NUMBER },
        vIBS_2027: { type: Type.NUMBER },
        difalEstimadoPI: { type: Type.NUMBER, description: "Diferença para alíquota interna PI 22,5%" },
        vTotalNota: { type: Type.NUMBER },
      },
      required: ["vTotalNota"],
    },
    alertasFiscaisPI: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
  },
  required: ["tipoDocumento", "itensMercadoria", "itensServico", "tributos", "alertasFiscaisPI"],
};
