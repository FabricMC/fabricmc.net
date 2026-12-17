import { A as e, B as t, C as n, F as r, I as i, L as a, M as o, N as s, P as c, R as l, S as u, T as d, V as f, c as p, g as m, h, j as g, k as _, l as v, m as y, n as b, p as x, t as S, u as C, v as w, x as T, y as E } from "./index-client-CoTaCCOR.js";
import "./legacy-BPJw9fvF.js";
import { i as D } from "./Api-00IyWCtj.js";
import O from "./DownloadIcon-BPW9grPI.js";
//#region scripts/src/lib/Installer.svelte
var k = T(" <br/>", 1), A = T("· <a href=\"#installer-version\">Show beta versions</a>", 1), j = T("<option> </option>"), M = T("Installer Version: <select id=\"installer-version\" style=\"min-width: 200px\"></select> <br/> <br/>", 1), N = T("<p><a class=\"button primary large\"><!> Download for Windows</a> <br/> <a>Download universal jar</a></p>"), P = T("<p><a class=\"button primary large\"><!> Download installer (Universal/.JAR)</a> <br/> <a>Download for Windows</a></p>"), F = T("<p><!> <!> <a href=\"/2026/12/17/fabric-installer.html\"> </a> <!></p> <!> <div class=\"download\"><p>The Minecraft and Fabric Loader versions can be selected in the installer, this download\n        works for every version we support.</p> <!></div>", 1), I = T("<p style=\"color: red\"> </p> <p>For support please visit one of our <a href=\"/discuss/\">community discussion</a> groups.</p>", 1), L = T("<p>Loading versions..</p>"), R = T("<main><!></main>");
function z(T, z) {
	l(z, !1);
	let B = navigator.platform == "Win32", V = c(!1), H = c(""), U = W();
	async function W() {
		let e = await D(), t = e.find((e) => e.stable);
		return r(H, t?.url ?? ""), {
			downloads: e,
			stable: t,
			latest: e[0]
		};
	}
	function G(e) {
		r(H, e), r(V, !0);
	}
	S();
	var K = R(), q = e(K);
	m(q, () => U, (e) => {
		var t = L();
		E(e, t);
	}, (a, c) => {
		var l = i(() => {
			var { downloads: e, stable: t, latest: n } = d(c);
			return {
				downloads: e,
				stable: t,
				latest: n
			};
		}), m = i(() => d(l).downloads), S = i(() => d(l).stable), T = i(() => d(l).latest);
		let D = i(() => d(T) && !d(T).stable && !d(V)), I = i(() => d(D) && d(T).version.startsWith("2.0."));
		var L = F(), R = g(L), z = e(R), U = (e) => {
			var n = k(), r = g(n);
			t(), _(() => w(r, `Installer Version: ${d(S).version ?? ""} (Stable)`)), E(e, n);
		};
		h(z, (e) => {
			d(D) && d(S) && e(U);
		});
		var W = s(z, 2), K = (e) => {
			var t = u("Fabric Installer 2.0 is now in beta.");
			E(e, t);
		};
		h(W, (e) => {
			d(I) && e(K);
		});
		var q = s(W, 2), J = o(q), Y = s(q, 2), X = (e) => {
			var t = A(), r = s(g(t));
			n("click", r, b(() => G(d(T).url))), E(e, t);
		};
		h(Y, (e) => {
			d(D) && e(X);
		}), f(R);
		var Z = s(R, 2), Q = (e) => {
			var n = M(), i = s(g(n));
			x(i, 5, () => d(m), y, (e, t) => {
				var n = j(), r = o(n, !0), i = {};
				_(() => {
					w(r, d(t).version), i !== (i = d(t).url) && (n.value = (n.__value = i) ?? "");
				}), E(e, n);
			}), f(i), C(i), t(4), v(i, () => d(H), (e) => r(H, e)), E(e, n);
		};
		h(Z, (e) => {
			d(V) && e(Q);
		});
		var $ = s(Z, 2), ee = s(e($), 2), te = (n) => {
			var r = N(), i = e(r), a = e(i);
			O(a, {}), t(), f(i);
			var o = s(i, 4);
			f(r), _((e) => {
				p(i, "href", e), p(o, "href", d(H));
			}, [() => d(H).replace(".jar", ".exe")]), E(n, r);
		}, ne = (n) => {
			var r = P(), i = e(r), a = e(i);
			O(a, {}), t(), f(i);
			var o = s(i, 4);
			f(r), _((e) => {
				p(i, "href", d(H)), p(o, "href", e);
			}, [() => d(H).replace(".jar", ".exe")]), E(n, r);
		};
		h(ee, (e) => {
			B ? e(te) : e(ne, -1);
		}), f($), _(() => w(J, `See what's new${d(I) ? "" : " in Fabric Installer 2.0"}`)), E(a, L);
	}, (e, n) => {
		var r = I(), i = g(r), a = o(i);
		t(2), _(() => w(a, `Error: ${d(n).message ?? ""}`)), E(e, r);
	}), f(K), E(T, K), a();
}
//#endregion
export { z as default };
