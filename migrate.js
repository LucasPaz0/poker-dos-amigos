'use strict';

/* =========================================================
   Mudança de endereço: sushis-poker.vercel.app → poker-dos-amigos-app.vercel.app
   Cada endereço guarda os próprios dados no celular. Por isso, quem abre o endereço
   antigo é levado para o novo junto com os dados (torneio, histórico, idioma e mesa ao
   vivo), dentro do link, depois do "#". O que vem depois do "#" fica no aparelho:
   não é enviado para o servidor.
   ========================================================= */
(function () {
  const OLD_HOSTS = ['sushis-poker.vercel.app'];
  const NEW_ORIGIN = 'https://poker-dos-amigos-app.vercel.app';
  const KEYS = ['pokerBlindTimer.v1', 'pokerBlindTimer.sync', 'pokerBlindTimer.lang'];
  const TAG = '#migrar=';

  const toB64 = (bytes) => {
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  };
  const fromB64 = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
  const canZip = typeof CompressionStream === 'function' && typeof DecompressionStream === 'function';
  const pipe = async (bytes, stream) =>
    new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());

  // Endereço antigo: junta os dados e vai para o novo endereço
  async function leaveOldHost() {
    document.documentElement.classList.add('moving');
    // Guarda o endereço já (o app.js tira o ?mesa=CÓDIGO da barra assim que abre)
    const target = NEW_ORIGIN + location.pathname + location.search;
    let hash = '';
    try {
      const data = {};
      KEYS.forEach((k) => { const v = localStorage.getItem(k); if (v !== null) data[k] = v; });
      if (Object.keys(data).length) {
        const bytes = new TextEncoder().encode(JSON.stringify(data));
        hash = TAG + (canZip ? 'z' + toB64(await pipe(bytes, new CompressionStream('deflate-raw'))) : 'p' + toB64(bytes));
      }
    } catch (e) { /* sem dados para levar: vai assim mesmo */ }
    // Mantém ?mesa=CÓDIGO (convite da mesa ao vivo) no endereço novo
    location.replace(target + hash);
  }

  // Endereço novo: guarda os dados que vieram no link e recarrega sem o "#"
  async function arriveNewHost(code) {
    document.documentElement.classList.add('moving');
    try {
      let bytes = fromB64(code.slice(1));
      if (code[0] === 'z') bytes = await pipe(bytes, new DecompressionStream('deflate-raw'));
      const data = JSON.parse(new TextDecoder().decode(bytes));
      // Se este endereço já tem um torneio salvo, pergunta antes de substituir
      const here = localStorage.getItem('pokerBlindTimer.v1');
      const ok = !here || here === data['pokerBlindTimer.v1']
        || window.confirm('Trazer o torneio e o histórico do endereço antigo? O que está salvo neste endereço será substituído.');
      if (ok) KEYS.forEach((k) => { if (typeof data[k] === 'string') localStorage.setItem(k, data[k]); });
    } catch (e) { /* link incompleto: abre o site normalmente */ }
    location.replace(location.pathname + location.search);
  }

  if (OLD_HOSTS.includes(location.hostname)) leaveOldHost();
  else if (location.hash.startsWith(TAG)) arriveNewHost(location.hash.slice(TAG.length));
})();
