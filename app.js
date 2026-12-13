(() => {
  const S = window.SCRIPT, CAST = window.CAST, PAGES = window.PAGES;
  const $ = (id) => document.getElementById(id);
  const colorOf = (w) => (CAST[w] ? CAST[w].color : "#ffffff");
  const esc = (s) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const golify = (s) => esc(s).replace(/\bGOL\b/g, "<mark>GOL</mark>");
  const isMine = (line, me) => me && (line.who === me || line.who === "Todos");

  // Contenedor de gestos en modo lectura (se crea si la página en caché es antigua)
  if (!$("pActs")) {
    const d = document.createElement("div");
    d.className = "p-acts"; d.id = "pActs";
    $("pTxt").after(d);
  }

  // Reparto
  $("cast").innerHTML = Object.entries(CAST).map(([n, c]) => {
    const k = S.filter((l) => l.who === n || l.who === "Todos").length;
    return `<div class="actor" style="--c:${c.color}"><b>${n}</b><span>${c.rol}</span><em>${k} líneas</em></div>`;
  }).join("");

  // Páginas web del portal
  const owner = { 1: "David", 2: "David", 3: "Estrellita", 4: "Estrellita" };
  $("pages").innerHTML = Object.entries(PAGES).map(([n, t]) => {
    const k = (t.match(/\bGOL\b/g) || []).length;
    return `<article class="page"><span class="owner" style="--c:${colorOf(owner[n])}">${owner[n]}</span>
      <h3>Página ${n}</h3><div>${golify(t)}</div><div class="n">${k} × (GOL, 1)</div></article>`;
  }).join("");

  // Gestos y reacciones de los tres en cada línea
  const ORDER = Object.keys(CAST);
  function actsHTML(l) {
    if (!l.act) return "";
    const ppl = [...ORDER].sort((a, b) => (b === l.who) - (a === l.who));
    return `<ul class="acts">${ppl.map((p) => {
      const speaking = p === l.who || l.who === "Todos";
      return `<li data-p="${p}" style="--c:${colorOf(p)}"><b>${p}</b><em>${speaking ? "habla" : "reacciona"}</em><span>${esc(l.act[p])}</span></li>`;
    }).join("")}</ul>`;
  }

  // Guion completo
  let html = "", last = "";
  S.forEach((l, i) => {
    if (l.esc !== last) { html += `<h2 class="scene-h">Escena ${esc(l.esc)}</h2>`; last = l.esc; }
    const rol = CAST[l.who] ? CAST[l.who].rol : "Los tres";
    html += `<div class="line" data-i="${i}" data-who="${l.who}" style="--c:${colorOf(l.who)}" tabindex="0">
      <div class="w">${l.who}<small>${rol}</small></div>
      <div><div class="d">${esc(l.dir)}</div><div class="t">${golify(l.txt)}</div>${actsHTML(l)}</div></div>`;
  });
  $("script").innerHTML = html;

  // Filtro "Soy"
  let me = localStorage.getItem("gol-me") || "";
  const opts = ["", ...Object.keys(CAST)];
  $("who").innerHTML = opts.map((n) =>
    `<button data-me="${n}" style="--c:${n ? colorOf(n) : "var(--accent)"}">${n || "Todos"}</button>`).join("");
  function applyMe() {
    document.body.classList.toggle("filter", !!me);
    document.querySelectorAll("#who button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.me === me)));
    document.querySelectorAll(".line").forEach((el) => el.classList.toggle("mine", isMine(S[+el.dataset.i], me)));
    document.querySelectorAll(".acts li").forEach((li) => li.classList.toggle("me", li.dataset.p === me));
    if (!$("prompter").hidden) render();
  }
  $("who").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    me = b.dataset.me; localStorage.setItem("gol-me", me); applyMe();
  });

  // Modo lectura (teleprompter)
  let cur = 0;
  function render() {
    const l = S[cur], n = S[cur + 1];
    const c = colorOf(l.who);
    $("prompter").style.setProperty("--c", c);
    $("pScene").textContent = "Escena " + l.esc;
    $("pCount").textContent = `${cur + 1} / ${S.length}`;
    $("pWho").textContent = l.who === "Todos" ? "Todos" : `${l.who} · ${CAST[l.who].rol}`;
    $("pDir").textContent = l.dir;
    $("pTxt").innerHTML = golify(l.txt);
    $("pTxt").classList.toggle("dim", !!me && !isMine(l, me));
    $("pActs").innerHTML = actsHTML(l);
    $("pActs").querySelectorAll("li").forEach((li) => li.classList.toggle("me", li.dataset.p === me));
    $("pNext").innerHTML = n ? `Sigue: <b style="--c:${colorOf(n.who)};color:${colorOf(n.who)}">${n.who}</b> — ${esc(n.txt.slice(0, 90))}${n.txt.length > 90 ? "…" : ""}` : "Fin del guion. ¡Corten! 🎬";
    $("pBar").style.width = ((cur + 1) / S.length) * 100 + "%";
    $("pPrev").disabled = cur === 0;
    $("pNextBtn").disabled = cur === S.length - 1;
  }
  const go = (i) => { cur = Math.max(0, Math.min(S.length - 1, i)); render(); };
  const open = (i) => { $("prompter").hidden = false; go(i); $("pNextBtn").focus(); };
  const close = () => { $("prompter").hidden = true; };

  $("btnPrompter").onclick = () => open(cur);
  $("pClose").onclick = close;
  $("pPrev").onclick = () => go(cur - 1);
  $("pNextBtn").onclick = () => go(cur + 1);
  $("script").addEventListener("click", (e) => { const el = e.target.closest(".line"); if (el) open(+el.dataset.i); });
  $("script").addEventListener("keydown", (e) => {
    const el = e.target.closest(".line"); if (el && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(+el.dataset.i); }
  });
  document.addEventListener("keydown", (e) => {
    if ($("prompter").hidden) return;
    if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); go(cur + 1); }
    else if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); go(cur - 1); }
    else if (e.key === "Escape") close();
  });

  applyMe();
})();
