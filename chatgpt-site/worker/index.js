// Servidor da versão ChatGPT Sites: entrega a página e guarda os dados de cada pessoa no banco D1.
// PAGINA é preenchida por montar.mjs com o conteúdo do index.html.
const PAGINA = '__PAGINA__';
const LIMITE = 1_000_000; // letras por pessoa

const responde = (corpo, status = 200) => Response.json(corpo, { status, headers: { 'cache-control': 'no-store' } });

export default {
  async fetch(pedido, env) {
    const { pathname, origin } = new URL(pedido.url);
    if (pathname === '/' && (pedido.method === 'GET' || pedido.method === 'HEAD')) {
      return new Response(PAGINA, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache' } });
    }
    if (pathname !== '/api/dados') return responde({ erro: 'não existe' }, 404);

    // Quem preenche este cabeçalho é o ChatGPT Sites, depois do login. Cada pessoa só alcança a própria linha.
    const usuario = pedido.headers.get('oai-authenticated-user-id');
    if (!usuario) return responde({ erro: 'entre na sua conta' }, 401);

    if (pedido.method === 'GET') {
      const linha = await env.DB.prepare('SELECT conteudo FROM dados WHERE usuario = ?').bind(usuario).first();
      return responde({ dados: linha ? JSON.parse(linha.conteudo) : null });
    }

    if (pedido.method === 'PUT') {
      const origem = pedido.headers.get('origin');
      if (origem && origem !== origin) return responde({ erro: 'origem recusada' }, 403);
      if (!pedido.headers.get('content-type')?.startsWith('application/json')) return responde({ erro: 'mande JSON' }, 415);
      const texto = await pedido.text();
      if (texto.length > LIMITE) return responde({ erro: 'dados demais' }, 413);
      let dados;
      try { dados = JSON.parse(texto); } catch { return responde({ erro: 'JSON inválido' }, 400); }
      if (!dados || typeof dados !== 'object' || Array.isArray(dados)) return responde({ erro: 'mande um objeto' }, 400);
      await env.DB.prepare('INSERT INTO dados (usuario, conteudo, atualizado_em) VALUES (?1, ?2, ?3) ON CONFLICT (usuario) DO UPDATE SET conteudo = ?2, atualizado_em = ?3')
        .bind(usuario, texto, Date.now()).run();
      return responde({ ok: true });
    }
    return responde({ erro: 'método recusado' }, 405);
  },
};
