# Guia de Atualização Automática (GitHub + Hostinger) e Indexação no Google

O projeto gera automaticamente **189 páginas HTML estáticas individuais** em `dist/` (incluindo os 92 municípios do RJ em `/rj/<municipio>/`, os 28 serviços em `/servicos/<servico>/`, as 9 regiões do RJ em `/regioes/<regiao>/`, `sitemap.xml`, `robots.txt` e `.htaccess`).

> **Importante sobre o Gerenciador de Arquivos da Hostinger:**  
> Na raiz da conta aparece o arquivo `DO_NOT_UPLOAD_HERE` ao lado da pasta `public_html`. **Nunca** envie arquivos fora de `public_html` — todo o conteúdo final (`index.html`, `sitemap.xml`, `robots.txt`, `.htaccess`, `assets/`, `rj/`, `servicos/`, `regioes/`) deve ficar **diretamente dentro de `public_html/`** (e não dentro de `public_html/dist/`).

---

## Opção A (Recomendada): Deploy Automático via GitHub Actions → `public_html/`

1. Envie o código atualizado para a branch **`main`** do seu repositório no GitHub.
2. No painel da **Hostinger (hPanel)**, acesse **Sites → Gerenciar → Arquivos → Contas FTP** e anote:
   - **Hostname FTP**
   - **Usuário FTP**
   - **Senha FTP**
3. No **GitHub**, acesse **Settings → Secrets and variables → Actions → New repository secret** e crie os 3 segredos:
   - `HOSTINGER_FTP_SERVER`
   - `HOSTINGER_FTP_USERNAME`
   - `HOSTINGER_FTP_PASSWORD`
4. *(Opcional)* Se a conta FTP da Hostinger já abrir diretamente dentro de `public_html/`, crie em **Variables** (`Actions → Variables`) a variável `HOSTINGER_FTP_DIR` com valor `./` (caso contrário, o padrão já envia para `public_html/`).
5. A cada push na branch `main`, o workflow `.github/workflows/deploy-hostinger.yml` compila com Node 22 (`npm run build`) e publica o conteúdo interno de `dist/` diretamente dentro de `public_html/`.

---

## Opção B: Puxando direto pelo painel da Hostinger (Integração Git / Node.js & Static Sites)

Se você conectar o repositório diretamente pela aba **Git / Implantar do GitHub** dentro da Hostinger, clique em **Editar** em **Configurações de compilação** e escolha uma das duas opções abaixo:

1. **Recomendado (Site Estático / Vite):**
   - **Predefinição (Framework):** `Vite` (ou Site Estático)
   - **Diretório raiz:** `./`
   - **Gerenciador de pacotes:** `npm`
   - **Comando de build (Build Command):** `npm run build`
   - **Diretório de saída (Output Directory):** `dist`
   - **Versão do Node.js:** `22.x` (ou `20.19+`)
2. **Caso mantenha `Expresso · Node.js`:**
   - **Arquivo de entrada:** `public/server.js` (este arquivo já existe no repositório e serve automaticamente a pasta `dist/` com as 189 páginas HTML, `sitemap.xml` e `robots.txt`)
   - **Comando de compilação:** `npm run build`
   - **Versão do Node.js:** `22.x` (ou `20.19+`)

**Variáveis de ambiente na Hostinger:**
- Deixe `APP_URL=https://www.quartosalaservicos.com.br` (ou remova chaves vazias para não travar o deploy).

> **Atenção:** A aba antiga **Avançado → Git** da hospedagem compartilhada apenas copia os arquivos crus do repositório sem executar `npm run build`. Utilize a **Opção A (GitHub Actions)** ou o deploy com etapa de build (`npm run build` → `dist`) para que `index.html`, `sitemap.xml`, `robots.txt` e as 189 páginas sejam servidos corretamente.

---

## Verificação após o Deploy

1. No Gerenciador de Arquivos da Hostinger, entre em **`public_html/`** e confirme que `index.html`, `sitemap.xml`, `robots.txt`, `.htaccess`, `assets/`, `rj/`, `servicos/` e `regioes/` estão lá dentro.
2. Teste no navegador:
   - Domínio temporário da Hostinger (ex.: `https://flying-wheat-hummingbird-33.hostingersite.com/`)
   - `https://www.quartosalaservicos.com.br/`
   - `https://www.quartosalaservicos.com.br/rj/`
   - `https://www.quartosalaservicos.com.br/rj/marica/`
   - `https://www.quartosalaservicos.com.br/servicos/faxineira/`
   - `https://www.quartosalaservicos.com.br/sitemap.xml`
3. No **Google Search Console** (`https://search.google.com/search-console`), envie `sitemap.xml`.
