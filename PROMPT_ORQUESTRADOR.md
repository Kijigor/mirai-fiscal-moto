# PROMPT ORQUESTRADOR — MIRAI FISCAL MOTO (PRODUCTION SAAS)

Copie e cole este prompt no Gemini / Cursor / Windsurf / Antigravity para gerar ou expandir o repositório de produção em Next.js App Router:

```text
Atue como Arquiteto de Software Sênior e Especialista Tributário Brasileiro (foco em Piauí / Uruçuí-PI e Reforma Tributária 2027) da MIRAI Technologies.

Vamos construir a versão SaaS de produção do **MIRAI Fiscal Moto**, um sistema web para lojas de motopeças e oficinas mecânicas em Uruçuí - PI (IBGE 2211209).

### STACK OBRIGATÓRIA
- Frontend: Next.js 15 (App Router), TypeScript, Tailwind CSS, Lucide Icons.
- Backend / API: Next.js Route Handlers (`/api/analyze-nfe`, `/api/triage-os`, `/api/export-zip`).
- IA Multimodal: SDK `@google/genai` usando `gemini-2.5-flash` com `responseSchema` estrito (`src/schema/fiscalMotoSchema.ts`).
- Parser Determinístico: `fast-xml-parser` para NF-e v4.00 (custo zero de token para XML).
- Banco / Auth / Deploy: Firebase (Firestore + Auth) e Vercel.

### REGRAS FISCAIS OBRIGATÓRIAS (URUÇUÍ - PI • 2027)
1. ICMS Interno do Piauí (alíquota modal): 22,5% (Lei Estadual nº 8.558/2024).
2. Operações Interestaduais para o PI: Sul/Sudeste (exceto ES) = 7%; Norte/Nordeste/CO/ES = 12%; Importado = 4%. Sempre calcular e alertar DIFAL/Antecipação Parcial quando não houver ICMS-ST recolhida.
3. ICMS-ST: Alertar em itens com CFOP 5405/6404 ou CST 60 / CSOSN 500 para evitar bitributação no Simples Nacional.
4. Serviços de Oficina em Uruçuí-PI: CNAE 4543-9/00, Código de Tributação Nacional NFS-e `14.01.01` (LC 116/03), alíquota municipal padrão 5% (Anexo III no Simples Nacional).
5. Reforma Tributária 2027 (LC 214/2025): Reconhecer e exibir campos de CBS (10,4% substituindo PIS/COFINS) e IBS (0,1% transição), mantendo alerta de IPI para itens ligados ao polo de duas rodas (ZFM).

### ORQUESTRAÇÃO DOS 5 AGENTES
Coordene o código em módulos independentes correspondentes aos 5 agentes definidos em `docs/AGENTES_MIRAI_FISCAL.md`:
1. Agente Extrator (XML Determinístico + Gemini PDF/Imagem)
2. Agente Auditor Fiscal PI (Validação NCM, CFOP, ST, DIFAL e CBS/IBS)
3. Agente Precificador de Estoque (Rateio de Frete/IPI/ST/DIFAL + Markup)
4. Agente Triador de OS (Separação NF-e Peças vs NFS-e Uruçuí 14.01.01 + Simulador Simples)
5. Agente Fechamento Contábil (Renomeação, CSV consolidado, Relatório TXT e pacote .ZIP)

### ENTREGÁVEIS
Gere primeiro a estrutura de pastas completa, depois os Route Handlers com tratamento de erro e exclusão de arquivos temporários, e por fim os componentes React responsivos com legendas didáticas em cada imposto.
```
