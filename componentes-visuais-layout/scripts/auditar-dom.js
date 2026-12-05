(() => {
  const width = document.documentElement.clientWidth;
  const texto = el => (el.getAttribute("aria-label") || el.innerText || "")
    .trim().replace(/\s+/g, " ").slice(0, 160);
  const visivel = el => el.getClientRects().length > 0 &&
    !["hidden", "collapse"].includes(getComputedStyle(el).visibility);
  const obter = (sel, root = document) => [...root.querySelectorAll(sel)].filter(visivel);
  const destino = raw => {
    if (!raw) return null;
    try {
      const u = new URL(raw, document.baseURI);
      if (!["http:", "https:", "file:"].includes(u.protocol)) return u.protocol;
      if (u.protocol === "file:") return raw.startsWith("#") ? raw : u.pathname.split("/").pop();
      return u.origin + u.pathname + u.hash.split("?")[0];
    } catch { return null; }
  };
  const headings = obter("h1,h2,h3,h4,h5,h6").map(el => ({
    nivel: Number(el.tagName[1]), texto: texto(el),
  }));
  const acoes = obter("a[href], button, [role=button], input[type=submit]").map(el => ({
    tipo: el.tagName.toLowerCase(), texto: texto(el),
    destino: destino(el.getAttribute("href")),
  }));
  const formularios = obter("form").map(form => ({
    metodo: form.method,
    destino: destino(form.getAttribute("action")),
    campos: obter("input:not([type=hidden]), select, textarea", form).map(el => ({
      nome: el.name, tipo: el.type, obrigatorio: el.required,
    })),
  }));
  const alertas = [];
  if (document.documentElement.scrollWidth > width + 1) alertas.push("overflow-horizontal");
  if (headings.filter(h => h.nivel === 1).length !== 1) alertas.push("quantidade-h1-revisar");
  if (acoes.some(a => !a.texto)) alertas.push("acao-sem-rotulo-textual-coletado");
  return { viewport: { largura: width, altura: innerHeight },
    movimentoReduzido: matchMedia("(prefers-reduced-motion: reduce)").matches,
    headings, acoes, formularios, alertas };
})()
