// node montar.mjs: junta o index.html com o servidor e cria dist/, pronto para o ChatGPT Sites.
// Procura o index.html nesta pasta e, se não achar, na pasta de cima.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const aqui = path.dirname(fileURLToPath(import.meta.url));
const pagina = [path.join(aqui, 'index.html'), path.join(aqui, '..', 'index.html')].find((p) => fs.existsSync(p));
if (!pagina) throw new Error('Não achei o index.html');

const html = fs.readFileSync(pagina, 'utf8').replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="guarda" content="/api/dados">');
if (!html.includes('name="guarda"')) throw new Error('O index.html perdeu a linha <meta charset="utf-8">');

const servidor = fs.readFileSync(path.join(aqui, 'worker', 'index.js'), 'utf8').replace("'__PAGINA__'", () => JSON.stringify(html));
fs.mkdirSync(path.join(aqui, 'dist', 'server'), { recursive: true });
fs.mkdirSync(path.join(aqui, 'dist', '.openai'), { recursive: true });
fs.writeFileSync(path.join(aqui, 'dist', 'server', 'index.js'), servidor);
fs.copyFileSync(path.join(aqui, '.openai', 'hosting.json'), path.join(aqui, 'dist', '.openai', 'hosting.json'));
console.log('Pronto: dist/server/index.js');
