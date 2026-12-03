import { copyFileSync } from "node:fs";

// GitHub Pages não conhece o roteamento client-side: ao acessar uma rota
// direta (ex.: /senna/perfil) ele devolve 404.html. Copiando o index.html
// para 404.html, o React Router assume e renderiza a página correta.
copyFileSync("dist/index.html", "dist/404.html");
console.log("dist/404.html criado (fallback de rotas da SPA).");
