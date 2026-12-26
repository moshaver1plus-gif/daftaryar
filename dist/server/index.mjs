globalThis.__nitro_main__ = import.meta.url;
import { n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { t as FastResponse } from "./_libs/srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs").then((n) => n.n)) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-12-24T15:24:55.270Z",
		"size": 160,
		"path": "../client/robots.txt"
	},
	"/favicon.svg": {
		"type": "image/svg+xml",
		"etag": "\"156-/hCpZPe0NIigL2AhwrRF0JRTXVs\"",
		"mtime": "2026-12-24T15:24:55.270Z",
		"size": 342,
		"path": "../client/favicon.svg"
	},
	"/assets/app-shell-DKP0nFiT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4143-tp+gfx/biP2WcA2iF+0N+3Ui50Q\"",
		"mtime": "2026-12-24T15:24:54.627Z",
		"size": 16707,
		"path": "../client/assets/app-shell-DKP0nFiT.js"
	},
	"/assets/button-fRajqGHi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7d61-qcvC0F1CUQ5k4TEOKf3056d2878\"",
		"mtime": "2026-12-24T15:24:54.627Z",
		"size": 32097,
		"path": "../client/assets/button-fRajqGHi.js"
	},
	"/assets/consultants._consultantId-CkpSuJWg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"56-HaOUSJAy00t/8QUNUCsfbvukjm0\"",
		"mtime": "2026-12-24T15:24:54.629Z",
		"size": 86,
		"path": "../client/assets/consultants._consultantId-CkpSuJWg.js"
	},
	"/assets/consultants._consultantId-9WzW1MVi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"208fd-mz5WGALwd2bpHL2XAIzzDzNTWU0\"",
		"mtime": "2026-12-24T15:24:54.628Z",
		"size": 133373,
		"path": "../client/assets/consultants._consultantId-9WzW1MVi.js"
	},
	"/assets/consultants._consultantId-DFY3_ROS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d51-8l4yVS1lt7YsogyWPRmzL55HX9g\"",
		"mtime": "2026-12-24T15:24:54.629Z",
		"size": 7505,
		"path": "../client/assets/consultants._consultantId-DFY3_ROS.js"
	},
	"/assets/consultants._consultantId-DU-AFy5g.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-vScaDEdu3aeTrwOnFveT5oaiS8s\"",
		"mtime": "2026-12-24T15:24:54.629Z",
		"size": 83,
		"path": "../client/assets/consultants._consultantId-DU-AFy5g.js"
	},
	"/assets/data-CeeObSXW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dd97-89BAVNztukBDRxAjZ52SNxMIOqg\"",
		"mtime": "2026-12-24T15:24:54.629Z",
		"size": 56727,
		"path": "../client/assets/data-CeeObSXW.js"
	},
	"/assets/link-DWwwseVh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"119c7-AseNhxFBHTW30Pv9O3RCB8qyRK8\"",
		"mtime": "2026-12-24T15:24:54.629Z",
		"size": 72135,
		"path": "../client/assets/link-DWwwseVh.js"
	},
	"/assets/preload-helper-iTgWRf5K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8da-RvZtBzhV5OC9nPfDvsbw15Q+rS4\"",
		"mtime": "2026-12-24T15:24:54.630Z",
		"size": 2266,
		"path": "../client/assets/preload-helper-iTgWRf5K.js"
	},
	"/assets/route-states-BtU7F6TT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42f-bh4megiRAVzBlToTDNAPhYMOlDA\"",
		"mtime": "2026-12-24T15:24:54.630Z",
		"size": 1071,
		"path": "../client/assets/route-states-BtU7F6TT.js"
	},
	"/assets/index-DyiSvY4S.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"728de-cCqSqsYuc/LYUNrkQIzEBCJfvyU\"",
		"mtime": "2026-12-24T15:24:54.624Z",
		"size": 469214,
		"path": "../client/assets/index-DyiSvY4S.js"
	},
	"/assets/routes-CTWpwdQC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8e2-TGFVpksg/dUNreq3+2hngn9EMAM\"",
		"mtime": "2026-12-24T15:24:54.630Z",
		"size": 2274,
		"path": "../client/assets/routes-CTWpwdQC.js"
	},
	"/assets/routes-CkpSuJWg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"56-HaOUSJAy00t/8QUNUCsfbvukjm0\"",
		"mtime": "2026-12-24T15:24:54.630Z",
		"size": 86,
		"path": "../client/assets/routes-CkpSuJWg.js"
	},
	"/assets/routes-DU-AFy5g.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53-vScaDEdu3aeTrwOnFveT5oaiS8s\"",
		"mtime": "2026-12-24T15:24:54.630Z",
		"size": 83,
		"path": "../client/assets/routes-DU-AFy5g.js"
	},
	"/assets/styles-FT7TJVK7.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1336c-tZLEvbtgM9iykJcAX7NUSNUdx3Q\"",
		"mtime": "2026-12-24T15:24:54.630Z",
		"size": 78700,
		"path": "../client/assets/styles-FT7TJVK7.css"
	},
	"/assets/vazirmatn-arabic-wght-normal-Cafbb7Zc.woff2": {
		"type": "font/woff2",
		"etag": "\"b4e4-VTl7wuWdG/ZS/YJgmHKsOs7Ldhg\"",
		"mtime": "2026-12-24T15:24:54.631Z",
		"size": 46308,
		"path": "../client/assets/vazirmatn-arabic-wght-normal-Cafbb7Zc.woff2"
	},
	"/assets/vazirmatn-latin-wght-normal-BFexNX-K.woff2": {
		"type": "font/woff2",
		"etag": "\"86dc-7gpTKOhWF2Feo+5nzXX8QYFI6Ss\"",
		"mtime": "2026-12-24T15:24:54.631Z",
		"size": 34524,
		"path": "../client/assets/vazirmatn-latin-wght-normal-BFexNX-K.woff2"
	},
	"/assets/vazirmatn-latin-ext-wght-normal-tDTa1Fj6.woff2": {
		"type": "font/woff2",
		"etag": "\"5564-ohILZPk3k7wv/a1A8uEz0UtC16s\"",
		"mtime": "2026-12-24T15:24:54.631Z",
		"size": 21860,
		"path": "../client/assets/vazirmatn-latin-ext-wght-normal-tDTa1Fj6.woff2"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region ../persist/node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy__AeDJy = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy__AeDJy
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region ../persist/node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region ../persist/node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region ../persist/node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region ../persist/node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
