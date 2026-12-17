import { A as e, B as t, C as n, L as r, M as i, N as a, R as o, T as s, V as c, b as l, d as u, g as d, j as f, k as p, m, p as h, t as g, u as _, v, x as y, y as b } from "./index-client-CoTaCCOR.js";
import "./legacy-BPJw9fvF.js";
import { a as x, c as S, f as C, u as w } from "./Api-00IyWCtj.js";
//#region scripts/src/lib/Documentation.svelte
var T = y("<option> </option>"), E = y("<div class=\"javadoc-selector\"><select><option> </option><!></select></div>"), D = y("<p style=\"color: red\"> </p> <p>For support please visit one of our <a href=\"/discuss/\">community discussion</a> groups.</p>", 1), O = y("<p>Loading versions..</p>"), k = y("<div></div> <!>", 1);
function A(y, A) {
	o(A, !1);
	function j(e, t) {
		let n = e.target.value;
		n.includes("Select") || window.location.assign(`https://maven.fabricmc.net/docs/${t.prefix}${n}/`);
	}
	function M(e, t, n) {
		return e.filter((e) => e.startsWith(t)).map((e) => e.slice(t.length)).sort((e, t) => n.indexOf(e) - n.indexOf(t));
	}
	let N = Promise.all([
		x(),
		C(),
		S(),
		w()
	]).then(([e, t, n, r]) => {
		let i = M(e, "fabric-api-", []).reverse();
		return [
			{
				name: "Minecraft (Yarn)",
				prefix: "yarn-",
				versions: M(e, "yarn-", t.map((e) => e.version))
			},
			{
				name: "Fabric API",
				prefix: "fabric-api-",
				versions: i
			},
			{
				name: "Fabric Loader",
				prefix: "fabric-loader-",
				versions: M(e, "fabric-loader-", n.map((e) => e.version))
			},
			{
				name: "Mixin",
				prefix: "sponge-mixin-",
				versions: M(e, "sponge-mixin-", r.reverse())
			}
		];
	});
	g();
	var P = k(), F = a(f(P), 2);
	d(F, () => N, (e) => {
		var t = O();
		b(e, t);
	}, (t, r) => {
		var o = l(), d = f(o);
		h(d, 1, () => s(r), m, (t, r) => {
			var o = E(), l = e(o), d = e(l), f = i(d), g = a(d);
			h(g, 1, () => s(r).versions, m, (e, t) => {
				var n = T(), r = i(n, !0), a = {};
				p(() => {
					v(r, s(t)), a !== (a = s(t)) && (n.value = (n.__value = a) ?? "");
				}), b(e, n);
			}), c(l);
			var y;
			_(l), c(o), p(() => {
				v(f, `Select ${s(r).name ?? ""} Version`), y !== (y = `Select ${s(r).name ?? ""} Version`) && (l.value = l.__value = y, u(l, y));
			}), n("change", l, (e) => j(e, s(r))), b(t, o);
		}), b(t, o);
	}, (e, n) => {
		var r = D(), a = f(r), o = i(a);
		t(2), p(() => v(o, `Error: ${s(n).message ?? ""}`)), b(e, r);
	}), b(y, P), r();
}
//#endregion
export { A as default };
