import { A as e, C as t, F as n, N as r, P as i, T as a, V as o, r as s, x as c, y as l } from "./index-client-CoTaCCOR.js";
import "./legacy-BPJw9fvF.js";
import u from "./LegacyVersion-DIr37oAZ.js";
//#region scripts/src/lib/MCUpdater.svelte
var d = c("<main><!> <br/> <button class=\"button primary large\">Copy MCUpdater Import entry</button></main>");
function f(c) {
	let f = i();
	async function p() {
		let { selectedGameVersion: e, loaderVersion: t } = a(f).getSelectedVersions(), n = m(e, t);
		return navigator.clipboard.writeText(n);
	}
	function m(e, t) {
		return `<Import url="${`https://meta.fabricmc.net/misc/data/mcupdater/${encodeURIComponent(e)}/${encodeURIComponent(t)}`}">fabric</Import>`;
	}
	var h = d(), g = e(h);
	s(u(g, { $$legacy: !0 }), (e) => n(f, e), () => a(f));
	var _ = r(g, 4);
	o(h), t("click", _, p), l(c, h);
}
//#endregion
export { f as default };
