# Datavix Consultoria — Agência de Web Design & Soluções Digitais

Repositório oficial do novo website institucional e de conversão da **Datavix Consultoria**, estruturado sob o posicionamento de **Agência de Web Design & Engenharia Digital**.

---

## 🌟 Características Principais

* **Conformidade Comercial Estrita:** Sem valores ou tabelas de preços fixos, focando em escopos de trabalho, prazos de entrega e alinhamentos personalizados.
* **Performance & SEO Nativo:** Código limpo e semântico em HTML5, CSS3 moderno e JavaScript puro, sem frameworks pesados ou plugins que comprometem o PageSpeed.
* **Dual-Theme Executivo:** Alternância dinâmica entre **Dark Mode** (*Deep Tech Cyber-Navy*) e **Light Mode** (*Executive Clean*), com troca inteligente de logotipo e salvamento no navegador.
* **Vitrine de Projetos com Mockups Estáticos:** 6 cases conceituais com telas estáticas locais (sem risco de links quebrados ou dependência de servidores de terceiros) e modais interativos com especificações técnicas.
* **Simulador de Briefing para WhatsApp:** Ferramenta interativa onde o visitante seleciona tipo de projeto, urgência e recursos, gerando uma mensagem estruturada com 1 clique para atendimento imediato.
* **Mobile-First Real:** Navegação responsiva com gaveta retrátil, sem transbordo horizontal e com botão flutuante posicionado para não cobrir conteúdos na tela.

---

## 📁 Estrutura do Repositório

```text
datavix-agencia-web/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Automação de deploy para GitHub Pages
├── assets/
│   ├── logo_datavix_horizontal_fundo_claro.png
│   ├── logo_datavix_horizontal_fundo_escuro.png
│   ├── case_clinica_odonto.jpg
│   ├── case_vertice_engenharia.jpg
│   ├── case_apex_imoveis.jpg
│   ├── case_advocacia_escritorio.jpg
│   ├── case_datavix_bi.jpg
│   └── case_alpha_logistica.jpg
├── .gitignore                  # Arquivos ignorados pelo controle de versão
├── index.html                  # Estrutura principal semântica da página
├── LICENSE                     # Termos de licença do projeto
├── package.json                # Metadados do projeto e scripts de execução
├── README.md                   # Documentação do repositório
├── robots.txt                  # Diretivas de indexação para buscadores
├── script.js                   # Lógica interativa, temas, filtros e calculadoras
├── sitemap.xml                 # Mapeamento de rotas e âncoras para SEO
└── style.css                   # Design system executivo e responsividade
```

---

## 💻 Como Rodar Localmente

### Opção 1: Direto no Navegador
Dê um duplo clique no arquivo `index.html` ou arraste-o para o Google Chrome, Edge ou Firefox.

### Opção 2: Servidor Local (Python)
No terminal, dentro da pasta do projeto:
```bash
python -m http.server 3000
```
Acesse `http://localhost:3000` no seu navegador.

### Opção 3: Servidor Local (Node.js)
```bash
npx serve .
```

---

## 🚀 Como Publicar no GitHub e Ativar o GitHub Pages

### 1. Criar o Repositório no GitHub
1. Acesse [github.com/new](https://github.com/new).
2. Dê um nome ao repositório (exemplo: `datavix-agencia-web` ou `datavixconsultoria.github.io`).
3. Marque como **Public** e clique em **Create repository** (sem marcar inicializar com README ou .gitignore, pois já estão criados aqui).

### 2. Enviar os Arquivos via Terminal
Abra o terminal na pasta do projeto e execute:

```bash
git init
git add .
git commit -m "feat: lancamento do site datavix agencia web"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git
git push -u origin main
```

### 3. Ativar o Site no GitHub Pages
O repositório já inclui o arquivo `.github/workflows/deploy.yml` pré-configurado:
1. No seu repositório no GitHub, vá em **Settings** > **Pages**.
2. Na opção **Source**, selecione **GitHub Actions** (ou **Deploy from a branch** > branch `main` > pasta `/ (root)`).
3. Em poucos segundos seu site estará acessível no link público:
   `https://SEU_USUARIO.github.io/NOME_DO_REPOSITORIO/`

---

## 📄 Licença

Distribuído sob a licença MIT. Consulte o arquivo `LICENSE` para mais detalhes.
