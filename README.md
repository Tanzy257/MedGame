Med Game — Perfil (pacote completo)
Conteúdo:
 - index.html (tela de perfil responsiva)
 - styles.css
 - profile.js (lógica cliente: avatar, share, analytics beacon)
 - register-sw.js + sw.js (PWA básico)
 - manifest.json
 - server.js (exemplo Node/Express com upload via Multer + Sharp)
 - package.json
 - pasta assets/ (ícones e imagens de exemplo)

Instruções rápidas:
1) Copie tudo para um diretório 'public' em um servidor estático, ou:
2) Para rodar o servidor exemplo (Node):
   - npm install
   - node server.js
   - Abra http://localhost:3000/index.html

Segurança e produção:
 - Habilite HTTPS (letsencrypt/nginx)
 - Valide uploads também no servidor e limite tipos/tamanhos
 - Configure CSP, rate-limiting, autenticação
