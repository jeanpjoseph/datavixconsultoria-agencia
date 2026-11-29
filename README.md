# Datavix Consultoria — Agência de Web Design & Soluções Digitais

Website institucional e de conversão da **Datavix Consultoria**, estruturado sob o posicionamento executivo de **Agência de Web Design & Engenharia Digital**.

Desenvolvido para oferecer máxima velocidade no Google, autoridade visual instantânea e arquitetura focada em transformar visitantes em contatos no WhatsApp.

---

## 🌟 Principais Recursos

* **Zero Exibição de Preços/Valores:** Total conformidade comercial, estruturado por escopos de trabalho (*Landing Page Express*, *Site Institucional Pro*, *Corporativo & Inteligência*), prazos de entrega e consultas sob medida.
* **Logomarca Oficial Datavix:** Identidade visual horizontal oficial no topo e no rodapé, adaptada com alternância inteligente entre temas.
* **Vitrine de Projetos com Mockups de Alta Resolução:** 6 cases conceituais com telas estáticas de alta qualidade salvas localmente na pasta `assets/`:
  * `case_clinica_odonto.jpg` (Saúde & Estética — OdontoPremium)
  * `case_vertice_engenharia.jpg` (Corporativo B2B — Engenharia & Obras)
  * `case_apex_imoveis.jpg` (Imobiliário de Luxo — Empreendimentos)
  * `case_advocacia_escritorio.jpg` (Jurídico & Consultoria — Advocacia)
  * `case_datavix_bi.jpg` (Inteligência de Dados — Portal + BI Integrado)
  * `case_alpha_logistica.jpg` (Redesenho & Performance — Logística)
* **Dual-Theme Executivo:** Alternador de tema dinâmico entre **Modo Escuro** (*Deep Tech Cyber-Navy*) e **Modo Claro** (*Executive Clean*) com salvamento no navegador (`localStorage`).
* **Simulador Interativo de Briefing:** O cliente seleciona o tipo de site, prazo e recursos desejados e, com 1 clique, envia uma mensagem personalizada e estruturada para o WhatsApp da Datavix.
* **Autocontido & Zero 404:** Estilos e scripts incorporados para garantir carregamento visual perfeito em qualquer servidor estático ou plataforma de hospedagem (Vercel, GitHub Pages, Netlify).
* **Mobile-First Real:** Navegação responsiva com gaveta retrátil, sem transbordo lateral (`overflow-x`) e com botão flutuante de WhatsApp posicionado com margem de segurança.

---

## 📁 Estrutura de Arquivos

```text
datavix-agencia-web/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Automação de deploy para GitHub Pages
├── assets/                     # Pasta de imagens e logotipos oficiais
│   ├── logo_datavix_horizontal_fundo_escuro.png
│   ├── logo_datavix_horizontal_fundo_claro.png
│   ├── case_clinica_odonto.jpg
│   ├── case_vertice_engenharia.jpg
│   ├── case_apex_imoveis.jpg
│   ├── case_advocacia_escritorio.jpg
│   ├── case_datavix_bi.jpg
│   └── case_alpha_logistica.jpg
├── .gitignore                  # Arquivos ignorados pelo Git
├── index.html                  # Página principal completa e estruturada
├── LICENSE                     # Licença MIT
├── README.md                   # Documentação do projeto
├── robots.txt                  # Diretivas para buscadores (SEO)
├── script.js                   # Scripts de interatividade e modais
├── sitemap.xml                 # Mapeamento de páginas e seções (SEO)
├── style.css                   # Design system e folhas de estilo
└── vercel.json                 # Configuração de rotas limpas para Vercel
```

---

## 🚀 Como Enviar para o GitHub pelo Navegador

Caso prefira gerenciar seus arquivos diretamente no site do GitHub sem usar o terminal:

### 1. Criar o Repositório
1. Acesse [github.com/new](https://github.com/new).
2. Digite o nome do repositório (ex.: `datavix-agencia-web`).
3. Marque como **Public** e clique em **Create repository**.

### 2. Enviar os Arquivos da Raiz
1. Na tela inicial do repositório vazio, clique no link **uploading an existing file** (ou no botão **Add file** > **Upload files**).
2. Selecione e arraste os arquivos da raiz:
   * `index.html`
   * `style.css`
   * `script.js`
   * `vercel.json`
   * `README.md`
   * `robots.txt`
   * `sitemap.xml`
   * `LICENSE`
   * `.gitignore`
3. Clique no botão verde **Commit changes**.

### 3. Como Enviar a Pasta `assets/` pelo Navegador
O GitHub Web permite subir pastas inteiras de forma direta:
1. Dentro do seu repositório no GitHub, clique em **Add file** > **Upload files**.
2. Abra o Explorador de Arquivos do seu computador na pasta do projeto.
3. **Arraste a pasta `assets` inteira** para dentro da área pontilhada do GitHub no navegador.
   *(O GitHub reconhecerá automaticamente a pasta `assets/` e todos os arquivos contidos nela, como as imagens dos cases e os logotipos).*
4. Role até o final da página e clique em **Commit changes**.

> **Dica:** Se o seu navegador não permitir arrastar pastas inteiras:
> 1. No GitHub, clique em **Add file** > **Create new file**.
> 2. No campo de nome do arquivo, digite exatamente `assets/.gitkeep` (ao digitar a barra `/`, o GitHub cria a pasta `assets` automaticamente).
> 3. Clique em **Commit changes**.
> 4. Agora entre na pasta `assets` recém-criada, clique em **Add file** > **Upload files** e arraste todas as imagens para dentro dela.

---

## 🌐 Publicação na Vercel

1. Acesse [vercel.com](https://vercel.com/) e faça login com sua conta do GitHub.
2. Clique em **Add New...** > **Project**.
3. Localize o repositório `datavix-agencia-web` na lista e clique em **Import**.
4. Em **Framework Preset**, mantenha selecionado **Other** (HTML estático).
5. Clique em **Deploy**.
6. Em menos de 30 segundos seu site estará publicado com certificado SSL e domínio gratuito `.vercel.app`.

---

## 💻 Visualização Local

Para visualizar o projeto localmente no seu computador:
* **Duplo clique:** Abra o arquivo `index.html` em qualquer navegador (Chrome, Edge, Firefox).
* **Servidor local (Python):**
  ```bash
  python -m http.server 3000
  ```
  Acesse `http://localhost:3000`.

---

## 📄 Licença

Distribuído sob a licença MIT. Consulte o arquivo `LICENSE` para mais detalhes.
