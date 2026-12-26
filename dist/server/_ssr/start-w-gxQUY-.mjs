import { t as renderErrorPage } from "./ssr.mjs";
import { n as createMiddleware, t as createCsrfMiddleware } from "./createCsrfMiddleware-BmjOtmPG.mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import processModule from "node:process";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/start-w-gxQUY-.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var realtime_auth_exports = /* @__PURE__ */ __exportAll({ attachLovableRealtimeAuth: () => attachLovableRealtimeAuth });
async function exchangeRealtimeToken(supabaseUrl, lovableToken) {
	try {
		const response = await fetch(`${supabaseUrl.replace(/\/+$/, "")}/_lovable/v1/realtime-token`, {
			method: "POST",
			headers: { Authorization: `Bearer ${lovableToken}` },
			signal: AbortSignal.timeout(1e4)
		});
		if (!response.ok) {
			console.warn(`[Supabase] Realtime token exchange failed with status ${response.status}`);
			return null;
		}
		const body = await response.json();
		if (!body.access_token) return null;
		const expiresAt = body.expires_at ? body.expires_at * 1e3 : Number.POSITIVE_INFINITY;
		return {
			lovableToken,
			accessToken: body.access_token,
			refreshAt: expiresAt - 6e4,
			expiresAt
		};
	} catch (error) {
		console.warn("[Supabase] Realtime token exchange failed", error);
		return null;
	}
}
function createRealtimeAccessToken(supabaseUrl, lovableAccessToken) {
	let cached = null;
	const pending = /* @__PURE__ */ new Map();
	return async () => {
		const lovableToken = await lovableAccessToken().catch(() => null);
		if (!lovableToken) {
			cached = null;
			return null;
		}
		if (cached?.lovableToken === lovableToken && Date.now() < cached.refreshAt) return cached.accessToken;
		let exchange = pending.get(lovableToken);
		if (!exchange) {
			exchange = exchangeRealtimeToken(supabaseUrl, lovableToken).finally(() => pending.delete(lovableToken));
			pending.set(lovableToken, exchange);
		}
		const fresh = await exchange;
		if (fresh) {
			cached = fresh;
			return fresh.accessToken;
		}
		return cached?.lovableToken === lovableToken && Date.now() < cached.expiresAt ? cached.accessToken : null;
	};
}
function holdJoinsForFreshToken(realtime) {
	const setAuth = realtime.setAuth.bind(realtime);
	const channel = realtime.channel.bind(realtime);
	const wrapped = /* @__PURE__ */ new WeakSet();
	let latestAuth = Promise.resolve();
	const refreshAuth = () => {
		const auth = setAuth();
		latestAuth = auth.catch(() => void 0);
		return auth;
	};
	const settledAuth = async () => {
		refreshAuth().catch(() => void 0);
		let auth;
		do {
			auth = latestAuth;
			await auth;
		} while (auth !== latestAuth);
	};
	realtime.setAuth = (token) => token ? Promise.resolve() : refreshAuth();
	realtime.channel = (...args) => {
		const created = channel(...args);
		if (wrapped.has(created)) return created;
		wrapped.add(created);
		const subscribe = created.subscribe.bind(created);
		const send = created.send.bind(created);
		const rest = created;
		const httpSend = rest.httpSend?.bind(created);
		let joining = null;
		let removedBeforeJoin = false;
		created.send = async (...sendArgs) => {
			await (joining ?? settledAuth());
			return removedBeforeJoin ? "error" : send(...sendArgs);
		};
		if (httpSend) rest.httpSend = async (...sendArgs) => {
			await (joining ?? settledAuth());
			return httpSend(...sendArgs);
		};
		created.subscribe = (...subscribeArgs) => {
			joining = settledAuth().then(() => {
				if (realtime.getChannels().includes(created)) subscribe(...subscribeArgs);
				else removedBeforeJoin = true;
			});
			return created;
		};
		return created;
	};
}
function attachLovableRealtimeAuth(client, supabaseUrl, lovableAccessToken) {
	client.realtime.accessToken = createRealtimeAccessToken(supabaseUrl, lovableAccessToken);
	holdJoinsForFreshToken(client.realtime);
}
var RESULT = "lovable-preview-auth:result";
function readBrokerReply(data, requestId) {
	if (typeof data !== "object" || data === null) return null;
	if (!("type" in data) || data.type !== RESULT) return null;
	if (!("requestId" in data) || data.requestId !== requestId) return null;
	return {
		ok: "ok" in data && Boolean(data.ok),
		value: "value" in data && typeof data.value === "string" ? data.value : null
	};
}
/** Undefined when the browser blocks storage, so Supabase keeps the session in memory. */
function safeLocalStorage() {
	try {
		const storage = localStorage;
		storage.getItem("__lovable_storage_probe__");
		return storage;
	} catch {
		return;
	}
}
/**
* On a Lovable preview surface, broker the auth session to the editor over
* postMessage so the project's preview surfaces share one login; else localStorage.
*/
function brokeredPreviewStorage() {
	if (typeof window === "undefined") return void 0;
	const host = location.hostname;
	const projectId = [
		"lovableproject.com",
		"lovableproject-dev.com",
		"lovable.app",
		"gpt-eng.com",
		"gptengineer.run"
	].some((z) => host === z || host.endsWith("." + z)) ? (/* @__PURE__ */ new RegExp("^(?:id-preview(?:-[a-z0-9]+)?|project)--([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:-dev)?(?=\\.|$)", "i")).exec(host)?.[1] ?? (/* @__PURE__ */ new RegExp("^live--([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:-thr[_-][a-z0-9]+)?(?=\\.|$)", "i")).exec(host)?.[1] ?? (/* @__PURE__ */ new RegExp("^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?=[.-])", "i")).exec(host)?.[1] : void 0;
	const parentWindow = window.parent;
	if (!projectId || !(parentWindow !== null && parentWindow !== window)) return safeLocalStorage();
	const dev = host.endsWith(".lovableproject-dev.com") || host.endsWith(".gpt-eng.com");
	const EDITOR = dev ? /^https:\/\/([a-z0-9-]+\.)*(lovable\.dev|gptengineer\.app)$|^http:\/\/localhost:3000$/ : /^https:\/\/([a-z0-9-]+\.)*(lovable\.dev|gptengineer\.app)$/;
	const ancestor = location.ancestorOrigins?.[0] ?? (document.referrer ? new URL(document.referrer).origin : "");
	const editorOrigins = ancestor && EDITOR.test(ancestor) ? [ancestor] : dev ? ["https://lovable.dev", "http://localhost:3000"] : ["https://lovable.dev"];
	const TIMEOUT = 2e3;
	const newId = () => Array.from(crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
	const request = (type, key, value) => new Promise((resolve) => {
		const requestId = newId();
		let done = false;
		const finish = (reply) => {
			if (done) return;
			done = true;
			clearTimeout(timer);
			window.removeEventListener("message", onMessage);
			resolve(reply);
		};
		const onMessage = (e) => {
			if (e.source !== parentWindow || !editorOrigins.includes(e.origin)) return;
			const reply = readBrokerReply(e.data, requestId);
			if (reply) finish(reply);
		};
		window.addEventListener("message", onMessage);
		const timer = setTimeout(() => {
			finish(null);
		}, TIMEOUT);
		const msg = {
			type,
			requestId,
			projectId,
			key
		};
		if (value !== void 0) msg.value = value;
		for (const origin of editorOrigins) window.parent.postMessage(msg, origin);
	});
	let firstGet = true;
	const RETRY_DELAY = 250;
	const readLocal = (key) => {
		try {
			return localStorage.getItem(key);
		} catch {
			return;
		}
	};
	return {
		getItem: async (key) => {
			const local = readLocal(key);
			let res = await request("lovable-preview-auth:get", key, local ?? void 0);
			if (!res && firstGet) {
				await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY));
				res = await request("lovable-preview-auth:get", key, local ?? void 0);
			}
			firstGet = false;
			if (res?.ok && res.value !== null) {
				if (res.value === "") {
					if (local !== void 0 && readLocal(key) === local) try {
						localStorage.removeItem(key);
					} catch {}
					return null;
				}
				if (local === null && readLocal(key) === null) try {
					localStorage.setItem(key, res.value);
				} catch {}
				return res.value;
			}
			return readLocal(key) ?? null;
		},
		setItem: (key, value) => {
			try {
				localStorage.setItem(key, value);
			} catch {}
			return request("lovable-preview-auth:set", key, value).then((res) => {
				if (res?.ok && res.value !== null && readLocal(key) === value) try {
					if (res.value === "") localStorage.removeItem(key);
					else localStorage.setItem(key, res.value);
				} catch {}
			});
		},
		removeItem: (key) => {
			const local = readLocal(key);
			try {
				localStorage.removeItem(key);
			} catch {}
			return request("lovable-preview-auth:remove", key, local ?? void 0).then(() => {});
		}
	};
}
function isNewSupabaseApiKey(value) {
	return value.startsWith("sb_publishable_") || value.startsWith("sb_secret_");
}
function serverSupabaseUrl(publicUrl, supabaseKey) {
	if (typeof window !== "undefined" || typeof processModule === "undefined") return void 0;
	const serverUrl = processModule.env["SUPABASE_URL"]?.replace(/\/+$/, "");
	if (!serverUrl || serverUrl === publicUrl || processModule.env["SUPABASE_PUBLISHABLE_KEY"] !== supabaseKey) return void 0;
	return serverUrl;
}
function createSupabaseFetch(supabaseUrl, supabaseKey) {
	const publicUrl = supabaseUrl.replace(/\/+$/, "");
	const serverUrl = serverSupabaseUrl(publicUrl, supabaseKey);
	return (input, init) => {
		const headers = new Headers(typeof Request !== "undefined" && input instanceof Request ? input.headers : void 0);
		if (init?.headers) new Headers(init.headers).forEach((value, key) => headers.set(key, value));
		if (isNewSupabaseApiKey(supabaseKey) && headers.get("Authorization") === `Bearer ${supabaseKey}`) headers.delete("Authorization");
		headers.set("apikey", supabaseKey);
		if (serverUrl) {
			const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
			if (url.startsWith(`${publicUrl}/`)) {
				const target = serverUrl + url.slice(publicUrl.length);
				const request = typeof input === "string" || input instanceof URL ? target : new Request(target, input);
				return fetch(request, {
					...init,
					headers
				});
			}
		}
		return fetch(input, {
			...init,
			headers
		});
	};
}
var lovableAuthPresent$1 = Boolean((/* @__PURE__ */ Object.assign({}))["/src/integrations/lovable-client.ts"]);
var loadAuthFactory = (/* @__PURE__ */ Object.assign({ "/src/integrations/supabase/auth-factory.ts": () => import("./auth-factory-DmJLrkxH.mjs") }))["/src/integrations/supabase/auth-factory.ts"];
var useLovableAuth = lovableAuthPresent$1 && loadAuthFactory !== void 0;
async function cloudAccessToken() {
	if (loadAuthFactory === void 0) return null;
	return (await loadAuthFactory()).getCloudAccessToken();
}
async function realtimeAccessToken() {
	if (loadAuthFactory === void 0) return null;
	return (await loadAuthFactory()).getRealtimeAccessToken();
}
var realtimeAuth = (/* @__PURE__ */ Object.assign({ "/src/integrations/supabase/realtime-auth.ts": realtime_auth_exports }))["/src/integrations/supabase/realtime-auth.ts"];
function createSupabaseClient() {
	const SUPABASE_URL = {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/",
		"VITE_SUPABASE_ANON_KEY": "sb_publishable_4KCyobw1d_cxePYkmnMabw_WsUQfBSs",
		"VITE_SUPABASE_PROJECT_ID": "alalotdedkazzxyhrmob",
		"VITE_SUPABASE_PUBLISHABLE_KEY": "sb_publishable_4KCyobw1d_cxePYkmnMabw_WsUQfBSs",
		"VITE_SUPABASE_URL": "https://c--21462181-380f-4441-8040-58f72cc8084e-prod.lovable.cloud"
	}["VITE_SUPABASE_URL"] || processModule.env["SUPABASE_URL"];
	const SUPABASE_PUBLISHABLE_KEY = {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/",
		"VITE_SUPABASE_ANON_KEY": "sb_publishable_4KCyobw1d_cxePYkmnMabw_WsUQfBSs",
		"VITE_SUPABASE_PROJECT_ID": "alalotdedkazzxyhrmob",
		"VITE_SUPABASE_PUBLISHABLE_KEY": "sb_publishable_4KCyobw1d_cxePYkmnMabw_WsUQfBSs",
		"VITE_SUPABASE_URL": "https://c--21462181-380f-4441-8040-58f72cc8084e-prod.lovable.cloud"
	}["VITE_SUPABASE_PUBLISHABLE_KEY"] || processModule.env["SUPABASE_PUBLISHABLE_KEY"];
	if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
		const message = `Missing Supabase environment variable(s): ${[...!SUPABASE_URL ? ["SUPABASE_URL"] : [], ...!SUPABASE_PUBLISHABLE_KEY ? ["SUPABASE_PUBLISHABLE_KEY"] : []].join(", ")}. Connect Supabase in Lovable Cloud.`;
		console.error(`[Supabase] ${message}`);
		throw new Error(message);
	}
	const client = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
		global: { fetch: createSupabaseFetch(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY) },
		...useLovableAuth ? { accessToken: async () => cloudAccessToken() } : { auth: {
			storage: brokeredPreviewStorage(),
			persistSession: true,
			autoRefreshToken: true
		} }
	});
	if (useLovableAuth) realtimeAuth?.attachLovableRealtimeAuth(client, SUPABASE_URL, realtimeAccessToken);
	return client;
}
var _supabase;
var supabase = new Proxy({}, { get(_, prop, receiver) {
	if (!_supabase) _supabase = createSupabaseClient();
	return Reflect.get(_supabase, prop, receiver);
} });
var CLOUD_PROXY_AUDIENCE = "https://cloud-proxy.lovableapis.com";
var REALTIME_SCOPE = "https://www.lovableapis.com/scope/cloud-proxy.realtime";
var override = null;
var cloudTokens = null;
var realtimeTokens = null;
function setAuth(auth) {
	override = auth;
}
function lovableAuthAdapter(client) {
	return {
		async getUser() {
			const { data, error } = await client.getSession();
			return {
				data: { user: data?.user ?? null },
				error: error ?? null
			};
		},
		async getSession() {
			const { data, error } = await client.getSession();
			if (error || !data) return {
				data: { session: null },
				error: error ?? null
			};
			const accessToken = cloudTokens ? await cloudTokens.get() : null;
			if (!accessToken) return {
				data: { session: null },
				error: /* @__PURE__ */ new Error("Lovable Auth: could not mint a Lovable Cloud access token for the signed-in user")
			};
			return {
				data: { session: {
					access_token: accessToken,
					user: data.user
				} },
				error: null
			};
		}
	};
}
var loadLovableAuth = (/* @__PURE__ */ Object.assign({}))["/src/integrations/lovable-client.ts"];
var overrideLoaded = loadLovableAuth !== void 0 && typeof window !== "undefined" ? loadLovableAuth().then((mod) => {
	const client = mod.lovable?.auth;
	if (!client) return;
	cloudTokens = client.accessTokenProvider({ audience: CLOUD_PROXY_AUDIENCE });
	realtimeTokens = client.accessTokenProvider({
		audience: CLOUD_PROXY_AUDIENCE,
		scope: REALTIME_SCOPE
	});
	if (!override) override = lovableAuthAdapter(client);
}).catch(() => void 0) : Promise.resolve();
var signedOutAuth = {
	async getUser() {
		return {
			data: { user: null },
			error: null
		};
	},
	async getSession() {
		return {
			data: { session: null },
			error: null
		};
	}
};
async function getAuth() {
	await overrideLoaded;
	if (override) return override;
	return loadLovableAuth ? signedOutAuth : supabase.auth;
}
async function getCloudAccessToken() {
	await overrideLoaded;
	return cloudTokens ? cloudTokens.get() : null;
}
async function getRealtimeAccessToken() {
	await overrideLoaded;
	return realtimeTokens ? realtimeTokens.get() : null;
}
function dedupeSerializationAdapters(deduped, serializationAdapters) {
	for (let i = 0, len = serializationAdapters.length; i < len; i++) {
		const current = serializationAdapters[i];
		if (!deduped.has(current)) {
			deduped.add(current);
			if (current.extends) dedupeSerializationAdapters(deduped, current.extends);
		}
	}
}
var createStart = (getOptions) => {
	return {
		getOptions: async () => {
			const options = await getOptions();
			if (options.serializationAdapters) {
				const deduped = /* @__PURE__ */ new Set();
				dedupeSerializationAdapters(deduped, options.serializationAdapters);
				options.serializationAdapters = Array.from(deduped);
			}
			return options;
		},
		createMiddleware
	};
};
var lovableAuthPresent = Boolean((/* @__PURE__ */ Object.assign({}))["/src/integrations/lovable-client.ts"]);
var attachSupabaseAuth = createMiddleware({ type: "function" }).client(async ({ next }) => {
	if (lovableAuthPresent) {
		const cloudToken = typeof window === "undefined" ? null : await getCloudAccessToken();
		return next({ headers: cloudToken ? { Authorization: `Bearer ${cloudToken}` } : {} });
	}
	const { data } = await (await getAuth()).getSession();
	const token = data.session?.access_token;
	return next({ headers: token ? { Authorization: `Bearer ${token}` } : {} });
});
var errorMiddleware = createMiddleware().server(async ({ next }) => {
	try {
		return await next();
	} catch (error) {
		if (error != null && typeof error === "object" && "statusCode" in error) throw error;
		console.error(error);
		return new Response(renderErrorPage(), {
			status: 500,
			headers: { "content-type": "text/html; charset=utf-8" }
		});
	}
});
var csrfMiddleware = createCsrfMiddleware({ filter: (ctx) => ctx.handlerType === "serverFn" });
var startInstance = createStart(() => ({
	functionMiddleware: [attachSupabaseAuth],
	requestMiddleware: [errorMiddleware, csrfMiddleware]
}));
//#endregion
export { setAuth as i, getCloudAccessToken as n, getRealtimeAccessToken as r, startInstance, getAuth as t };
