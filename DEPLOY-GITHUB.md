# Como publicar o site RedFox no GitHub Pages + GitHub Releases

O instalador `RedFox-Setup-1.1.0.exe` tem **122,3 MB** (acima do limite de 100 MB por arquivo em commits comuns do GitHub). Por isso, usamos o mesmo padrão profissional do GameOrbit:
- O **site** fica no **GitHub Pages** (gratuito).
- O **instalador `.exe`** fica na aba **GitHub Releases** (aceita até **2 GB** grátis e gera link direto rápido).

## Passo 1 — Configurar seu WhatsApp e repositório
Abra `assets/js/site.js` e edite o topo do arquivo:

```js
var REDFOX_CONFIG = {
  whatsappNumber: '5575999999999',   // seu número com DDI 55 + DDD
  githubRepo: 'SEU_USUARIO/redfox'   // seu usuário e nome do repositório
};
```

## Passo 2 — Criar o repositório e enviar o site
1. Crie um repositório público no GitHub (ex.: `redfox`).
2. Na pasta `redfox-site`, rode no PowerShell:

```powershell
git init
git add .
git commit -m "Site oficial RedFox v1.1.0"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/redfox.git
git push -u origin main
```

*(O `.gitignore` já impede o `downloads/RedFox-Setup-1.1.0.exe` de entrar no commit.)*

## Passo 3 — Subir o `.exe` na aba Releases
1. No repositório do GitHub, clique em **Releases** → **Draft a new release**.
2. Em **Tag**, crie `v1.1.0` e título `RedFox v1.1.0`.
3. Arraste os dois arquivos para a área de anexos da Release:
   - `downloads\RedFox-Setup-1.1.0.exe`
   - `SHA256SUMS.txt`
4. Clique em **Publish release**.

## Passo 4 — Ativar o GitHub Pages
1. No repositório, vá em **Settings → Pages**.
2. Em **Source**, selecione **Deploy from a branch** → branch `main` → pasta `/ (root)` → **Save**.
3. Em 1–2 minutos, seu site estará no ar em `https://SEU_USUARIO.github.io/redfox/` e o botão **Instalador para Windows (.exe)** puxará automaticamente o link direto do `RedFox-Setup-1.1.0.exe` da sua Release!
