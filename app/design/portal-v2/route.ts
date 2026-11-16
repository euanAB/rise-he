import { readFile } from "node:fs/promises"
import path from "node:path"

export const dynamic = "force-dynamic"

const bridge = `window.addEventListener("message", (event) => {
  if (event.origin !== location.origin || !event.data || event.data.type !== "rise-nav") return;
  if (event.data.tabs) state.tabs = Object.assign({}, state.tabs, event.data.tabs);
  if (event.data.grad) state.grad = event.data.grad;
  if (event.data.campaign) state.campaign = event.data.campaign;
  if (typeof event.data.q === "string") { state.search = event.data.q; state.sq = event.data.q; }
  const route = event.data.route || "home";
  if ((location.hash || "#") !== "#" + route) location.hash = route;
  else render();
});
`

function withBridge(html: string) {
  const lf = html.lastIndexOf("render();\n</script>")
  const crlf = html.lastIndexOf("render();\r\n</script>")
  const at = Math.max(lf, crlf)
  if (at < 0) throw new Error("portal-v2.html has no final render() call")
  return html.slice(0, at) + bridge + html.slice(at)
}

export async function GET() {
  const file = path.join(process.cwd(), "docs", "design", "portal-v2.html")
  const html = await readFile(file, "utf8")
  return new Response(withBridge(html), {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
    },
  })
}
