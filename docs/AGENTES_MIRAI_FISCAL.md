# ARQUITETURA MULTI-AGENTES — MIRAI FISCAL MOTO

O sistema é estruturado em **5 Agentes Especialistas** coordenados pelo Orquestrador MIRAI Core:

## 1. Agente Extrator Híbrido (`ExtractorAgent`)
- **Entrada:** Arquivos `.xml` (NF-e 4.00), `.pdf` (DANFE) ou imagens (`.jpg`/`.png`).
- **Estratégia:** Roteamento inteligente de custo. Se for `.xml`, usa parser determinístico local (`DOMParser` / `fast-xml-parser`) com 100% de precisão e custo zero. Se for `.pdf` ou foto, aciona `gemini-2.5-flash` com `fiscalMotoSchema`.
- **Saída:** JSON normalizado de cabeçalho, impostos e tabela de itens.

## 2. Agente Auditor Fiscal Piauí (`AuditorPIAgent`)
- **Missão:** Proteger a loja contra multas e pagamentos em duplicidade no Estado do Piauí.
- **Regras Verificadas:**
  - NCM ausente ou genérico (`00000000`).
  - Identificação de ICMS-ST (`CFOP 5405/6404`, `CST 60`, `CSOSN 500`).
  - Detecção de nota interestadual (`UF != PI`) com estimativa automática de **DIFAL / Antecipação Parcial** (22,5% interno PI vs 7% Sul/Sudeste ou 12% NE/CO).
  - Detecção de destaque **CBS (10,4%) / IBS (0,1%)** da Reforma Tributária 2027.

## 3. Agente Precificador de Motopeças (`PricingAgent`)
- **Missão:** Garantir que o empresário não venda peça no prejuízo por esquecer encargos da nota.
- **Fórmula:** `Custo Real Unitário = Valor Unitário Nota × (1 + (Frete + IPI + ST + DIFAL Estimado) / Total Produtos)`.
- **Saída:** Preço de venda sugerido em tempo real e exportação CSV para Bling, Tiny ou Excel.

## 4. Agente Triador de Ordem de Serviço (`OSTriageAgent`)
- **Missão:** Separar mercadorias de serviços em oficinas de motocicletas em Uruçuí-PI.
- **Regras:**
  - **Bloco A (Peças):** NF-e / NFC-e (SEFAZ-PI) — Anexo I do Simples Nacional.
  - **Bloco B (Serviços):** NFS-e Prefeitura de Uruçuí-PI (IBGE `2211209`), código `14.01.01` (LC 116/03) — Anexo III do Simples Nacional.
- **Diferencial:** Calcula na tela a economia tributária de emitir separado vs. emitir tudo na NFS-e.

## 5. Agente Fechamento Contábil (`AccountantPackAgent`)
- **Missão:** Zerar o tempo gasto no fim do mês organizando arquivos para o escritório de contabilidade.
- **Saída:** Arquivo `.zip` contendo pastas `xmls/` e `pdfs/` renomeadas no padrão `AAAA-MM-DD_UF_NFE_NUMERO_FORNECEDOR_VALOR.xml`, planilha `RESUMO_CONTADOR.csv` e `AUDITORIA_FISCAL_PI.txt`.
