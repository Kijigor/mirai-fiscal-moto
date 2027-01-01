# MIRAI Fiscal Moto — Edição Uruçuí (PI) • 2027

> **MIRAI Technologies** • Plataforma de Automação Fiscal, Auditoria de NF-e, Triagem de Ordens de Serviço e Fechamento Contábil para Lojas de Motopeças e Oficinas Mecânicas.

## 1. Problema Resolvido
Lojas de motopeças e oficinas mecânicas enfrentam 3 gargalos críticos que consomem horas semanais da gestão administrativa:
1. **Notas de Compra Gigantes:** Distribuidoras enviam XML/PDF com dezenas ou centenas de itens pequenos, misturando ICMS-ST, NCM incorreto e compras interestaduais (SP/Sul → Piauí) com incidência de **DIFAL (alíquota interna PI de 22,5%)**.
2. **Ordem de Serviço Mista:** Misturar peças (mercadoria — SEFAZ-PI) com mão de obra (serviço — Prefeitura de Uruçuí-PI, item `14.01.01`) gera retrabalho e pagamento de imposto maior no Simples Nacional.
3. **Fechamento Mensal para o Contador:** Reunião manual de arquivos dispersos em e-mail e WhatsApp.

## 2. Módulos Inclusos
- **Módulo 1 — Entrada & Compras (XML v4.00 + PDF/Foto via Gemini 2.5 Flash):** Leitura híbrida, auditoria fiscal para o Piauí (22,5%), detecção de DIFAL/ST/NCM/CBS-IBS 2027 e precificação automática com rateio de encargos.
- **Módulo 2 — Triagem de OS (Peças vs. Mão de Obra):** Separação automática entre Bloco A (NF-e/NFC-e Anexo I) e Bloco B (NFS-e Uruçuí-PI `14.01.01` Anexo III) com simulador de economia tributária.
- **Módulo 3 — Fechamento Contábil (.ZIP):** Renomeação padronizada, `RESUMO_CONTADOR.csv` e `AUDITORIA_FISCAL_PI.txt`.
- **Módulo 4 — Legendas Fiscais (Uruçuí - PI • 2027):** Glossário didático integrado.
- **Módulo 5 — Diagnóstico Comercial:** Roteiro de reunião e gerador de proposta WhatsApp.

## 3. Como Executar Localmente (Apresentação Imediata)
1. Extraia o pacote `.zip`.
2. Abra `mirai-fiscal-moto.html` diretamente no Google Chrome, Edge ou Firefox.
3. Use os botões **Demo 1 (Compra PI)** e **Demo 2 (Compra SP → Uruçuí)** ou arraste os arquivos da pasta `testes/`.

## 4. Evolução para Produção (SaaS Next.js + Vercel + Firebase)
Consulte `PROMPT_ORQUESTRADOR.md`, `docs/AGENTES_MIRAI_FISCAL.md`, `docs/ESTRUTURA_REPOSITORIO_GITHUB.md` e `src/schema/fiscalMotoSchema.ts`.
