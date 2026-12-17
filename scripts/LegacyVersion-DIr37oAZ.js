import { A as e, B as t, F as n, L as r, M as i, N as a, P as o, R as s, T as c, V as l, a as u, b as d, g as f, h as p, i as m, j as h, k as g, l as _, m as v, p as y, s as b, t as x, u as S, v as C, x as w, y as T } from "./index-client-CoTaCCOR.js";
import "./legacy-BPJw9fvF.js";
import { c as E, r as D } from "./Api-00IyWCtj.js";
//#region scripts/src/lib/LegacyVersion.svelte
var O = w("<option> </option>"), k = w("Game version: <select style=\"min-width: 200px\"></select>", 1), A = w("<p style=\"color: red\"> </p> <p>For support please vist one of our <a href=\"/discuss/\">community discussion</a> groups.</p>", 1), j = w("<p>Loading versions..</p>"), M = w("Loader version: <select style=\"min-width: 200px\"></select>", 1), N = w("<main><label><input type=\"checkbox\"/> Show snapshot versions</label> <br/> <br/> <!> <br/> <br/> <!></main>");
function P(w, P) {
	s(P, !1);
	let F = o(!1), I = o(""), L = o(""), R = D().then((e) => (n(I, e.find((e) => e.stable || c(F))?.version ?? ""), e)), z = E().then((e) => (n(L, e[0]?.version ?? ""), e));
	function B() {
		return {
			loaderVersion: c(L),
			selectedGameVersion: c(I)
		};
	}
	var V = { getSelectedVersions: B };
	x();
	var H = N(), U = e(H), W = e(U);
	b(W), t(), l(U);
	var G = a(U, 6);
	f(G, () => R, (e) => {
		var t = j();
		T(e, t);
	}, (e, t) => {
		var r = k(), o = a(h(r));
		y(o, 5, () => c(t), v, (e, t) => {
			var n = d(), r = h(n), a = (e) => {
				var n = O(), r = i(n, !0), a = {};
				g(() => {
					C(r, c(t).version), a !== (a = c(t).version) && (n.value = (n.__value = a) ?? "");
				}), T(e, n);
			};
			p(r, (e) => {
				(c(t).stable || c(F)) && e(a);
			}), T(e, n);
		}), l(o), S(o), _(o, () => c(I), (e) => n(I, e)), T(e, r);
	}, (e, n) => {
		var r = A(), a = h(r), o = i(a);
		t(2), g(() => C(o, `Error: ${c(n).message ?? ""}`)), T(e, r);
	});
	var K = a(G, 6);
	return f(K, () => z, (e) => {
		var t = j();
		T(e, t);
	}, (e, t) => {
		var r = M(), o = a(h(r));
		y(o, 5, () => c(t), v, (e, t) => {
			var n = O(), r = i(n, !0), a = {};
			g(() => {
				C(r, c(t).version), a !== (a = c(t).version) && (n.value = (n.__value = a) ?? "");
			}), T(e, n);
		}), l(o), S(o), _(o, () => c(L), (e) => n(L, e)), T(e, r);
	}, (e, n) => {
		var r = A(), a = h(r), o = i(a);
		t(2), g(() => C(o, `Error: ${c(n).message ?? ""}`)), T(e, r);
	}), l(H), u(W, () => c(F), (e) => n(F, e)), T(w, H), m(P, "getSelectedVersions", B), r(V);
}
//#endregion
export { P as default };
