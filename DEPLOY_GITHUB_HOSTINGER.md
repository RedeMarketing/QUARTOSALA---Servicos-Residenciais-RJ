# Guia de Atualização Automática (GitHub + Hostinger) e Indexação no Google

O projeto está configurado para gerar automaticamente **páginas HTML estáticas individuais** para cada tipo de serviço (`/servicos/...`), cada um dos 92 municípios do Rio de Janeiro (`/rj/...`), cada região do RJ (`/regioes/...`) e páginas locais combinadas (`/rj/:municipio/:servico`), além de `sitemap.xml`, `robots.txt` e `.htaccess`.

---

## 1. Como ativar o deploy automático do GitHub para a Hostinger

1. **Conecte e envie este projeto para o seu repositório no GitHub** (branch `main`).
2. No painel da **Hostinger (hPanel)**:
   - Acesse **Sites** → **Gerenciar** → **Arquivos** → **Contas FTP**.
   - Copie:
     - **Hostname FTP** (ex: `ftp.seusite.com.br` ou o IP mostrado)
     - **Nome de usuário FTP** (ex: `u123456789`)
     - **Senha FTP**
3. No seu repositório no **GitHub**:
   - Vá em **Settings** → **Secrets and variables** → **Actions** → **New repository secret**.
   - Adicione os 3 segredos abaixo:
     - `HOSTINGER_FTP_SERVER`: Hostname ou IP FTP da Hostinger
     - `HOSTINGER_FTP_USERNAME`: Usuário FTP da Hostinger
     - `HOSTINGER_FTP_PASSWORD`: Senha FTP da Hostinger
4. A partir desse momento, **toda atualização enviada para a branch `main` no GitHub** executará automaticamente o workflow `.github/workflows/deploy-hostinger.yml`, gerando o build completo em `dist/` e atualizando a pasta `public_html/` na Hostinger.

> **Observação:** Caso o site esteja em um subdomínio ou pasta diferente na Hostinger, ajuste `server-dir` no arquivo `.github/workflows/deploy-hostinger.yml`.

---

## 2. Como acelerar a indexação no Google (Google Search Console)

1. Acesse o **Google Search Console** (`https://search.google.com/search-console`).
2. Selecione a propriedade `https://www.quartosalaservicos.com.br`.
3. No menu lateral, clique em **Sitemaps** e envie:
   - `sitemap.xml`
4. Use a barra **Inspeção de URL** para solicitar indexação das páginas principais:
   - `https://www.quartosalaservicos.com.br/rj/`
   - `https://www.quartosalaservicos.com.br/servicos/`
   - `https://www.quartosalaservicos.com.br/regioes/`
   - `https://www.quartosalaservicos.com.br/rj/marica/`
   - `https://www.quartosalaservicos.com.br/rj/rio-de-janeiro/`
