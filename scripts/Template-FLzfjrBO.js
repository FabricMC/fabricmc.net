import { A as e, B as t, C as n, D as r, E as i, F as a, L as o, M as s, N as c, O as l, P as u, R as d, T as f, V as p, a as m, b as h, c as g, f as _, g as v, h as y, j as b, k as x, l as S, m as C, n as w, o as T, p as E, s as D, t as O, u as k, v as A, w as j, x as M, y as N } from "./index-client-CoTaCCOR.js";
import "./legacy-BPJw9fvF.js";
import { c as P, d as F, l as I, o as L, r as R, t as z } from "./Api-00IyWCtj.js";
import B from "./DownloadIcon-BPW9grPI.js";
import { a as V, c as H, i as U, l as W, n as G, o as K, r as q, s as J, t as ee, u as te } from "./minecraft-BzvMyynV.js";
//#region \0rolldown/runtime.js
var Y = Object.create, ne = Object.defineProperty, re = Object.getOwnPropertyDescriptor, ie = Object.getOwnPropertyNames, ae = Object.getPrototypeOf, oe = Object.prototype.hasOwnProperty, X = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), se = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = ie(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !oe.call(e, s) && s !== n && ne(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = re(t, s)) || r.enumerable
	});
	return e;
}, ce = (e, t, n) => (n = e == null ? {} : Y(ae(e)), se(t || !e || !e.__esModule || !oe.call(e, "default") ? ne(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), Z = /* @__PURE__ */ ((e) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, { get: (e, t) => (typeof require < "u" ? require : e)[t] }) : e)(function(e) {
	if (typeof require < "u") return require.apply(this, arguments);
	throw Error("Calling `require` for \"" + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
}), le = /* @__PURE__ */ X(((e, t) => {
	(function(n) {
		typeof e == "object" && t !== void 0 ? t.exports = n() : typeof define == "function" && define.amd ? define([], n) : (typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : this).JSZip = n();
	})(function() {
		return function e(t, n, r) {
			function i(o, s) {
				if (!n[o]) {
					if (!t[o]) {
						var c = typeof Z == "function" && Z;
						if (!s && c) return c(o, !0);
						if (a) return a(o, !0);
						var l = /* @__PURE__ */ Error("Cannot find module '" + o + "'");
						throw l.code = "MODULE_NOT_FOUND", l;
					}
					var u = n[o] = { exports: {} };
					t[o][0].call(u.exports, function(e) {
						var n = t[o][1][e];
						return i(n || e);
					}, u, u.exports, e, t, n, r);
				}
				return n[o].exports;
			}
			for (var a = typeof Z == "function" && Z, o = 0; o < r.length; o++) i(r[o]);
			return i;
		}({
			1: [function(e, t, n) {
				var r = e("./utils"), i = e("./support"), a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
				n.encode = function(e) {
					for (var t, n, i, o, s, c, l, u = [], d = 0, f = e.length, p = f, m = r.getTypeOf(e) !== "string"; d < e.length;) p = f - d, i = m ? (t = e[d++], n = d < f ? e[d++] : 0, d < f ? e[d++] : 0) : (t = e.charCodeAt(d++), n = d < f ? e.charCodeAt(d++) : 0, d < f ? e.charCodeAt(d++) : 0), o = t >> 2, s = (3 & t) << 4 | n >> 4, c = 1 < p ? (15 & n) << 2 | i >> 6 : 64, l = 2 < p ? 63 & i : 64, u.push(a.charAt(o) + a.charAt(s) + a.charAt(c) + a.charAt(l));
					return u.join("");
				}, n.decode = function(e) {
					var t, n, r, o, s, c, l = 0, u = 0, d = "data:";
					if (e.substr(0, d.length) === d) throw Error("Invalid base64 input, it looks like a data url.");
					var f, p = 3 * (e = e.replace(/[^A-Za-z0-9+/=]/g, "")).length / 4;
					if (e.charAt(e.length - 1) === a.charAt(64) && p--, e.charAt(e.length - 2) === a.charAt(64) && p--, p % 1 != 0) throw Error("Invalid base64 input, bad content length.");
					for (f = i.uint8array ? new Uint8Array(0 | p) : Array(0 | p); l < e.length;) t = a.indexOf(e.charAt(l++)) << 2 | (o = a.indexOf(e.charAt(l++))) >> 4, n = (15 & o) << 4 | (s = a.indexOf(e.charAt(l++))) >> 2, r = (3 & s) << 6 | (c = a.indexOf(e.charAt(l++))), f[u++] = t, s !== 64 && (f[u++] = n), c !== 64 && (f[u++] = r);
					return f;
				};
			}, {
				"./support": 30,
				"./utils": 32
			}],
			2: [function(e, t, n) {
				var r = e("./external"), i = e("./stream/DataWorker"), a = e("./stream/Crc32Probe"), o = e("./stream/DataLengthProbe");
				function s(e, t, n, r, i) {
					this.compressedSize = e, this.uncompressedSize = t, this.crc32 = n, this.compression = r, this.compressedContent = i;
				}
				s.prototype = {
					getContentWorker: function() {
						var e = new i(r.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new o("data_length")), t = this;
						return e.on("end", function() {
							if (this.streamInfo.data_length !== t.uncompressedSize) throw Error("Bug : uncompressed data size mismatch");
						}), e;
					},
					getCompressedWorker: function() {
						return new i(r.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression);
					}
				}, s.createWorkerFrom = function(e, t, n) {
					return e.pipe(new a()).pipe(new o("uncompressedSize")).pipe(t.compressWorker(n)).pipe(new o("compressedSize")).withStreamInfo("compression", t);
				}, t.exports = s;
			}, {
				"./external": 6,
				"./stream/Crc32Probe": 25,
				"./stream/DataLengthProbe": 26,
				"./stream/DataWorker": 27
			}],
			3: [function(e, t, n) {
				var r = e("./stream/GenericWorker");
				n.STORE = {
					magic: "\0\0",
					compressWorker: function() {
						return new r("STORE compression");
					},
					uncompressWorker: function() {
						return new r("STORE decompression");
					}
				}, n.DEFLATE = e("./flate");
			}, {
				"./flate": 7,
				"./stream/GenericWorker": 28
			}],
			4: [function(e, t, n) {
				var r = e("./utils"), i = function() {
					for (var e, t = [], n = 0; n < 256; n++) {
						e = n;
						for (var r = 0; r < 8; r++) e = 1 & e ? 3988292384 ^ e >>> 1 : e >>> 1;
						t[n] = e;
					}
					return t;
				}();
				t.exports = function(e, t) {
					return e !== void 0 && e.length ? r.getTypeOf(e) === "string" ? function(e, t, n, r) {
						var a = i, o = r + n;
						e ^= -1;
						for (var s = r; s < o; s++) e = e >>> 8 ^ a[255 & (e ^ t.charCodeAt(s))];
						return -1 ^ e;
					}(0 | t, e, e.length, 0) : function(e, t, n, r) {
						var a = i, o = r + n;
						e ^= -1;
						for (var s = r; s < o; s++) e = e >>> 8 ^ a[255 & (e ^ t[s])];
						return -1 ^ e;
					}(0 | t, e, e.length, 0) : 0;
				};
			}, { "./utils": 32 }],
			5: [function(e, t, n) {
				n.base64 = !1, n.binary = !1, n.dir = !1, n.createFolders = !0, n.date = null, n.compression = null, n.compressionOptions = null, n.comment = null, n.unixPermissions = null, n.dosPermissions = null;
			}, {}],
			6: [function(e, t, n) {
				var r = null;
				r = typeof Promise < "u" ? Promise : e("lie"), t.exports = { Promise: r };
			}, { lie: 37 }],
			7: [function(e, t, n) {
				var r = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Uint32Array < "u", i = e("pako"), a = e("./utils"), o = e("./stream/GenericWorker"), s = r ? "uint8array" : "array";
				function c(e, t) {
					o.call(this, "FlateWorker/" + e), this._pako = null, this._pakoAction = e, this._pakoOptions = t, this.meta = {};
				}
				n.magic = "\b\0", a.inherits(c, o), c.prototype.processChunk = function(e) {
					this.meta = e.meta, this._pako === null && this._createPako(), this._pako.push(a.transformTo(s, e.data), !1);
				}, c.prototype.flush = function() {
					o.prototype.flush.call(this), this._pako === null && this._createPako(), this._pako.push([], !0);
				}, c.prototype.cleanUp = function() {
					o.prototype.cleanUp.call(this), this._pako = null;
				}, c.prototype._createPako = function() {
					this._pako = new i[this._pakoAction]({
						raw: !0,
						level: this._pakoOptions.level || -1
					});
					var e = this;
					this._pako.onData = function(t) {
						e.push({
							data: t,
							meta: e.meta
						});
					};
				}, n.compressWorker = function(e) {
					return new c("Deflate", e);
				}, n.uncompressWorker = function() {
					return new c("Inflate", {});
				};
			}, {
				"./stream/GenericWorker": 28,
				"./utils": 32,
				pako: 38
			}],
			8: [function(e, t, n) {
				function r(e, t) {
					var n, r = "";
					for (n = 0; n < t; n++) r += String.fromCharCode(255 & e), e >>>= 8;
					return r;
				}
				function i(e, t, n, i, o, u) {
					var d, f, p = e.file, m = e.compression, h = u !== s.utf8encode, g = a.transformTo("string", u(p.name)), _ = a.transformTo("string", s.utf8encode(p.name)), v = p.comment, y = a.transformTo("string", u(v)), b = a.transformTo("string", s.utf8encode(v)), x = _.length !== p.name.length, S = b.length !== v.length, C = "", w = "", T = "", E = p.dir, D = p.date, O = {
						crc32: 0,
						compressedSize: 0,
						uncompressedSize: 0
					};
					t && !n || (O.crc32 = e.crc32, O.compressedSize = e.compressedSize, O.uncompressedSize = e.uncompressedSize);
					var k = 0;
					t && (k |= 8), h || !x && !S || (k |= 2048);
					var A = 0, j = 0;
					E && (A |= 16), o === "UNIX" ? (j = 798, A |= function(e, t) {
						var n = e;
						return e || (n = t ? 16893 : 33204), (65535 & n) << 16;
					}(p.unixPermissions, E)) : (j = 20, A |= function(e) {
						return 63 & (e || 0);
					}(p.dosPermissions)), d = D.getUTCHours(), d <<= 6, d |= D.getUTCMinutes(), d <<= 5, d |= D.getUTCSeconds() / 2, f = D.getUTCFullYear() - 1980, f <<= 4, f |= D.getUTCMonth() + 1, f <<= 5, f |= D.getUTCDate(), x && (w = r(1, 1) + r(c(g), 4) + _, C += "up" + r(w.length, 2) + w), S && (T = r(1, 1) + r(c(y), 4) + b, C += "uc" + r(T.length, 2) + T);
					var M = "";
					return M += "\n\0", M += r(k, 2), M += m.magic, M += r(d, 2), M += r(f, 2), M += r(O.crc32, 4), M += r(O.compressedSize, 4), M += r(O.uncompressedSize, 4), M += r(g.length, 2), M += r(C.length, 2), {
						fileRecord: l.LOCAL_FILE_HEADER + M + g + C,
						dirRecord: l.CENTRAL_FILE_HEADER + r(j, 2) + M + r(y.length, 2) + "\0\0\0\0" + r(A, 4) + r(i, 4) + g + C + y
					};
				}
				var a = e("../utils"), o = e("../stream/GenericWorker"), s = e("../utf8"), c = e("../crc32"), l = e("../signature");
				function u(e, t, n, r) {
					o.call(this, "ZipFileWorker"), this.bytesWritten = 0, this.zipComment = t, this.zipPlatform = n, this.encodeFileName = r, this.streamFiles = e, this.accumulate = !1, this.contentBuffer = [], this.dirRecords = [], this.currentSourceOffset = 0, this.entriesCount = 0, this.currentFile = null, this._sources = [];
				}
				a.inherits(u, o), u.prototype.push = function(e) {
					var t = e.meta.percent || 0, n = this.entriesCount, r = this._sources.length;
					this.accumulate ? this.contentBuffer.push(e) : (this.bytesWritten += e.data.length, o.prototype.push.call(this, {
						data: e.data,
						meta: {
							currentFile: this.currentFile,
							percent: n ? (t + 100 * (n - r - 1)) / n : 100
						}
					}));
				}, u.prototype.openedSource = function(e) {
					this.currentSourceOffset = this.bytesWritten, this.currentFile = e.file.name;
					var t = this.streamFiles && !e.file.dir;
					if (t) {
						var n = i(e, t, !1, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
						this.push({
							data: n.fileRecord,
							meta: { percent: 0 }
						});
					} else this.accumulate = !0;
				}, u.prototype.closedSource = function(e) {
					this.accumulate = !1;
					var t = this.streamFiles && !e.file.dir, n = i(e, t, !0, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
					if (this.dirRecords.push(n.dirRecord), t) this.push({
						data: function(e) {
							return l.DATA_DESCRIPTOR + r(e.crc32, 4) + r(e.compressedSize, 4) + r(e.uncompressedSize, 4);
						}(e),
						meta: { percent: 100 }
					});
					else for (this.push({
						data: n.fileRecord,
						meta: { percent: 0 }
					}); this.contentBuffer.length;) this.push(this.contentBuffer.shift());
					this.currentFile = null;
				}, u.prototype.flush = function() {
					for (var e = this.bytesWritten, t = 0; t < this.dirRecords.length; t++) this.push({
						data: this.dirRecords[t],
						meta: { percent: 100 }
					});
					var n = this.bytesWritten - e, i = function(e, t, n, i, o) {
						var s = a.transformTo("string", o(i));
						return l.CENTRAL_DIRECTORY_END + "\0\0\0\0" + r(e, 2) + r(e, 2) + r(t, 4) + r(n, 4) + r(s.length, 2) + s;
					}(this.dirRecords.length, n, e, this.zipComment, this.encodeFileName);
					this.push({
						data: i,
						meta: { percent: 100 }
					});
				}, u.prototype.prepareNextSource = function() {
					this.previous = this._sources.shift(), this.openedSource(this.previous.streamInfo), this.isPaused ? this.previous.pause() : this.previous.resume();
				}, u.prototype.registerPrevious = function(e) {
					this._sources.push(e);
					var t = this;
					return e.on("data", function(e) {
						t.processChunk(e);
					}), e.on("end", function() {
						t.closedSource(t.previous.streamInfo), t._sources.length ? t.prepareNextSource() : t.end();
					}), e.on("error", function(e) {
						t.error(e);
					}), this;
				}, u.prototype.resume = function() {
					return !!o.prototype.resume.call(this) && (!this.previous && this._sources.length ? (this.prepareNextSource(), !0) : this.previous || this._sources.length || this.generatedError ? void 0 : (this.end(), !0));
				}, u.prototype.error = function(e) {
					var t = this._sources;
					if (!o.prototype.error.call(this, e)) return !1;
					for (var n = 0; n < t.length; n++) try {
						t[n].error(e);
					} catch {}
					return !0;
				}, u.prototype.lock = function() {
					o.prototype.lock.call(this);
					for (var e = this._sources, t = 0; t < e.length; t++) e[t].lock();
				}, t.exports = u;
			}, {
				"../crc32": 4,
				"../signature": 23,
				"../stream/GenericWorker": 28,
				"../utf8": 31,
				"../utils": 32
			}],
			9: [function(e, t, n) {
				var r = e("../compressions"), i = e("./ZipFileWorker");
				n.generateWorker = function(e, t, n) {
					var a = new i(t.streamFiles, n, t.platform, t.encodeFileName), o = 0;
					try {
						e.forEach(function(e, n) {
							o++;
							var i = function(e, t) {
								var n = e || t, i = r[n];
								if (!i) throw Error(n + " is not a valid compression method !");
								return i;
							}(n.options.compression, t.compression), s = n.options.compressionOptions || t.compressionOptions || {}, c = n.dir, l = n.date;
							n._compressWorker(i, s).withStreamInfo("file", {
								name: e,
								dir: c,
								date: l,
								comment: n.comment || "",
								unixPermissions: n.unixPermissions,
								dosPermissions: n.dosPermissions
							}).pipe(a);
						}), a.entriesCount = o;
					} catch (e) {
						a.error(e);
					}
					return a;
				};
			}, {
				"../compressions": 3,
				"./ZipFileWorker": 8
			}],
			10: [function(e, t, n) {
				function r() {
					if (!(this instanceof r)) return new r();
					if (arguments.length) throw Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
					this.files = Object.create(null), this.comment = null, this.root = "", this.clone = function() {
						var e = new r();
						for (var t in this) typeof this[t] != "function" && (e[t] = this[t]);
						return e;
					};
				}
				(r.prototype = e("./object")).loadAsync = e("./load"), r.support = e("./support"), r.defaults = e("./defaults"), r.version = "3.10.2", r.loadAsync = function(e, t) {
					return new r().loadAsync(e, t);
				}, r.external = e("./external"), t.exports = r;
			}, {
				"./defaults": 5,
				"./external": 6,
				"./load": 11,
				"./object": 15,
				"./support": 30
			}],
			11: [function(e, t, n) {
				var r = e("./utils"), i = e("./external"), a = e("./utf8"), o = e("./zipEntries"), s = e("./stream/Crc32Probe"), c = e("./nodejsUtils");
				function l(e) {
					return new i.Promise(function(t, n) {
						var r = e.decompressed.getContentWorker().pipe(new s());
						r.on("error", function(e) {
							n(e);
						}).on("end", function() {
							r.streamInfo.crc32 === e.decompressed.crc32 ? t() : n(/* @__PURE__ */ Error("Corrupted zip : CRC32 mismatch"));
						}).resume();
					});
				}
				t.exports = function(e, t) {
					var n = this;
					return t = r.extend(t || {}, {
						base64: !1,
						checkCRC32: !1,
						optimizedBinaryString: !1,
						createFolders: !1,
						decodeFileName: a.utf8decode
					}), c.isNode && c.isStream(e) ? i.Promise.reject(/* @__PURE__ */ Error("JSZip can't accept a stream when loading a zip file.")) : r.prepareContent("the loaded zip file", e, !0, t.optimizedBinaryString, t.base64).then(function(e) {
						var n = new o(t);
						return n.load(e), n;
					}).then(function(e) {
						var n = [i.Promise.resolve(e)], r = e.files;
						if (t.checkCRC32) for (var a = 0; a < r.length; a++) n.push(l(r[a]));
						return i.Promise.all(n);
					}).then(function(e) {
						for (var i = e.shift(), a = i.files, o = 0; o < a.length; o++) {
							var s = a[o], c = s.fileNameStr, l = r.resolve(s.fileNameStr);
							n.file(l, s.decompressed, {
								binary: !0,
								optimizedBinaryString: !0,
								date: s.date,
								dir: s.dir,
								comment: s.fileCommentStr.length ? s.fileCommentStr : null,
								unixPermissions: s.unixPermissions,
								dosPermissions: s.dosPermissions,
								createFolders: t.createFolders
							}), s.dir || (n.file(l).unsafeOriginalName = c);
						}
						return i.zipComment.length && (n.comment = i.zipComment), n;
					});
				};
			}, {
				"./external": 6,
				"./nodejsUtils": 14,
				"./stream/Crc32Probe": 25,
				"./utf8": 31,
				"./utils": 32,
				"./zipEntries": 33
			}],
			12: [function(e, t, n) {
				var r = e("../utils"), i = e("../stream/GenericWorker");
				function a(e, t) {
					i.call(this, "Nodejs stream input adapter for " + e), this._upstreamEnded = !1, this._bindStream(t);
				}
				r.inherits(a, i), a.prototype._bindStream = function(e) {
					var t = this;
					(this._stream = e).pause(), e.on("data", function(e) {
						t.push({
							data: e,
							meta: { percent: 0 }
						});
					}).on("error", function(e) {
						t.isPaused ? this.generatedError = e : t.error(e);
					}).on("end", function() {
						t.isPaused ? t._upstreamEnded = !0 : t.end();
					});
				}, a.prototype.pause = function() {
					return !!i.prototype.pause.call(this) && (this._stream.pause(), !0);
				}, a.prototype.resume = function() {
					return !!i.prototype.resume.call(this) && (this._upstreamEnded ? this.end() : this._stream.resume(), !0);
				}, t.exports = a;
			}, {
				"../stream/GenericWorker": 28,
				"../utils": 32
			}],
			13: [function(e, t, n) {
				var r = e("readable-stream").Readable;
				function i(e, t, n) {
					r.call(this, t), this._helper = e;
					var i = this;
					e.on("data", function(e, t) {
						i.push(e) || i._helper.pause(), n && n(t);
					}).on("error", function(e) {
						i.emit("error", e);
					}).on("end", function() {
						i.push(null);
					});
				}
				e("../utils").inherits(i, r), i.prototype._read = function() {
					this._helper.resume();
				}, t.exports = i;
			}, {
				"../utils": 32,
				"readable-stream": 16
			}],
			14: [function(e, t, n) {
				t.exports = {
					isNode: typeof Buffer < "u",
					newBufferFrom: function(e, t) {
						if (Buffer.from && Buffer.from !== Uint8Array.from) return Buffer.from(e, t);
						if (typeof e == "number") throw Error("The \"data\" argument must not be a number");
						return new Buffer(e, t);
					},
					allocBuffer: function(e) {
						if (Buffer.alloc) return Buffer.alloc(e);
						var t = new Buffer(e);
						return t.fill(0), t;
					},
					isBuffer: function(e) {
						return Buffer.isBuffer(e);
					},
					isStream: function(e) {
						return e && typeof e.on == "function" && typeof e.pause == "function" && typeof e.resume == "function";
					}
				};
			}, {}],
			15: [function(e, t, n) {
				function r(e, t, n) {
					var r, i = a.getTypeOf(t), s = a.extend(n || {}, c);
					s.date = s.date || /* @__PURE__ */ new Date(), s.compression !== null && (s.compression = s.compression.toUpperCase()), typeof s.unixPermissions == "string" && (s.unixPermissions = parseInt(s.unixPermissions, 8)), s.unixPermissions && 16384 & s.unixPermissions && (s.dir = !0), s.dosPermissions && 16 & s.dosPermissions && (s.dir = !0), s.dir && (e = h(e)), s.createFolders && (r = m(e)) && g.call(this, r, !0);
					var d = i === "string" && !1 === s.binary && !1 === s.base64;
					n && n.binary !== void 0 || (s.binary = !d), (t instanceof l && t.uncompressedSize === 0 || s.dir || !t || t.length === 0) && (s.base64 = !1, s.binary = !0, t = "", s.compression = "STORE", i = "string");
					var _ = null;
					_ = t instanceof l || t instanceof o ? t : f.isNode && f.isStream(t) ? new p(e, t) : a.prepareContent(e, t, s.binary, s.optimizedBinaryString, s.base64);
					var v = new u(e, _, s);
					this.files[e] = v;
				}
				var i = e("./utf8"), a = e("./utils"), o = e("./stream/GenericWorker"), s = e("./stream/StreamHelper"), c = e("./defaults"), l = e("./compressedObject"), u = e("./zipObject"), d = e("./generate"), f = e("./nodejsUtils"), p = e("./nodejs/NodejsStreamInputAdapter"), m = function(e) {
					e.slice(-1) === "/" && (e = e.substring(0, e.length - 1));
					var t = e.lastIndexOf("/");
					return 0 < t ? e.substring(0, t) : "";
				}, h = function(e) {
					return e.slice(-1) !== "/" && (e += "/"), e;
				}, g = function(e, t) {
					return t = t === void 0 ? c.createFolders : t, e = h(e), this.files[e] || r.call(this, e, null, {
						dir: !0,
						createFolders: t
					}), this.files[e];
				};
				function _(e) {
					return Object.prototype.toString.call(e) === "[object RegExp]";
				}
				t.exports = {
					load: function() {
						throw Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
					},
					forEach: function(e) {
						var t, n, r;
						for (t in this.files) r = this.files[t], (n = t.slice(this.root.length, t.length)) && t.slice(0, this.root.length) === this.root && e(n, r);
					},
					filter: function(e) {
						var t = [];
						return this.forEach(function(n, r) {
							e(n, r) && t.push(r);
						}), t;
					},
					file: function(e, t, n) {
						if (arguments.length !== 1) return e = this.root + e, r.call(this, e, t, n), this;
						if (_(e)) {
							var i = e;
							return this.filter(function(e, t) {
								return !t.dir && i.test(e);
							});
						}
						var a = this.files[this.root + e];
						return a && !a.dir ? a : null;
					},
					folder: function(e) {
						if (!e) return this;
						if (_(e)) return this.filter(function(t, n) {
							return n.dir && e.test(t);
						});
						var t = this.root + e, n = g.call(this, t), r = this.clone();
						return r.root = n.name, r;
					},
					remove: function(e) {
						e = this.root + e;
						var t = this.files[e];
						if (t ||= (e.slice(-1) !== "/" && (e += "/"), this.files[e]), t && !t.dir) delete this.files[e];
						else for (var n = this.filter(function(t, n) {
							return n.name.slice(0, e.length) === e;
						}), r = 0; r < n.length; r++) delete this.files[n[r].name];
						return this;
					},
					generate: function() {
						throw Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
					},
					generateInternalStream: function(e) {
						var t, n = {};
						try {
							if ((n = a.extend(e || {}, {
								streamFiles: !1,
								compression: "STORE",
								compressionOptions: null,
								type: "",
								platform: "DOS",
								comment: null,
								mimeType: "application/zip",
								encodeFileName: i.utf8encode
							})).type = n.type.toLowerCase(), n.compression = n.compression.toUpperCase(), n.type === "binarystring" && (n.type = "string"), !n.type) throw Error("No output type specified.");
							a.checkSupport(n.type), n.platform !== "darwin" && n.platform !== "freebsd" && n.platform !== "linux" && n.platform !== "sunos" || (n.platform = "UNIX"), n.platform === "win32" && (n.platform = "DOS");
							var r = n.comment || this.comment || "";
							t = d.generateWorker(this, n, r);
						} catch (e) {
							(t = new o("error")).error(e);
						}
						return new s(t, n.type || "string", n.mimeType);
					},
					generateAsync: function(e, t) {
						return this.generateInternalStream(e).accumulate(t);
					},
					generateNodeStream: function(e, t) {
						return (e ||= {}).type || (e.type = "nodebuffer"), this.generateInternalStream(e).toNodejsStream(t);
					}
				};
			}, {
				"./compressedObject": 2,
				"./defaults": 5,
				"./generate": 9,
				"./nodejs/NodejsStreamInputAdapter": 12,
				"./nodejsUtils": 14,
				"./stream/GenericWorker": 28,
				"./stream/StreamHelper": 29,
				"./utf8": 31,
				"./utils": 32,
				"./zipObject": 35
			}],
			16: [function(e, t, n) {
				t.exports = e("stream");
			}, { stream: void 0 }],
			17: [function(e, t, n) {
				var r = e("./DataReader");
				function i(e) {
					r.call(this, e);
					for (var t = 0; t < this.data.length; t++) e[t] = 255 & e[t];
				}
				e("../utils").inherits(i, r), i.prototype.byteAt = function(e) {
					return this.data[this.zero + e];
				}, i.prototype.lastIndexOfSignature = function(e) {
					for (var t = e.charCodeAt(0), n = e.charCodeAt(1), r = e.charCodeAt(2), i = e.charCodeAt(3), a = this.length - 4; 0 <= a; --a) if (this.data[a] === t && this.data[a + 1] === n && this.data[a + 2] === r && this.data[a + 3] === i) return a - this.zero;
					return -1;
				}, i.prototype.readAndCheckSignature = function(e) {
					var t = e.charCodeAt(0), n = e.charCodeAt(1), r = e.charCodeAt(2), i = e.charCodeAt(3), a = this.readData(4);
					return t === a[0] && n === a[1] && r === a[2] && i === a[3];
				}, i.prototype.readData = function(e) {
					if (this.checkOffset(e), e === 0) return [];
					var t = this.data.slice(this.zero + this.index, this.zero + this.index + e);
					return this.index += e, t;
				}, t.exports = i;
			}, {
				"../utils": 32,
				"./DataReader": 18
			}],
			18: [function(e, t, n) {
				var r = e("../utils");
				function i(e) {
					this.data = e, this.length = e.length, this.index = 0, this.zero = 0;
				}
				i.prototype = {
					checkOffset: function(e) {
						this.checkIndex(this.index + e);
					},
					checkIndex: function(e) {
						if (this.length < this.zero + e || e < 0) throw Error("End of data reached (data length = " + this.length + ", asked index = " + e + "). Corrupted zip ?");
					},
					setIndex: function(e) {
						this.checkIndex(e), this.index = e;
					},
					skip: function(e) {
						this.setIndex(this.index + e);
					},
					byteAt: function() {},
					readInt: function(e) {
						var t, n = 0;
						for (this.checkOffset(e), t = this.index + e - 1; t >= this.index; t--) n = (n << 8) + this.byteAt(t);
						return this.index += e, n;
					},
					readString: function(e) {
						return r.transformTo("string", this.readData(e));
					},
					readData: function() {},
					lastIndexOfSignature: function() {},
					readAndCheckSignature: function() {},
					readDate: function() {
						var e = this.readInt(4);
						return new Date(Date.UTC(1980 + (e >> 25 & 127), (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (31 & e) << 1));
					}
				}, t.exports = i;
			}, { "../utils": 32 }],
			19: [function(e, t, n) {
				var r = e("./Uint8ArrayReader");
				function i(e) {
					r.call(this, e);
				}
				e("../utils").inherits(i, r), i.prototype.readData = function(e) {
					this.checkOffset(e);
					var t = this.data.slice(this.zero + this.index, this.zero + this.index + e);
					return this.index += e, t;
				}, t.exports = i;
			}, {
				"../utils": 32,
				"./Uint8ArrayReader": 21
			}],
			20: [function(e, t, n) {
				var r = e("./DataReader");
				function i(e) {
					r.call(this, e);
				}
				e("../utils").inherits(i, r), i.prototype.byteAt = function(e) {
					return this.data.charCodeAt(this.zero + e);
				}, i.prototype.lastIndexOfSignature = function(e) {
					return this.data.lastIndexOf(e) - this.zero;
				}, i.prototype.readAndCheckSignature = function(e) {
					return e === this.readData(4);
				}, i.prototype.readData = function(e) {
					this.checkOffset(e);
					var t = this.data.slice(this.zero + this.index, this.zero + this.index + e);
					return this.index += e, t;
				}, t.exports = i;
			}, {
				"../utils": 32,
				"./DataReader": 18
			}],
			21: [function(e, t, n) {
				var r = e("./ArrayReader");
				function i(e) {
					r.call(this, e);
				}
				e("../utils").inherits(i, r), i.prototype.readData = function(e) {
					if (this.checkOffset(e), e === 0) return /* @__PURE__ */ new Uint8Array();
					var t = this.data.subarray(this.zero + this.index, this.zero + this.index + e);
					return this.index += e, t;
				}, t.exports = i;
			}, {
				"../utils": 32,
				"./ArrayReader": 17
			}],
			22: [function(e, t, n) {
				var r = e("../utils"), i = e("../support"), a = e("./ArrayReader"), o = e("./StringReader"), s = e("./NodeBufferReader"), c = e("./Uint8ArrayReader");
				t.exports = function(e) {
					var t = r.getTypeOf(e);
					return r.checkSupport(t), t !== "string" || i.uint8array ? t === "nodebuffer" ? new s(e) : i.uint8array ? new c(r.transformTo("uint8array", e)) : new a(r.transformTo("array", e)) : new o(e);
				};
			}, {
				"../support": 30,
				"../utils": 32,
				"./ArrayReader": 17,
				"./NodeBufferReader": 19,
				"./StringReader": 20,
				"./Uint8ArrayReader": 21
			}],
			23: [function(e, t, n) {
				n.LOCAL_FILE_HEADER = "PK", n.CENTRAL_FILE_HEADER = "PK", n.CENTRAL_DIRECTORY_END = "PK", n.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK\x07", n.ZIP64_CENTRAL_DIRECTORY_END = "PK", n.DATA_DESCRIPTOR = "PK\x07\b";
			}, {}],
			24: [function(e, t, n) {
				var r = e("./GenericWorker"), i = e("../utils");
				function a(e) {
					r.call(this, "ConvertWorker to " + e), this.destType = e;
				}
				i.inherits(a, r), a.prototype.processChunk = function(e) {
					this.push({
						data: i.transformTo(this.destType, e.data),
						meta: e.meta
					});
				}, t.exports = a;
			}, {
				"../utils": 32,
				"./GenericWorker": 28
			}],
			25: [function(e, t, n) {
				var r = e("./GenericWorker"), i = e("../crc32");
				function a() {
					r.call(this, "Crc32Probe"), this.withStreamInfo("crc32", 0);
				}
				e("../utils").inherits(a, r), a.prototype.processChunk = function(e) {
					this.streamInfo.crc32 = i(e.data, this.streamInfo.crc32 || 0), this.push(e);
				}, t.exports = a;
			}, {
				"../crc32": 4,
				"../utils": 32,
				"./GenericWorker": 28
			}],
			26: [function(e, t, n) {
				var r = e("../utils"), i = e("./GenericWorker");
				function a(e) {
					i.call(this, "DataLengthProbe for " + e), this.propName = e, this.withStreamInfo(e, 0);
				}
				r.inherits(a, i), a.prototype.processChunk = function(e) {
					if (e) {
						var t = this.streamInfo[this.propName] || 0;
						this.streamInfo[this.propName] = t + e.data.length;
					}
					i.prototype.processChunk.call(this, e);
				}, t.exports = a;
			}, {
				"../utils": 32,
				"./GenericWorker": 28
			}],
			27: [function(e, t, n) {
				var r = e("../utils"), i = e("./GenericWorker");
				function a(e) {
					i.call(this, "DataWorker");
					var t = this;
					this.dataIsReady = !1, this.index = 0, this.max = 0, this.data = null, this.type = "", this._tickScheduled = !1, e.then(function(e) {
						t.dataIsReady = !0, t.data = e, t.max = e && e.length || 0, t.type = r.getTypeOf(e), t.isPaused || t._tickAndRepeat();
					}, function(e) {
						t.error(e);
					});
				}
				r.inherits(a, i), a.prototype.cleanUp = function() {
					i.prototype.cleanUp.call(this), this.data = null;
				}, a.prototype.resume = function() {
					return !!i.prototype.resume.call(this) && (!this._tickScheduled && this.dataIsReady && (this._tickScheduled = !0, r.delay(this._tickAndRepeat, [], this)), !0);
				}, a.prototype._tickAndRepeat = function() {
					this._tickScheduled = !1, this.isPaused || this.isFinished || (this._tick(), this.isFinished || (r.delay(this._tickAndRepeat, [], this), this._tickScheduled = !0));
				}, a.prototype._tick = function() {
					if (this.isPaused || this.isFinished) return !1;
					var e = null, t = Math.min(this.max, this.index + 16384);
					if (this.index >= this.max) return this.end();
					switch (this.type) {
						case "string":
							e = this.data.substring(this.index, t);
							break;
						case "uint8array":
							e = this.data.subarray(this.index, t);
							break;
						case "array":
						case "nodebuffer": e = this.data.slice(this.index, t);
					}
					return this.index = t, this.push({
						data: e,
						meta: { percent: this.max ? this.index / this.max * 100 : 0 }
					});
				}, t.exports = a;
			}, {
				"../utils": 32,
				"./GenericWorker": 28
			}],
			28: [function(e, t, n) {
				function r(e) {
					this.name = e || "default", this.streamInfo = {}, this.generatedError = null, this.extraStreamInfo = {}, this.isPaused = !0, this.isFinished = !1, this.isLocked = !1, this._listeners = {
						data: [],
						end: [],
						error: []
					}, this.previous = null;
				}
				r.prototype = {
					push: function(e) {
						this.emit("data", e);
					},
					end: function() {
						if (this.isFinished) return !1;
						this.flush();
						try {
							this.emit("end"), this.cleanUp(), this.isFinished = !0;
						} catch (e) {
							this.emit("error", e);
						}
						return !0;
					},
					error: function(e) {
						return !this.isFinished && (this.isPaused ? this.generatedError = e : (this.isFinished = !0, this.emit("error", e), this.previous && this.previous.error(e), this.cleanUp()), !0);
					},
					on: function(e, t) {
						return this._listeners[e].push(t), this;
					},
					cleanUp: function() {
						this.streamInfo = this.generatedError = this.extraStreamInfo = null, this._listeners = [];
					},
					emit: function(e, t) {
						if (this._listeners[e]) for (var n = 0; n < this._listeners[e].length; n++) this._listeners[e][n].call(this, t);
					},
					pipe: function(e) {
						return e.registerPrevious(this);
					},
					registerPrevious: function(e) {
						if (this.isLocked) throw Error("The stream '" + this + "' has already been used.");
						this.streamInfo = e.streamInfo, this.mergeStreamInfo(), this.previous = e;
						var t = this;
						return e.on("data", function(e) {
							t.processChunk(e);
						}), e.on("end", function() {
							t.end();
						}), e.on("error", function(e) {
							t.error(e);
						}), this;
					},
					pause: function() {
						return !this.isPaused && !this.isFinished && (this.isPaused = !0, this.previous && this.previous.pause(), !0);
					},
					resume: function() {
						if (!this.isPaused || this.isFinished) return !1;
						var e = this.isPaused = !1;
						return this.generatedError && (this.error(this.generatedError), e = !0), this.previous && this.previous.resume(), !e;
					},
					flush: function() {},
					processChunk: function(e) {
						this.push(e);
					},
					withStreamInfo: function(e, t) {
						return this.extraStreamInfo[e] = t, this.mergeStreamInfo(), this;
					},
					mergeStreamInfo: function() {
						for (var e in this.extraStreamInfo) Object.prototype.hasOwnProperty.call(this.extraStreamInfo, e) && (this.streamInfo[e] = this.extraStreamInfo[e]);
					},
					lock: function() {
						if (this.isLocked) throw Error("The stream '" + this + "' has already been used.");
						this.isLocked = !0, this.previous && this.previous.lock();
					},
					toString: function() {
						var e = "Worker " + this.name;
						return this.previous ? this.previous + " -> " + e : e;
					}
				}, t.exports = r;
			}, {}],
			29: [function(e, t, n) {
				var r = e("../utils"), i = e("./ConvertWorker"), a = e("./GenericWorker"), o = e("../base64"), s = e("../support"), c = e("../external"), l = null;
				if (s.nodestream) try {
					l = e("../nodejs/NodejsStreamOutputAdapter");
				} catch {}
				function u(e, t) {
					return new c.Promise(function(n, i) {
						var a = [], s = e._internalType, c = e._outputType, l = e._mimeType;
						e.on("data", function(e, n) {
							a.push(e), t && t(n);
						}).on("error", function(e) {
							a = [], i(e);
						}).on("end", function() {
							try {
								n(function(e, t, n) {
									switch (e) {
										case "blob": return r.newBlob(r.transformTo("arraybuffer", t), n);
										case "base64": return o.encode(t);
										default: return r.transformTo(e, t);
									}
								}(c, function(e, t) {
									var n, r = 0, i = null, a = 0;
									for (n = 0; n < t.length; n++) a += t[n].length;
									switch (e) {
										case "string": return t.join("");
										case "array": return Array.prototype.concat.apply([], t);
										case "uint8array":
											for (i = new Uint8Array(a), n = 0; n < t.length; n++) i.set(t[n], r), r += t[n].length;
											return i;
										case "nodebuffer": return Buffer.concat(t);
										default: throw Error("concat : unsupported type '" + e + "'");
									}
								}(s, a), l));
							} catch (e) {
								i(e);
							}
							a = [];
						}).resume();
					});
				}
				function d(e, t, n) {
					var o = t;
					switch (t) {
						case "blob":
						case "arraybuffer":
							o = "uint8array";
							break;
						case "base64": o = "string";
					}
					try {
						this._internalType = o, this._outputType = t, this._mimeType = n, r.checkSupport(o), this._worker = e.pipe(new i(o)), e.lock();
					} catch (e) {
						this._worker = new a("error"), this._worker.error(e);
					}
				}
				d.prototype = {
					accumulate: function(e) {
						return u(this, e);
					},
					on: function(e, t) {
						var n = this;
						return e === "data" ? this._worker.on(e, function(e) {
							t.call(n, e.data, e.meta);
						}) : this._worker.on(e, function() {
							r.delay(t, arguments, n);
						}), this;
					},
					resume: function() {
						return r.delay(this._worker.resume, [], this._worker), this;
					},
					pause: function() {
						return this._worker.pause(), this;
					},
					toNodejsStream: function(e) {
						if (r.checkSupport("nodestream"), this._outputType !== "nodebuffer") throw Error(this._outputType + " is not supported by this method");
						return new l(this, { objectMode: this._outputType !== "nodebuffer" }, e);
					}
				}, t.exports = d;
			}, {
				"../base64": 1,
				"../external": 6,
				"../nodejs/NodejsStreamOutputAdapter": 13,
				"../support": 30,
				"../utils": 32,
				"./ConvertWorker": 24,
				"./GenericWorker": 28
			}],
			30: [function(e, t, n) {
				if (n.base64 = !0, n.array = !0, n.string = !0, n.arraybuffer = typeof ArrayBuffer < "u" && typeof Uint8Array < "u", n.nodebuffer = typeof Buffer < "u", n.uint8array = typeof Uint8Array < "u", typeof ArrayBuffer > "u") n.blob = !1;
				else {
					var r = /* @__PURE__ */ new ArrayBuffer(0);
					try {
						n.blob = new Blob([r], { type: "application/zip" }).size === 0;
					} catch {
						try {
							var i = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
							i.append(r), n.blob = i.getBlob("application/zip").size === 0;
						} catch {
							n.blob = !1;
						}
					}
				}
				try {
					n.nodestream = !!e("readable-stream").Readable;
				} catch {
					n.nodestream = !1;
				}
			}, { "readable-stream": 16 }],
			31: [function(e, t, n) {
				for (var r = e("./utils"), i = e("./support"), a = e("./nodejsUtils"), o = e("./stream/GenericWorker"), s = Array(256), c = 0; c < 256; c++) s[c] = 252 <= c ? 6 : 248 <= c ? 5 : 240 <= c ? 4 : 224 <= c ? 3 : 192 <= c ? 2 : 1;
				s[254] = s[254] = 1;
				function l() {
					o.call(this, "utf-8 decode"), this.leftOver = null;
				}
				function u() {
					o.call(this, "utf-8 encode");
				}
				n.utf8encode = function(e) {
					return i.nodebuffer ? a.newBufferFrom(e, "utf-8") : function(e) {
						var t, n, r, a, o, s = e.length, c = 0;
						for (a = 0; a < s; a++) (64512 & (n = e.charCodeAt(a))) == 55296 && a + 1 < s && (64512 & (r = e.charCodeAt(a + 1))) == 56320 && (n = 65536 + (n - 55296 << 10) + (r - 56320), a++), c += n < 128 ? 1 : n < 2048 ? 2 : n < 65536 ? 3 : 4;
						for (t = i.uint8array ? new Uint8Array(c) : Array(c), a = o = 0; o < c; a++) (64512 & (n = e.charCodeAt(a))) == 55296 && a + 1 < s && (64512 & (r = e.charCodeAt(a + 1))) == 56320 && (n = 65536 + (n - 55296 << 10) + (r - 56320), a++), n < 128 ? t[o++] = n : (n < 2048 ? t[o++] = 192 | n >>> 6 : (n < 65536 ? t[o++] = 224 | n >>> 12 : (t[o++] = 240 | n >>> 18, t[o++] = 128 | n >>> 12 & 63), t[o++] = 128 | n >>> 6 & 63), t[o++] = 128 | 63 & n);
						return t;
					}(e);
				}, n.utf8decode = function(e) {
					return i.nodebuffer ? r.transformTo("nodebuffer", e).toString("utf-8") : function(e) {
						var t, n, i, a, o = e.length, c = Array(2 * o);
						for (t = n = 0; t < o;) if ((i = e[t++]) < 128) c[n++] = i;
						else if (4 < (a = s[i])) c[n++] = 65533, t += a - 1;
						else {
							for (i &= a === 2 ? 31 : a === 3 ? 15 : 7; 1 < a && t < o;) i = i << 6 | 63 & e[t++], a--;
							1 < a ? c[n++] = 65533 : i < 65536 ? c[n++] = i : (i -= 65536, c[n++] = 55296 | i >> 10 & 1023, c[n++] = 56320 | 1023 & i);
						}
						return c.length !== n && (c.subarray ? c = c.subarray(0, n) : c.length = n), r.applyFromCharCode(c);
					}(e = r.transformTo(i.uint8array ? "uint8array" : "array", e));
				}, r.inherits(l, o), l.prototype.processChunk = function(e) {
					var t = r.transformTo(i.uint8array ? "uint8array" : "array", e.data);
					if (this.leftOver && this.leftOver.length) {
						if (i.uint8array) {
							var a = t;
							(t = new Uint8Array(a.length + this.leftOver.length)).set(this.leftOver, 0), t.set(a, this.leftOver.length);
						} else t = this.leftOver.concat(t);
						this.leftOver = null;
					}
					var o = function(e, t) {
						var n;
						for ((t ||= e.length) > e.length && (t = e.length), n = t - 1; 0 <= n && (192 & e[n]) == 128;) n--;
						return n < 0 || n === 0 ? t : n + s[e[n]] > t ? n : t;
					}(t), c = t;
					o !== t.length && (i.uint8array ? (c = t.subarray(0, o), this.leftOver = t.subarray(o, t.length)) : (c = t.slice(0, o), this.leftOver = t.slice(o, t.length))), this.push({
						data: n.utf8decode(c),
						meta: e.meta
					});
				}, l.prototype.flush = function() {
					this.leftOver && this.leftOver.length && (this.push({
						data: n.utf8decode(this.leftOver),
						meta: {}
					}), this.leftOver = null);
				}, n.Utf8DecodeWorker = l, r.inherits(u, o), u.prototype.processChunk = function(e) {
					this.push({
						data: n.utf8encode(e.data),
						meta: e.meta
					});
				}, n.Utf8EncodeWorker = u;
			}, {
				"./nodejsUtils": 14,
				"./stream/GenericWorker": 28,
				"./support": 30,
				"./utils": 32
			}],
			32: [function(e, t, n) {
				var r = e("./support"), i = e("./base64"), a = e("./nodejsUtils"), o = e("./external");
				function s(e) {
					return e;
				}
				function c(e, t) {
					for (var n = 0; n < e.length; ++n) t[n] = 255 & e.charCodeAt(n);
					return t;
				}
				e("setimmediate"), n.newBlob = function(e, t) {
					n.checkSupport("blob");
					try {
						return new Blob([e], { type: t });
					} catch {
						try {
							var r = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
							return r.append(e), r.getBlob(t);
						} catch {
							throw Error("Bug : can't construct the Blob.");
						}
					}
				};
				var l = {
					stringifyByChunk: function(e, t, n) {
						var r = [], i = 0, a = e.length;
						if (a <= n) return String.fromCharCode.apply(null, e);
						for (; i < a;) t === "array" || t === "nodebuffer" ? r.push(String.fromCharCode.apply(null, e.slice(i, Math.min(i + n, a)))) : r.push(String.fromCharCode.apply(null, e.subarray(i, Math.min(i + n, a)))), i += n;
						return r.join("");
					},
					stringifyByChar: function(e) {
						for (var t = "", n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
						return t;
					},
					applyCanBeUsed: {
						uint8array: function() {
							try {
								return r.uint8array && String.fromCharCode.apply(null, /* @__PURE__ */ new Uint8Array(1)).length === 1;
							} catch {
								return !1;
							}
						}(),
						nodebuffer: function() {
							try {
								return r.nodebuffer && String.fromCharCode.apply(null, a.allocBuffer(1)).length === 1;
							} catch {
								return !1;
							}
						}()
					}
				};
				function u(e) {
					var t = 65536, r = n.getTypeOf(e), i = !0;
					if (r === "uint8array" ? i = l.applyCanBeUsed.uint8array : r === "nodebuffer" && (i = l.applyCanBeUsed.nodebuffer), i) for (; 1 < t;) try {
						return l.stringifyByChunk(e, r, t);
					} catch {
						t = Math.floor(t / 2);
					}
					return l.stringifyByChar(e);
				}
				function d(e, t) {
					for (var n = 0; n < e.length; n++) t[n] = e[n];
					return t;
				}
				n.applyFromCharCode = u;
				var f = {};
				f.string = {
					string: s,
					array: function(e) {
						return c(e, Array(e.length));
					},
					arraybuffer: function(e) {
						return f.string.uint8array(e).buffer;
					},
					uint8array: function(e) {
						return c(e, new Uint8Array(e.length));
					},
					nodebuffer: function(e) {
						return c(e, a.allocBuffer(e.length));
					}
				}, f.array = {
					string: u,
					array: s,
					arraybuffer: function(e) {
						return new Uint8Array(e).buffer;
					},
					uint8array: function(e) {
						return new Uint8Array(e);
					},
					nodebuffer: function(e) {
						return a.newBufferFrom(e);
					}
				}, f.arraybuffer = {
					string: function(e) {
						return u(new Uint8Array(e));
					},
					array: function(e) {
						return d(new Uint8Array(e), Array(e.byteLength));
					},
					arraybuffer: s,
					uint8array: function(e) {
						return new Uint8Array(e);
					},
					nodebuffer: function(e) {
						return a.newBufferFrom(new Uint8Array(e));
					}
				}, f.uint8array = {
					string: u,
					array: function(e) {
						return d(e, Array(e.length));
					},
					arraybuffer: function(e) {
						return e.buffer;
					},
					uint8array: s,
					nodebuffer: function(e) {
						return a.newBufferFrom(e);
					}
				}, f.nodebuffer = {
					string: u,
					array: function(e) {
						return d(e, Array(e.length));
					},
					arraybuffer: function(e) {
						return f.nodebuffer.uint8array(e).buffer;
					},
					uint8array: function(e) {
						return d(e, new Uint8Array(e.length));
					},
					nodebuffer: s
				}, n.transformTo = function(e, t) {
					return t ||= "", e ? (n.checkSupport(e), f[n.getTypeOf(t)][e](t)) : t;
				}, n.resolve = function(e) {
					for (var t = e.split("/"), n = [], r = 0; r < t.length; r++) {
						var i = t[r];
						i === "." || i === "" && r !== 0 && r !== t.length - 1 || (i === ".." ? n.pop() : n.push(i));
					}
					return n.join("/");
				}, n.getTypeOf = function(e) {
					if (typeof e == "string") return "string";
					var t = Object.prototype.toString.call(e);
					return t === "[object Array]" ? "array" : r.nodebuffer && a.isBuffer(e) ? "nodebuffer" : r.uint8array && t === "[object Uint8Array]" ? "uint8array" : r.arraybuffer && t === "[object ArrayBuffer]" ? "arraybuffer" : void 0;
				}, n.checkSupport = function(e) {
					if (!r[e.toLowerCase()]) throw Error(e + " is not supported by this platform");
				}, n.MAX_VALUE_16BITS = 65535, n.MAX_VALUE_32BITS = -1, n.pretty = function(e) {
					var t, n, r = "";
					for (n = 0; n < (e || "").length; n++) r += "\\x" + ((t = e.charCodeAt(n)) < 16 ? "0" : "") + t.toString(16).toUpperCase();
					return r;
				}, n.delay = function(e, t, n) {
					setImmediate(function() {
						e.apply(n || null, t || []);
					});
				}, n.inherits = function(e, t) {
					function n() {}
					n.prototype = t.prototype, e.prototype = new n();
				}, n.extend = function() {
					var e, t, n = {};
					for (e = 0; e < arguments.length; e++) for (t in arguments[e]) Object.prototype.hasOwnProperty.call(arguments[e], t) && n[t] === void 0 && (n[t] = arguments[e][t]);
					return n;
				}, n.prepareContent = function(e, t, a, s, l) {
					return o.Promise.resolve(t).then(function(t) {
						return r.blob && (t instanceof Blob || ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(t)) !== -1) ? Blob.prototype.arrayBuffer === void 0 ? typeof FileReader < "u" ? new o.Promise(function(e, n) {
							var r = new FileReader();
							r.onload = function(t) {
								e(t.target.result);
							}, r.onerror = function(e) {
								n(e.target.error);
							}, r.readAsArrayBuffer(t);
						}) : o.Promise.reject(/* @__PURE__ */ Error(e + " is a Blob, but we have no way of reading it.")) : t.arrayBuffer() : t;
					}).then(function(t) {
						var u = n.getTypeOf(t);
						return u ? (u === "arraybuffer" ? t = n.transformTo("uint8array", t) : u === "string" && (l ? t = i.decode(t) : a && !0 !== s && (t = function(e) {
							return c(e, r.uint8array ? new Uint8Array(e.length) : Array(e.length));
						}(t))), t) : o.Promise.reject(/* @__PURE__ */ Error("Can't read the data of '" + e + "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"));
					});
				};
			}, {
				"./base64": 1,
				"./external": 6,
				"./nodejsUtils": 14,
				"./support": 30,
				setimmediate: 54
			}],
			33: [function(e, t, n) {
				var r = e("./reader/readerFor"), i = e("./utils"), a = e("./signature"), o = e("./zipEntry"), s = e("./support");
				function c(e) {
					this.files = [], this.loadOptions = e;
				}
				c.prototype = {
					checkSignature: function(e) {
						if (!this.reader.readAndCheckSignature(e)) {
							this.reader.index -= 4;
							var t = this.reader.readString(4);
							throw Error("Corrupted zip or bug: unexpected signature (" + i.pretty(t) + ", expected " + i.pretty(e) + ")");
						}
					},
					isSignature: function(e, t) {
						var n = this.reader.index;
						this.reader.setIndex(e);
						var r = this.reader.readString(4) === t;
						return this.reader.setIndex(n), r;
					},
					readBlockEndOfCentral: function() {
						this.diskNumber = this.reader.readInt(2), this.diskWithCentralDirStart = this.reader.readInt(2), this.centralDirRecordsOnThisDisk = this.reader.readInt(2), this.centralDirRecords = this.reader.readInt(2), this.centralDirSize = this.reader.readInt(4), this.centralDirOffset = this.reader.readInt(4), this.zipCommentLength = this.reader.readInt(2);
						var e = this.reader.readData(this.zipCommentLength), t = s.uint8array ? "uint8array" : "array", n = i.transformTo(t, e);
						this.zipComment = this.loadOptions.decodeFileName(n);
					},
					readBlockZip64EndOfCentral: function() {
						this.zip64EndOfCentralSize = this.reader.readInt(8), this.reader.skip(4), this.diskNumber = this.reader.readInt(4), this.diskWithCentralDirStart = this.reader.readInt(4), this.centralDirRecordsOnThisDisk = this.reader.readInt(8), this.centralDirRecords = this.reader.readInt(8), this.centralDirSize = this.reader.readInt(8), this.centralDirOffset = this.reader.readInt(8), this.zip64ExtensibleData = {};
						for (var e, t, n, r = this.zip64EndOfCentralSize - 44; 0 < r;) e = this.reader.readInt(2), t = this.reader.readInt(4), n = this.reader.readData(t), this.zip64ExtensibleData[e] = {
							id: e,
							length: t,
							value: n
						};
					},
					readBlockZip64EndOfCentralLocator: function() {
						if (this.diskWithZip64CentralDirStart = this.reader.readInt(4), this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8), this.disksCount = this.reader.readInt(4), 1 < this.disksCount) throw Error("Multi-volumes zip are not supported");
					},
					readLocalFiles: function() {
						for (var e = 0, t; e < this.files.length; e++) t = this.files[e], this.reader.setIndex(t.localHeaderOffset), this.checkSignature(a.LOCAL_FILE_HEADER), t.readLocalPart(this.reader), t.handleUTF8(), t.processAttributes();
					},
					readCentralDir: function() {
						var e;
						for (this.reader.setIndex(this.centralDirOffset); this.reader.readAndCheckSignature(a.CENTRAL_FILE_HEADER);) (e = new o({ zip64: this.zip64 }, this.loadOptions)).readCentralPart(this.reader), this.files.push(e);
						if (this.centralDirRecords !== this.files.length && this.centralDirRecords !== 0 && this.files.length === 0) throw Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length);
					},
					readEndOfCentral: function() {
						var e = this.reader.lastIndexOfSignature(a.CENTRAL_DIRECTORY_END);
						if (e < 0) throw this.isSignature(0, a.LOCAL_FILE_HEADER) ? /* @__PURE__ */ Error("Corrupted zip: can't find end of central directory") : /* @__PURE__ */ Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");
						this.reader.setIndex(e);
						var t = e;
						if (this.checkSignature(a.CENTRAL_DIRECTORY_END), this.readBlockEndOfCentral(), this.diskNumber === i.MAX_VALUE_16BITS || this.diskWithCentralDirStart === i.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === i.MAX_VALUE_16BITS || this.centralDirRecords === i.MAX_VALUE_16BITS || this.centralDirSize === i.MAX_VALUE_32BITS || this.centralDirOffset === i.MAX_VALUE_32BITS) {
							if (this.zip64 = !0, (e = this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0) throw Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
							if (this.reader.setIndex(e), this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_LOCATOR), this.readBlockZip64EndOfCentralLocator(), !this.isSignature(this.relativeOffsetEndOfZip64CentralDir, a.ZIP64_CENTRAL_DIRECTORY_END) && (this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(a.ZIP64_CENTRAL_DIRECTORY_END), this.relativeOffsetEndOfZip64CentralDir < 0)) throw Error("Corrupted zip: can't find the ZIP64 end of central directory");
							this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir), this.checkSignature(a.ZIP64_CENTRAL_DIRECTORY_END), this.readBlockZip64EndOfCentral();
						}
						var n = this.centralDirOffset + this.centralDirSize;
						this.zip64 && (n += 20, n += 12 + this.zip64EndOfCentralSize);
						var r = t - n;
						if (0 < r) this.isSignature(t, a.CENTRAL_FILE_HEADER) || (this.reader.zero = r);
						else if (r < 0) throw Error("Corrupted zip: missing " + Math.abs(r) + " bytes.");
					},
					prepareReader: function(e) {
						this.reader = r(e);
					},
					load: function(e) {
						this.prepareReader(e), this.readEndOfCentral(), this.readCentralDir(), this.readLocalFiles();
					}
				}, t.exports = c;
			}, {
				"./reader/readerFor": 22,
				"./signature": 23,
				"./support": 30,
				"./utils": 32,
				"./zipEntry": 34
			}],
			34: [function(e, t, n) {
				var r = e("./reader/readerFor"), i = e("./utils"), a = e("./compressedObject"), o = e("./crc32"), s = e("./utf8"), c = e("./compressions"), l = e("./support");
				function u(e, t) {
					this.options = e, this.loadOptions = t;
				}
				u.prototype = {
					isEncrypted: function() {
						return (1 & this.bitFlag) == 1;
					},
					useUTF8: function() {
						return (2048 & this.bitFlag) == 2048;
					},
					readLocalPart: function(e) {
						var t, n;
						if (e.skip(22), this.fileNameLength = e.readInt(2), n = e.readInt(2), this.fileName = e.readData(this.fileNameLength), e.skip(n), this.compressedSize === -1 || this.uncompressedSize === -1) throw Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");
						if ((t = function(e) {
							for (var t in c) if (Object.prototype.hasOwnProperty.call(c, t) && c[t].magic === e) return c[t];
							return null;
						}(this.compressionMethod)) === null) throw Error("Corrupted zip : compression " + i.pretty(this.compressionMethod) + " unknown (inner file : " + i.transformTo("string", this.fileName) + ")");
						this.decompressed = new a(this.compressedSize, this.uncompressedSize, this.crc32, t, e.readData(this.compressedSize));
					},
					readCentralPart: function(e) {
						this.versionMadeBy = e.readInt(2), e.skip(2), this.bitFlag = e.readInt(2), this.compressionMethod = e.readString(2), this.date = e.readDate(), this.crc32 = e.readInt(4), this.compressedSize = e.readInt(4), this.uncompressedSize = e.readInt(4);
						var t = e.readInt(2);
						if (this.extraFieldsLength = e.readInt(2), this.fileCommentLength = e.readInt(2), this.diskNumberStart = e.readInt(2), this.internalFileAttributes = e.readInt(2), this.externalFileAttributes = e.readInt(4), this.localHeaderOffset = e.readInt(4), this.isEncrypted()) throw Error("Encrypted zip are not supported");
						e.skip(t), this.readExtraFields(e), this.parseZIP64ExtraField(e), this.fileComment = e.readData(this.fileCommentLength);
					},
					processAttributes: function() {
						this.unixPermissions = null, this.dosPermissions = null;
						var e = this.versionMadeBy >> 8;
						this.dir = !!(16 & this.externalFileAttributes), e == 0 && (this.dosPermissions = 63 & this.externalFileAttributes), e == 3 && (this.unixPermissions = this.externalFileAttributes >> 16 & 65535), this.dir || this.fileNameStr.slice(-1) !== "/" || (this.dir = !0);
					},
					parseZIP64ExtraField: function() {
						if (this.extraFields[1]) {
							var e = r(this.extraFields[1].value);
							this.uncompressedSize === i.MAX_VALUE_32BITS && (this.uncompressedSize = e.readInt(8)), this.compressedSize === i.MAX_VALUE_32BITS && (this.compressedSize = e.readInt(8)), this.localHeaderOffset === i.MAX_VALUE_32BITS && (this.localHeaderOffset = e.readInt(8)), this.diskNumberStart === i.MAX_VALUE_32BITS && (this.diskNumberStart = e.readInt(4));
						}
					},
					readExtraFields: function(e) {
						var t, n, r, i = e.index + this.extraFieldsLength;
						for (this.extraFields ||= {}; e.index + 4 < i;) t = e.readInt(2), n = e.readInt(2), r = e.readData(n), this.extraFields[t] = {
							id: t,
							length: n,
							value: r
						};
						e.setIndex(i);
					},
					handleUTF8: function() {
						var e = l.uint8array ? "uint8array" : "array";
						if (this.useUTF8()) this.fileNameStr = s.utf8decode(this.fileName), this.fileCommentStr = s.utf8decode(this.fileComment);
						else {
							var t = this.findExtraFieldUnicodePath();
							if (t !== null) this.fileNameStr = t;
							else {
								var n = i.transformTo(e, this.fileName);
								this.fileNameStr = this.loadOptions.decodeFileName(n);
							}
							var r = this.findExtraFieldUnicodeComment();
							if (r !== null) this.fileCommentStr = r;
							else {
								var a = i.transformTo(e, this.fileComment);
								this.fileCommentStr = this.loadOptions.decodeFileName(a);
							}
						}
					},
					findExtraFieldUnicodePath: function() {
						var e = this.extraFields[28789];
						if (e) {
							var t = r(e.value);
							return t.readInt(1) === 1 && o(this.fileName) === t.readInt(4) ? s.utf8decode(t.readData(e.length - 5)) : null;
						}
						return null;
					},
					findExtraFieldUnicodeComment: function() {
						var e = this.extraFields[25461];
						if (e) {
							var t = r(e.value);
							return t.readInt(1) === 1 && o(this.fileComment) === t.readInt(4) ? s.utf8decode(t.readData(e.length - 5)) : null;
						}
						return null;
					}
				}, t.exports = u;
			}, {
				"./compressedObject": 2,
				"./compressions": 3,
				"./crc32": 4,
				"./reader/readerFor": 22,
				"./support": 30,
				"./utf8": 31,
				"./utils": 32
			}],
			35: [function(e, t, n) {
				function r(e, t, n) {
					this.name = e, this.dir = n.dir, this.date = n.date, this.comment = n.comment, this.unixPermissions = n.unixPermissions, this.dosPermissions = n.dosPermissions, this._data = t, this._dataBinary = n.binary, this.options = {
						compression: n.compression,
						compressionOptions: n.compressionOptions
					};
				}
				var i = e("./stream/StreamHelper"), a = e("./stream/DataWorker"), o = e("./utf8"), s = e("./compressedObject"), c = e("./stream/GenericWorker");
				r.prototype = {
					internalStream: function(e) {
						var t = null, n = "string";
						try {
							if (!e) throw Error("No output type specified.");
							var r = (n = e.toLowerCase()) === "string" || n === "text";
							n !== "binarystring" && n !== "text" || (n = "string"), t = this._decompressWorker();
							var a = !this._dataBinary;
							a && !r && (t = t.pipe(new o.Utf8EncodeWorker())), !a && r && (t = t.pipe(new o.Utf8DecodeWorker()));
						} catch (e) {
							(t = new c("error")).error(e);
						}
						return new i(t, n, "");
					},
					async: function(e, t) {
						return this.internalStream(e).accumulate(t);
					},
					nodeStream: function(e, t) {
						return this.internalStream(e || "nodebuffer").toNodejsStream(t);
					},
					_compressWorker: function(e, t) {
						if (this._data instanceof s && this._data.compression.magic === e.magic) return this._data.getCompressedWorker();
						var n = this._decompressWorker();
						return this._dataBinary || (n = n.pipe(new o.Utf8EncodeWorker())), s.createWorkerFrom(n, e, t);
					},
					_decompressWorker: function() {
						return this._data instanceof s ? this._data.getContentWorker() : this._data instanceof c ? this._data : new a(this._data);
					}
				};
				for (var l = [
					"asText",
					"asBinary",
					"asNodeBuffer",
					"asUint8Array",
					"asArrayBuffer"
				], u = function() {
					throw Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
				}, d = 0; d < l.length; d++) r.prototype[l[d]] = u;
				t.exports = r;
			}, {
				"./compressedObject": 2,
				"./stream/DataWorker": 27,
				"./stream/GenericWorker": 28,
				"./stream/StreamHelper": 29,
				"./utf8": 31
			}],
			36: [function(e, t, n) {
				(function(e) {
					var n, r, i = e.MutationObserver || e.WebKitMutationObserver;
					if (i) {
						var a = 0, o = new i(u), s = e.document.createTextNode("");
						o.observe(s, { characterData: !0 }), n = function() {
							s.data = a = ++a % 2;
						};
					} else if (e.setImmediate || e.MessageChannel === void 0) n = "document" in e && "onreadystatechange" in e.document.createElement("script") ? function() {
						var t = e.document.createElement("script");
						t.onreadystatechange = function() {
							u(), t.onreadystatechange = null, t.parentNode.removeChild(t), t = null;
						}, e.document.documentElement.appendChild(t);
					} : function() {
						setTimeout(u, 0);
					};
					else {
						var c = new e.MessageChannel();
						c.port1.onmessage = u, n = function() {
							c.port2.postMessage(0);
						};
					}
					var l = [];
					function u() {
						var e, t;
						r = !0;
						for (var n = l.length; n;) {
							for (t = l, l = [], e = -1; ++e < n;) t[e]();
							n = l.length;
						}
						r = !1;
					}
					t.exports = function(e) {
						l.push(e) !== 1 || r || n();
					};
				}).call(this, typeof global < "u" ? global : typeof self < "u" ? self : typeof window < "u" ? window : {});
			}, {}],
			37: [function(e, t, n) {
				var r = e("immediate");
				function i() {}
				var a = {}, o = ["REJECTED"], s = ["FULFILLED"], c = ["PENDING"];
				function l(e) {
					if (typeof e != "function") throw TypeError("resolver must be a function");
					this.state = c, this.queue = [], this.outcome = void 0, e !== i && p(this, e);
				}
				function u(e, t, n) {
					this.promise = e, typeof t == "function" && (this.onFulfilled = t, this.callFulfilled = this.otherCallFulfilled), typeof n == "function" && (this.onRejected = n, this.callRejected = this.otherCallRejected);
				}
				function d(e, t, n) {
					r(function() {
						var r;
						try {
							r = t(n);
						} catch (t) {
							return a.reject(e, t);
						}
						r === e ? a.reject(e, /* @__PURE__ */ TypeError("Cannot resolve promise with itself")) : a.resolve(e, r);
					});
				}
				function f(e) {
					var t = e && e.then;
					if (e && (typeof e == "object" || typeof e == "function") && typeof t == "function") return function() {
						t.apply(e, arguments);
					};
				}
				function p(e, t) {
					var n = !1;
					function r(t) {
						n || (n = !0, a.reject(e, t));
					}
					function i(t) {
						n || (n = !0, a.resolve(e, t));
					}
					var o = m(function() {
						t(i, r);
					});
					o.status === "error" && r(o.value);
				}
				function m(e, t) {
					var n = {};
					try {
						n.value = e(t), n.status = "success";
					} catch (e) {
						n.status = "error", n.value = e;
					}
					return n;
				}
				(t.exports = l).prototype.finally = function(e) {
					if (typeof e != "function") return this;
					var t = this.constructor;
					return this.then(function(n) {
						return t.resolve(e()).then(function() {
							return n;
						});
					}, function(n) {
						return t.resolve(e()).then(function() {
							throw n;
						});
					});
				}, l.prototype.catch = function(e) {
					return this.then(null, e);
				}, l.prototype.then = function(e, t) {
					if (typeof e != "function" && this.state === s || typeof t != "function" && this.state === o) return this;
					var n = new this.constructor(i);
					return this.state === c ? this.queue.push(new u(n, e, t)) : d(n, this.state === s ? e : t, this.outcome), n;
				}, u.prototype.callFulfilled = function(e) {
					a.resolve(this.promise, e);
				}, u.prototype.otherCallFulfilled = function(e) {
					d(this.promise, this.onFulfilled, e);
				}, u.prototype.callRejected = function(e) {
					a.reject(this.promise, e);
				}, u.prototype.otherCallRejected = function(e) {
					d(this.promise, this.onRejected, e);
				}, a.resolve = function(e, t) {
					var n = m(f, t);
					if (n.status === "error") return a.reject(e, n.value);
					var r = n.value;
					if (r) p(e, r);
					else {
						e.state = s, e.outcome = t;
						for (var i = -1, o = e.queue.length; ++i < o;) e.queue[i].callFulfilled(t);
					}
					return e;
				}, a.reject = function(e, t) {
					e.state = o, e.outcome = t;
					for (var n = -1, r = e.queue.length; ++n < r;) e.queue[n].callRejected(t);
					return e;
				}, l.resolve = function(e) {
					return e instanceof this ? e : a.resolve(new this(i), e);
				}, l.reject = function(e) {
					var t = new this(i);
					return a.reject(t, e);
				}, l.all = function(e) {
					var t = this;
					if (Object.prototype.toString.call(e) !== "[object Array]") return this.reject(/* @__PURE__ */ TypeError("must be an array"));
					var n = e.length, r = !1;
					if (!n) return this.resolve([]);
					for (var o = Array(n), s = 0, c = -1, l = new this(i); ++c < n;) u(e[c], c);
					return l;
					function u(e, i) {
						t.resolve(e).then(function(e) {
							o[i] = e, ++s !== n || r || (r = !0, a.resolve(l, o));
						}, function(e) {
							r || (r = !0, a.reject(l, e));
						});
					}
				}, l.race = function(e) {
					var t = this;
					if (Object.prototype.toString.call(e) !== "[object Array]") return this.reject(/* @__PURE__ */ TypeError("must be an array"));
					var n = e.length, r = !1;
					if (!n) return this.resolve([]);
					for (var o = -1, s = new this(i); ++o < n;) c = e[o], t.resolve(c).then(function(e) {
						r || (r = !0, a.resolve(s, e));
					}, function(e) {
						r || (r = !0, a.reject(s, e));
					});
					var c;
					return s;
				};
			}, { immediate: 36 }],
			38: [function(e, t, n) {
				var r = {};
				(0, e("./lib/utils/common").assign)(r, e("./lib/deflate"), e("./lib/inflate"), e("./lib/zlib/constants")), t.exports = r;
			}, {
				"./lib/deflate": 39,
				"./lib/inflate": 40,
				"./lib/utils/common": 41,
				"./lib/zlib/constants": 44
			}],
			39: [function(e, t, n) {
				var r = e("./zlib/deflate"), i = e("./utils/common"), a = e("./utils/strings"), o = e("./zlib/messages"), s = e("./zlib/zstream"), c = Object.prototype.toString, l = 0, u = -1, d = 0, f = 8;
				function p(e) {
					if (!(this instanceof p)) return new p(e);
					this.options = i.assign({
						level: u,
						method: f,
						chunkSize: 16384,
						windowBits: 15,
						memLevel: 8,
						strategy: d,
						to: ""
					}, e || {});
					var t = this.options;
					t.raw && 0 < t.windowBits ? t.windowBits = -t.windowBits : t.gzip && 0 < t.windowBits && t.windowBits < 16 && (t.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new s(), this.strm.avail_out = 0;
					var n = r.deflateInit2(this.strm, t.level, t.method, t.windowBits, t.memLevel, t.strategy);
					if (n !== l) throw Error(o[n]);
					if (t.header && r.deflateSetHeader(this.strm, t.header), t.dictionary) {
						var m = typeof t.dictionary == "string" ? a.string2buf(t.dictionary) : c.call(t.dictionary) === "[object ArrayBuffer]" ? new Uint8Array(t.dictionary) : t.dictionary;
						if ((n = r.deflateSetDictionary(this.strm, m)) !== l) throw Error(o[n]);
						this._dict_set = !0;
					}
				}
				function m(e, t) {
					var n = new p(t);
					if (n.push(e, !0), n.err) throw n.msg || o[n.err];
					return n.result;
				}
				p.prototype.push = function(e, t) {
					var n, o, s = this.strm, u = this.options.chunkSize;
					if (this.ended) return !1;
					o = t === ~~t ? t : !0 === t ? 4 : 0, s.input = typeof e == "string" ? a.string2buf(e) : c.call(e) === "[object ArrayBuffer]" ? new Uint8Array(e) : e, s.next_in = 0, s.avail_in = s.input.length;
					do {
						if (s.avail_out === 0 && (s.output = new i.Buf8(u), s.next_out = 0, s.avail_out = u), (n = r.deflate(s, o)) !== 1 && n !== l) return this.onEnd(n), !(this.ended = !0);
						s.avail_out !== 0 && (s.avail_in !== 0 || o !== 4 && o !== 2) || (this.options.to === "string" ? this.onData(a.buf2binstring(i.shrinkBuf(s.output, s.next_out))) : this.onData(i.shrinkBuf(s.output, s.next_out)));
					} while ((0 < s.avail_in || s.avail_out === 0) && n !== 1);
					return o === 4 ? (n = r.deflateEnd(this.strm), this.onEnd(n), this.ended = !0, n === l) : o !== 2 || (this.onEnd(l), !(s.avail_out = 0));
				}, p.prototype.onData = function(e) {
					this.chunks.push(e);
				}, p.prototype.onEnd = function(e) {
					e === l && (this.result = this.options.to === "string" ? this.chunks.join("") : i.flattenChunks(this.chunks)), this.chunks = [], this.err = e, this.msg = this.strm.msg;
				}, n.Deflate = p, n.deflate = m, n.deflateRaw = function(e, t) {
					return (t ||= {}).raw = !0, m(e, t);
				}, n.gzip = function(e, t) {
					return (t ||= {}).gzip = !0, m(e, t);
				};
			}, {
				"./utils/common": 41,
				"./utils/strings": 42,
				"./zlib/deflate": 46,
				"./zlib/messages": 51,
				"./zlib/zstream": 53
			}],
			40: [function(e, t, n) {
				var r = e("./zlib/inflate"), i = e("./utils/common"), a = e("./utils/strings"), o = e("./zlib/constants"), s = e("./zlib/messages"), c = e("./zlib/zstream"), l = e("./zlib/gzheader"), u = Object.prototype.toString;
				function d(e) {
					if (!(this instanceof d)) return new d(e);
					this.options = i.assign({
						chunkSize: 16384,
						windowBits: 0,
						to: ""
					}, e || {});
					var t = this.options;
					t.raw && 0 <= t.windowBits && t.windowBits < 16 && (t.windowBits = -t.windowBits, t.windowBits === 0 && (t.windowBits = -15)), !(0 <= t.windowBits && t.windowBits < 16) || e && e.windowBits || (t.windowBits += 32), 15 < t.windowBits && t.windowBits < 48 && !(15 & t.windowBits) && (t.windowBits |= 15), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new c(), this.strm.avail_out = 0;
					var n = r.inflateInit2(this.strm, t.windowBits);
					if (n !== o.Z_OK) throw Error(s[n]);
					this.header = new l(), r.inflateGetHeader(this.strm, this.header);
				}
				function f(e, t) {
					var n = new d(t);
					if (n.push(e, !0), n.err) throw n.msg || s[n.err];
					return n.result;
				}
				d.prototype.push = function(e, t) {
					var n, s, c, l, d, f, p = this.strm, m = this.options.chunkSize, h = this.options.dictionary, g = !1;
					if (this.ended) return !1;
					s = t === ~~t ? t : !0 === t ? o.Z_FINISH : o.Z_NO_FLUSH, p.input = typeof e == "string" ? a.binstring2buf(e) : u.call(e) === "[object ArrayBuffer]" ? new Uint8Array(e) : e, p.next_in = 0, p.avail_in = p.input.length;
					do {
						if (p.avail_out === 0 && (p.output = new i.Buf8(m), p.next_out = 0, p.avail_out = m), (n = r.inflate(p, o.Z_NO_FLUSH)) === o.Z_NEED_DICT && h && (f = typeof h == "string" ? a.string2buf(h) : u.call(h) === "[object ArrayBuffer]" ? new Uint8Array(h) : h, n = r.inflateSetDictionary(this.strm, f)), n === o.Z_BUF_ERROR && !0 === g && (n = o.Z_OK, g = !1), n !== o.Z_STREAM_END && n !== o.Z_OK) return this.onEnd(n), !(this.ended = !0);
						p.next_out && (p.avail_out !== 0 && n !== o.Z_STREAM_END && (p.avail_in !== 0 || s !== o.Z_FINISH && s !== o.Z_SYNC_FLUSH) || (this.options.to === "string" ? (c = a.utf8border(p.output, p.next_out), l = p.next_out - c, d = a.buf2string(p.output, c), p.next_out = l, p.avail_out = m - l, l && i.arraySet(p.output, p.output, c, l, 0), this.onData(d)) : this.onData(i.shrinkBuf(p.output, p.next_out)))), p.avail_in === 0 && p.avail_out === 0 && (g = !0);
					} while ((0 < p.avail_in || p.avail_out === 0) && n !== o.Z_STREAM_END);
					return n === o.Z_STREAM_END && (s = o.Z_FINISH), s === o.Z_FINISH ? (n = r.inflateEnd(this.strm), this.onEnd(n), this.ended = !0, n === o.Z_OK) : s !== o.Z_SYNC_FLUSH || (this.onEnd(o.Z_OK), !(p.avail_out = 0));
				}, d.prototype.onData = function(e) {
					this.chunks.push(e);
				}, d.prototype.onEnd = function(e) {
					e === o.Z_OK && (this.result = this.options.to === "string" ? this.chunks.join("") : i.flattenChunks(this.chunks)), this.chunks = [], this.err = e, this.msg = this.strm.msg;
				}, n.Inflate = d, n.inflate = f, n.inflateRaw = function(e, t) {
					return (t ||= {}).raw = !0, f(e, t);
				}, n.ungzip = f;
			}, {
				"./utils/common": 41,
				"./utils/strings": 42,
				"./zlib/constants": 44,
				"./zlib/gzheader": 47,
				"./zlib/inflate": 49,
				"./zlib/messages": 51,
				"./zlib/zstream": 53
			}],
			41: [function(e, t, n) {
				var r = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Int32Array < "u";
				n.assign = function(e) {
					for (var t = Array.prototype.slice.call(arguments, 1); t.length;) {
						var n = t.shift();
						if (n) {
							if (typeof n != "object") throw TypeError(n + "must be non-object");
							for (var r in n) n.hasOwnProperty(r) && (e[r] = n[r]);
						}
					}
					return e;
				}, n.shrinkBuf = function(e, t) {
					return e.length === t ? e : e.subarray ? e.subarray(0, t) : (e.length = t, e);
				};
				var i = {
					arraySet: function(e, t, n, r, i) {
						if (t.subarray && e.subarray) e.set(t.subarray(n, n + r), i);
						else for (var a = 0; a < r; a++) e[i + a] = t[n + a];
					},
					flattenChunks: function(e) {
						for (var t = r = 0, n = e.length, r, i, a, o; t < n; t++) r += e[t].length;
						for (o = new Uint8Array(r), t = i = 0, n = e.length; t < n; t++) a = e[t], o.set(a, i), i += a.length;
						return o;
					}
				}, a = {
					arraySet: function(e, t, n, r, i) {
						for (var a = 0; a < r; a++) e[i + a] = t[n + a];
					},
					flattenChunks: function(e) {
						return [].concat.apply([], e);
					}
				};
				n.setTyped = function(e) {
					e ? (n.Buf8 = Uint8Array, n.Buf16 = Uint16Array, n.Buf32 = Int32Array, n.assign(n, i)) : (n.Buf8 = Array, n.Buf16 = Array, n.Buf32 = Array, n.assign(n, a));
				}, n.setTyped(r);
			}, {}],
			42: [function(e, t, n) {
				var r = e("./common"), i = !0, a = !0;
				try {
					String.fromCharCode.apply(null, [0]);
				} catch {
					i = !1;
				}
				try {
					String.fromCharCode.apply(null, /* @__PURE__ */ new Uint8Array(1));
				} catch {
					a = !1;
				}
				for (var o = new r.Buf8(256), s = 0; s < 256; s++) o[s] = 252 <= s ? 6 : 248 <= s ? 5 : 240 <= s ? 4 : 224 <= s ? 3 : 192 <= s ? 2 : 1;
				function c(e, t) {
					if (t < 65537 && (e.subarray && a || !e.subarray && i)) return String.fromCharCode.apply(null, r.shrinkBuf(e, t));
					for (var n = "", o = 0; o < t; o++) n += String.fromCharCode(e[o]);
					return n;
				}
				o[254] = o[254] = 1, n.string2buf = function(e) {
					var t, n, i, a, o, s = e.length, c = 0;
					for (a = 0; a < s; a++) (64512 & (n = e.charCodeAt(a))) == 55296 && a + 1 < s && (64512 & (i = e.charCodeAt(a + 1))) == 56320 && (n = 65536 + (n - 55296 << 10) + (i - 56320), a++), c += n < 128 ? 1 : n < 2048 ? 2 : n < 65536 ? 3 : 4;
					for (t = new r.Buf8(c), a = o = 0; o < c; a++) (64512 & (n = e.charCodeAt(a))) == 55296 && a + 1 < s && (64512 & (i = e.charCodeAt(a + 1))) == 56320 && (n = 65536 + (n - 55296 << 10) + (i - 56320), a++), n < 128 ? t[o++] = n : (n < 2048 ? t[o++] = 192 | n >>> 6 : (n < 65536 ? t[o++] = 224 | n >>> 12 : (t[o++] = 240 | n >>> 18, t[o++] = 128 | n >>> 12 & 63), t[o++] = 128 | n >>> 6 & 63), t[o++] = 128 | 63 & n);
					return t;
				}, n.buf2binstring = function(e) {
					return c(e, e.length);
				}, n.binstring2buf = function(e) {
					for (var t = new r.Buf8(e.length), n = 0, i = t.length; n < i; n++) t[n] = e.charCodeAt(n);
					return t;
				}, n.buf2string = function(e, t) {
					var n, r, i, a, s = t || e.length, l = Array(2 * s);
					for (n = r = 0; n < s;) if ((i = e[n++]) < 128) l[r++] = i;
					else if (4 < (a = o[i])) l[r++] = 65533, n += a - 1;
					else {
						for (i &= a === 2 ? 31 : a === 3 ? 15 : 7; 1 < a && n < s;) i = i << 6 | 63 & e[n++], a--;
						1 < a ? l[r++] = 65533 : i < 65536 ? l[r++] = i : (i -= 65536, l[r++] = 55296 | i >> 10 & 1023, l[r++] = 56320 | 1023 & i);
					}
					return c(l, r);
				}, n.utf8border = function(e, t) {
					var n;
					for ((t ||= e.length) > e.length && (t = e.length), n = t - 1; 0 <= n && (192 & e[n]) == 128;) n--;
					return n < 0 || n === 0 ? t : n + o[e[n]] > t ? n : t;
				};
			}, { "./common": 41 }],
			43: [function(e, t, n) {
				t.exports = function(e, t, n, r) {
					for (var i = 65535 & e, a = e >>> 16 & 65535, o = 0; n !== 0;) {
						for (n -= o = 2e3 < n ? 2e3 : n; a = a + (i = i + t[r++] | 0) | 0, --o;);
						i %= 65521, a %= 65521;
					}
					return i | a << 16;
				};
			}, {}],
			44: [function(e, t, n) {
				t.exports = {
					Z_NO_FLUSH: 0,
					Z_PARTIAL_FLUSH: 1,
					Z_SYNC_FLUSH: 2,
					Z_FULL_FLUSH: 3,
					Z_FINISH: 4,
					Z_BLOCK: 5,
					Z_TREES: 6,
					Z_OK: 0,
					Z_STREAM_END: 1,
					Z_NEED_DICT: 2,
					Z_ERRNO: -1,
					Z_STREAM_ERROR: -2,
					Z_DATA_ERROR: -3,
					Z_BUF_ERROR: -5,
					Z_NO_COMPRESSION: 0,
					Z_BEST_SPEED: 1,
					Z_BEST_COMPRESSION: 9,
					Z_DEFAULT_COMPRESSION: -1,
					Z_FILTERED: 1,
					Z_HUFFMAN_ONLY: 2,
					Z_RLE: 3,
					Z_FIXED: 4,
					Z_DEFAULT_STRATEGY: 0,
					Z_BINARY: 0,
					Z_TEXT: 1,
					Z_UNKNOWN: 2,
					Z_DEFLATED: 8
				};
			}, {}],
			45: [function(e, t, n) {
				var r = function() {
					for (var e, t = [], n = 0; n < 256; n++) {
						e = n;
						for (var r = 0; r < 8; r++) e = 1 & e ? 3988292384 ^ e >>> 1 : e >>> 1;
						t[n] = e;
					}
					return t;
				}();
				t.exports = function(e, t, n, i) {
					var a = r, o = i + n;
					e ^= -1;
					for (var s = i; s < o; s++) e = e >>> 8 ^ a[255 & (e ^ t[s])];
					return -1 ^ e;
				};
			}, {}],
			46: [function(e, t, n) {
				var r, i = e("../utils/common"), a = e("./trees"), o = e("./adler32"), s = e("./crc32"), c = e("./messages"), l = 0, u = 4, d = 0, f = -2, p = -1, m = 4, h = 2, g = 8, _ = 9, v = 286, y = 30, b = 19, x = 2 * v + 1, S = 15, C = 3, w = 258, T = w + C + 1, E = 42, D = 113, O = 1, k = 2, A = 3, j = 4;
				function M(e, t) {
					return e.msg = c[t], t;
				}
				function N(e) {
					return (e << 1) - (4 < e ? 9 : 0);
				}
				function P(e) {
					for (var t = e.length; 0 <= --t;) e[t] = 0;
				}
				function F(e) {
					var t = e.state, n = t.pending;
					n > e.avail_out && (n = e.avail_out), n !== 0 && (i.arraySet(e.output, t.pending_buf, t.pending_out, n, e.next_out), e.next_out += n, t.pending_out += n, e.total_out += n, e.avail_out -= n, t.pending -= n, t.pending === 0 && (t.pending_out = 0));
				}
				function I(e, t) {
					a._tr_flush_block(e, 0 <= e.block_start ? e.block_start : -1, e.strstart - e.block_start, t), e.block_start = e.strstart, F(e.strm);
				}
				function L(e, t) {
					e.pending_buf[e.pending++] = t;
				}
				function R(e, t) {
					e.pending_buf[e.pending++] = t >>> 8 & 255, e.pending_buf[e.pending++] = 255 & t;
				}
				function z(e, t) {
					var n, r, i = e.max_chain_length, a = e.strstart, o = e.prev_length, s = e.nice_match, c = e.strstart > e.w_size - T ? e.strstart - (e.w_size - T) : 0, l = e.window, u = e.w_mask, d = e.prev, f = e.strstart + w, p = l[a + o - 1], m = l[a + o];
					e.prev_length >= e.good_match && (i >>= 2), s > e.lookahead && (s = e.lookahead);
					do
						if (l[(n = t) + o] === m && l[n + o - 1] === p && l[n] === l[a] && l[++n] === l[a + 1]) {
							a += 2, n++;
							do							;
while (l[++a] === l[++n] && l[++a] === l[++n] && l[++a] === l[++n] && l[++a] === l[++n] && l[++a] === l[++n] && l[++a] === l[++n] && l[++a] === l[++n] && l[++a] === l[++n] && a < f);
							if (r = w - (f - a), a = f - w, o < r) {
								if (e.match_start = t, s <= (o = r)) break;
								p = l[a + o - 1], m = l[a + o];
							}
						}
					while ((t = d[t & u]) > c && --i != 0);
					return o <= e.lookahead ? o : e.lookahead;
				}
				function B(e) {
					var t, n, r, a, c, l, u, d, f, p, m = e.w_size;
					do {
						if (a = e.window_size - e.lookahead - e.strstart, e.strstart >= m + (m - T)) {
							for (i.arraySet(e.window, e.window, m, m, 0), e.match_start -= m, e.strstart -= m, e.block_start -= m, t = n = e.hash_size; r = e.head[--t], e.head[t] = m <= r ? r - m : 0, --n;);
							for (t = n = m; r = e.prev[--t], e.prev[t] = m <= r ? r - m : 0, --n;);
							a += m;
						}
						if (e.strm.avail_in === 0) break;
						if (l = e.strm, u = e.window, d = e.strstart + e.lookahead, f = a, p = void 0, p = l.avail_in, f < p && (p = f), n = p === 0 ? 0 : (l.avail_in -= p, i.arraySet(u, l.input, l.next_in, p, d), l.state.wrap === 1 ? l.adler = o(l.adler, u, p, d) : l.state.wrap === 2 && (l.adler = s(l.adler, u, p, d)), l.next_in += p, l.total_in += p, p), e.lookahead += n, e.lookahead + e.insert >= C) for (c = e.strstart - e.insert, e.ins_h = e.window[c], e.ins_h = (e.ins_h << e.hash_shift ^ e.window[c + 1]) & e.hash_mask; e.insert && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[c + C - 1]) & e.hash_mask, e.prev[c & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = c, c++, e.insert--, !(e.lookahead + e.insert < C)););
					} while (e.lookahead < T && e.strm.avail_in !== 0);
				}
				function V(e, t) {
					for (var n, r;;) {
						if (e.lookahead < T) {
							if (B(e), e.lookahead < T && t === l) return O;
							if (e.lookahead === 0) break;
						}
						if (n = 0, e.lookahead >= C && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + C - 1]) & e.hash_mask, n = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), n !== 0 && e.strstart - n <= e.w_size - T && (e.match_length = z(e, n)), e.match_length >= C) {
							if (r = a._tr_tally(e, e.strstart - e.match_start, e.match_length - C), e.lookahead -= e.match_length, e.match_length <= e.max_lazy_match && e.lookahead >= C) {
								for (e.match_length--; e.strstart++, e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + C - 1]) & e.hash_mask, n = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart, --e.match_length != 0;);
								e.strstart++;
							} else e.strstart += e.match_length, e.match_length = 0, e.ins_h = e.window[e.strstart], e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + 1]) & e.hash_mask;
						} else r = a._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++;
						if (r && (I(e, !1), e.strm.avail_out === 0)) return O;
					}
					return e.insert = e.strstart < C - 1 ? e.strstart : C - 1, t === u ? (I(e, !0), e.strm.avail_out === 0 ? A : j) : e.last_lit && (I(e, !1), e.strm.avail_out === 0) ? O : k;
				}
				function H(e, t) {
					for (var n, r, i;;) {
						if (e.lookahead < T) {
							if (B(e), e.lookahead < T && t === l) return O;
							if (e.lookahead === 0) break;
						}
						if (n = 0, e.lookahead >= C && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + C - 1]) & e.hash_mask, n = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), e.prev_length = e.match_length, e.prev_match = e.match_start, e.match_length = C - 1, n !== 0 && e.prev_length < e.max_lazy_match && e.strstart - n <= e.w_size - T && (e.match_length = z(e, n), e.match_length <= 5 && (e.strategy === 1 || e.match_length === C && 4096 < e.strstart - e.match_start) && (e.match_length = C - 1)), e.prev_length >= C && e.match_length <= e.prev_length) {
							for (i = e.strstart + e.lookahead - C, r = a._tr_tally(e, e.strstart - 1 - e.prev_match, e.prev_length - C), e.lookahead -= e.prev_length - 1, e.prev_length -= 2; ++e.strstart <= i && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + C - 1]) & e.hash_mask, n = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), --e.prev_length != 0;);
							if (e.match_available = 0, e.match_length = C - 1, e.strstart++, r && (I(e, !1), e.strm.avail_out === 0)) return O;
						} else if (e.match_available) {
							if ((r = a._tr_tally(e, 0, e.window[e.strstart - 1])) && I(e, !1), e.strstart++, e.lookahead--, e.strm.avail_out === 0) return O;
						} else e.match_available = 1, e.strstart++, e.lookahead--;
					}
					return e.match_available &&= (r = a._tr_tally(e, 0, e.window[e.strstart - 1]), 0), e.insert = e.strstart < C - 1 ? e.strstart : C - 1, t === u ? (I(e, !0), e.strm.avail_out === 0 ? A : j) : e.last_lit && (I(e, !1), e.strm.avail_out === 0) ? O : k;
				}
				function U(e, t, n, r, i) {
					this.good_length = e, this.max_lazy = t, this.nice_length = n, this.max_chain = r, this.func = i;
				}
				function W() {
					this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = g, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new i.Buf16(2 * x), this.dyn_dtree = new i.Buf16(2 * (2 * y + 1)), this.bl_tree = new i.Buf16(2 * (2 * b + 1)), P(this.dyn_ltree), P(this.dyn_dtree), P(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new i.Buf16(S + 1), this.heap = new i.Buf16(2 * v + 1), P(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new i.Buf16(2 * v + 1), P(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
				}
				function G(e) {
					var t;
					return e && e.state ? (e.total_in = e.total_out = 0, e.data_type = h, (t = e.state).pending = 0, t.pending_out = 0, t.wrap < 0 && (t.wrap = -t.wrap), t.status = t.wrap ? E : D, e.adler = t.wrap === 2 ? 0 : 1, t.last_flush = l, a._tr_init(t), d) : M(e, f);
				}
				function K(e) {
					var t = G(e);
					return t === d && function(e) {
						e.window_size = 2 * e.w_size, P(e.head), e.max_lazy_match = r[e.level].max_lazy, e.good_match = r[e.level].good_length, e.nice_match = r[e.level].nice_length, e.max_chain_length = r[e.level].max_chain, e.strstart = 0, e.block_start = 0, e.lookahead = 0, e.insert = 0, e.match_length = e.prev_length = C - 1, e.match_available = 0, e.ins_h = 0;
					}(e.state), t;
				}
				function q(e, t, n, r, a, o) {
					if (!e) return f;
					var s = 1;
					if (t === p && (t = 6), r < 0 ? (s = 0, r = -r) : 15 < r && (s = 2, r -= 16), a < 1 || _ < a || n !== g || r < 8 || 15 < r || t < 0 || 9 < t || o < 0 || m < o) return M(e, f);
					r === 8 && (r = 9);
					var c = new W();
					return (e.state = c).strm = e, c.wrap = s, c.gzhead = null, c.w_bits = r, c.w_size = 1 << c.w_bits, c.w_mask = c.w_size - 1, c.hash_bits = a + 7, c.hash_size = 1 << c.hash_bits, c.hash_mask = c.hash_size - 1, c.hash_shift = ~~((c.hash_bits + C - 1) / C), c.window = new i.Buf8(2 * c.w_size), c.head = new i.Buf16(c.hash_size), c.prev = new i.Buf16(c.w_size), c.lit_bufsize = 1 << a + 6, c.pending_buf_size = 4 * c.lit_bufsize, c.pending_buf = new i.Buf8(c.pending_buf_size), c.d_buf = 1 * c.lit_bufsize, c.l_buf = 3 * c.lit_bufsize, c.level = t, c.strategy = o, c.method = n, K(e);
				}
				r = [
					new U(0, 0, 0, 0, function(e, t) {
						var n = 65535;
						for (n > e.pending_buf_size - 5 && (n = e.pending_buf_size - 5);;) {
							if (e.lookahead <= 1) {
								if (B(e), e.lookahead === 0 && t === l) return O;
								if (e.lookahead === 0) break;
							}
							e.strstart += e.lookahead, e.lookahead = 0;
							var r = e.block_start + n;
							if ((e.strstart === 0 || e.strstart >= r) && (e.lookahead = e.strstart - r, e.strstart = r, I(e, !1), e.strm.avail_out === 0) || e.strstart - e.block_start >= e.w_size - T && (I(e, !1), e.strm.avail_out === 0)) return O;
						}
						return e.insert = 0, t === u ? (I(e, !0), e.strm.avail_out === 0 ? A : j) : (e.strstart > e.block_start && (I(e, !1), e.strm.avail_out), O);
					}),
					new U(4, 4, 8, 4, V),
					new U(4, 5, 16, 8, V),
					new U(4, 6, 32, 32, V),
					new U(4, 4, 16, 16, H),
					new U(8, 16, 32, 32, H),
					new U(8, 16, 128, 128, H),
					new U(8, 32, 128, 256, H),
					new U(32, 128, 258, 1024, H),
					new U(32, 258, 258, 4096, H)
				], n.deflateInit = function(e, t) {
					return q(e, t, g, 15, 8, 0);
				}, n.deflateInit2 = q, n.deflateReset = K, n.deflateResetKeep = G, n.deflateSetHeader = function(e, t) {
					return e && e.state && e.state.wrap === 2 ? (e.state.gzhead = t, d) : f;
				}, n.deflate = function(e, t) {
					var n, i, o, c;
					if (!e || !e.state || 5 < t || t < 0) return e ? M(e, f) : f;
					if (i = e.state, !e.output || !e.input && e.avail_in !== 0 || i.status === 666 && t !== u) return M(e, e.avail_out === 0 ? -5 : f);
					if (i.strm = e, n = i.last_flush, i.last_flush = t, i.status === E) {
						if (i.wrap === 2) e.adler = 0, L(i, 31), L(i, 139), L(i, 8), i.gzhead ? (L(i, +!!i.gzhead.text + (i.gzhead.hcrc ? 2 : 0) + (i.gzhead.extra ? 4 : 0) + (i.gzhead.name ? 8 : 0) + (i.gzhead.comment ? 16 : 0)), L(i, 255 & i.gzhead.time), L(i, i.gzhead.time >> 8 & 255), L(i, i.gzhead.time >> 16 & 255), L(i, i.gzhead.time >> 24 & 255), L(i, i.level === 9 ? 2 : 2 <= i.strategy || i.level < 2 ? 4 : 0), L(i, 255 & i.gzhead.os), i.gzhead.extra && i.gzhead.extra.length && (L(i, 255 & i.gzhead.extra.length), L(i, i.gzhead.extra.length >> 8 & 255)), i.gzhead.hcrc && (e.adler = s(e.adler, i.pending_buf, i.pending, 0)), i.gzindex = 0, i.status = 69) : (L(i, 0), L(i, 0), L(i, 0), L(i, 0), L(i, 0), L(i, i.level === 9 ? 2 : 2 <= i.strategy || i.level < 2 ? 4 : 0), L(i, 3), i.status = D);
						else {
							var p = g + (i.w_bits - 8 << 4) << 8;
							p |= (2 <= i.strategy || i.level < 2 ? 0 : i.level < 6 ? 1 : i.level === 6 ? 2 : 3) << 6, i.strstart !== 0 && (p |= 32), p += 31 - p % 31, i.status = D, R(i, p), i.strstart !== 0 && (R(i, e.adler >>> 16), R(i, 65535 & e.adler)), e.adler = 1;
						}
					}
					if (i.status === 69) {
						if (i.gzhead.extra) {
							for (o = i.pending; i.gzindex < (65535 & i.gzhead.extra.length) && (i.pending !== i.pending_buf_size || (i.gzhead.hcrc && i.pending > o && (e.adler = s(e.adler, i.pending_buf, i.pending - o, o)), F(e), o = i.pending, i.pending !== i.pending_buf_size));) L(i, 255 & i.gzhead.extra[i.gzindex]), i.gzindex++;
							i.gzhead.hcrc && i.pending > o && (e.adler = s(e.adler, i.pending_buf, i.pending - o, o)), i.gzindex === i.gzhead.extra.length && (i.gzindex = 0, i.status = 73);
						} else i.status = 73;
					}
					if (i.status === 73) {
						if (i.gzhead.name) {
							o = i.pending;
							do {
								if (i.pending === i.pending_buf_size && (i.gzhead.hcrc && i.pending > o && (e.adler = s(e.adler, i.pending_buf, i.pending - o, o)), F(e), o = i.pending, i.pending === i.pending_buf_size)) {
									c = 1;
									break;
								}
								c = i.gzindex < i.gzhead.name.length ? 255 & i.gzhead.name.charCodeAt(i.gzindex++) : 0, L(i, c);
							} while (c !== 0);
							i.gzhead.hcrc && i.pending > o && (e.adler = s(e.adler, i.pending_buf, i.pending - o, o)), c === 0 && (i.gzindex = 0, i.status = 91);
						} else i.status = 91;
					}
					if (i.status === 91) {
						if (i.gzhead.comment) {
							o = i.pending;
							do {
								if (i.pending === i.pending_buf_size && (i.gzhead.hcrc && i.pending > o && (e.adler = s(e.adler, i.pending_buf, i.pending - o, o)), F(e), o = i.pending, i.pending === i.pending_buf_size)) {
									c = 1;
									break;
								}
								c = i.gzindex < i.gzhead.comment.length ? 255 & i.gzhead.comment.charCodeAt(i.gzindex++) : 0, L(i, c);
							} while (c !== 0);
							i.gzhead.hcrc && i.pending > o && (e.adler = s(e.adler, i.pending_buf, i.pending - o, o)), c === 0 && (i.status = 103);
						} else i.status = 103;
					}
					if (i.status === 103 && (i.gzhead.hcrc ? (i.pending + 2 > i.pending_buf_size && F(e), i.pending + 2 <= i.pending_buf_size && (L(i, 255 & e.adler), L(i, e.adler >> 8 & 255), e.adler = 0, i.status = D)) : i.status = D), i.pending !== 0) {
						if (F(e), e.avail_out === 0) return i.last_flush = -1, d;
					} else if (e.avail_in === 0 && N(t) <= N(n) && t !== u) return M(e, -5);
					if (i.status === 666 && e.avail_in !== 0) return M(e, -5);
					if (e.avail_in !== 0 || i.lookahead !== 0 || t !== l && i.status !== 666) {
						var m = i.strategy === 2 ? function(e, t) {
							for (var n;;) {
								if (e.lookahead === 0 && (B(e), e.lookahead === 0)) {
									if (t === l) return O;
									break;
								}
								if (e.match_length = 0, n = a._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++, n && (I(e, !1), e.strm.avail_out === 0)) return O;
							}
							return e.insert = 0, t === u ? (I(e, !0), e.strm.avail_out === 0 ? A : j) : e.last_lit && (I(e, !1), e.strm.avail_out === 0) ? O : k;
						}(i, t) : i.strategy === 3 ? function(e, t) {
							for (var n, r, i, o, s = e.window;;) {
								if (e.lookahead <= w) {
									if (B(e), e.lookahead <= w && t === l) return O;
									if (e.lookahead === 0) break;
								}
								if (e.match_length = 0, e.lookahead >= C && 0 < e.strstart && (r = s[i = e.strstart - 1]) === s[++i] && r === s[++i] && r === s[++i]) {
									o = e.strstart + w;
									do									;
while (r === s[++i] && r === s[++i] && r === s[++i] && r === s[++i] && r === s[++i] && r === s[++i] && r === s[++i] && r === s[++i] && i < o);
									e.match_length = w - (o - i), e.match_length > e.lookahead && (e.match_length = e.lookahead);
								}
								if (e.match_length >= C ? (n = a._tr_tally(e, 1, e.match_length - C), e.lookahead -= e.match_length, e.strstart += e.match_length, e.match_length = 0) : (n = a._tr_tally(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++), n && (I(e, !1), e.strm.avail_out === 0)) return O;
							}
							return e.insert = 0, t === u ? (I(e, !0), e.strm.avail_out === 0 ? A : j) : e.last_lit && (I(e, !1), e.strm.avail_out === 0) ? O : k;
						}(i, t) : r[i.level].func(i, t);
						if (m !== A && m !== j || (i.status = 666), m === O || m === A) return e.avail_out === 0 && (i.last_flush = -1), d;
						if (m === k && (t === 1 ? a._tr_align(i) : t !== 5 && (a._tr_stored_block(i, 0, 0, !1), t === 3 && (P(i.head), i.lookahead === 0 && (i.strstart = 0, i.block_start = 0, i.insert = 0))), F(e), e.avail_out === 0)) return i.last_flush = -1, d;
					}
					return t === u ? i.wrap <= 0 ? 1 : (i.wrap === 2 ? (L(i, 255 & e.adler), L(i, e.adler >> 8 & 255), L(i, e.adler >> 16 & 255), L(i, e.adler >> 24 & 255), L(i, 255 & e.total_in), L(i, e.total_in >> 8 & 255), L(i, e.total_in >> 16 & 255), L(i, e.total_in >> 24 & 255)) : (R(i, e.adler >>> 16), R(i, 65535 & e.adler)), F(e), 0 < i.wrap && (i.wrap = -i.wrap), i.pending === 0 ? 1 : d) : d;
				}, n.deflateEnd = function(e) {
					var t;
					return e && e.state ? (t = e.state.status) !== E && t !== 69 && t !== 73 && t !== 91 && t !== 103 && t !== D && t !== 666 ? M(e, f) : (e.state = null, t === D ? M(e, -3) : d) : f;
				}, n.deflateSetDictionary = function(e, t) {
					var n, r, a, s, c, l, u, p, m = t.length;
					if (!e || !e.state || (s = (n = e.state).wrap) === 2 || s === 1 && n.status !== E || n.lookahead) return f;
					for (s === 1 && (e.adler = o(e.adler, t, m, 0)), n.wrap = 0, m >= n.w_size && (s === 0 && (P(n.head), n.strstart = 0, n.block_start = 0, n.insert = 0), p = new i.Buf8(n.w_size), i.arraySet(p, t, m - n.w_size, n.w_size, 0), t = p, m = n.w_size), c = e.avail_in, l = e.next_in, u = e.input, e.avail_in = m, e.next_in = 0, e.input = t, B(n); n.lookahead >= C;) {
						for (r = n.strstart, a = n.lookahead - (C - 1); n.ins_h = (n.ins_h << n.hash_shift ^ n.window[r + C - 1]) & n.hash_mask, n.prev[r & n.w_mask] = n.head[n.ins_h], n.head[n.ins_h] = r, r++, --a;);
						n.strstart = r, n.lookahead = C - 1, B(n);
					}
					return n.strstart += n.lookahead, n.block_start = n.strstart, n.insert = n.lookahead, n.lookahead = 0, n.match_length = n.prev_length = C - 1, n.match_available = 0, e.next_in = l, e.input = u, e.avail_in = c, n.wrap = s, d;
				}, n.deflateInfo = "pako deflate (from Nodeca project)";
			}, {
				"../utils/common": 41,
				"./adler32": 43,
				"./crc32": 45,
				"./messages": 51,
				"./trees": 52
			}],
			47: [function(e, t, n) {
				t.exports = function() {
					this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
				};
			}, {}],
			48: [function(e, t, n) {
				t.exports = function(e, t) {
					var n = e.state, r = e.next_in, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T = e.input, E;
					i = r + (e.avail_in - 5), a = e.next_out, E = e.output, o = a - (t - e.avail_out), s = a + (e.avail_out - 257), c = n.dmax, l = n.wsize, u = n.whave, d = n.wnext, f = n.window, p = n.hold, m = n.bits, h = n.lencode, g = n.distcode, _ = (1 << n.lenbits) - 1, v = (1 << n.distbits) - 1;
					e: do {
						m < 15 && (p += T[r++] << m, m += 8, p += T[r++] << m, m += 8), y = h[p & _];
						t: for (;;) {
							if (p >>>= b = y >>> 24, m -= b, (b = y >>> 16 & 255) == 0) E[a++] = 65535 & y;
							else {
								if (!(16 & b)) {
									if (!(64 & b)) {
										y = h[(65535 & y) + (p & (1 << b) - 1)];
										continue t;
									}
									if (32 & b) {
										n.mode = 12;
										break e;
									}
									e.msg = "invalid literal/length code", n.mode = 30;
									break e;
								}
								x = 65535 & y, (b &= 15) && (m < b && (p += T[r++] << m, m += 8), x += p & (1 << b) - 1, p >>>= b, m -= b), m < 15 && (p += T[r++] << m, m += 8, p += T[r++] << m, m += 8), y = g[p & v];
								r: for (;;) {
									if (p >>>= b = y >>> 24, m -= b, !(16 & (b = y >>> 16 & 255))) {
										if (!(64 & b)) {
											y = g[(65535 & y) + (p & (1 << b) - 1)];
											continue r;
										}
										e.msg = "invalid distance code", n.mode = 30;
										break e;
									}
									if (S = 65535 & y, m < (b &= 15) && (p += T[r++] << m, (m += 8) < b && (p += T[r++] << m, m += 8)), c < (S += p & (1 << b) - 1)) {
										e.msg = "invalid distance too far back", n.mode = 30;
										break e;
									}
									if (p >>>= b, m -= b, (b = a - o) < S) {
										if (u < (b = S - b) && n.sane) {
											e.msg = "invalid distance too far back", n.mode = 30;
											break e;
										}
										if (w = f, (C = 0) === d) {
											if (C += l - b, b < x) {
												for (x -= b; E[a++] = f[C++], --b;);
												C = a - S, w = E;
											}
										} else if (d < b) {
											if (C += l + d - b, (b -= d) < x) {
												for (x -= b; E[a++] = f[C++], --b;);
												if (C = 0, d < x) {
													for (x -= b = d; E[a++] = f[C++], --b;);
													C = a - S, w = E;
												}
											}
										} else if (C += d - b, b < x) {
											for (x -= b; E[a++] = f[C++], --b;);
											C = a - S, w = E;
										}
										for (; 2 < x;) E[a++] = w[C++], E[a++] = w[C++], E[a++] = w[C++], x -= 3;
										x && (E[a++] = w[C++], 1 < x && (E[a++] = w[C++]));
									} else {
										for (C = a - S; E[a++] = E[C++], E[a++] = E[C++], E[a++] = E[C++], 2 < (x -= 3););
										x && (E[a++] = E[C++], 1 < x && (E[a++] = E[C++]));
									}
									break;
								}
							}
							break;
						}
					} while (r < i && a < s);
					r -= x = m >> 3, p &= (1 << (m -= x << 3)) - 1, e.next_in = r, e.next_out = a, e.avail_in = r < i ? i - r + 5 : 5 - (r - i), e.avail_out = a < s ? s - a + 257 : 257 - (a - s), n.hold = p, n.bits = m;
				};
			}, {}],
			49: [function(e, t, n) {
				var r = e("../utils/common"), i = e("./adler32"), a = e("./crc32"), o = e("./inffast"), s = e("./inftrees"), c = 1, l = 2, u = 0, d = -2, f = 1, p = 852, m = 592;
				function h(e) {
					return (e >>> 24 & 255) + (e >>> 8 & 65280) + ((65280 & e) << 8) + ((255 & e) << 24);
				}
				function g() {
					this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new r.Buf16(320), this.work = new r.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
				}
				function _(e) {
					var t;
					return e && e.state ? (t = e.state, e.total_in = e.total_out = t.total = 0, e.msg = "", t.wrap && (e.adler = 1 & t.wrap), t.mode = f, t.last = 0, t.havedict = 0, t.dmax = 32768, t.head = null, t.hold = 0, t.bits = 0, t.lencode = t.lendyn = new r.Buf32(p), t.distcode = t.distdyn = new r.Buf32(m), t.sane = 1, t.back = -1, u) : d;
				}
				function v(e) {
					var t;
					return e && e.state ? ((t = e.state).wsize = 0, t.whave = 0, t.wnext = 0, _(e)) : d;
				}
				function y(e, t) {
					var n, r;
					return e && e.state ? (r = e.state, t < 0 ? (n = 0, t = -t) : (n = 1 + (t >> 4), t < 48 && (t &= 15)), t && (t < 8 || 15 < t) ? d : (r.window !== null && r.wbits !== t && (r.window = null), r.wrap = n, r.wbits = t, v(e))) : d;
				}
				function b(e, t) {
					var n, r;
					return e ? (r = new g(), (e.state = r).window = null, (n = y(e, t)) !== u && (e.state = null), n) : d;
				}
				var x, S, C = !0;
				function w(e) {
					if (C) {
						var t;
						for (x = new r.Buf32(512), S = new r.Buf32(32), t = 0; t < 144;) e.lens[t++] = 8;
						for (; t < 256;) e.lens[t++] = 9;
						for (; t < 280;) e.lens[t++] = 7;
						for (; t < 288;) e.lens[t++] = 8;
						for (s(c, e.lens, 0, 288, x, 0, e.work, { bits: 9 }), t = 0; t < 32;) e.lens[t++] = 5;
						s(l, e.lens, 0, 32, S, 0, e.work, { bits: 5 }), C = !1;
					}
					e.lencode = x, e.lenbits = 9, e.distcode = S, e.distbits = 5;
				}
				function T(e, t, n, i) {
					var a, o = e.state;
					return o.window === null && (o.wsize = 1 << o.wbits, o.wnext = 0, o.whave = 0, o.window = new r.Buf8(o.wsize)), i >= o.wsize ? (r.arraySet(o.window, t, n - o.wsize, o.wsize, 0), o.wnext = 0, o.whave = o.wsize) : (i < (a = o.wsize - o.wnext) && (a = i), r.arraySet(o.window, t, n - i, a, o.wnext), (i -= a) ? (r.arraySet(o.window, t, n - i, i, 0), o.wnext = i, o.whave = o.wsize) : (o.wnext += a, o.wnext === o.wsize && (o.wnext = 0), o.whave < o.wsize && (o.whave += a))), 0;
				}
				n.inflateReset = v, n.inflateReset2 = y, n.inflateResetKeep = _, n.inflateInit = function(e) {
					return b(e, 15);
				}, n.inflateInit2 = b, n.inflate = function(e, t) {
					var n, p, m, g, _, v, y, b, x, S, C, E, D, O, k, A, j, M, N, P, F, I, L, R, z = 0, B = new r.Buf8(4), V = [
						16,
						17,
						18,
						0,
						8,
						7,
						9,
						6,
						10,
						5,
						11,
						4,
						12,
						3,
						13,
						2,
						14,
						1,
						15
					];
					if (!e || !e.state || !e.output || !e.input && e.avail_in !== 0) return d;
					(n = e.state).mode === 12 && (n.mode = 13), _ = e.next_out, m = e.output, y = e.avail_out, g = e.next_in, p = e.input, v = e.avail_in, b = n.hold, x = n.bits, S = v, C = y, I = u;
					e: for (;;) switch (n.mode) {
						case f:
							if (n.wrap === 0) {
								n.mode = 13;
								break;
							}
							for (; x < 16;) {
								if (v === 0) break e;
								v--, b += p[g++] << x, x += 8;
							}
							if (2 & n.wrap && b === 35615) {
								B[n.check = 0] = 255 & b, B[1] = b >>> 8 & 255, n.check = a(n.check, B, 2, 0), x = b = 0, n.mode = 2;
								break;
							}
							if (n.flags = 0, n.head && (n.head.done = !1), !(1 & n.wrap) || (((255 & b) << 8) + (b >> 8)) % 31) {
								e.msg = "incorrect header check", n.mode = 30;
								break;
							}
							if ((15 & b) != 8) {
								e.msg = "unknown compression method", n.mode = 30;
								break;
							}
							if (x -= 4, F = 8 + (15 & (b >>>= 4)), n.wbits === 0) n.wbits = F;
							else if (F > n.wbits) {
								e.msg = "invalid window size", n.mode = 30;
								break;
							}
							n.dmax = 1 << F, e.adler = n.check = 1, n.mode = 512 & b ? 10 : 12, x = b = 0;
							break;
						case 2:
							for (; x < 16;) {
								if (v === 0) break e;
								v--, b += p[g++] << x, x += 8;
							}
							if (n.flags = b, (255 & n.flags) != 8) {
								e.msg = "unknown compression method", n.mode = 30;
								break;
							}
							if (57344 & n.flags) {
								e.msg = "unknown header flags set", n.mode = 30;
								break;
							}
							n.head && (n.head.text = b >> 8 & 1), 512 & n.flags && (B[0] = 255 & b, B[1] = b >>> 8 & 255, n.check = a(n.check, B, 2, 0)), x = b = 0, n.mode = 3;
						case 3:
							for (; x < 32;) {
								if (v === 0) break e;
								v--, b += p[g++] << x, x += 8;
							}
							n.head && (n.head.time = b), 512 & n.flags && (B[0] = 255 & b, B[1] = b >>> 8 & 255, B[2] = b >>> 16 & 255, B[3] = b >>> 24 & 255, n.check = a(n.check, B, 4, 0)), x = b = 0, n.mode = 4;
						case 4:
							for (; x < 16;) {
								if (v === 0) break e;
								v--, b += p[g++] << x, x += 8;
							}
							n.head && (n.head.xflags = 255 & b, n.head.os = b >> 8), 512 & n.flags && (B[0] = 255 & b, B[1] = b >>> 8 & 255, n.check = a(n.check, B, 2, 0)), x = b = 0, n.mode = 5;
						case 5:
							if (1024 & n.flags) {
								for (; x < 16;) {
									if (v === 0) break e;
									v--, b += p[g++] << x, x += 8;
								}
								n.length = b, n.head && (n.head.extra_len = b), 512 & n.flags && (B[0] = 255 & b, B[1] = b >>> 8 & 255, n.check = a(n.check, B, 2, 0)), x = b = 0;
							} else n.head && (n.head.extra = null);
							n.mode = 6;
						case 6:
							if (1024 & n.flags && (v < (E = n.length) && (E = v), E && (n.head && (F = n.head.extra_len - n.length, n.head.extra || (n.head.extra = Array(n.head.extra_len)), r.arraySet(n.head.extra, p, g, E, F)), 512 & n.flags && (n.check = a(n.check, p, E, g)), v -= E, g += E, n.length -= E), n.length)) break e;
							n.length = 0, n.mode = 7;
						case 7:
							if (2048 & n.flags) {
								if (v === 0) break e;
								for (E = 0; F = p[g + E++], n.head && F && n.length < 65536 && (n.head.name += String.fromCharCode(F)), F && E < v;);
								if (512 & n.flags && (n.check = a(n.check, p, E, g)), v -= E, g += E, F) break e;
							} else n.head && (n.head.name = null);
							n.length = 0, n.mode = 8;
						case 8:
							if (4096 & n.flags) {
								if (v === 0) break e;
								for (E = 0; F = p[g + E++], n.head && F && n.length < 65536 && (n.head.comment += String.fromCharCode(F)), F && E < v;);
								if (512 & n.flags && (n.check = a(n.check, p, E, g)), v -= E, g += E, F) break e;
							} else n.head && (n.head.comment = null);
							n.mode = 9;
						case 9:
							if (512 & n.flags) {
								for (; x < 16;) {
									if (v === 0) break e;
									v--, b += p[g++] << x, x += 8;
								}
								if (b !== (65535 & n.check)) {
									e.msg = "header crc mismatch", n.mode = 30;
									break;
								}
								x = b = 0;
							}
							n.head && (n.head.hcrc = n.flags >> 9 & 1, n.head.done = !0), e.adler = n.check = 0, n.mode = 12;
							break;
						case 10:
							for (; x < 32;) {
								if (v === 0) break e;
								v--, b += p[g++] << x, x += 8;
							}
							e.adler = n.check = h(b), x = b = 0, n.mode = 11;
						case 11:
							if (n.havedict === 0) return e.next_out = _, e.avail_out = y, e.next_in = g, e.avail_in = v, n.hold = b, n.bits = x, 2;
							e.adler = n.check = 1, n.mode = 12;
						case 12: if (t === 5 || t === 6) break e;
						case 13:
							if (n.last) {
								b >>>= 7 & x, x -= 7 & x, n.mode = 27;
								break;
							}
							for (; x < 3;) {
								if (v === 0) break e;
								v--, b += p[g++] << x, x += 8;
							}
							switch (n.last = 1 & b, --x, 3 & (b >>>= 1)) {
								case 0:
									n.mode = 14;
									break;
								case 1:
									if (w(n), n.mode = 20, t !== 6) break;
									b >>>= 2, x -= 2;
									break e;
								case 2:
									n.mode = 17;
									break;
								case 3: e.msg = "invalid block type", n.mode = 30;
							}
							b >>>= 2, x -= 2;
							break;
						case 14:
							for (b >>>= 7 & x, x -= 7 & x; x < 32;) {
								if (v === 0) break e;
								v--, b += p[g++] << x, x += 8;
							}
							if ((65535 & b) != (b >>> 16 ^ 65535)) {
								e.msg = "invalid stored block lengths", n.mode = 30;
								break;
							}
							if (n.length = 65535 & b, x = b = 0, n.mode = 15, t === 6) break e;
						case 15: n.mode = 16;
						case 16:
							if (E = n.length) {
								if (v < E && (E = v), y < E && (E = y), E === 0) break e;
								r.arraySet(m, p, g, E, _), v -= E, g += E, y -= E, _ += E, n.length -= E;
								break;
							}
							n.mode = 12;
							break;
						case 17:
							for (; x < 14;) {
								if (v === 0) break e;
								v--, b += p[g++] << x, x += 8;
							}
							if (n.nlen = 257 + (31 & b), b >>>= 5, x -= 5, n.ndist = 1 + (31 & b), b >>>= 5, x -= 5, n.ncode = 4 + (15 & b), b >>>= 4, x -= 4, 286 < n.nlen || 30 < n.ndist) {
								e.msg = "too many length or distance symbols", n.mode = 30;
								break;
							}
							n.have = 0, n.mode = 18;
						case 18:
							for (; n.have < n.ncode;) {
								for (; x < 3;) {
									if (v === 0) break e;
									v--, b += p[g++] << x, x += 8;
								}
								n.lens[V[n.have++]] = 7 & b, b >>>= 3, x -= 3;
							}
							for (; n.have < 19;) n.lens[V[n.have++]] = 0;
							if (n.lencode = n.lendyn, n.lenbits = 7, L = { bits: n.lenbits }, I = s(0, n.lens, 0, 19, n.lencode, 0, n.work, L), n.lenbits = L.bits, I) {
								e.msg = "invalid code lengths set", n.mode = 30;
								break;
							}
							n.have = 0, n.mode = 19;
						case 19:
							for (; n.have < n.nlen + n.ndist;) {
								for (; A = (z = n.lencode[b & (1 << n.lenbits) - 1]) >>> 16 & 255, j = 65535 & z, !((k = z >>> 24) <= x);) {
									if (v === 0) break e;
									v--, b += p[g++] << x, x += 8;
								}
								if (j < 16) b >>>= k, x -= k, n.lens[n.have++] = j;
								else {
									if (j === 16) {
										for (R = k + 2; x < R;) {
											if (v === 0) break e;
											v--, b += p[g++] << x, x += 8;
										}
										if (b >>>= k, x -= k, n.have === 0) {
											e.msg = "invalid bit length repeat", n.mode = 30;
											break;
										}
										F = n.lens[n.have - 1], E = 3 + (3 & b), b >>>= 2, x -= 2;
									} else if (j === 17) {
										for (R = k + 3; x < R;) {
											if (v === 0) break e;
											v--, b += p[g++] << x, x += 8;
										}
										x -= k, F = 0, E = 3 + (7 & (b >>>= k)), b >>>= 3, x -= 3;
									} else {
										for (R = k + 7; x < R;) {
											if (v === 0) break e;
											v--, b += p[g++] << x, x += 8;
										}
										x -= k, F = 0, E = 11 + (127 & (b >>>= k)), b >>>= 7, x -= 7;
									}
									if (n.have + E > n.nlen + n.ndist) {
										e.msg = "invalid bit length repeat", n.mode = 30;
										break;
									}
									for (; E--;) n.lens[n.have++] = F;
								}
							}
							if (n.mode === 30) break;
							if (n.lens[256] === 0) {
								e.msg = "invalid code -- missing end-of-block", n.mode = 30;
								break;
							}
							if (n.lenbits = 9, L = { bits: n.lenbits }, I = s(c, n.lens, 0, n.nlen, n.lencode, 0, n.work, L), n.lenbits = L.bits, I) {
								e.msg = "invalid literal/lengths set", n.mode = 30;
								break;
							}
							if (n.distbits = 6, n.distcode = n.distdyn, L = { bits: n.distbits }, I = s(l, n.lens, n.nlen, n.ndist, n.distcode, 0, n.work, L), n.distbits = L.bits, I) {
								e.msg = "invalid distances set", n.mode = 30;
								break;
							}
							if (n.mode = 20, t === 6) break e;
						case 20: n.mode = 21;
						case 21:
							if (6 <= v && 258 <= y) {
								e.next_out = _, e.avail_out = y, e.next_in = g, e.avail_in = v, n.hold = b, n.bits = x, o(e, C), _ = e.next_out, m = e.output, y = e.avail_out, g = e.next_in, p = e.input, v = e.avail_in, b = n.hold, x = n.bits, n.mode === 12 && (n.back = -1);
								break;
							}
							for (n.back = 0; A = (z = n.lencode[b & (1 << n.lenbits) - 1]) >>> 16 & 255, j = 65535 & z, !((k = z >>> 24) <= x);) {
								if (v === 0) break e;
								v--, b += p[g++] << x, x += 8;
							}
							if (A && !(240 & A)) {
								for (M = k, N = A, P = j; A = (z = n.lencode[P + ((b & (1 << M + N) - 1) >> M)]) >>> 16 & 255, j = 65535 & z, !(M + (k = z >>> 24) <= x);) {
									if (v === 0) break e;
									v--, b += p[g++] << x, x += 8;
								}
								b >>>= M, x -= M, n.back += M;
							}
							if (b >>>= k, x -= k, n.back += k, n.length = j, A === 0) {
								n.mode = 26;
								break;
							}
							if (32 & A) {
								n.back = -1, n.mode = 12;
								break;
							}
							if (64 & A) {
								e.msg = "invalid literal/length code", n.mode = 30;
								break;
							}
							n.extra = 15 & A, n.mode = 22;
						case 22:
							if (n.extra) {
								for (R = n.extra; x < R;) {
									if (v === 0) break e;
									v--, b += p[g++] << x, x += 8;
								}
								n.length += b & (1 << n.extra) - 1, b >>>= n.extra, x -= n.extra, n.back += n.extra;
							}
							n.was = n.length, n.mode = 23;
						case 23:
							for (; A = (z = n.distcode[b & (1 << n.distbits) - 1]) >>> 16 & 255, j = 65535 & z, !((k = z >>> 24) <= x);) {
								if (v === 0) break e;
								v--, b += p[g++] << x, x += 8;
							}
							if (!(240 & A)) {
								for (M = k, N = A, P = j; A = (z = n.distcode[P + ((b & (1 << M + N) - 1) >> M)]) >>> 16 & 255, j = 65535 & z, !(M + (k = z >>> 24) <= x);) {
									if (v === 0) break e;
									v--, b += p[g++] << x, x += 8;
								}
								b >>>= M, x -= M, n.back += M;
							}
							if (b >>>= k, x -= k, n.back += k, 64 & A) {
								e.msg = "invalid distance code", n.mode = 30;
								break;
							}
							n.offset = j, n.extra = 15 & A, n.mode = 24;
						case 24:
							if (n.extra) {
								for (R = n.extra; x < R;) {
									if (v === 0) break e;
									v--, b += p[g++] << x, x += 8;
								}
								n.offset += b & (1 << n.extra) - 1, b >>>= n.extra, x -= n.extra, n.back += n.extra;
							}
							if (n.offset > n.dmax) {
								e.msg = "invalid distance too far back", n.mode = 30;
								break;
							}
							n.mode = 25;
						case 25:
							if (y === 0) break e;
							if (E = C - y, n.offset > E) {
								if ((E = n.offset - E) > n.whave && n.sane) {
									e.msg = "invalid distance too far back", n.mode = 30;
									break;
								}
								D = E > n.wnext ? (E -= n.wnext, n.wsize - E) : n.wnext - E, E > n.length && (E = n.length), O = n.window;
							} else O = m, D = _ - n.offset, E = n.length;
							for (y < E && (E = y), y -= E, n.length -= E; m[_++] = O[D++], --E;);
							n.length === 0 && (n.mode = 21);
							break;
						case 26:
							if (y === 0) break e;
							m[_++] = n.length, y--, n.mode = 21;
							break;
						case 27:
							if (n.wrap) {
								for (; x < 32;) {
									if (v === 0) break e;
									v--, b |= p[g++] << x, x += 8;
								}
								if (C -= y, e.total_out += C, n.total += C, C && (e.adler = n.check = n.flags ? a(n.check, m, C, _ - C) : i(n.check, m, C, _ - C)), C = y, (n.flags ? b : h(b)) !== n.check) {
									e.msg = "incorrect data check", n.mode = 30;
									break;
								}
								x = b = 0;
							}
							n.mode = 28;
						case 28:
							if (n.wrap && n.flags) {
								for (; x < 32;) {
									if (v === 0) break e;
									v--, b += p[g++] << x, x += 8;
								}
								if (b !== (0 | n.total)) {
									e.msg = "incorrect length check", n.mode = 30;
									break;
								}
								x = b = 0;
							}
							n.mode = 29;
						case 29:
							I = 1;
							break e;
						case 30:
							I = -3;
							break e;
						case 31: return -4;
						default: return d;
					}
					return e.next_out = _, e.avail_out = y, e.next_in = g, e.avail_in = v, n.hold = b, n.bits = x, (n.wsize || C !== e.avail_out && n.mode < 30 && (n.mode < 27 || t !== 4)) && T(e, e.output, e.next_out, C - e.avail_out) ? (n.mode = 31, -4) : (S -= e.avail_in, C -= e.avail_out, e.total_in += S, e.total_out += C, n.total += C, n.wrap && C && (e.adler = n.check = n.flags ? a(n.check, m, C, e.next_out - C) : i(n.check, m, C, e.next_out - C)), e.data_type = n.bits + (n.last ? 64 : 0) + (n.mode === 12 ? 128 : 0) + (n.mode === 20 || n.mode === 15 ? 256 : 0), (S == 0 && C === 0 || t === 4) && I === u && (I = -5), I);
				}, n.inflateEnd = function(e) {
					if (!e || !e.state) return d;
					var t = e.state;
					return t.window &&= null, e.state = null, u;
				}, n.inflateGetHeader = function(e, t) {
					var n;
					return e && e.state && 2 & (n = e.state).wrap ? ((n.head = t).done = !1, u) : d;
				}, n.inflateSetDictionary = function(e, t) {
					var n, r = t.length;
					return e && e.state ? (n = e.state).wrap !== 0 && n.mode !== 11 ? d : n.mode === 11 && i(1, t, r, 0) !== n.check ? -3 : T(e, t, r, r) ? (n.mode = 31, -4) : (n.havedict = 1, u) : d;
				}, n.inflateInfo = "pako inflate (from Nodeca project)";
			}, {
				"../utils/common": 41,
				"./adler32": 43,
				"./crc32": 45,
				"./inffast": 48,
				"./inftrees": 50
			}],
			50: [function(e, t, n) {
				var r = e("../utils/common"), i = [
					3,
					4,
					5,
					6,
					7,
					8,
					9,
					10,
					11,
					13,
					15,
					17,
					19,
					23,
					27,
					31,
					35,
					43,
					51,
					59,
					67,
					83,
					99,
					115,
					131,
					163,
					195,
					227,
					258,
					0,
					0
				], a = [
					16,
					16,
					16,
					16,
					16,
					16,
					16,
					16,
					17,
					17,
					17,
					17,
					18,
					18,
					18,
					18,
					19,
					19,
					19,
					19,
					20,
					20,
					20,
					20,
					21,
					21,
					21,
					21,
					16,
					72,
					78
				], o = [
					1,
					2,
					3,
					4,
					5,
					7,
					9,
					13,
					17,
					25,
					33,
					49,
					65,
					97,
					129,
					193,
					257,
					385,
					513,
					769,
					1025,
					1537,
					2049,
					3073,
					4097,
					6145,
					8193,
					12289,
					16385,
					24577,
					0,
					0
				], s = [
					16,
					16,
					16,
					16,
					17,
					17,
					18,
					18,
					19,
					19,
					20,
					20,
					21,
					21,
					22,
					22,
					23,
					23,
					24,
					24,
					25,
					25,
					26,
					26,
					27,
					27,
					28,
					28,
					29,
					29,
					64,
					64
				];
				t.exports = function(e, t, n, c, l, u, d, f) {
					var p, m, h, g, _, v, y, b, x, S = f.bits, C = 0, w = 0, T = 0, E = 0, D = 0, O = 0, k = 0, A = 0, j = 0, M = 0, N = null, P = 0, F = new r.Buf16(16), I = new r.Buf16(16), L = null, R = 0;
					for (C = 0; C <= 15; C++) F[C] = 0;
					for (w = 0; w < c; w++) F[t[n + w]]++;
					for (D = S, E = 15; 1 <= E && F[E] === 0; E--);
					if (E < D && (D = E), E === 0) return l[u++] = 20971520, l[u++] = 20971520, f.bits = 1, 0;
					for (T = 1; T < E && F[T] === 0; T++);
					for (D < T && (D = T), C = A = 1; C <= 15; C++) if (A <<= 1, (A -= F[C]) < 0) return -1;
					if (0 < A && (e === 0 || E !== 1)) return -1;
					for (I[1] = 0, C = 1; C < 15; C++) I[C + 1] = I[C] + F[C];
					for (w = 0; w < c; w++) t[n + w] !== 0 && (d[I[t[n + w]]++] = w);
					if (v = e === 0 ? (N = L = d, 19) : e === 1 ? (N = i, P -= 257, L = a, R -= 257, 256) : (N = o, L = s, -1), C = T, _ = u, k = w = M = 0, h = -1, g = (j = 1 << (O = D)) - 1, e === 1 && 852 < j || e === 2 && 592 < j) return 1;
					for (;;) {
						for (y = C - k, x = d[w] < v ? (b = 0, d[w]) : d[w] > v ? (b = L[R + d[w]], N[P + d[w]]) : (b = 96, 0), p = 1 << C - k, T = m = 1 << O; l[_ + (M >> k) + (m -= p)] = y << 24 | b << 16 | x, m !== 0;);
						for (p = 1 << C - 1; M & p;) p >>= 1;
						if (p === 0 ? M = 0 : (M &= p - 1, M += p), w++, --F[C] == 0) {
							if (C === E) break;
							C = t[n + d[w]];
						}
						if (D < C && (M & g) !== h) {
							for (k === 0 && (k = D), _ += T, A = 1 << (O = C - k); O + k < E && !((A -= F[O + k]) <= 0);) O++, A <<= 1;
							if (j += 1 << O, e === 1 && 852 < j || e === 2 && 592 < j) return 1;
							l[h = M & g] = D << 24 | O << 16 | _ - u;
						}
					}
					return M !== 0 && (l[_ + M] = C - k << 24 | 4194304), f.bits = D, 0;
				};
			}, { "../utils/common": 41 }],
			51: [function(e, t, n) {
				t.exports = {
					2: "need dictionary",
					1: "stream end",
					0: "",
					"-1": "file error",
					"-2": "stream error",
					"-3": "data error",
					"-4": "insufficient memory",
					"-5": "buffer error",
					"-6": "incompatible version"
				};
			}, {}],
			52: [function(e, t, n) {
				var r = e("../utils/common"), i = 0, a = 1;
				function o(e) {
					for (var t = e.length; 0 <= --t;) e[t] = 0;
				}
				var s = 0, c = 29, l = 256, u = l + 1 + c, d = 30, f = 19, p = 2 * u + 1, m = 15, h = 16, g = 7, _ = 256, v = 16, y = 17, b = 18, x = [
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					1,
					1,
					1,
					1,
					2,
					2,
					2,
					2,
					3,
					3,
					3,
					3,
					4,
					4,
					4,
					4,
					5,
					5,
					5,
					5,
					0
				], S = [
					0,
					0,
					0,
					0,
					1,
					1,
					2,
					2,
					3,
					3,
					4,
					4,
					5,
					5,
					6,
					6,
					7,
					7,
					8,
					8,
					9,
					9,
					10,
					10,
					11,
					11,
					12,
					12,
					13,
					13
				], C = [
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					0,
					2,
					3,
					7
				], w = [
					16,
					17,
					18,
					0,
					8,
					7,
					9,
					6,
					10,
					5,
					11,
					4,
					12,
					3,
					13,
					2,
					14,
					1,
					15
				], T = Array(2 * (u + 2));
				o(T);
				var E = Array(2 * d);
				o(E);
				var D = Array(512);
				o(D);
				var O = Array(256);
				o(O);
				var k = Array(c);
				o(k);
				var A, j, M, N = Array(d);
				function P(e, t, n, r, i) {
					this.static_tree = e, this.extra_bits = t, this.extra_base = n, this.elems = r, this.max_length = i, this.has_stree = e && e.length;
				}
				function F(e, t) {
					this.dyn_tree = e, this.max_code = 0, this.stat_desc = t;
				}
				function I(e) {
					return e < 256 ? D[e] : D[256 + (e >>> 7)];
				}
				function L(e, t) {
					e.pending_buf[e.pending++] = 255 & t, e.pending_buf[e.pending++] = t >>> 8 & 255;
				}
				function R(e, t, n) {
					e.bi_valid > h - n ? (e.bi_buf |= t << e.bi_valid & 65535, L(e, e.bi_buf), e.bi_buf = t >> h - e.bi_valid, e.bi_valid += n - h) : (e.bi_buf |= t << e.bi_valid & 65535, e.bi_valid += n);
				}
				function z(e, t, n) {
					R(e, n[2 * t], n[2 * t + 1]);
				}
				function B(e, t) {
					for (var n = 0; n |= 1 & e, e >>>= 1, n <<= 1, 0 < --t;);
					return n >>> 1;
				}
				function V(e, t, n) {
					var r, i, a = Array(m + 1), o = 0;
					for (r = 1; r <= m; r++) a[r] = o = o + n[r - 1] << 1;
					for (i = 0; i <= t; i++) {
						var s = e[2 * i + 1];
						s !== 0 && (e[2 * i] = B(a[s]++, s));
					}
				}
				function H(e) {
					for (var t = 0; t < u; t++) e.dyn_ltree[2 * t] = 0;
					for (t = 0; t < d; t++) e.dyn_dtree[2 * t] = 0;
					for (t = 0; t < f; t++) e.bl_tree[2 * t] = 0;
					e.dyn_ltree[2 * _] = 1, e.opt_len = e.static_len = 0, e.last_lit = e.matches = 0;
				}
				function U(e) {
					8 < e.bi_valid ? L(e, e.bi_buf) : 0 < e.bi_valid && (e.pending_buf[e.pending++] = e.bi_buf), e.bi_buf = 0, e.bi_valid = 0;
				}
				function W(e, t, n, r) {
					var i = 2 * t, a = 2 * n;
					return e[i] < e[a] || e[i] === e[a] && r[t] <= r[n];
				}
				function G(e, t, n) {
					for (var r = e.heap[n], i = n << 1; i <= e.heap_len && (i < e.heap_len && W(t, e.heap[i + 1], e.heap[i], e.depth) && i++, !W(t, r, e.heap[i], e.depth));) e.heap[n] = e.heap[i], n = i, i <<= 1;
					e.heap[n] = r;
				}
				function K(e, t, n) {
					var r, i, a, o, s = 0;
					if (e.last_lit !== 0) for (; r = e.pending_buf[e.d_buf + 2 * s] << 8 | e.pending_buf[e.d_buf + 2 * s + 1], i = e.pending_buf[e.l_buf + s], s++, r === 0 ? z(e, i, t) : (z(e, (a = O[i]) + l + 1, t), (o = x[a]) !== 0 && R(e, i -= k[a], o), z(e, a = I(--r), n), (o = S[a]) !== 0 && R(e, r -= N[a], o)), s < e.last_lit;);
					z(e, _, t);
				}
				function q(e, t) {
					var n, r, i, a = t.dyn_tree, o = t.stat_desc.static_tree, s = t.stat_desc.has_stree, c = t.stat_desc.elems, l = -1;
					for (e.heap_len = 0, e.heap_max = p, n = 0; n < c; n++) a[2 * n] === 0 ? a[2 * n + 1] = 0 : (e.heap[++e.heap_len] = l = n, e.depth[n] = 0);
					for (; e.heap_len < 2;) a[2 * (i = e.heap[++e.heap_len] = l < 2 ? ++l : 0)] = 1, e.depth[i] = 0, e.opt_len--, s && (e.static_len -= o[2 * i + 1]);
					for (t.max_code = l, n = e.heap_len >> 1; 1 <= n; n--) G(e, a, n);
					for (i = c; n = e.heap[1], e.heap[1] = e.heap[e.heap_len--], G(e, a, 1), r = e.heap[1], e.heap[--e.heap_max] = n, e.heap[--e.heap_max] = r, a[2 * i] = a[2 * n] + a[2 * r], e.depth[i] = (e.depth[n] >= e.depth[r] ? e.depth[n] : e.depth[r]) + 1, a[2 * n + 1] = a[2 * r + 1] = i, e.heap[1] = i++, G(e, a, 1), 2 <= e.heap_len;);
					e.heap[--e.heap_max] = e.heap[1], function(e, t) {
						var n, r, i, a, o, s, c = t.dyn_tree, l = t.max_code, u = t.stat_desc.static_tree, d = t.stat_desc.has_stree, f = t.stat_desc.extra_bits, h = t.stat_desc.extra_base, g = t.stat_desc.max_length, _ = 0;
						for (a = 0; a <= m; a++) e.bl_count[a] = 0;
						for (c[2 * e.heap[e.heap_max] + 1] = 0, n = e.heap_max + 1; n < p; n++) g < (a = c[2 * c[2 * (r = e.heap[n]) + 1] + 1] + 1) && (a = g, _++), c[2 * r + 1] = a, l < r || (e.bl_count[a]++, o = 0, h <= r && (o = f[r - h]), s = c[2 * r], e.opt_len += s * (a + o), d && (e.static_len += s * (u[2 * r + 1] + o)));
						if (_ !== 0) {
							do {
								for (a = g - 1; e.bl_count[a] === 0;) a--;
								e.bl_count[a]--, e.bl_count[a + 1] += 2, e.bl_count[g]--, _ -= 2;
							} while (0 < _);
							for (a = g; a !== 0; a--) for (r = e.bl_count[a]; r !== 0;) l < (i = e.heap[--n]) || (c[2 * i + 1] !== a && (e.opt_len += (a - c[2 * i + 1]) * c[2 * i], c[2 * i + 1] = a), r--);
						}
					}(e, t), V(a, l, e.bl_count);
				}
				function J(e, t, n) {
					var r, i, a = -1, o = t[1], s = 0, c = 7, l = 4;
					for (o === 0 && (c = 138, l = 3), t[2 * (n + 1) + 1] = 65535, r = 0; r <= n; r++) i = o, o = t[2 * (r + 1) + 1], ++s < c && i === o || (s < l ? e.bl_tree[2 * i] += s : i === 0 ? s <= 10 ? e.bl_tree[2 * y]++ : e.bl_tree[2 * b]++ : (i !== a && e.bl_tree[2 * i]++, e.bl_tree[2 * v]++), a = i, l = (s = 0) === o ? (c = 138, 3) : i === o ? (c = 6, 3) : (c = 7, 4));
				}
				function ee(e, t, n) {
					var r, i, a = -1, o = t[1], s = 0, c = 7, l = 4;
					for (o === 0 && (c = 138, l = 3), r = 0; r <= n; r++) if (i = o, o = t[2 * (r + 1) + 1], !(++s < c && i === o)) {
						if (s < l) for (; z(e, i, e.bl_tree), --s != 0;);
						else i === 0 ? s <= 10 ? (z(e, y, e.bl_tree), R(e, s - 3, 3)) : (z(e, b, e.bl_tree), R(e, s - 11, 7)) : (i !== a && (z(e, i, e.bl_tree), s--), z(e, v, e.bl_tree), R(e, s - 3, 2));
						a = i, l = (s = 0) === o ? (c = 138, 3) : i === o ? (c = 6, 3) : (c = 7, 4);
					}
				}
				o(N);
				var te = !1;
				function Y(e, t, n, i) {
					R(e, (s << 1) + +!!i, 3), function(e, t, n, i) {
						U(e), i && (L(e, n), L(e, ~n)), r.arraySet(e.pending_buf, e.window, t, n, e.pending), e.pending += n;
					}(e, t, n, !0);
				}
				n._tr_init = function(e) {
					te ||= (function() {
						var e, t, n, r, i, a = Array(m + 1);
						for (r = n = 0; r < c - 1; r++) for (k[r] = n, e = 0; e < 1 << x[r]; e++) O[n++] = r;
						for (O[n - 1] = r, r = i = 0; r < 16; r++) for (N[r] = i, e = 0; e < 1 << S[r]; e++) D[i++] = r;
						for (i >>= 7; r < d; r++) for (N[r] = i << 7, e = 0; e < 1 << S[r] - 7; e++) D[256 + i++] = r;
						for (t = 0; t <= m; t++) a[t] = 0;
						for (e = 0; e <= 143;) T[2 * e + 1] = 8, e++, a[8]++;
						for (; e <= 255;) T[2 * e + 1] = 9, e++, a[9]++;
						for (; e <= 279;) T[2 * e + 1] = 7, e++, a[7]++;
						for (; e <= 287;) T[2 * e + 1] = 8, e++, a[8]++;
						for (V(T, u + 1, a), e = 0; e < d; e++) E[2 * e + 1] = 5, E[2 * e] = B(e, 5);
						A = new P(T, x, l + 1, u, m), j = new P(E, S, 0, d, m), M = new P([], C, 0, f, g);
					}(), !0), e.l_desc = new F(e.dyn_ltree, A), e.d_desc = new F(e.dyn_dtree, j), e.bl_desc = new F(e.bl_tree, M), e.bi_buf = 0, e.bi_valid = 0, H(e);
				}, n._tr_stored_block = Y, n._tr_flush_block = function(e, t, n, r) {
					var o, s, c = 0;
					0 < e.level ? (e.strm.data_type === 2 && (e.strm.data_type = function(e) {
						var t, n = 4093624447;
						for (t = 0; t <= 31; t++, n >>>= 1) if (1 & n && e.dyn_ltree[2 * t] !== 0) return i;
						if (e.dyn_ltree[18] !== 0 || e.dyn_ltree[20] !== 0 || e.dyn_ltree[26] !== 0) return a;
						for (t = 32; t < l; t++) if (e.dyn_ltree[2 * t] !== 0) return a;
						return i;
					}(e)), q(e, e.l_desc), q(e, e.d_desc), c = function(e) {
						var t;
						for (J(e, e.dyn_ltree, e.l_desc.max_code), J(e, e.dyn_dtree, e.d_desc.max_code), q(e, e.bl_desc), t = f - 1; 3 <= t && e.bl_tree[2 * w[t] + 1] === 0; t--);
						return e.opt_len += 3 * (t + 1) + 5 + 5 + 4, t;
					}(e), o = e.opt_len + 3 + 7 >>> 3, (s = e.static_len + 3 + 7 >>> 3) <= o && (o = s)) : o = s = n + 5, n + 4 <= o && t !== -1 ? Y(e, t, n, r) : e.strategy === 4 || s === o ? (R(e, 2 + +!!r, 3), K(e, T, E)) : (R(e, 4 + +!!r, 3), function(e, t, n, r) {
						var i;
						for (R(e, t - 257, 5), R(e, n - 1, 5), R(e, r - 4, 4), i = 0; i < r; i++) R(e, e.bl_tree[2 * w[i] + 1], 3);
						ee(e, e.dyn_ltree, t - 1), ee(e, e.dyn_dtree, n - 1);
					}(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, c + 1), K(e, e.dyn_ltree, e.dyn_dtree)), H(e), r && U(e);
				}, n._tr_tally = function(e, t, n) {
					return e.pending_buf[e.d_buf + 2 * e.last_lit] = t >>> 8 & 255, e.pending_buf[e.d_buf + 2 * e.last_lit + 1] = 255 & t, e.pending_buf[e.l_buf + e.last_lit] = 255 & n, e.last_lit++, t === 0 ? e.dyn_ltree[2 * n]++ : (e.matches++, t--, e.dyn_ltree[2 * (O[n] + l + 1)]++, e.dyn_dtree[2 * I(t)]++), e.last_lit === e.lit_bufsize - 1;
				}, n._tr_align = function(e) {
					R(e, 2, 3), z(e, _, T), function(e) {
						e.bi_valid === 16 ? (L(e, e.bi_buf), e.bi_buf = 0, e.bi_valid = 0) : 8 <= e.bi_valid && (e.pending_buf[e.pending++] = 255 & e.bi_buf, e.bi_buf >>= 8, e.bi_valid -= 8);
					}(e);
				};
			}, { "../utils/common": 41 }],
			53: [function(e, t, n) {
				t.exports = function() {
					this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
				};
			}, {}],
			54: [function(e, t, n) {
				(function(e) {
					(function(e, t) {
						if (!e.setImmediate) {
							var n, r, i, a, o = 1, s = {}, c = !1, l = e.document, u = Object.getPrototypeOf && Object.getPrototypeOf(e);
							u = u && u.setTimeout ? u : e, n = {}.toString.call(e.process) === "[object process]" ? function(e) {
								process.nextTick(function() {
									f(e);
								});
							} : function() {
								if (e.postMessage && !e.importScripts) {
									var t = !0, n = e.onmessage;
									return e.onmessage = function() {
										t = !1;
									}, e.postMessage("", "*"), e.onmessage = n, t;
								}
							}() ? (a = "setImmediate$" + Math.random() + "$", e.addEventListener ? e.addEventListener("message", p, !1) : e.attachEvent("onmessage", p), function(t) {
								e.postMessage(a + t, "*");
							}) : e.MessageChannel ? ((i = new MessageChannel()).port1.onmessage = function(e) {
								f(e.data);
							}, function(e) {
								i.port2.postMessage(e);
							}) : l && "onreadystatechange" in l.createElement("script") ? (r = l.documentElement, function(e) {
								var t = l.createElement("script");
								t.onreadystatechange = function() {
									f(e), t.onreadystatechange = null, r.removeChild(t), t = null;
								}, r.appendChild(t);
							}) : function(e) {
								setTimeout(f, 0, e);
							}, u.setImmediate = function(e) {
								typeof e != "function" && (e = Function("" + e));
								for (var t = Array(arguments.length - 1), r = 0; r < t.length; r++) t[r] = arguments[r + 1];
								return s[o] = {
									callback: e,
									args: t
								}, n(o), o++;
							}, u.clearImmediate = d;
						}
						function d(e) {
							delete s[e];
						}
						function f(e) {
							if (c) setTimeout(f, 0, e);
							else {
								var n = s[e];
								if (n) {
									c = !0;
									try {
										(function(e) {
											var n = e.callback, r = e.args;
											switch (r.length) {
												case 0:
													n();
													break;
												case 1:
													n(r[0]);
													break;
												case 2:
													n(r[0], r[1]);
													break;
												case 3:
													n(r[0], r[1], r[2]);
													break;
												default: n.apply(t, r);
											}
										})(n);
									} finally {
										d(e), c = !1;
									}
								}
							}
						}
						function p(t) {
							t.source === e && typeof t.data == "string" && t.data.indexOf(a) === 0 && f(+t.data.slice(a.length));
						}
					})(typeof self > "u" ? e === void 0 ? this : e : self);
				}).call(this, typeof global < "u" ? global : typeof self < "u" ? self : typeof window < "u" ? window : {});
			}, {}]
		}, {}, [10])(10);
	});
})), ue = /* @__PURE__ */ X(((e, t) => {
	(function(t, n) {
		typeof define == "function" && define.amd ? define([], n) : e === void 0 ? (n(), t.FileSaver = { exports: {} }.exports) : n();
	})(e, function() {
		function e(e, t) {
			return t === void 0 ? t = { autoBom: !1 } : typeof t != "object" && (console.warn("Deprecated: Expected third argument to be a object"), t = { autoBom: !t }), t.autoBom && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob(["﻿", e], { type: e.type }) : e;
		}
		function n(e, t, n) {
			var r = new XMLHttpRequest();
			r.open("GET", e), r.responseType = "blob", r.onload = function() {
				s(r.response, t, n);
			}, r.onerror = function() {
				console.error("could not download file");
			}, r.send();
		}
		function r(e) {
			var t = new XMLHttpRequest();
			t.open("HEAD", e, !1);
			try {
				t.send();
			} catch {}
			return 200 <= t.status && 299 >= t.status;
		}
		function i(e) {
			try {
				e.dispatchEvent(new MouseEvent("click"));
			} catch {
				var t = document.createEvent("MouseEvents");
				t.initMouseEvent("click", !0, !0, window, 0, 0, 0, 80, 20, !1, !1, !1, !1, 0, null), e.dispatchEvent(t);
			}
		}
		var a = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof global == "object" && global.global === global ? global : void 0, o = a.navigator && /Macintosh/.test(navigator.userAgent) && /AppleWebKit/.test(navigator.userAgent) && !/Safari/.test(navigator.userAgent), s = a.saveAs || (typeof window != "object" || window !== a ? function() {} : "download" in HTMLAnchorElement.prototype && !o ? function(e, t, o) {
			var s = a.URL || a.webkitURL, c = document.createElement("a");
			t = t || e.name || "download", c.download = t, c.rel = "noopener", typeof e == "string" ? (c.href = e, c.origin === location.origin ? i(c) : r(c.href) ? n(e, t, o) : i(c, c.target = "_blank")) : (c.href = s.createObjectURL(e), setTimeout(function() {
				s.revokeObjectURL(c.href);
			}, 4e4), setTimeout(function() {
				i(c);
			}, 0));
		} : "msSaveOrOpenBlob" in navigator ? function(t, a, o) {
			if (a = a || t.name || "download", typeof t != "string") navigator.msSaveOrOpenBlob(e(t, o), a);
			else if (r(t)) n(t, a, o);
			else {
				var s = document.createElement("a");
				s.href = t, s.target = "_blank", setTimeout(function() {
					i(s);
				});
			}
		} : function(e, t, r, i) {
			if (i ||= open("", "_blank"), i && (i.document.title = i.document.body.innerText = "downloading..."), typeof e == "string") return n(e, t, r);
			var s = e.type === "application/octet-stream", c = /constructor/i.test(a.HTMLElement) || a.safari, l = /CriOS\/[\d]+/.test(navigator.userAgent);
			if ((l || s && c || o) && typeof FileReader < "u") {
				var u = new FileReader();
				u.onloadend = function() {
					var e = u.result;
					e = l ? e : e.replace(/^data:[^;]*;/, "data:attachment/file;"), i ? i.location.href = e : location = e, i = null;
				}, u.readAsDataURL(e);
			} else {
				var d = a.URL || a.webkitURL, f = d.createObjectURL(e);
				i ? i.location = f : location.href = f, i = null, setTimeout(function() {
					d.revokeObjectURL(f);
				}, 4e4);
			}
		});
		a.saveAs = s.saveAs = s, t !== void 0 && (t.exports = s);
	});
})), de = /* @__PURE__ */ ce(le()), fe = /* @__PURE__ */ ce(ue()), pe = class extends Error {
	constructor(e) {
		super(e), this.name = "Eta Error";
	}
}, me = class extends pe {
	constructor(e) {
		super(e), this.name = "EtaParser Error";
	}
}, he = class extends pe {
	constructor(e) {
		super(e), this.name = "EtaRuntime Error";
	}
}, ge = class extends pe {
	constructor(e) {
		super(e), this.name = "EtaNameResolution Error";
	}
};
function Q(e, t, n) {
	let r = t.slice(0, n).split(/\n/), i = r.length, a = r[i - 1].length + 1;
	throw e += " at line " + i + " col " + a + ":\n\n  " + t.split(/\n/)[i - 1] + "\n  " + Array(a).join(" ") + "^", new me(e);
}
function _e(e, t, n, r) {
	let i = t.split("\n"), a = Math.max(n - 3, 0), o = Math.min(i.length, n + 3), s = r, c = i.slice(a, o).map((e, t) => {
		let r = t + a + 1;
		return (r === n ? " >> " : "    ") + r + "| " + e;
	}).join("\n"), l = new he((s ? s + ":" + n + "\n" : "line " + n + "\n") + c + "\n\n" + e.message);
	throw l.name = e.name, l.cause = e, l;
}
var ve = (async () => {}).constructor;
function ye(e, t) {
	let n = this.config, r = t?.async ? ve : Function;
	try {
		return new r(n.varName, "options", this.compileToString.call(this, e, t));
	} catch (n) {
		throw n instanceof SyntaxError ? new me("Bad template syntax\n\n" + n.message + "\n" + Array(n.message.length + 1).join("=") + "\n" + this.compileToString.call(this, e, t) + "\n") : n;
	}
}
function be(e, t) {
	let n = this.config, r = t?.async, i = this.compileBody, a = this.parse.call(this, e), o = `${n.functionHeader}
let include = (__eta_t, __eta_d) => this.render(__eta_t, {...${n.varName}, ...(__eta_d ?? {})}, options);
let includeAsync = (__eta_t, __eta_d) => this.renderAsync(__eta_t, {...${n.varName}, ...(__eta_d ?? {})}, options);

let __eta = {res: "", e: this.config.escapeFunction, f: this.config.filterFunction, blocks: {}${n.debug ? ", line: 1, templateStr: \"" + e.replace(/\\|"/g, "\\$&").replace(/\r\n|\n|\r/g, "\\n") + "\"" : ""}};

function layout(path, data) {
  __eta.layout = path;
  __eta.layoutData = data;
}${n.debug ? "try {" : ""}${n.useWith ? "with(" + n.varName + "||{}){" : ""}

function ${n.outputFunctionName}(s){__eta.res+=s;}
function capture(fn){const s=__eta.res;__eta.res='';try{fn();return __eta.res}finally{__eta.res=s;}}
async function captureAsync(fn){const s=__eta.res;__eta.res='';try{await fn();return __eta.res}finally{__eta.res=s;}}
function block(name,fn){if(__eta.layout){if(fn){__eta.blocks[name]=capture(fn);}return '';}const b=${n.varName}.__blocks||{};if(name in b){return b[name];}return fn?capture(fn):'';}
async function blockAsync(name,fn){if(__eta.layout){if(fn){__eta.blocks[name]=await captureAsync(fn);}return '';}const b=${n.varName}.__blocks||{};if(name in b){return b[name];}return fn?await captureAsync(fn):'';}

${i.call(this, a)}
if (__eta.layout) {
  __eta.res = ${r ? "await includeAsync" : "include"} (__eta.layout, {...${n.varName}, body: __eta.res, ...__eta.layoutData, __blocks: __eta.blocks});
}
${n.useWith ? "}" : ""}${n.debug ? "} catch (e) { this.RuntimeErr(e, __eta.templateStr, __eta.line, options.filepath) }" : ""}
return __eta.res;
`;
	if (n.plugins) for (let e = 0; e < n.plugins.length; e++) {
		let t = n.plugins[e];
		t.processFnString && (o = t.processFnString(o, n));
	}
	return o;
}
function xe(e) {
	let t = this.config, n = 0, r = e.length, i = "";
	for (; n < r; n++) {
		let r = e[n];
		if (typeof r == "string") i += "__eta.res+='" + r + "';\n";
		else {
			let e = r.t, n = r.val || "";
			t.debug && (i += "__eta.line=" + r.lineNo + "\n"), e === "r" ? (t.autoFilter && (n = "__eta.f(" + n + ")"), i += "__eta.res+=" + n + ";\n") : e === "i" ? (t.autoFilter && (n = "__eta.f(" + n + ")"), t.autoEscape && (n = "__eta.e(" + n + ")"), i += "__eta.res+=" + n + ";\n") : e === "e" ? i += n + "\n" : Object.hasOwn(t.customTags, e) && (i += `__eta.res+=this.config.customTags[${JSON.stringify(e)}](${JSON.stringify(n)},${t.varName});\n`);
		}
	}
	return i;
}
function Se(e, t, n, r) {
	let i, a;
	return Array.isArray(t.autoTrim) ? (i = t.autoTrim[1], a = t.autoTrim[0]) : i = a = t.autoTrim, (n || n === !1) && (i = n), (r || r === !1) && (a = r), !a && !i ? e : i === "slurp" && a === "slurp" ? e.trim() : (i === "_" || i === "slurp" ? e = e.trimStart() : (i === "-" || i === "nl") && (e = e.replace(/^(?:\r\n|\n|\r)/, "")), a === "_" || a === "slurp" ? e = e.trimEnd() : (a === "-" || a === "nl") && (e = e.replace(/(?:\r\n|\n|\r)$/, "")), e);
}
var Ce = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
};
function we(e) {
	return Ce[e];
}
function Te(e) {
	let t = String(e);
	return /[&<>"']/.test(t) ? t.replace(/[&<>"']/g, we) : t;
}
var Ee = {
	autoEscape: !0,
	autoFilter: !1,
	autoTrim: [!1, "nl"],
	cache: !1,
	cacheFilepaths: !0,
	customTags: {},
	debug: !1,
	escapeFunction: Te,
	filterFunction: (e) => String(e),
	outputFunctionName: "output",
	functionHeader: "",
	parse: {
		exec: "",
		interpolate: "=",
		raw: "~"
	},
	plugins: [],
	rmWhitespace: !1,
	tags: ["<%", "%>"],
	useWith: !1,
	varName: "it",
	defaultExtension: ".eta"
}, De = /`(?:\\[\s\S]|\${(?:[^{}]|{(?:[^{}]|{[^}]*})*})*}|(?!\${)[^\\`])*`/g, Oe = /'(?:\\[\s\w"'\\`]|[^\n\r'\\])*?'/g, ke = /"(?:\\[\s\w"'\\`]|[^\n\r"\\])*?"/g;
function Ae(e) {
	return e.replace(/[.*+\-?^${}()|[\]\\]/g, "\\$&");
}
function je(e, t) {
	return e.slice(0, t).split("\n").length;
}
function Me(e) {
	let t = this.config, n = [], r = !1, i = 0, a = t.parse, o = Object.keys(t.customTags);
	if (t.plugins) for (let n = 0; n < t.plugins.length; n++) {
		let r = t.plugins[n];
		r.processTemplate && (e = r.processTemplate(e, t));
	}
	t.rmWhitespace && (e = e.replace(/[\r\n]+/g, "\n").replace(/^\s+|\s+$/gm, "")), De.lastIndex = 0, Oe.lastIndex = 0, ke.lastIndex = 0;
	function s(e, i) {
		e && (e = Se(e, t, r, i), e && (e = e.replace(/\\|'/g, "\\$&").replace(/\r\n|\n|\r/g, "\\n"), n.push(e)));
	}
	let c = [
		a.exec,
		a.interpolate,
		a.raw,
		...o
	].reduce((e, t) => e && t ? e + "|" + Ae(t) : t ? Ae(t) : e, ""), l = RegExp(Ae(t.tags[0]) + "(-|_)?\\s*(" + c + ")?\\s*", "g"), u = RegExp("'|\"|`|\\/\\*|(\\s*(-|_)?" + Ae(t.tags[1]) + ")", "g"), d;
	for (; d = l.exec(e);) {
		let c = e.slice(i, d.index);
		i = d[0].length + d.index;
		let f = d[1], p = d[2] || "";
		s(c, f), u.lastIndex = i;
		let m, h = !1;
		for (; m = u.exec(e);) if (m[1]) {
			let t = e.slice(i, m.index);
			l.lastIndex = i = u.lastIndex, r = m[2], h = {
				t: p === a.exec ? "e" : p === a.raw ? "r" : p === a.interpolate ? "i" : o.includes(p) ? p : "",
				val: t
			};
			break;
		} else {
			let t = m[0];
			if (t === "/*") {
				let t = e.indexOf("*/", u.lastIndex);
				t === -1 && Q("unclosed comment", e, m.index), u.lastIndex = t;
			} else t === "'" ? (Oe.lastIndex = m.index, Oe.exec(e) ? u.lastIndex = Oe.lastIndex : Q("unclosed string", e, m.index)) : t === "\"" ? (ke.lastIndex = m.index, ke.exec(e) ? u.lastIndex = ke.lastIndex : Q("unclosed string", e, m.index)) : t === "`" && (De.lastIndex = m.index, De.exec(e) ? u.lastIndex = De.lastIndex : Q("unclosed string", e, m.index));
		}
		h ? (t.debug && (h.lineNo = je(e, d.index)), n.push(h)) : Q("unclosed tag", e, d.index);
	}
	if (s(e.slice(i, e.length), !1), t.plugins) for (let e = 0; e < t.plugins.length; e++) {
		let r = t.plugins[e];
		r.processAST && (n = r.processAST(n, t));
	}
	return n;
}
function Ne(e, t) {
	let n = t?.async ? this.templatesAsync : this.templatesSync;
	if (this.resolvePath && this.readFile && !e.startsWith("@")) {
		let e = t.filepath, r = n.get(e);
		if (this.config.cache && r) return r;
		{
			let r = this.readFile(e), i = this.compile(r, t);
			return this.config.cache && n.define(e, i), i;
		}
	}
	{
		let t = n.get(e);
		if (t) return t;
		throw new ge(`Failed to get template '${e}'`);
	}
}
function Pe(e, t, n) {
	let r, i = {
		...n,
		async: !1
	};
	return typeof e == "string" ? (this.resolvePath && this.readFile && !e.startsWith("@") && (i.filepath = this.resolvePath(e, i)), r = Ne.call(this, e, i)) : r = e, r.call(this, t, i);
}
function Fe(e, t, n) {
	let r, i = {
		...n,
		async: !0
	};
	typeof e == "string" ? (this.resolvePath && this.readFile && !e.startsWith("@") && (i.filepath = this.resolvePath(e, i)), r = Ne.call(this, e, i)) : r = e;
	let a = r.call(this, t, i);
	return Promise.resolve(a);
}
function Ie(e, t) {
	let n = this.compile(e, { async: !1 });
	return Pe.call(this, n, t);
}
function Le(e, t) {
	let n = this.compile(e, { async: !0 });
	return Fe.call(this, n, t);
}
var Re = class {
	constructor(e) {
		this.cache = e;
	}
	define(e, t) {
		this.cache[e] = t;
	}
	get(e) {
		return this.cache[e];
	}
	remove(e) {
		delete this.cache[e];
	}
	reset() {
		this.cache = {};
	}
	load(e) {
		this.cache = {
			...this.cache,
			...e
		};
	}
}, ze = class {
	constructor(e) {
		this.config = e ? {
			...Ee,
			...e
		} : { ...Ee };
		let t = [
			this.config.parse.exec,
			this.config.parse.interpolate,
			this.config.parse.raw,
			"-",
			"_"
		];
		for (let e of Object.keys(this.config.customTags)) if (t.includes(e)) throw new pe(`Custom tag prefix "${e}" conflicts with a built-in prefix`);
	}
	config;
	RuntimeErr = _e;
	compile = ye;
	compileToString = be;
	compileBody = xe;
	parse = Me;
	render = Pe;
	renderAsync = Fe;
	renderString = Ie;
	renderStringAsync = Le;
	filepathCache = {};
	templatesSync = new Re({});
	templatesAsync = new Re({});
	resolvePath = null;
	readFile = null;
	configure(e) {
		this.config = {
			...this.config,
			...e
		};
	}
	withConfig(e) {
		return {
			...this,
			config: {
				...this.config,
				...e
			}
		};
	}
	loadTemplate(e, t, n) {
		if (typeof t == "string") (n?.async ? this.templatesAsync : this.templatesSync).define(e, this.compile(t, n));
		else {
			let r = this.templatesSync;
			(t.constructor.name === "AsyncFunction" || n?.async) && (r = this.templatesAsync), r.define(e, t);
		}
	}
}, Be = new class extends ze {}({ autoTrim: !1 });
function $(e, t) {
	return Be.renderString(e, t);
}
//#endregion
//#region scripts/src/lib/template/templates/gradle/groovy/build.gradle.eta?raw
var Ve = "<% if (it.kotlin) { -%>\nimport org.jetbrains.kotlin.gradle.dsl.JvmTarget\n\n<% } -%>\nplugins {\n<% const loomSuffix = it.unobfuscated ? '' : '-remap'; -%>\n	id 'net.fabricmc.fabric-loom<%= loomSuffix %>' version \"${loom_version}\"\n	id 'maven-publish'\n<% if (it.kotlin) { -%>\n	id \"org.jetbrains.kotlin.jvm\" version \"<%= it.kotlin.kotlinVersion %>\"\n<% } -%>\n}\n\nrepositories {\n	// Add repositories to retrieve artifacts from in here.\n	// You should only use this when depending on other mods because\n	// Loom adds the essential maven repositories to download Minecraft and libraries from automatically.\n	// See https://docs.gradle.org/current/userguide/declaring_repositories.html\n	// for more information about repositories.\n}\n\n<% if (it.splitSources) { -%>\nloom {\n	splitEnvironmentSourceSets()\n\n	mods {\n		\"<%= it.modid %>\" {\n			sourceSet sourceSets.main\n			sourceSet sourceSets.client\n		}\n	}\n}\n\n<% } -%>\n<% if (it.dataGeneration) { -%>\nfabricApi {\n	configureDataGeneration {\n		client = true\n		modId = \"<%= it.modid %>\"\n	}\n}\n\n<% } -%>\ndependencies {\n<% const implementation = it.unobfuscated ? 'implementation' : 'modImplementation' -%>\n	// To change the versions see the gradle.properties file\n	minecraft \"com.mojang:minecraft:${project.minecraft_version}\"\n<% if (!it.unobfuscated) { -%>\n	mappings <% if (it.mojmap) { %>loom.officialMojangMappings()<% } else { %>\"net.fabricmc:yarn:${project.yarn_mappings}:v2\"<% } %>\n<% } -%>\n	<%= implementation %> \"net.fabricmc:fabric-loader:${project.loader_version}\"\n\n	// Fabric API. This is technically optional, but you probably want it anyway.\n	<%= implementation %> \"net.fabricmc.fabric-api:fabric-api:${project.fabric_api_version}\"\n<% if (it.kotlin) { -%>\n    <%= implementation %> \"net.fabricmc:fabric-language-kotlin:${project.fabric_kotlin_version}\"\n<% } -%>\n}\n\nprocessResources {\n	def version = project.version\n	inputs.property \"version\", version\n\n	filesMatching(\"fabric.mod.json\") {\n		expand \"version\": version\n	}\n}\n\ntasks.withType(JavaCompile).configureEach {\n	it.options.release = <%= it.java.release %>\n}\n\n<% if (it.kotlin) { -%>\nkotlin {\n	compilerOptions {\n		jvmTarget = JvmTarget.JVM_<%= it.java.compatibility %>\n	}\n}\n\n<% } -%>\njava {\n	// Loom will automatically attach sourcesJar to a RemapSourcesJar task and to the \"build\" task\n	// if it is present.\n	// If you remove this line, sources will not be generated.\n	withSourcesJar()\n\n	sourceCompatibility = JavaVersion.VERSION_<%= it.java.compatibility %>\n	targetCompatibility = JavaVersion.VERSION_<%= it.java.compatibility %>\n}\n\njar {\n	def projectName = project.name\n	inputs.property \"projectName\", projectName\n\n	from(\"LICENSE\") {\n		rename { \"${it}_$projectName\"}\n	}\n}\n\n// configure the maven publication\npublishing {\n	publications {\n		create(\"mavenJava\", MavenPublication) {\n			from components.java\n		}\n	}\n\n	// See https://docs.gradle.org/current/userguide/publishing_maven.html for information on how to set up publishing.\n	repositories {\n		// Add repositories to publish to here.\n		// Notice: This block does NOT have the same function as the block in the top level.\n		// The repositories here will be used for publishing your artifact, not for\n		// retrieving dependencies.\n	}\n}\n", He = "pluginManagement {\n	repositories {\n		maven {\n			name = 'Fabric'\n			url = 'https://maven.fabricmc.net/'\n		}\n		mavenCentral()\n		gradlePluginPortal()\n	}\n}\n\n// Should match your modid\nrootProject.name = '<%= it.modid %>'\n", Ue = {
	compatibility: "1_8",
	mixin: "JAVA_8",
	release: 8
}, We = {
	compatibility: "16",
	mixin: "JAVA_16",
	release: 16
}, Ge = {
	compatibility: "17",
	mixin: "JAVA_17",
	release: 17
}, Ke = {
	compatibility: "21",
	mixin: "JAVA_21",
	release: 21
}, qe = {
	compatibility: "25",
	mixin: "JAVA_25",
	release: 25
};
function Je(e) {
	let t = G(e), n = q(e);
	return t >= 26 ? qe : n <= 16 ? Ue : n == 17 ? We : n <= 19 || n == 20 && U(e) <= 4 ? Ge : Ke;
}
var Ye = /^[a-z_][a-z0-9_]*(\.[a-z_][a-z0-9_]*)*$/, Xe = "abstract continue for new switch assert default goto package synchronized\n	boolean do if private this break double implements protected throw byte else\n	import public throws case enum instanceof return transient catch extends int\n	short try char final interface static void class finally long strictfp\n	volatile const float native super while _ true false null".split(/\s+/), Ze = [
	"net.minecraft.",
	"com.mojang.",
	"net.fabricmc.",
	"java."
];
function Qe(e) {
	let t = [];
	Ye.test(e.toLowerCase()) || t.push("Package name is not a valid Java package name!");
	let n = e.split(".").filter((e) => Xe.includes(e));
	n.length != 0 && t.push(`Package name contains illegal component: '${n[0]}'`);
	for (let n of Ze) e.toLowerCase().startsWith(n) ? t.push(`Package name starts with '${n}', which is reserved!`) : e.toLowerCase() + "." == n && t.push(`Package name is '${n}', which is reserved!`);
	return t;
}
var $e = [
	"zero",
	"one",
	"two",
	"three",
	"four",
	"five",
	"six",
	"seven",
	"eight",
	"nine"
];
function et(e) {
	let t = e.match(/^\d+/);
	if (!(t && t[0])) return [e];
	let n = t[0], r = e.substring(n.length);
	return [...n.split("").map((e) => $e[parseInt(e)]), r];
}
function tt(e) {
	return e.filter(Boolean).map((e) => e[0].toUpperCase() + e.slice(1)).join("");
}
function nt(e) {
	return tt(et(tt(e.split(/\b/).map((e) => e.replaceAll(/\W/g, "")))));
}
function rt(e) {
	return e.toLowerCase().replaceAll(/[\s/]+/g, ".").replaceAll(/[^a-z0-9_\.]/g, "");
}
//#endregion
//#region scripts/src/lib/template/gradlegroovy.ts
async function it(e, t) {
	await e.write("build.gradle", $(Ve, {
		...t,
		java: Je(t.minecraftVersion)
	})), await e.write("settings.gradle", $(He, t));
}
//#endregion
//#region scripts/src/lib/template/templates/gradle/kotlin/build.gradle.kts.eta?raw
var at = "<% if (it.kotlin) { -%>\nimport org.jetbrains.kotlin.gradle.dsl.JvmTarget\n\n<% } -%>\nplugins {\n<% const pluginSuffix = it.unobfuscated ? '' : '-remap' -%>\n	id(\"net.fabricmc.fabric-loom<%= pluginSuffix %>\")\n	`maven-publish`\n<% if (it.kotlin) { -%>\n	id(\"org.jetbrains.kotlin.jvm\") version \"<%= it.kotlin.kotlinVersion %>\"\n<% } -%>\n}\n\nrepositories {\n	// Add repositories to retrieve artifacts from in here.\n	// You should only use this when depending on other mods because\n	// Loom adds the essential maven repositories to download Minecraft and libraries from automatically.\n	// See https://docs.gradle.org/current/userguide/declaring_repositories.html\n	// for more information about repositories.\n}\n\n<% if (it.splitSources) { -%>\nloom {\n	splitEnvironmentSourceSets()\n\n	mods {\n		register(\"<%= it.modid %>\") {\n			sourceSet(sourceSets.main.get())\n			sourceSet(sourceSets.getByName(\"client\"))\n		}\n	}\n}\n\n<% } -%>\n<% if (it.dataGeneration) { -%>\nfabricApi {\n	configureDataGeneration {\n		client = true\n		modId = \"<%= it.modid %>\"\n	}\n}\n\n<% } -%>\ndependencies {\n<% const implementation = it.unobfuscated ? 'implementation' : 'modImplementation' -%>\n	// To change the versions see the gradle.properties file\n	minecraft(\"com.mojang:minecraft:${providers.gradleProperty(\"minecraft_version\").get()}\")\n<% if (!it.unobfuscated) { -%>\n    mappings(<% if(it.mojmap) { %>loom.officialMojangMappings()<% } else { %>\"net.fabricmc:yarn:${providers.gradleProperty(\"yarn_mappings\").get()}:v2\"<% } %>)\n<% } -%>\n	<%= implementation %>(\"net.fabricmc:fabric-loader:${providers.gradleProperty(\"loader_version\").get()}\")\n\n	// Fabric API. This is technically optional, but you probably want it anyway.\n	<%= implementation %>(\"net.fabricmc.fabric-api:fabric-api:${providers.gradleProperty(\"fabric_api_version\").get()}\")\n<% if (it.kotlin) { -%>\n    <%= implementation %>(\"net.fabricmc:fabric-language-kotlin:${providers.gradleProperty(\"fabric_kotlin_version\").get()}\")\n<% } -%>\n}\n\ntasks.processResources {\n	val version = version\n	inputs.property(\"version\", version)\n\n	filesMatching(\"fabric.mod.json\") {\n		expand(\"version\" to version)\n	}\n}\n\ntasks.withType<JavaCompile>().configureEach {\n	options.release = <%= it.java.release %>\n}\n\n<% if (it.kotlin) { -%>\nkotlin {\n	compilerOptions {\n		jvmTarget = JvmTarget.JVM_<%= it.java.compatibility %>\n	}\n}\n\n<% } -%>\njava {\n	// Loom will automatically attach sourcesJar to a RemapSourcesJar task and to the \"build\" task\n	// if it is present.\n	// If you remove this line, sources will not be generated.\n	withSourcesJar()\n\n	sourceCompatibility = JavaVersion.VERSION_<%= it.java.compatibility %>\n	targetCompatibility = JavaVersion.VERSION_<%= it.java.compatibility %>\n}\n\ntasks.jar {\n	val projectName = project.name\n	inputs.property(\"projectName\", projectName)\n\n	from(\"LICENSE\") {\n		rename { \"${it}_$projectName\" }\n	}\n}\n\n// configure the maven publication\npublishing {\n	publications {\n		register<MavenPublication>(\"mavenJava\") {\n			from(components[\"java\"])\n		}\n	}\n\n	// See https://docs.gradle.org/current/userguide/publishing_maven.html for information on how to set up publishing.\n	repositories {\n		// Add repositories to publish to here.\n		// Notice: This block does NOT have the same function as the block in the top level.\n		// The repositories here will be used for publishing your artifact, not for\n		// retrieving dependencies.\n	}\n}\n", ot = "pluginManagement {\n	repositories {\n		maven {\n			name = \"Fabric\"\n			url = uri(\"https://maven.fabricmc.net/\")\n		}\n		mavenCentral()\n		gradlePluginPortal()\n	}\n\n	plugins {\n<% const pluginSuffix = it.unobfuscated ? '' : '-remap' -%>\n		id(\"net.fabricmc.fabric-loom<%= pluginSuffix %>\") version providers.gradleProperty(\"loom_version\")\n	}\n}\n\n// Should match your modid\nrootProject.name = \"<%= it.modid %>\"\n";
//#endregion
//#region scripts/src/lib/template/gradlekotlin.ts
async function st(e, t) {
	await e.write("build.gradle.kts", $(at, {
		...t,
		java: Je(t.minecraftVersion)
	})), await e.write("settings.gradle.kts", $(ot, t));
}
//#endregion
//#region scripts/src/lib/template/templates/gradle/gradle.properties.eta?raw
var ct = "# Done to increase the memory available to gradle.\norg.gradle.jvmargs=-Xmx1G\norg.gradle.parallel=true\norg.gradle.configuration-cache=true\n\n# Fabric Properties\n# check these on https://fabricmc.net/develop\nminecraft_version=<%= it.minecraftVersion %>\n<% if (!it.mojmap && !it.unobfuscated) { -%>\nyarn_mappings=<%= it.yarnVersion %>\n<% } -%>\nloader_version=<%= it.loaderVersion %>\nloom_version=1.20-SNAPSHOT\n<% if (it.kotlin) { -%>\nfabric_kotlin_version=<%= it.kotlin.fabricKotlinAdapterVersion %>\n<% } -%>\n\n# Mod Properties\nversion=1.0.0\ngroup=<%= it.packageName %>\n\n# Dependencies\nfabric_api_version=<%= it.fabricVersion %>\n";
//#endregion
//#region scripts/src/lib/template/gradle.ts
async function lt(e, t) {
	await e.write("gradle.properties", $(ct, t)), t.gradleKotlin ? await st(e, t) : await it(e, t);
}
//#endregion
//#region scripts/src/lib/template/utils.ts
function ut(e) {
	for (var t = globalThis.atob(e), n = t.length, r = new Uint8Array(n), i = 0; i < n; i++) r[i] = t.charCodeAt(i);
	return r.buffer;
}
//#endregion
//#region scripts/src/lib/template/templates/gradle/wrapper/gradlew?raw
var dt = "#!/bin/sh\n\n#\n# Copyright © 2015 the original authors.\n#\n# Licensed under the Apache License, Version 2.0 (the \"License\");\n# you may not use this file except in compliance with the License.\n# You may obtain a copy of the License at\n#\n#      https://www.apache.org/licenses/LICENSE-2.0\n#\n# Unless required by applicable law or agreed to in writing, software\n# distributed under the License is distributed on an \"AS IS\" BASIS,\n# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\n# See the License for the specific language governing permissions and\n# limitations under the License.\n#\n# SPDX-License-Identifier: Apache-2.0\n#\n\n##############################################################################\n#\n#   gradlew start up script for POSIX generated by Gradle.\n#\n#   Important for running:\n#\n#   (1) You need a POSIX-compliant shell to run this script. If your /bin/sh is\n#       noncompliant, but you have some other compliant shell such as ksh or\n#       bash, then to run this script, type that shell name before the whole\n#       command line, like:\n#\n#           ksh gradlew\n#\n#       Busybox and similar reduced shells will NOT work, because this script\n#       requires all of these POSIX shell features:\n#         * functions;\n#         * expansions «$var», «${var}», «${var:-default}», «${var+SET}»,\n#           «${var#prefix}», «${var%suffix}», and «$( cmd )»;\n#         * compound commands having a testable exit status, especially «case»;\n#         * various built-in commands including «command», «set», and «ulimit».\n#\n#   Important for patching:\n#\n#   (2) This script targets any POSIX shell, so it avoids extensions provided\n#       by Bash, Ksh, etc; in particular arrays are avoided.\n#\n#       The \"traditional\" practice of packing multiple parameters into a\n#       space-separated string is a well documented source of bugs and security\n#       problems, so this is (mostly) avoided, by progressively accumulating\n#       options in \"$@\", and eventually passing that to Java.\n#\n#       Where the inherited environment variables (DEFAULT_JVM_OPTS, JAVA_OPTS,\n#       and GRADLE_OPTS) rely on word-splitting, this is performed explicitly;\n#       see the in-line comments for details.\n#\n#       There are tweaks for specific operating systems such as AIX, CygWin,\n#       Darwin, MinGW, and NonStop.\n#\n#   (3) This script is generated from the Groovy template\n#       https://github.com/gradle/gradle/blob/3d91ce3b8caaf77ad09f381f43615b715b53f72c/platforms/jvm/plugins-application/src/main/resources/org/gradle/api/internal/plugins/unixStartScript.txt\n#       within the Gradle project.\n#\n#       You can find Gradle at https://github.com/gradle/gradle/.\n#\n##############################################################################\n\n# Attempt to set APP_HOME\n\n# Resolve links: $0 may be a link\napp_path=$0\n\n# Need this for daisy-chained symlinks.\nwhile\n    APP_HOME=${app_path%\"${app_path##*/}\"}  # leaves a trailing /; empty if no leading path\n    [ -h \"$app_path\" ]\ndo\n    ls=$( ls -ld \"$app_path\" )\n    link=${ls#*' -> '}\n    case $link in             #(\n      /*)   app_path=$link ;; #(\n      *)    app_path=$APP_HOME$link ;;\n    esac\ndone\n\n# This is normally unused\n# shellcheck disable=SC2034\nAPP_BASE_NAME=${0##*/}\n# Discard cd standard output in case $CDPATH is set (https://github.com/gradle/gradle/issues/25036)\nAPP_HOME=$( cd -P \"${APP_HOME:-./}\" > /dev/null && printf '%s\\n' \"$PWD\" ) || exit\n\n# Use the maximum available, or set MAX_FD != -1 to use that value.\nMAX_FD=maximum\n\nwarn () {\n    echo \"$*\"\n} >&2\n\ndie () {\n    echo\n    echo \"$*\"\n    echo\n    exit 1\n} >&2\n\n# OS specific support (must be 'true' or 'false').\ncygwin=false\nmsys=false\ndarwin=false\nnonstop=false\ncase \"$( uname )\" in                #(\n  CYGWIN* )         cygwin=true  ;; #(\n  Darwin* )         darwin=true  ;; #(\n  MSYS* | MINGW* )  msys=true    ;; #(\n  NONSTOP* )        nonstop=true ;;\nesac\n\n\n\n# Determine the Java command to use to start the JVM.\nif [ -n \"$JAVA_HOME\" ] ; then\n    if [ -x \"$JAVA_HOME/jre/sh/java\" ] ; then\n        # IBM's JDK on AIX uses strange locations for the executables\n        JAVACMD=$JAVA_HOME/jre/sh/java\n    else\n        JAVACMD=$JAVA_HOME/bin/java\n    fi\n    if [ ! -x \"$JAVACMD\" ] ; then\n        die \"ERROR: JAVA_HOME is set to an invalid directory: $JAVA_HOME\n\nPlease set the JAVA_HOME variable in your environment to match the\nlocation of your Java installation.\"\n    fi\nelse\n    JAVACMD=java\n    if ! command -v java >/dev/null 2>&1\n    then\n        die \"ERROR: JAVA_HOME is not set and no 'java' command could be found in your PATH.\n\nPlease set the JAVA_HOME variable in your environment to match the\nlocation of your Java installation.\"\n    fi\nfi\n\n# Increase the maximum file descriptors if we can.\nif ! \"$cygwin\" && ! \"$darwin\" && ! \"$nonstop\" ; then\n    case $MAX_FD in #(\n      max*)\n        # In POSIX sh, ulimit -H is undefined. That's why the result is checked to see if it worked.\n        # shellcheck disable=SC2039,SC3045\n        MAX_FD=$( ulimit -H -n ) ||\n            warn \"Could not query maximum file descriptor limit\"\n    esac\n    case $MAX_FD in  #(\n      '' | soft) :;; #(\n      *)\n        # In POSIX sh, ulimit -n is undefined. That's why the result is checked to see if it worked.\n        # shellcheck disable=SC2039,SC3045\n        ulimit -n \"$MAX_FD\" ||\n            warn \"Could not set maximum file descriptor limit to $MAX_FD\"\n    esac\nfi\n\n# Collect all arguments for the java command, stacking in reverse order:\n#   * args from the command line\n#   * the main class name\n#   * -classpath\n#   * -D...appname settings\n#   * --module-path (only if needed)\n#   * DEFAULT_JVM_OPTS, JAVA_OPTS, and GRADLE_OPTS environment variables.\n\n# For Cygwin or MSYS, switch paths to Windows format before running java\nif \"$cygwin\" || \"$msys\" ; then\n    APP_HOME=$( cygpath --path --mixed \"$APP_HOME\" )\n\n    JAVACMD=$( cygpath --unix \"$JAVACMD\" )\n\n    # Now convert the arguments - kludge to limit ourselves to /bin/sh\n    for arg do\n        if\n            case $arg in                                #(\n              -*)   false ;;                            # don't mess with options #(\n              /?*)  t=${arg#/} t=/${t%%/*}              # looks like a POSIX filepath\n                    [ -e \"$t\" ] ;;                      #(\n              *)    false ;;\n            esac\n        then\n            arg=$( cygpath --path --ignore --mixed \"$arg\" )\n        fi\n        # Roll the args list around exactly as many times as the number of\n        # args, so each arg winds up back in the position where it started, but\n        # possibly modified.\n        #\n        # NB: a `for` loop captures its iteration list before it begins, so\n        # changing the positional parameters here affects neither the number of\n        # iterations, nor the values presented in `arg`.\n        shift                   # remove old arg\n        set -- \"$@\" \"$arg\"      # push replacement arg\n    done\nfi\n\n\n# Add default JVM options here. You can also use JAVA_OPTS and GRADLE_OPTS to pass JVM options to this script.\nDEFAULT_JVM_OPTS='\"-Xmx64m\" \"-Xms64m\"'\n\n# Collect all arguments for the java command:\n#   * DEFAULT_JVM_OPTS, JAVA_OPTS, and optsEnvironmentVar are not allowed to contain shell fragments,\n#     and any embedded shellness will be escaped.\n#   * For example: A user cannot expect ${Hostname} to be expanded, as it is an environment variable and will be\n#     treated as '${Hostname}' itself on the command line.\n\nset -- \\\n        \"-Dorg.gradle.appname=$APP_BASE_NAME\" \\\n        -jar \"$APP_HOME/gradle/wrapper/gradle-wrapper.jar\" \\\n        \"$@\"\n\n# Stop when \"xargs\" is not available.\nif ! command -v xargs >/dev/null 2>&1\nthen\n    die \"xargs is not available\"\nfi\n\n# Use \"xargs\" to parse quoted args.\n#\n# With -n1 it outputs one arg per line, with the quotes and backslashes removed.\n#\n# In Bash we could simply go:\n#\n#   readarray ARGS < <( xargs -n1 <<<\"$var\" ) &&\n#   set -- \"${ARGS[@]}\" \"$@\"\n#\n# but POSIX shell has neither arrays nor command substitution, so instead we\n# post-process each arg (as a line of input to sed) to backslash-escape any\n# character that might be a shell metacharacter, then use eval to reverse\n# that process (while maintaining the separation between arguments), and wrap\n# the whole thing up as a single \"set\" statement.\n#\n# This will of course break if any of these variables contains a newline or\n# an unmatched quote.\n#\n\neval \"set -- $(\n        printf '%s\\n' \"$DEFAULT_JVM_OPTS $JAVA_OPTS $GRADLE_OPTS\" |\n        xargs -n1 |\n        sed ' s~[^-[:alnum:]+,./:=@_]~\\\\&~g; ' |\n        tr '\\n' ' '\n    )\" '\"$@\"'\n\nexec \"$JAVACMD\" \"$@\"\n", ft = "@rem\r\n@rem Copyright 2015 the original author or authors.\r\n@rem\r\n@rem Licensed under the Apache License, Version 2.0 (the \"License\");\r\n@rem you may not use this file except in compliance with the License.\r\n@rem You may obtain a copy of the License at\r\n@rem\r\n@rem      https://www.apache.org/licenses/LICENSE-2.0\r\n@rem\r\n@rem Unless required by applicable law or agreed to in writing, software\r\n@rem distributed under the License is distributed on an \"AS IS\" BASIS,\r\n@rem WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.\r\n@rem See the License for the specific language governing permissions and\r\n@rem limitations under the License.\r\n@rem\r\n@rem SPDX-License-Identifier: Apache-2.0\r\n@rem\r\n\r\n@if \"%DEBUG%\"==\"\" @echo off\r\n@rem ##########################################################################\r\n@rem\r\n@rem  gradlew startup script for Windows\r\n@rem\r\n@rem ##########################################################################\r\n\r\n@rem Set local scope for the variables, and ensure extensions are enabled\r\nsetlocal EnableExtensions\r\n\r\n@rem Catch executions from older scripts and ensure they exit cleanly.\r\n@rem This can be removed once we can be reasonably confident that few people\r\n@rem will be migrating directly to this new wrapper.\r\ngoto afterSafetyNet\r\n::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::\r\n::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::\r\n::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::\r\n::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::\r\n::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::\r\n::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::\r\n::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::\r\n::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::\r\n::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::\r\n::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::\r\n::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::\r\n::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::\r\n::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::\r\n::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::\r\n::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::\r\n::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::\r\n::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::\r\n::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::\r\n::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::\r\n::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::\r\ngoto exitWithErrorLevel\r\n:afterSafetyNet\r\n\r\nset DIRNAME=%~dp0\r\nif \"%DIRNAME%\"==\"\" set DIRNAME=.\r\n@rem This is normally unused\r\nset APP_BASE_NAME=%~n0\r\nset APP_HOME=%DIRNAME%\r\n\r\n@rem Resolve any \".\" and \"..\" in APP_HOME to make it shorter.\r\nfor %%i in (\"%APP_HOME%\") do set APP_HOME=%%~fi\r\n\r\n@rem Add default JVM options here. You can also use JAVA_OPTS and GRADLE_OPTS to pass JVM options to this script.\r\nset DEFAULT_JVM_OPTS=\"-Xmx64m\" \"-Xms64m\"\r\n\r\n@rem Find java.exe\r\nif defined JAVA_HOME goto findJavaFromJavaHome\r\n\r\nset JAVA_EXE=java.exe\r\n%JAVA_EXE% -version >NUL 2>&1\r\nif %ERRORLEVEL% equ 0 goto execute\r\n\r\n1>&2 echo.\r\n1>&2 echo ERROR: JAVA_HOME is not set and no 'java' command could be found in your PATH.\r\n1>&2 echo.\r\n1>&2 echo Please set the JAVA_HOME variable in your environment to match the\r\n1>&2 echo location of your Java installation.\r\n\r\n\"%COMSPEC%\" /c exit 1\r\ngoto exitWithErrorLevel\r\n\r\n:findJavaFromJavaHome\r\nset JAVA_HOME=%JAVA_HOME:\"=%\r\nset JAVA_EXE=%JAVA_HOME%/bin/java.exe\r\n\r\nif exist \"%JAVA_EXE%\" goto execute\r\n\r\n1>&2 echo.\r\n1>&2 echo ERROR: JAVA_HOME is set to an invalid directory: %JAVA_HOME%\r\n1>&2 echo.\r\n1>&2 echo Please set the JAVA_HOME variable in your environment to match the\r\n1>&2 echo location of your Java installation.\r\n\r\n\"%COMSPEC%\" /c exit 1\r\ngoto exitWithErrorLevel\r\n\r\n:execute\r\n@rem Setup the command line\r\n\r\n\r\n\r\n@rem Execute gradlew\r\n@rem endlocal doesn't take effect until after the line is parsed and variables are expanded\r\n@rem which allows us to clear the local environment before executing the java command\r\nendlocal & \"%JAVA_EXE%\" %DEFAULT_JVM_OPTS% %JAVA_OPTS% %GRADLE_OPTS% \"-Dorg.gradle.appname=%APP_BASE_NAME%\" -jar \"%APP_HOME%\\gradle\\wrapper\\gradle-wrapper.jar\" %* & call :exitWithErrorLevel & goto exitWithErrorLevel\r\n\r\n@rem This label must not be changed. We rely on old scripts being able to jump to this point.\r\n:exitWithErrorLevel\r\n@rem Use \"%COMSPEC%\" /c exit to allow operators to work properly in scripts\r\n\"%COMSPEC%\" /c exit %ERRORLEVEL%\r\n", pt = "distributionBase=GRADLE_USER_HOME\ndistributionPath=wrapper/dists\ndistributionUrl=https\\://services.gradle.org/distributions/gradle-9.9.4-bin.zip\nnetworkTimeout=10000\nretries=0\nretryBackOffMs=500\nvalidateDistributionUrl=true\nzipStoreBase=GRADLE_USER_HOME\nzipStorePath=wrapper/dists\n", mt = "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bmVPcHRpb24uY2xhc3NVVAUAAQAAAABQSwECFAAUAAgICAAAACEAJOktA0cCAACbBAAAMwAJAAAAAAAAAAAAAABtEwAAb3JnL2dyYWRsZS9jbGkvQ29tbWFuZExpbmVQYXJzZXIkQWZ0ZXJPcHRpb25zLmNsYXNzVVQFAAEAAAAAUEsBAhQAFAAICAgAAAAhAF2ZkZZjAwAA0AcAADwACQAAAAAAAAAAAAAAHhYAAG9yZy9ncmFkbGUvY2xpL0NvbW1hbmRMaW5lUGFyc2VyJEJlZm9yZUZpcnN0U3ViQ29tbWFuZC5jbGFzc1VUBQABAAAAAFBLAQIUABQACAgIAAAAIQALcHKXyAYAAGcOAAA9AAkAAAAAAAAAAAAAAPQZAABvcmcvZ3JhZGxlL2NsaS9Db21tYW5kTGluZVBhcnNlciRLbm93bk9wdGlvblBhcnNlclN0YXRlLmNsYXNzVVQFAAEAAAAAUEsBAhQAFAAICAgAAAAhADjMKeE2AgAAggQAADwACQAAAAAAAAAAAAAAMCEAAG9yZy9ncmFkbGUvY2xpL0NvbW1hbmRMaW5lUGFyc2VyJE1pc3NpbmdPcHRpb25BcmdTdGF0ZS5jbGFzc1VUBQABAAAAAFBLAQIUABQACAgIAAAAIQBh7l69vgIAACsFAAA9AAkAAAAAAAAAAAAAANkjAABvcmcvZ3JhZGxlL2NsaS9Db21tYW5kTGluZVBhcnNlciRPcHRpb25Bd2FyZVBhcnNlclN0YXRlLmNsYXNzVVQFAAEAAAAAUEsBAhQAFAAICAgAAAAhAA9Wvg51AQAAOQIAADgACQAAAAAAAAAAAAAACycAAG9yZy9ncmFkbGUvY2xpL0NvbW1hbmRMaW5lUGFyc2VyJE9wdGlvblBhcnNlclN0YXRlLmNsYXNzVVQFAAEAAAAAUEsBAhQAFAAICAgAAAAhAAgVmNAXAgAAWQMAADMACQAAAAAAAAAAAAAA7ygAAG9yZy9ncmFkbGUvY2xpL0NvbW1hbmRMaW5lUGFyc2VyJE9wdGlvblN0cmluZy5jbGFzc1VUBQABAAAAAFBLAQIUABQACAgIAAAAIQCAEYXxfwEAAIoCAAAyAAkAAAAAAAAAAAAAAHArAABvcmcvZ3JhZGxlL2NsaS9Db21tYW5kTGluZVBhcnNlciRQYXJzZXJTdGF0ZS5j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", ht = "# gradle\n\n.gradle/\nbuild/\nout/\nclasses/\n\n# eclipse\n\n*.launch\n\n# idea\n\n.idea/\n*.iml\n*.ipr\n*.iws\n\n# vscode\n\n.settings/\n.vscode/\nbin/\n.classpath\n.project\n\n# macos\n\n*.DS_Store\n\n# fabric\n\nrun/\n\n# java\n\nhs_err_*.log\nreplay_*.log\n*.hprof\n*.jfr\n", gt = "# Automatically build the project and run any configured tests for every push\n# and submitted pull request. This can help catch issues that only occur on\n# certain platforms or Java versions, and provides a first line of defence\n# against bad commits.\n\nname: build\non: [pull_request, push]\n\njobs:\n  build:\n    runs-on: ubuntu-24.04\n    steps:\n      - name: checkout repository\n        uses: actions/checkout@v6\n      - name: validate gradle wrapper\n        uses: gradle/actions/wrapper-validation@v6\n      - name: setup jdk\n        uses: actions/setup-java@v5\n        with:\n          java-version: '25'\n          distribution: 'microsoft'\n      - name: make gradle wrapper executable\n        run: chmod +x ./gradlew\n      - name: build\n        run: ./gradlew build\n      - name: capture build artifacts\n        uses: actions/upload-artifact@v7\n        with:\n          name: Artifacts\n          path: build/libs/\n";
//#endregion
//#region scripts/src/lib/template/gradlewrapper.ts
async function _t({ writer: e }) {
	await e.write("gradlew", dt, { executable: !0 }), await e.write("gradlew.bat", ft), await e.write("gradle/wrapper/gradle-wrapper.properties", pt), await e.write("gradle/wrapper/gradle-wrapper.jar", ut(mt)), await e.write(".gitignore", ht), await e.write(".github/workflows/build.yml", gt);
}
//#endregion
//#region scripts/src/lib/template/templates/mixin/Mixin.java.eta?raw
var vt = "package <%= it.packageName %>;\n\nimport <%= it.targetClassFull %>;\nimport org.spongepowered.asm.mixin.Mixin;\nimport org.spongepowered.asm.mixin.injection.At;\nimport org.spongepowered.asm.mixin.injection.Inject;\nimport org.spongepowered.asm.mixin.injection.callback.CallbackInfo;\n\n@Mixin(<%= it.targetClass %>.class)\npublic class <%= it.className %> {\n	@Inject(at = @At(\"HEAD\"), method = \"<%= it.targetMethod %>\")\n	private void init(CallbackInfo info) {\n		// This code is injected into the start of <%= it.targetClass %>.<%= it.targetMethod %>()V\n	}\n}";
//#endregion
//#region scripts/src/lib/template/mixin.ts
async function yt(e, t) {
	let n = t.packageName + ".mixin", r = "ExampleMixin", i = t.mojmap ? "loadLevel" : "loadWorld", a = {
		required: !0,
		package: n,
		compatibilityLevel: Je(t.minecraftVersion).mixin,
		mixins: [r],
		injectors: { defaultRequire: 1 },
		overwrites: { requireAnnotations: !0 }
	}, o = `${t.modid}.mixins.json`;
	return await e.write(`src/main/resources/${o}`, JSON.stringify(a, null, "	")), await e.write(`src/main/java/${n.replaceAll(".", "/")}/${r}.java`, $(vt, {
		className: r,
		packageName: n,
		targetClass: "MinecraftServer",
		targetClassFull: "net.minecraft.server.MinecraftServer",
		targetMethod: i
	})), [o];
}
async function bt(e, t) {
	let n = t.packageName + ".client.mixin", r = "ExampleClientMixin", i = t.mojmap ? "Minecraft" : "MinecraftClient", a = `net.minecraft.client.${i}`, o = {
		required: !0,
		package: n,
		compatibilityLevel: Je(t.minecraftVersion).mixin,
		client: [r],
		injectors: { defaultRequire: 1 },
		overwrites: { requireAnnotations: !0 }
	}, s = `${t.modid}.client.mixins.json`;
	return await e.write(`src/client/resources/${s}`, JSON.stringify(o, null, "	")), await e.write(`src/client/java/${n.replaceAll(".", "/")}/${r}.java`, $(vt, {
		className: r,
		packageName: n,
		targetClass: i,
		targetClassFull: a,
		targetMethod: "run"
	})), [{
		config: s,
		environment: "client"
	}];
}
//#endregion
//#region scripts/src/lib/template/templates/entrypoint/Entrypoint.java.eta?raw
var xt = "package <%= it.package %>;\n\nimport net.fabricmc.api.ModInitializer;\n\nimport <%= it.identifier.package %>.<%= it.identifier.class %>;\n\n<% if (it.slf4j) { -%>\nimport org.slf4j.Logger;\nimport org.slf4j.LoggerFactory;\n<% } else { -%>\nimport org.apache.logging.log4j.LogManager;\nimport org.apache.logging.log4j.Logger;\n<% } -%>\n\npublic class <%= it.className %> implements ModInitializer {\n	public static final String MOD_ID = \"<%= it.modid %>\";\n\n	// This logger is used to write text to the console and the log file.\n	// It is considered best practice to use your mod id as the logger's name.\n	// That way, it's clear which mod wrote info, warnings, and errors.\n<% if (it.slf4j) { -%>\n	public static final Logger LOGGER = LoggerFactory.getLogger(MOD_ID);\n<% } else { -%>\n	public static final Logger LOGGER = LogManager.getLogger(MOD_ID);\n<% } -%>\n\n	@Override\n	public void onInitialize() {\n		// This code runs as soon as Minecraft is in a mod-load-ready state.\n		// However, some things (like resources) may still be uninitialized.\n		// Proceed with mild caution.\n\n		LOGGER.info(\"Hello Fabric world!\");\n	}\n\n<% const idNew = it.identifier.factory.isConstructor ? \"new \" : \"\" -%>\n	public static <%= it.identifier.class %> id(String path) {\n		return <%= idNew %><%= it.identifier.factory.name %>(MOD_ID, path);\n	}\n}\n", St = "package <%= it.package %>\n\nimport net.fabricmc.api.ModInitializer\nimport <%= it.identifier.package %>.<%= it.identifier.class %>\n<% if (it.slf4j) { -%>\nimport org.slf4j.LoggerFactory\n<% } else { -%>\nimport org.apache.logging.log4j.LogManager\n<% } -%>\n\nobject <%= it.className %> : ModInitializer {\n	const val MOD_ID: String = \"<%= it.modid %>\"\n\n<% if (it.slf4j) { -%>\n	private val LOGGER = LoggerFactory.getLogger(MOD_ID)\n<% } else { -%>\n	private val LOGGER = LogManager.getLogger(MOD_ID)\n<% } -%>\n\n	override fun onInitialize() {\n		// This code runs as soon as Minecraft is in a mod-load-ready state.\n		// However, some things (like resources) may still be uninitialized.\n		// Proceed with mild caution.\n\n		LOGGER.info(\"Hello Fabric world!\")\n	}\n\n	fun id(path: String): <%= it.identifier.class %>\n		= <%= it.identifier.factory.name %>(MOD_ID, path)\n}\n", Ct = "package <%= it.package %>;\n\nimport net.fabricmc.api.ClientModInitializer;\n\npublic class <%= it.className %> implements ClientModInitializer {\n	@Override\n	public void onInitializeClient() {\n		// This entrypoint is suitable for setting up client-specific logic, such as rendering.\n	}\n}", wt = "package <%= it.package %>\n\nimport net.fabricmc.api.ClientModInitializer\n\nobject <%= it.className %> : ClientModInitializer {\n	override fun onInitializeClient() {\n		// This entrypoint is suitable for setting up client-specific logic, such as rendering.\n	}\n}", Tt = "package <%= it.package %>;\n\nimport net.fabricmc.fabric.api.datagen.v1.DataGeneratorEntrypoint;\nimport net.fabricmc.fabric.api.datagen.v1.FabricDataGenerator;\n\npublic class <%= it.className %> implements DataGeneratorEntrypoint {\n	@Override\n	public void onInitializeDataGenerator(FabricDataGenerator fabricDataGenerator) {\n\n	}\n}\n", Et = "package <%= it.package %>\n\nimport net.fabricmc.fabric.api.datagen.v1.DataGeneratorEntrypoint\nimport net.fabricmc.fabric.api.datagen.v1.FabricDataGenerator\n\nobject <%= it.className %> : DataGeneratorEntrypoint {\n	override fun onInitializeDataGenerator(fabricDataGenerator: FabricDataGenerator) {\n	}\n}";
//#endregion
//#region scripts/src/lib/template/modentrypoint.ts
function Dt(e, t) {
	let n = G(t), r = q(t);
	return n > 1 || r > 20 ? {
		name: `${e.class}.${e.factoryName}`,
		isConstructor: !1
	} : {
		name: e.class,
		isConstructor: !0
	};
}
function Ot(e) {
	if (!(e.unobfuscated || e.mojmap)) return {
		package: "net.minecraft.util",
		class: "Identifier",
		factoryName: "of"
	};
	let t = G(e.minecraftVersion), n = q(e.minecraftVersion), r = U(e.minecraftVersion);
	return {
		package: "net.minecraft.resources",
		class: t > 1 || n == 21 && r == 11 ? "Identifier" : "ResourceLocation",
		factoryName: "fromNamespaceAndPath"
	};
}
function kt(e) {
	let t = Ot(e), n = Dt(t, e.minecraftVersion);
	return {
		...t,
		factory: n
	};
}
async function At(e, t) {
	let n = nt(t.projectName), r = {
		package: t.packageName,
		clientPackage: t.packageName + ".client",
		className: n,
		classFullName: t.packageName + "." + n,
		clientClassFullName: t.packageName + ".client." + n,
		path: t.packageName.replaceAll(".", "/") + "/" + n,
		clientPath: t.packageName.replaceAll(".", "/") + "/client/" + n,
		modid: t.modid,
		slf4j: J(t.minecraftVersion),
		clientEntrypoint: t.splitSources,
		dataEntrypoint: t.dataGeneration,
		identifier: kt(t)
	};
	return t.kotlin ? await Mt(e, r) : await jt(e, r);
}
async function jt(e, t) {
	var n = { main: [t.classFullName] };
	if (await e.write(`src/main/java/${t.path}.java`, $(xt, t)), t.clientEntrypoint && (await e.write(`src/client/java/${t.clientPath}Client.java`, $(Ct, {
		...t,
		className: t.className + "Client",
		package: t.clientPackage
	})), n = {
		...n,
		client: [t.clientClassFullName + "Client"]
	}), t.dataEntrypoint) {
		let r = t.clientEntrypoint ? "client" : "main", i = t.clientEntrypoint ? t.clientPath : t.path, a = t.clientEntrypoint ? t.clientClassFullName : t.classFullName;
		await e.write(`src/${r}/java/${i}DataGenerator.java`, $(Tt, {
			...t,
			className: t.className + "DataGenerator",
			package: t.clientEntrypoint ? t.clientPackage : t.package
		})), n = {
			...n,
			"fabric-datagen": [a + "DataGenerator"]
		};
	}
	return n;
}
async function Mt(e, t) {
	var n = { main: [{
		value: t.classFullName,
		adapter: "kotlin"
	}] };
	if (await e.write(`src/main/kotlin/${t.path}.kt`, $(St, t)), t.clientEntrypoint && (await e.write(`src/client/kotlin/${t.clientPath}Client.kt`, $(wt, {
		...t,
		className: t.className + "Client",
		package: t.clientPackage
	})), n = {
		...n,
		client: [{
			value: t.clientClassFullName + "Client",
			adapter: "kotlin"
		}]
	}), t.dataEntrypoint) {
		let r = t.clientEntrypoint ? "client" : "main", i = t.clientEntrypoint ? t.clientPath : t.path, a = t.clientEntrypoint ? t.clientClassFullName : t.classFullName;
		await e.write(`src/${r}/kotlin/${i}DataGenerator.kt`, $(Et, {
			...t,
			className: t.className + "DataGenerator",
			package: t.clientEntrypoint ? t.clientPackage : t.package
		})), n = {
			...n,
			"fabric-datagen": [{
				value: a + "DataGenerator",
				adapter: "kotlin"
			}]
		};
	}
	return n;
}
//#endregion
//#region scripts/src/lib/template/icon.ts
var Nt = "iVBORw0KGgoAAAANSUhEUgAAAIAAAACAAQMAAAD58POIAAAABlBMVEUAAAD///+l2Z/dAAABeklEQVRIx9XTsW1cMQwGYAoKIlfWbaAVUroKbxSPcBtIQRaTN9EILFkI+l3ovXuSLvYZCK4wK+IrWBD/T1iGHg41fBUcygwWKY7QLGiCuoLaNoOY+1BnKFfQDUhnyGeZIZ3lNEO+LFBef01gyutlAlvOEzRb6MIDVCskDAD01MEJCTeKjWgHI1wp1A3Ui9Wg5HSHoFaDkN1BgroOzwN4ORkJuQNXX738NsKFAULpEI2wdIhAdRLTCM1JzBIHsMJZokSAkK/ApQMAbMADhCycDzASsoQObwDwR31Sn154AFJHpwPqT6NENACZOgIambYBNrCYAOSQflAcIEDCmPXEDyrQ42GP9wBuBXuAMqBENxBneCGegVNYIPsFygrqFqh2gXYDZoG+j5BuIC6QVyh8D444aPgXBKi/B9XtUD+ANkH9CsAuNz4D/wH8/Rx4gPZIsP8DDlAeHrRBXUFXkCugQ/YLUJhBiCeg3o8JsICdAKm38OhtGio2zveBd37Jm8IEWUmfAAAAAElFTkSuQmCC";
function Pt(e, t, n) {
	if (!t) return ut(Nt);
	let r = n.create(128, 128);
	return r != null && Ft(r, e) ? r.getPng() : ut(Nt);
}
function Ft(e, t) {
	let n = e.getContext("2d");
	if (n == null) return !1;
	n.fillStyle = "#ffffff", n.fillRect(0, 0, 128, 128);
	let r = t.split(/\s+/), i = 0, a = Array(r.length), o = 65;
	for (;;) {
		i = 0;
		for (let e of r) {
			let t = o;
			do
				t--, n.font = `${t}px ${Ut}`;
			while (n.measureText(e).width > 124);
			o = Math.min(o, t);
		}
		for (let t = 0; t < r.length; t++) {
			let s = r[t];
			n.font = `${o}px ${Ut}`;
			let c = e.measureText(n, s);
			a[t] = c.ascent + c.descent, i += a[t];
		}
		if (i += (r.length - 1) * 2, i <= 124) break;
	}
	let s = (128 - i) / 2;
	for (let t = 0; t < r.length; t++) {
		let i = 0;
		for (let e of a.slice(0, t)) i += e + 2;
		let c = r[t];
		n.font = `${o}px ${Ut}`, n.fillStyle = "#000000", n.textAlign = "center";
		let l = e.measureText(n, c);
		n.fillText(c, 64, s + i + l.ascent);
	}
	return !0;
}
//#endregion
//#region scripts/src/lib/template/modjson.ts
function It(e) {
	return Number(e.split(".")[1]) >= 59;
}
async function Lt(e, t, n) {
	let r = [...await yt(e, n), ...n.splitSources ? await bt(e, n) : []], i = n.minecraftVersion.indexOf("-");
	var a = n.minecraftVersion.substring(0, i === -1 ? n.minecraftVersion.length : i + 1);
	let o = {
		schemaVersion: 1,
		id: n.modid,
		version: "${version}",
		name: n.projectName,
		description: "This is an example description! Tell everyone what your mod is about!",
		authors: ["Me!"],
		contact: {
			homepage: "https://fabricmc.net/",
			sources: "https://github.com/FabricMC/fabric-example-mod"
		},
		license: "CC0-1.0",
		icon: `assets/${n.modid}/icon.png`,
		environment: "*",
		entrypoints: await At(e, n),
		mixins: r,
		depends: {
			fabricloader: ">=" + n.loaderVersion,
			minecraft: "~" + a,
			java: ">=" + Je(n.minecraftVersion).release
		}
	};
	o.depends[It(n.fabricVersion) ? "fabric-api" : "fabric"] = "*", n.kotlin && (o.depends = {
		...o.depends,
		"fabric-language-kotlin": "*"
	}), await e.write("src/main/resources/fabric.mod.json", JSON.stringify(o, null, "	")), await e.write(`src/main/resources/assets/${n.modid}/icon.png`, Pt(n.projectName, n.uniqueModIcon, t));
}
//#endregion
//#region scripts/src/lib/template/templates/git/gitattributes?raw
var Rt = "#\n# https://help.github.com/articles/dealing-with-line-endings/\n#\n# Linux start script should use lf\n/gradlew        text eol=lf\n\n# These are Windows script files and should use crlf\n*.bat           text eol=crlf\n\n", zt = "Creative Commons Legal Code\n\nCC0 1.0 Universal\n\n    CREATIVE COMMONS CORPORATION IS NOT A LAW FIRM AND DOES NOT PROVIDE\n    LEGAL SERVICES. DISTRIBUTION OF THIS DOCUMENT DOES NOT CREATE AN\n    ATTORNEY-CLIENT RELATIONSHIP. CREATIVE COMMONS PROVIDES THIS\n    INFORMATION ON AN \"AS-IS\" BASIS. CREATIVE COMMONS MAKES NO WARRANTIES\n    REGARDING THE USE OF THIS DOCUMENT OR THE INFORMATION OR WORKS\n    PROVIDED HEREUNDER, AND DISCLAIMS LIABILITY FOR DAMAGES RESULTING FROM\n    THE USE OF THIS DOCUMENT OR THE INFORMATION OR WORKS PROVIDED\n    HEREUNDER.\n\nStatement of Purpose\n\nThe laws of most jurisdictions throughout the world automatically confer\nexclusive Copyright and Related Rights (defined below) upon the creator\nand subsequent owner(s) (each and all, an \"owner\") of an original work of\nauthorship and/or a database (each, a \"Work\").\n\nCertain owners wish to permanently relinquish those rights to a Work for\nthe purpose of contributing to a commons of creative, cultural and\nscientific works (\"Commons\") that the public can reliably and without fear\nof later claims of infringement build upon, modify, incorporate in other\nworks, reuse and redistribute as freely as possible in any form whatsoever\nand for any purposes, including without limitation commercial purposes.\nThese owners may contribute to the Commons to promote the ideal of a free\nculture and the further production of creative, cultural and scientific\nworks, or to gain reputation or greater distribution for their Work in\npart through the use and efforts of others.\n\nFor these and/or other purposes and motivations, and without any\nexpectation of additional consideration or compensation, the person\nassociating CC0 with a Work (the \"Affirmer\"), to the extent that he or she\nis an owner of Copyright and Related Rights in the Work, voluntarily\nelects to apply CC0 to the Work and publicly distribute the Work under its\nterms, with knowledge of his or her Copyright and Related Rights in the\nWork and the meaning and intended legal effect of CC0 on those rights.\n\n1. Copyright and Related Rights. A Work made available under CC0 may be\nprotected by copyright and related or neighboring rights (\"Copyright and\nRelated Rights\"). Copyright and Related Rights include, but are not\nlimited to, the following:\n\n  i. the right to reproduce, adapt, distribute, perform, display,\n     communicate, and translate a Work;\n ii. moral rights retained by the original author(s) and/or performer(s);\niii. publicity and privacy rights pertaining to a person's image or\n     likeness depicted in a Work;\n iv. rights protecting against unfair competition in regards to a Work,\n     subject to the limitations in paragraph 4(a), below;\n  v. rights protecting the extraction, dissemination, use and reuse of data\n     in a Work;\n vi. database rights (such as those arising under Directive 96/9/EC of the\n     European Parliament and of the Council of 11 March 1996 on the legal\n     protection of databases, and under any national implementation\n     thereof, including any amended or successor version of such\n     directive); and\nvii. other similar, equivalent or corresponding rights throughout the\n     world based on applicable law or treaty, and any national\n     implementations thereof.\n\n2. Waiver. To the greatest extent permitted by, but not in contravention\nof, applicable law, Affirmer hereby overtly, fully, permanently,\nirrevocably and unconditionally waives, abandons, and surrenders all of\nAffirmer's Copyright and Related Rights and associated claims and causes\nof action, whether now known or unknown (including existing as well as\nfuture claims and causes of action), in the Work (i) in all territories\nworldwide, (ii) for the maximum duration provided by applicable law or\ntreaty (including future time extensions), (iii) in any current or future\nmedium and for any number of copies, and (iv) for any purpose whatsoever,\nincluding without limitation commercial, advertising or promotional\npurposes (the \"Waiver\"). Affirmer makes the Waiver for the benefit of each\nmember of the public at large and to the detriment of Affirmer's heirs and\nsuccessors, fully intending that such Waiver shall not be subject to\nrevocation, rescission, cancellation, termination, or any other legal or\nequitable action to disrupt the quiet enjoyment of the Work by the public\nas contemplated by Affirmer's express Statement of Purpose.\n\n3. Public License Fallback. Should any part of the Waiver for any reason\nbe judged legally invalid or ineffective under applicable law, then the\nWaiver shall be preserved to the maximum extent permitted taking into\naccount Affirmer's express Statement of Purpose. In addition, to the\nextent the Waiver is so judged Affirmer hereby grants to each affected\nperson a royalty-free, non transferable, non sublicensable, non exclusive,\nirrevocable and unconditional license to exercise Affirmer's Copyright and\nRelated Rights in the Work (i) in all territories worldwide, (ii) for the\nmaximum duration provided by applicable law or treaty (including future\ntime extensions), (iii) in any current or future medium and for any number\nof copies, and (iv) for any purpose whatsoever, including without\nlimitation commercial, advertising or promotional purposes (the\n\"License\"). The License shall be deemed effective as of the date CC0 was\napplied by Affirmer to the Work. Should any part of the License for any\nreason be judged legally invalid or ineffective under applicable law, such\npartial invalidity or ineffectiveness shall not invalidate the remainder\nof the License, and in such case Affirmer hereby affirms that he or she\nwill not (i) exercise any of his or her remaining Copyright and Related\nRights in the Work or (ii) assert any associated claims and causes of\naction with respect to the Work, in either case contrary to Affirmer's\nexpress Statement of Purpose.\n\n4. Limitations and Disclaimers.\n\n a. No trademark or patent rights held by Affirmer are waived, abandoned,\n    surrendered, licensed or otherwise affected by this document.\n b. Affirmer offers the Work as-is and makes no representations or\n    warranties of any kind concerning the Work, express, implied,\n    statutory or otherwise, including without limitation warranties of\n    title, merchantability, fitness for a particular purpose, non\n    infringement, or the absence of latent or other defects, accuracy, or\n    the present or absence of errors, whether or not discoverable, all to\n    the greatest extent permissible under applicable law.\n c. Affirmer disclaims responsibility for clearing rights of other persons\n    that may apply to the Work or any use thereof, including without\n    limitation any person's Copyright and Related Rights in the Work.\n    Further, Affirmer disclaims responsibility for obtaining any necessary\n    consents, permissions or other rights required for any use of the\n    Work.\n d. Affirmer understands and acknowledges that Creative Commons is not a\n    party to this document and has no duty or obligation with respect to\n    this CC0 or use of the Work.", Bt = "# <%= it.projectName %>\n\n## Setup\n\nFor setup instructions, please see the [Fabric Documentation page](https://docs.fabricmc.net/develop/getting-started/creating-a-project#setting-up) related to the IDE that you are using.\n\n## License\n\nThis template is available under the CC0 license. Feel free to learn from it and incorporate it in your own projects.\n";
//#endregion
//#region scripts/src/lib/template/git.ts
async function Vt(e, t) {
	await e.write(".gitattributes", Rt), await e.write(".gitignore", ht), await e.write(".github/workflows/build.yml", gt), await e.write("LICENSE", zt), await e.write("README.md", $(Bt, t));
}
//#endregion
//#region scripts/src/lib/template/versions.ts
async function Ht() {
	let e = await R();
	return e.filter((t) => {
		let n = t.version;
		return n.startsWith("1.14") && n != "1.14.4" ? !1 : t.stable ? !0 : e[0].version == n;
	});
}
//#endregion
//#region scripts/src/lib/template/template.ts
var Ut = "Comic Relief";
async function Wt(e) {
	let t = await Gt(e.config);
	await _t(e), await lt(e.writer, t), await Lt(e.writer, e.canvas, t), await Vt(e.writer, t);
}
async function Gt(e) {
	let t = V(e.minecraftVersion), [n, r] = await Promise.all([R(), P()]), i = n.find((t) => t.version === e.minecraftVersion);
	return {
		...e,
		splitSources: H(e.minecraftVersion) && e.splitSources,
		dataGeneration: K(e.minecraftVersion) && e.dataGeneration,
		loaderVersion: F(i, r),
		fabricVersion: await z(e.minecraftVersion),
		yarnVersion: t ? void 0 : (await I(e.minecraftVersion))[0].version,
		kotlin: await Kt(e),
		unobfuscated: t
	};
}
async function Kt(e) {
	if (!e.useKotlin) return;
	let t = (await L()).pop();
	return {
		fabricKotlinAdapterVersion: t,
		kotlinVersion: t.split("+kotlin.")[1]
	};
}
//#endregion
//#region scripts/src/lib/Template.svelte
var qt = M("<p class=\"svelte-8wpoko\">Choose a name for your new mod.</p>"), Jt = M("<p class=\"svelte-8wpoko\">Choose a name for your new mod. The mod ID will be <code class=\"svelte-8wpoko\"> </code>. <a class=\"svelte-8wpoko\">Use custom id</a></p>"), Yt = M("<li style=\"color: red\" class=\"svelte-8wpoko\"> </li>"), Xt = M("<!> <br class=\"svelte-8wpoko\"/>", 1), Zt = M("<div class=\"form-line svelte-8wpoko\"><h3 class=\"svelte-8wpoko\">Mod ID:</h3> <hr class=\"svelte-8wpoko\"/> <p class=\"svelte-8wpoko\">Enter the modid you wish to use for your mod. <a class=\"svelte-8wpoko\">Use default</a></p> <!> <input id=\"mod-id\" class=\"svelte-8wpoko\"/></div>"), Qt = M("<option class=\"svelte-8wpoko\"> </option>"), $t = M("<div class=\"svelte-8wpoko\"><div class=\"option-container svelte-8wpoko\"><input id=\"mojmap\" type=\"checkbox\" class=\"option-input svelte-8wpoko\"/> <label for=\"mojmap\" class=\"option-label svelte-8wpoko\">Mojang Mappings</label></div> <p class=\"option-body svelte-8wpoko\">Use Mojang's official mappings rather than Yarn. Note that Mojang's mappings come with a usable yet more restrictive license than Yarn. Use them at your own risk.</p></div>"), en = M("<div class=\"svelte-8wpoko\"><div class=\"option-container svelte-8wpoko\"><input id=\"datagen\" type=\"checkbox\" class=\"option-input svelte-8wpoko\"/> <label for=\"datagen\" class=\"option-label svelte-8wpoko\">Data Generation</label></div> <p class=\"option-body svelte-8wpoko\">This option configures the <a href=\"https://docs.fabricmc.net/develop/data-generation/setup\" class=\"svelte-8wpoko\">Fabric Data Generation API</a> in your mod. This allows you to generate resources such as recipes from code at build time.</p></div>"), tn = M("<div class=\"svelte-8wpoko\"><div class=\"option-container svelte-8wpoko\"><input id=\"splitSources\" type=\"checkbox\" class=\"option-input svelte-8wpoko\"/> <label for=\"splitSources\" class=\"option-label svelte-8wpoko\">Split client and common sources</label></div> <p class=\"option-body svelte-8wpoko\">A common source of server crashes comes from calling client only code when installed on a server.\n                This option configures your mod to be built from two source sets, client and main.\n                This enforces a clear separation between the client and server code.</p></div>"), nn = M("<a class=\"button primary download-button svelte-8wpoko\"><!> Generating...</a>"), rn = M("<a class=\"button primary large download-button svelte-8wpoko\"><!> Download Template (.ZIP)</a>"), an = M("<div class=\"template svelte-8wpoko\"><div class=\"form-line svelte-8wpoko\"><h3 class=\"svelte-8wpoko\">Mod Name:</h3> <hr class=\"svelte-8wpoko\"/> <!> <input id=\"project-name\" class=\"svelte-8wpoko\"/> <!></div> <!> <div class=\"form-line svelte-8wpoko\"><h3 class=\"svelte-8wpoko\">Package Name:</h3> <hr class=\"svelte-8wpoko\"/> <p class=\"svelte-8wpoko\">Choose a unique package name for your new mod. The package name\n                should be unique to you. If you are unsure about this use <code class=\"svelte-8wpoko\">name.modid</code>.</p> <input id=\"package-name\" class=\"svelte-8wpoko\"/> <!></div> <div class=\"form-line svelte-8wpoko\"><h3 class=\"svelte-8wpoko\">Minecraft Version:</h3> <hr class=\"svelte-8wpoko\"/> <p class=\"svelte-8wpoko\">Select the version of Minecraft that you wish to use for your\n                mod.</p> <select id=\"minecraft-version\" style=\"min-width: 200px\" class=\"svelte-8wpoko\"></select></div> <hr class=\"svelte-8wpoko\"/> <br class=\"svelte-8wpoko\"/> <h4 class=\"svelte-8wpoko\">Advanced Options:</h4> <div class=\"svelte-8wpoko\"><div class=\"option-container svelte-8wpoko\"><input id=\"kotlin\" type=\"checkbox\" class=\"option-input svelte-8wpoko\"/> <label for=\"kotlin\" class=\"option-label svelte-8wpoko\">Kotlin Programming Language</label></div> <p class=\"option-body svelte-8wpoko\"><a href=\"https://kotlinlang.org/\" class=\"svelte-8wpoko\">Kotlin</a> is a alternative programming language that can be used to develop mods.\n                The <a href=\"https://github.com/FabricMC/fabric-language-kotlin\" class=\"svelte-8wpoko\">Fabric Kotlin language adapter</a> is used to enable support for creating Fabric Kotlin mods.</p></div> <!> <!> <!> <div class=\"svelte-8wpoko\"><div class=\"option-container svelte-8wpoko\"><input id=\"gradleKotlin\" type=\"checkbox\" class=\"option-input svelte-8wpoko\"/> <label for=\"gradleKotlin\" class=\"option-label svelte-8wpoko\">Kotlin Build Script</label></div> <p class=\"option-body svelte-8wpoko\">The Gradle build script will use the Kotlin programming language instead of Groovy.</p></div> <br class=\"svelte-8wpoko\"/> <!></div>"), on = M("<p style=\"color: red\"> </p> <p>For support please visit one of our <a href=\"/discuss/\">community discussion</a> groups.</p>", 1), sn = M("<p>Loading data <span>...</span></p>");
function cn(M, P) {
	d(P, !1);
	let F = u(), I = u(), L = u(), R = u(), z = u(), U = u(), G = u(), q = u(), J = u("Template Mod"), Y = u("com.example"), ne = u(!1), re = u(!0), ie = u(!1), ae = u(!0), oe = u(!1), X = u(), se = u(!1), ce = Promise.all([Ht()]).then(([e]) => (a(q, e.find((e) => e.stable).version), { game: e }));
	function Z(e) {
		if (e !== void 0) return te(e, f(X) === void 0);
	}
	async function le() {
		if (f(z) !== void 0 || f(X) !== void 0 && f(U) !== void 0 || f(G).length > 0) return;
		a(se, !0);
		let e = {
			modid: f(X) ?? f(F),
			minecraftVersion: f(q),
			projectName: f(J),
			packageName: f(Y),
			useKotlin: f(ne),
			mojmap: f(re) || f(R),
			dataGeneration: f(ie) && f(I),
			splitSources: f(ae) && f(L),
			uniqueModIcon: !0,
			gradleKotlin: f(oe)
		}, t = new de.default();
		await Wt({
			config: e,
			writer: { write: async (e, n, r) => {
				let i = typeof n == "string" ? n : new Uint8Array(n);
				t.file(e, i, { unixPermissions: r?.executable ? "774" : void 0 });
			} },
			canvas: { create(e, t) {
				let n = document.createElement("canvas");
				return n.width = e, n.height = t, {
					getContext: (e) => n.getContext(e),
					getPng: () => ut(n.toDataURL().split(";base64,")[1]),
					measureText(e, t) {
						let n = e.measureText(t);
						return {
							width: n.width,
							ascent: n.actualBoundingBoxAscent,
							descent: n.actualBoundingBoxDescent
						};
					}
				};
			} }
		}), fe.default.saveAs(await t.generateAsync({
			type: "blob",
			platform: "UNIX"
		}), `${f(F)}-template-${e.minecraftVersion}.zip`), a(se, !1);
	}
	function ue() {
		a(J, f(J).trim());
	}
	function pe() {
		a(Y, rt(f(Y)));
	}
	function me() {
		a(X, f(F));
	}
	function he() {
		a(X, void 0);
	}
	r(() => f(J), () => {
		a(F, W(f(J)));
	}), r(() => f(q), () => {
		a(I, K(f(q) || "1.99"));
	}), r(() => f(q), () => {
		a(L, H(f(q) || "1.99"));
	}), r(() => f(q), () => {
		a(R, V(f(q) || "1.99"));
	}), r(() => f(F), () => {
		a(z, Z(f(F)));
	}), r(() => f(X), () => {
		a(U, ee(f(X)));
	}), r(() => f(Y), () => {
		a(G, Qe(f(Y)));
	}), l(), O();
	var ge = h(), Q = b(ge);
	v(Q, () => ce, (t) => {
		var n = sn(), r = c(e(n));
		p(n), x(() => _(r, "font-family: Comic Relief;")), N(t, n);
	}, (r, o) => {
		var l = an(), u = e(l), d = c(e(u), 4), h = (e) => {
			var t = qt();
			N(e, t);
		}, _ = (t) => {
			var r = Jt(), i = c(e(r)), a = s(i, !0), o = c(i, 2);
			g(o, "href", ""), p(r), x(() => A(a, f(F))), n("click", o, w(me)), N(t, r);
		};
		y(d, (e) => {
			f(X) == null ? e(_, -1) : e(h);
		});
		var v = c(d, 2);
		D(v);
		var O = c(v, 2), M = (e) => {
			var n = Xt(), r = b(n);
			E(r, 1, () => f(z), C, (e, t) => {
				var n = Yt(), r = s(n, !0);
				x(() => A(r, f(t))), N(e, n);
			}), t(2), N(e, n);
		};
		y(O, (e) => {
			f(z) != null && e(M);
		}), p(u);
		var P = c(u, 2), V = (r) => {
			var i = Zt(), o = c(e(i), 4), l = c(e(o));
			g(l, "href", ""), p(o);
			var u = c(o, 2), d = (e) => {
				var n = Xt(), r = b(n);
				E(r, 1, () => f(U), C, (e, t) => {
					var n = Yt(), r = s(n, !0);
					x(() => A(r, f(t))), N(e, n);
				}), t(2), N(e, n);
			};
			y(u, (e) => {
				f(U) != null && e(d);
			});
			var m = c(u, 2);
			D(m), p(i), n("click", l, w(he)), T(m, () => f(X), (e) => a(X, e)), N(r, i);
		};
		y(P, (e) => {
			f(X) != null && e(V);
		});
		var H = c(P, 2), W = c(e(H), 6);
		D(W);
		var K = c(W, 2);
		E(K, 1, () => f(G), C, (e, t) => {
			var n = Yt(), r = s(n, !0);
			x(() => A(r, f(t))), N(e, n);
		}), p(H);
		var ee = c(H, 2), te = c(e(ee), 6);
		E(te, 5, () => (j(f(o)), i(() => f(o).game)), C, (e, t) => {
			var n = Qt(), r = s(n, !0), a = {};
			x(() => {
				A(r, (f(t), i(() => f(t).version))), a !== (a = (f(t), i(() => f(t).version))) && (n.value = (n.__value = a) ?? "");
			}), N(e, n);
		}), p(te), k(te), p(ee);
		var ce = c(ee, 8), Z = e(ce), de = e(Z);
		D(de), t(2), p(Z), t(2), p(ce);
		var fe = c(ce, 2), ge = (n) => {
			var r = $t(), i = e(r), o = e(i);
			D(o), t(2), p(i), t(2), p(r), m(o, () => f(re), (e) => a(re, e)), N(n, r);
		};
		y(fe, (e) => {
			f(R) || e(ge);
		});
		var Q = c(fe, 2), _e = (n) => {
			var r = en(), i = e(r), o = e(i);
			D(o), t(2), p(i), t(2), p(r), m(o, () => f(ie), (e) => a(ie, e)), N(n, r);
		};
		y(Q, (e) => {
			f(I) && e(_e);
		});
		var ve = c(Q, 2), ye = (n) => {
			var r = tn(), i = e(r), o = e(i);
			D(o), t(2), p(i), t(2), p(r), m(o, () => f(ae), (e) => a(ae, e)), N(n, r);
		};
		y(ve, (e) => {
			f(L) && e(ye);
		});
		var be = c(ve, 2), xe = e(be), Se = e(xe);
		D(Se), t(2), p(xe), t(2), p(be);
		var Ce = c(be, 4), we = (n) => {
			var r = nn();
			g(r, "href", "");
			var i = e(r);
			B(i, {}), t(), p(r), N(n, r);
		}, Te = (r) => {
			var i = rn();
			g(i, "href", "");
			var a = e(i);
			B(a, {}), t(), p(i), n("click", i, w(le)), N(r, i);
		};
		y(Ce, (e) => {
			f(se) ? e(we) : e(Te, -1);
		}), p(l), T(v, () => f(J), (e) => a(J, e)), n("blur", v, ue), n("keyup", W, pe), T(W, () => f(Y), (e) => a(Y, e)), S(te, () => f(q), (e) => a(q, e)), m(de, () => f(ne), (e) => a(ne, e)), m(Se, () => f(oe), (e) => a(oe, e)), N(r, l);
	}, (e, n) => {
		var r = on(), a = b(r), o = s(a);
		t(2), x(() => A(o, `Error: ${j(f(n)), i(() => f(n).message) ?? ""}`)), N(e, r);
	}), N(M, ge), o();
}
//#endregion
export { cn as default };
