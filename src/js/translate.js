// "English" button: translates the Polish page in place with the browser's own
// on-device translator (Translator API; no outside service, no cookies).
// Browsers without it get a short tip about their built-in Translate feature.
(() => {
  const button = document.querySelector("[data-translate-button]");
  const label = button?.querySelector(".translate-label");
  const tip = document.getElementById("translate-tip");
  const status = document.getElementById("translate-status");
  if (!button || !label || !tip || !status) return;

  const options = { sourceLanguage: "pl", targetLanguage: "en" };
  // Remembers the choice for this visit only, so the next page opens in English too.
  const KEY = "translate-en";
  const remember = (on) => {
    try { on ? sessionStorage.setItem(KEY, "1") : sessionStorage.removeItem(KEY); } catch { /* storage blocked */ }
  };
  const remembered = () => {
    try { return sessionStorage.getItem(KEY) === "1"; } catch { return false; }
  };

  // Some browsers report the translator but never finish preparing it; give up after this.
  const TIMEOUT_MS = 20000;
  const withTimeout = (promise) => Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), TIMEOUT_MS)),
  ]);

  const originals = new Map();
  let translated = false;
  let busy = false;

  function textNodes() {
    const skip = "script, style, noscript, code, svg, [translate='no']";
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        return node.parentElement.closest(skip) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      },
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    return nodes;
  }

  function showLabel() {
    label.textContent = translated ? "Polski" : "English";
    button.lang = translated ? "pl" : "en";
  }

  async function translatePage() {
    busy = true;
    status.textContent = "Translating…";
    label.textContent = "Translating…";
    button.setAttribute("aria-busy", "true");
    try {
      // The time limit applies only while the browser reports no download progress:
      // a first-time model download on a slow connection may take longer.
      let downloading = false;
      const ready = Translator.create({
        ...options,
        monitor(m) {
          m.addEventListener("downloadprogress", (e) => {
            downloading = true;
            const pct = Math.round(e.loaded * 100);
            status.textContent = `Downloading the translator (${pct}%)…`;
            label.textContent = `Downloading ${pct}%…`;
          });
        },
      });
      const translator = await Promise.race([
        ready,
        new Promise((_, reject) => setTimeout(() => { if (!downloading) reject(new Error("timeout")); }, TIMEOUT_MS)),
      ]);
      const nodes = textNodes();
      // Small batches keep the page responsive on long pages.
      for (let i = 0; i < nodes.length; i += 8) {
        await Promise.all(nodes.slice(i, i + 8).map(async (node) => {
          const raw = node.nodeValue;
          const english = await withTimeout(translator.translate(raw.trim()));
          if (!originals.has(node)) originals.set(node, raw);
          node.nodeValue = raw.match(/^\s*/)[0] + english + raw.match(/\s*$/)[0];
        }));
      }
      document.documentElement.lang = "en";
      translated = true;
      remember(true);
      status.textContent = "This page is now in English.";
    } catch {
      // Undo a half-finished translation so the page is never left mixed.
      for (const [node, raw] of originals) node.nodeValue = raw;
      originals.clear();
      status.textContent = "This browser cannot translate the page itself.";
      useTip();
      tip.hidden = false;
      button.setAttribute("aria-expanded", "true");
    }
    busy = false;
    button.removeAttribute("aria-busy");
    showLabel();
  }

  function restorePolish() {
    for (const [node, raw] of originals) node.nodeValue = raw;
    originals.clear();
    document.documentElement.lang = "pl";
    translated = false;
    remember(false);
    status.textContent = "Strona jest po polsku.";
    showLabel();
  }

  function onTranslateClick() {
    if (busy) return;
    translated ? restorePolish() : translatePage();
  }

  function useTip() {
    button.removeEventListener("click", onTranslateClick);
    button.setAttribute("aria-controls", "translate-tip");
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", () => {
      const open = tip.hidden;
      tip.hidden = !open;
      button.setAttribute("aria-expanded", String(open));
    });
  }

  button.hidden = false;
  if ("Translator" in self) {
    button.addEventListener("click", onTranslateClick);
    if (remembered()) {
      // Without a click the browser only allows this when the translator is already downloaded.
      withTimeout(Translator.availability(options))
        .then((a) => { if (a === "available") translatePage(); })
        .catch(() => {});
    }
  } else {
    useTip();
  }
})();
