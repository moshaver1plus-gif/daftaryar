import { r as __toESM } from "../_runtime.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { i as useRouter } from "../_libs/@tanstack/react-router~server-CI7rtsMC~router-DH6YZ5BR~routes-B4LCSVk3~routes-BCk5tIa~ol4fh5u3+[...].mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-DH6YZ5BR~routes-B4LCSVk3~routes-BCk5tIab~routes-CCEAUC7~ghfpmfhr+[...].mjs";
import { n as Outlet } from "../_libs/@tanstack/react-router~server-CI7rtsMC~router-DH6YZ5BR+[...].mjs";
import { n as HeadContent, r as createRouter, t as Scripts } from "../_libs/@tanstack/react-router~router-DH6YZ5BR+[...].mjs";
import { n as createFileRoute, r as createRootRouteWithContext, t as lazyRouteComponent } from "../_libs/@tanstack/react-router~router-DH6YZ5BR~consultants._consultantId-L0r1UpJt+[...].mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core3.mjs";
import { n as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { r as consultantsQuery } from "./data-D-INu1Vw.mjs";
import { t as Route } from "./consultants._consultantId-DR4JWTYA.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/router-DH6YZ5BR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-FT7TJVK7.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "صفحه پیدا نشد"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "این صفحه وجود ندارد یا جابه‌جا شده است."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "بازگشت به خانه"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "صفحه باز نشد"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "مشکلی پیش آمد. دوباره تلاش کنید یا به خانه برگردید."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "تلاش دوباره"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "خانه"
					})]
				})
			]
		})
	});
}
var Route$1 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "دفتریار املاک" },
			{
				name: "description",
				content: "برنامه حسابرسی مشاورین املاک: قرارداد، بدهی، طلب، بیعانه و مرخصی"
			},
			{
				name: "author",
				content: "Lovable"
			},
			{
				property: "og:title",
				content: "دفتریار املاک"
			},
			{
				property: "og:description",
				content: "برنامه حسابرسی مشاورین املاک: قرارداد، بدهی، طلب، بیعانه و مرخصی"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:site",
				content: "@Lovable"
			}
		],
		links: [{
			rel: "stylesheet",
			href: styles_default
		}, {
			rel: "icon",
			href: "/favicon.svg",
			type: "image/svg+xml"
		}]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "fa",
		dir: "rtl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$1.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
			position: "top-center",
			dir: "rtl"
		})]
	});
}
var $$splitNotFoundComponentImporter = () => import("./routes-CCEAUC7M.mjs");
var $$splitErrorComponentImporter = () => import("./routes-BCk5tIab.mjs");
var $$splitComponentImporter = () => import("./routes-B4LCSVk3.mjs");
var rootRouteChildren = {
	IndexRoute: createFileRoute("/")({
		ssr: false,
		loader: ({ context }) => context.queryClient.ensureQueryData(consultantsQuery),
		head: () => ({ meta: [
			{ title: "لیست مشاورین | دفتریار املاک" },
			{
				name: "description",
				content: "لیست مشاورین دفتر املاک و حساب هر مشاور"
			},
			{
				property: "og:title",
				content: "لیست مشاورین | دفتریار املاک"
			},
			{
				property: "og:description",
				content: "لیست مشاورین دفتر املاک و حساب هر مشاور"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		] }),
		component: lazyRouteComponent($$splitComponentImporter, "component"),
		errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
		notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent")
	}).update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$1
	}),
	ConsultantsConsultantIdRoute: Route.update({
		id: "/consultants/$consultantId",
		path: "/consultants/$consultantId",
		getParentRoute: () => Route$1
	})
};
var routeTree = Route$1._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
