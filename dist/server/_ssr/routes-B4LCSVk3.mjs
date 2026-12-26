import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-DH6YZ5BR~routes-B4LCSVk3~routes-BCk5tIab~routes-CCEAUC7~ghfpmfhr+[...].mjs";
import { n as useSuspenseQuery } from "../_libs/tanstack__react-query2.mjs";
import { r as consultantsQuery } from "./data-D-INu1Vw.mjs";
import { t as UserRound } from "../_libs/lucide-react.mjs";
import { n as ChevronLeft, t as Users } from "../_libs/lucide-react3.mjs";
import { t as AppShell } from "./app-shell-9Hw3a2pK.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/routes-B4LCSVk3.js
var import_jsx_runtime = require_jsx_runtime();
function HomePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Home, {}) });
}
function Home() {
	const { data: consultants } = useSuspenseQuery(consultantsQuery);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl p-6 md:p-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-extrabold",
				children: "مشاورین"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted-foreground",
				children: "برای ثبت قرارداد، شماره کارت، بدهی، طلب، بیعانه یا مرخصی، روی نام مشاور کلیک کنید."
			}),
			consultants.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 flex flex-col items-center rounded-3xl border border-dashed bg-card p-14 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex size-16 items-center justify-center rounded-2xl bg-accent text-accent-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-8" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-5 text-xl font-bold",
						children: "اولین مشاور را اضافه کنید"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-sm text-sm text-muted-foreground",
						children: "نام مشاور را در کادر «نام مشاور جدید» بنویسید و دکمه + را بزنید."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: consultants.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/consultants/$consultantId",
					params: { consultantId: c.id },
					className: "group flex items-center gap-4 rounded-2xl border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/40",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-6" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "min-w-0 flex-1 truncate text-lg font-bold",
							children: c.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1" })
					]
				}, c.id))
			})
		]
	});
}
//#endregion
export { HomePage as component };
