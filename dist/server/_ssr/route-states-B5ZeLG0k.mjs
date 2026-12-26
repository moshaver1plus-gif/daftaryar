import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { t as Button } from "./button-C-jFezuF.mjs";
import { i as useRouter } from "../_libs/@tanstack/react-router~server-CI7rtsMC~router-DH6YZ5BR~routes-B4LCSVk3~routes-BCk5tIa~ol4fh5u3+[...].mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-DH6YZ5BR~routes-B4LCSVk3~routes-BCk5tIab~routes-CCEAUC7~ghfpmfhr+[...].mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/route-states-B5ZeLG0k.js
var import_jsx_runtime = require_jsx_runtime();
function RouteError({ reset }) {
	const router = useRouter();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-[60vh] flex-col items-center justify-center gap-4 p-8 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-xl font-bold",
				children: "اطلاعات بارگذاری نشد"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "اتصال اینترنت را بررسی کنید و دوباره تلاش کنید."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => {
					router.invalidate();
					reset();
				},
				children: "تلاش دوباره"
			})
		]
	});
}
function RouteNotFound() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-[60vh] flex-col items-center justify-center gap-4 p-8 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-xl font-bold",
				children: "این مشاور پیدا نشد"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "ممکن است حذف شده باشد."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					children: "بازگشت به لیست مشاورین"
				})
			})
		]
	});
}
//#endregion
export { RouteNotFound as n, RouteError as t };
