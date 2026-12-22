const REPLACEMENTS: Array<[string, string]> = [
  [
    'const go = route => { if (location.hash === "#" + route) render(); else location.hash = route; window.scrollTo(0, 0); };',
    "const go = route => { window.__riseGo(route); };",
  ],
  [
    'const currentRoute = () => { const h = location.hash.slice(1); const a = ROUTE_ALIAS[h] || h; return ROUTES.includes(a) ? a : "home"; };',
    'const currentRoute = () => window.__riseRoute || "home";',
  ],
  ["location.hash = s.route", "go(s.route)"],
  [
    'if (location.hash === "#graduate") render(); else location.hash = "graduate";',
    'if (currentRoute() === "graduate") render(); else go("graduate");',
  ],
  ['&& location.hash === "#graduate"', '&& currentRoute() === "graduate"'],
  [
    "if (currentRoute() !== k && PAGES[k]) location.hash = k; else render();",
    "if (currentRoute() !== k && PAGES[k]) go(k); else render();",
  ],
  [
    'location.hash === "#careers" ? render() : (location.hash = "careers")',
    'currentRoute() === "careers" ? render() : go("careers")',
  ],
  [
    "function render() {",
    'function render() { if (!document.getElementById("view")) return;',
  ],
  [
    'window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });',
    "window.__riseRender = () => { render(); window.scrollTo(0, 0); };",
  ],
]

const BRIDGE = `
window.__riseState = () => ({
  route: window.__riseRoute || "home",
  tabs: Object.assign({}, state.tabs),
  grad: state.grad,
  campaign: state.campaign,
  metric: state.metric,
  call: state.call,
  ibk: state.ibk,
  acctTab: state.acctTab,
  search: state.search || "",
  listId: state.listId || null,
  listPage: state.listPage || null,
  adviser: state.adviser || null,
  estate: state.estate || null,
  mlens: state.mlens || "both"
});
window.__riseApply = (nav) => {
  window.__riseRoute = nav.route || "home";
  if (nav.tabs) state.tabs = Object.assign({}, state.tabs, nav.tabs);
  if (nav.grad) state.grad = nav.grad;
  if (nav.campaign) state.campaign = nav.campaign;
  if ("metric" in nav) state.metric = nav.metric;
  if ("mlens" in nav) state.mlens = nav.mlens === "tef" || nav.mlens === "uni" ? nav.mlens : "both";
  if (nav.call) { state.call = nav.call; state.tabs.careers = "phone"; }
  if (nav.tabs && (nav.tabs.careers === "flow" || nav.tabs.careers === "team") && window.CM) { window.CM.role = "manager"; if (window.CM.applyRole) window.CM.applyRole(); }
  if (nav.ibk) { state.ibk = nav.ibk; state.__ibkeep = true; state.ibv = "all"; }
  if (nav.acct) state.acctTab = nav.acct;
  if (typeof nav.q === "string") { state.search = nav.q; state.sq = nav.q; }
  if ("estate" in nav) state.estate = nav.estate || null;
  state.listId = nav.listId || null;
  state.listPage = nav.listPage || null;
  state.adviser = nav.adviser || null;
};
`

export type PortalBundle = {
  styles: string
  markup: string
  script: string
}

export function preparePortal(html: string): PortalBundle {
  const scriptOpen = html.lastIndexOf("<script>")
  const scriptClose = html.lastIndexOf("</script>")
  const styleClose = html.lastIndexOf("</style>", scriptOpen)
  if (scriptOpen < 0 || scriptClose < scriptOpen || styleClose < 0) {
    throw new Error("portal-v2.html is missing its style or script block")
  }
  const styles = [...html.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((match) => match[1]).join("\n")
  const markup = html.slice(styleClose + "</style>".length, scriptOpen)
  let script = html.slice(scriptOpen + "<script>".length, scriptClose)
  if (script.includes("</script")) throw new Error("portal-v2.html script cannot be injected")
  for (const [from, to] of REPLACEMENTS) {
    if (!script.includes(from)) throw new Error(`portal-v2.html no longer contains: ${from.slice(0, 80)}`)
    script = script.replaceAll(from, to)
  }
  if (script.includes("location.hash")) throw new Error("portal-v2.html still navigates with a hash")
  const renderAt = script.lastIndexOf("\nrender();")
  if (renderAt < 0) throw new Error("portal-v2.html has no final render() call")
  script = script.slice(0, renderAt) + "\n" + BRIDGE
  return { styles, markup, script }
}
