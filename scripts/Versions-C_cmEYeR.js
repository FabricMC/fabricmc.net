import { A as e, B as t, D as n, E as r, F as i, L as a, M as o, N as s, O as c, P as l, R as u, S as d, T as f, V as p, g as m, h, j as g, k as _, l as v, m as y, p as b, t as x, u as S, v as C, w, x as T, y as E } from "./index-client-CoTaCCOR.js";
import "./legacy-BPJw9fvF.js";
import { c as D, d as O, f as k, n as A, p as j, r as M } from "./Api-00IyWCtj.js";
import { a as N } from "./minecraft-BzvMyynV.js";
//#region scripts/src/lib/Versions.svelte
var P = T("<option> </option>"), F = T("<h2>Latest Versions</h2> <p>Select a Minecraft version to get the recommended versions of Fabric Loader, Yarn, and Fabric API for your <code>gradle.properties</code> file.</p> <p>Minecraft Version: <select style=\"min-width: 200px\"></select></p> <div style=\"margin-bottom: 15px;\"><pre><code> <!> <!></code></pre> <p><strong>Important Note:</strong> In some cases, such as snapshots or special releases, the <code>fabric-api</code> version might not align perfectly with your Minecraft version.</p> <p>If you encounter issues, double-check the latest release of Fabric API on <a href=\"https://modrinth.com/mod/fabric-api\">Modrinth</a> or <a href=\"https://www.curseforge.com/minecraft/mc-mods/fabric-api/files\">CurseForge</a>.</p></div>", 1), I = T("<p style=\"color: red\"> </p> <p>For support please visit one of our <a href=\"/discuss/\">community discussion</a> groups.</p>", 1), L = T("<p>Loading versions...</p>"), R = T("<!> <hr/> <h2>Loom</h2> <p>The recommended loom version is <strong>1.20-SNAPSHOT</strong>. This is usually defined near the top of your build.gradle file.</p>", 1);
function z(T, z) {
	u(z, !1);
	let B = l(), V = l(), H = l(), U = l(), W = l(), G = M().then((e) => {
		i(V, e.find((e) => e.stable).version);
		let t = e[0];
		return e.filter((e) => e.stable || e == t);
	}), K = D(), q = k(), J = A();
	n(() => (f(V), O), () => {
		Promise.all([G, K]).then(([e, t]) => {
			let n = e.find((e) => e.version === f(V));
			i(U, O(n, t));
		});
	}), n(() => f(V), () => {
		q.then((e) => i(H, e.find((e) => e.gameVersion == f(V))?.version || "unknown"));
	}), n(() => f(V), () => {
		J.then((e) => i(W, e.filter((e) => j(e, f(V))).pop()));
	}), n(() => f(V), () => {
		i(B, N(f(V) || "1.99"));
	}), c(), x();
	var Y = R(), X = g(Y);
	m(X, () => G, (e) => {
		var t = L();
		E(e, t);
	}, (n, a) => {
		var c = F(), l = s(g(c), 4), u = s(e(l));
		b(u, 5, () => f(a), y, (e, t) => {
			var n = P(), i = o(n, !0), a = {};
			_(() => {
				C(i, (f(t), r(() => f(t).version))), a !== (a = (f(t), r(() => f(t).version))) && (n.value = (n.__value = a) ?? "");
			}), E(e, n);
		}), p(u), S(u), p(l);
		var m = s(l, 2), x = e(m), w = e(x), T = e(w), D = s(T), O = (e) => {
			var t = d();
			_(() => C(t, `yarn_mappings=${f(H) ?? ""}
`)), E(e, t);
		};
		h(D, (e) => {
			f(B) || e(O);
		});
		var k = s(D), A = s(k), j = (e) => {
			var t = d();
			_(() => C(t, `
# Fabric API
fabric_api_version=${f(W) ?? ""}
`)), E(e, t);
		}, M = (e) => {
			var t = d("\n# No Fabric API version available\n# fabric_api_version=\n");
			E(e, t);
		};
		h(A, (e) => {
			f(W) ? e(j) : e(M, -1);
		}), p(w), p(x), t(4), p(m), _(() => {
			C(T, `minecraft_version=${f(V) ?? ""}
`), C(k, `loader_version=${f(U) ?? ""}
loom_version=1.20-SNAPSHOT

`);
		}), v(u, () => f(V), (e) => i(V, e)), E(n, c);
	}, (e, n) => {
		var i = I(), a = g(i), s = o(a);
		t(2), _(() => C(s, `Error: ${w(f(n)), r(() => f(n).message) ?? ""}`)), E(e, i);
	}), t(6), E(T, Y), a();
}
//#endregion
export { z as default };
