# GUIA DE REPOSITÓRIO GITHUB — MIRAI FISCAL MOTO

## 1. Estrutura Recomendada do Repositório (`mirai-fiscal-moto`)
```text
mirai-fiscal-moto/
├── mirai-fiscal-moto.html          # MVP Apresentação Executiva (Single-File Offline/Online)
├── README.md                       # Documentação oficial do projeto
├── PROMPT_ORQUESTRADOR.md          # Prompt Mestre para expansão SaaS
├── docs/
│   ├── AGENTES_MIRAI_FISCAL.md     # Arquitetura dos 5 Agentes
│   ├── LEGENDAS_IMPOSTOS_URUCUI_PI.md
│   └── ESTRUTURA_REPOSITORIO_GITHUB.md
├── src/
│   └── schema/
│       └── fiscalMotoSchema.ts     # Schema TypeScript (@google/genai)
└── testes/
    ├── 01_nfe_estadual_pi_nordeste_motopecas.xml
    ├── 02_nfe_interestadual_sp_para_pi_difal.xml
    ├── 03_nfe_pneus_baterias_pi.xml
    └── 04_os_revisao_bros160_urucui.txt
```

## 2. Comandos para Subir no GitHub (Handle: Kijigor / MIRAI Technologies)
```bash
git init
git add .
git commit -m "feat: MIRAI Fiscal Moto v2 Enterprise Edition (Urucui-PI 2027)"
git branch -M main
git remote add origin https://github.com/Kijigor/mirai-fiscal-moto.git
git push -u origin main
```

## 3. Deploy Gratuito em 1 Clique (GitHub Pages ou Vercel)
- **GitHub Pages:** Settings → Pages → Branch `main` → Save. O app fica acessível por link direto para abrir no celular ou notebook durante a reunião com o cliente!
- **Vercel:** Importar o repositório `mirai-fiscal-moto` e adicionar `GEMINI_API_KEY` nas Environment Variables ao migrar para Next.js.
