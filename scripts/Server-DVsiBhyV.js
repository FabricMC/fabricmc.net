import { A as e, B as t, D as n, E as r, F as i, L as a, M as o, N as s, O as c, P as l, R as u, T as d, V as f, c as p, g as m, j as h, k as g, l as _, m as v, p as y, t as b, u as x, v as S, w as C, x as w, y as T } from "./index-client-CoTaCCOR.js";
import "./legacy-BPJw9fvF.js";
import { c as E, i as D, r as O } from "./Api-00IyWCtj.js";
import k from "./DownloadIcon-BPW9grPI.js";
//#region scripts/src/lib/Server.svelte
var A = w("<option> </option>"), j = w("<div class=\"download\"><div class=\"form-line\"><label for=\"minecraft-version\">Minecraft Version:</label> <select id=\"minecraft-version\" style=\"min-width: 200px\"></select></div> <div class=\"form-line\"><label for=\"loader-version\">Fabric Loader Version:</label> <select id=\"loader-version\" style=\"min-width: 200px\"></select></div> <div class=\"form-line\"><label for=\"installer-version\">Installer Version:</label> <select id=\"installer-version\" style=\"min-width: 200px\"></select></div> <div class=\"download\"><a class=\"button primary large\"><!>Executable Server (.jar)</a></div> <p><a>Download installer for older versions or manual installation</a></p></div> <p>The executable jar is a small launcher that will start the Fabric enabled Minecraft server using the versions specified above. There is no need to use an installer when using this method.</p> <div style=\"margin-bottom: 15px;\"><h4>CLI download:</h4> <p>Use the following command to download the executable server launcher to the current directory</p> <code class=\"svelte-xa39o9\"> </code></div> <div style=\"margin-bottom: 15px;\"><h4>Launch command:</h4> <p>Use the following command to run the executable server launcher with 2GB of ram. After a small wait the Minecraft server will be ready.</p> <code class=\"svelte-xa39o9\"> </code></div>", 1), M = w("<p style=\"color: red\"> </p> <p>For support please visit one of our <a href=\"/discuss/\">community discussion</a> groups.</p>", 1), N = w("<p>Loading versions..</p>"), P = w("<main><!></main>");
function F(w, F) {
	u(F, !1);
	let I = l(), L = l(), R = l(), z = l(), B = l(), V = l(), H = Promise.all([
		O(),
		E(),
		D()
	]).then(([e, t, n]) => {
		let r = {
			game: e,
			loader: t.filter((e) => {
				let t = e.version.split(".");
				return parseInt(t[0]) > 0 || parseInt(t[1]) >= 12;
			}),
			installer: n.filter((e) => {
				let t = e.version.split(".");
				return parseInt(t[0]) > 0 || parseInt(t[1]) >= 8;
			})
		};
		return i(z, (r.game.find((e) => e.stable) || r.game[0]).version), i(B, (r.loader.find((e) => e.stable) || r.loader[0]).version), i(V, (r.installer.find((e) => e.stable) || r.installer[0]).version), r;
	});
	n(() => (d(z), d(B), d(V)), () => {
		i(I, `https://meta.fabricmc.net/v2/versions/loader/${d(z)}/${d(B)}/${d(V)}/server/jar`);
	}), n(() => (d(z), d(B), d(V)), () => {
		i(L, `fabric-server-mc.${d(z)}-loader.${d(B)}-launcher.${d(V)}.jar`);
	}), n(() => d(V), () => {
		i(R, `https://maven.fabricmc.net/net/fabricmc/fabric-installer/${d(V)}/fabric-installer-${d(V)}.jar`);
	}), c(), b();
	var U = P(), W = e(U);
	m(W, () => H, (e) => {
		var t = N();
		T(e, t);
	}, (n, a) => {
		var c = j(), l = h(c), u = e(l), m = s(e(u), 2);
		y(m, 5, () => (C(d(a)), r(() => d(a).game)), v, (e, t) => {
			var n = A(), i = o(n, !0), a = {};
			g(() => {
				S(i, (d(t), r(() => d(t).version))), a !== (a = (d(t), r(() => d(t).version))) && (n.value = (n.__value = a) ?? "");
			}), T(e, n);
		}), f(m), x(m), f(u);
		var b = s(u, 2), w = s(e(b), 2);
		y(w, 5, () => (C(d(a)), r(() => d(a).loader)), v, (e, t) => {
			var n = A(), i = o(n, !0), a = {};
			g(() => {
				S(i, (d(t), r(() => d(t).version))), a !== (a = (d(t), r(() => d(t).version))) && (n.value = (n.__value = a) ?? "");
			}), T(e, n);
		}), f(w), x(w), f(b);
		var E = s(b, 2), D = s(e(E), 2);
		y(D, 5, () => (C(d(a)), r(() => d(a).installer)), v, (e, t) => {
			var n = A(), i = o(n, !0), a = {};
			g(() => {
				S(i, (d(t), r(() => d(t).version))), a !== (a = (d(t), r(() => d(t).version))) && (n.value = (n.__value = a) ?? "");
			}), T(e, n);
		}), f(D), x(D), f(E);
		var O = s(E, 2), M = e(O), N = e(M);
		k(N, {}), t(), f(M), f(O);
		var P = s(O, 2), F = o(P);
		f(l);
		var H = s(l, 4), U = s(e(H), 4), W = o(U);
		f(H);
		var G = s(H, 2), K = s(e(G), 4), q = o(K);
		f(G), g(() => {
			p(M, "href", d(I)), p(F, "href", d(R)), S(W, `curl -OJ ${d(I) ?? ""}`), S(q, `java -Xmx2G -jar ${d(L) ?? ""} nogui`);
		}), _(m, () => d(z), (e) => i(z, e)), _(w, () => d(B), (e) => i(B, e)), _(D, () => d(V), (e) => i(V, e)), T(n, c);
	}, (e, n) => {
		var i = M(), a = h(i), s = o(a);
		t(2), g(() => S(s, `Error: ${C(d(n)), r(() => d(n).message) ?? ""}`)), T(e, i);
	}), f(U), T(w, U), a();
}
//#endregion
export { F as default };
