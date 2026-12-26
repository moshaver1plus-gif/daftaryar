import { r as __toESM } from "../_runtime.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { r as cn, t as Button } from "./button-C-jFezuF.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-DH6YZ5BR~routes-B4LCSVk3~routes-BCk5tIab~routes-CCEAUC7~ghfpmfhr+[...].mjs";
import { t as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { r as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { n as useSuspenseQuery, t as useMutation } from "../_libs/tanstack__react-query2.mjs";
import { a as createConsultant, r as consultantsQuery } from "./data-D-INu1Vw.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as Plus, r as Building2, t as UserRound } from "../_libs/lucide-react.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/app-shell-9Hw3a2pK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Input = import_react.forwardRef(({ className, type, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type,
		className: cn("flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Input.displayName = "Input";
var FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
var AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
function toLatinDigits(value) {
	return value.replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d))).replace(/[٠-٩]/g, (d) => String(AR_DIGITS.indexOf(d)));
}
function toFaDigits(value) {
	return String(value).replace(/\d/g, (d) => FA_DIGITS[Number(d)] ?? d);
}
function parseAmount(value) {
	const digits = toLatinDigits(value).replace(/\D/g, "");
	return digits ? Number(digits) : 0;
}
function formatAmount(value) {
	return toFaDigits(Math.round(value).toLocaleString("en-US"));
}
function money(value) {
	return `${formatAmount(value)} تومان`;
}
/** Value-added tax: ten percent of the total commission of both sides. */
function calcVat(commissionA, commissionB) {
	return Math.round((commissionA + commissionB) * .1);
}
function formatCardNumber(value) {
	return toLatinDigits(value).replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1-");
}
function AppShell({ children }) {
	const { data: consultants } = useSuspenseQuery(consultantsQuery);
	const queryClient = useQueryClient();
	const navigate = useNavigate();
	const [name, setName] = (0, import_react.useState)("");
	const add = useMutation({
		mutationFn: createConsultant,
		onSuccess: async (id) => {
			setName("");
			await queryClient.invalidateQueries({ queryKey: ["consultants"] });
			toast.success("مشاور اضافه شد");
			navigate({
				to: "/consultants/$consultantId",
				params: { consultantId: id }
			});
		},
		onError: () => toast.error("مشاور اضافه نشد. دوباره تلاش کنید.")
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col bg-background md:h-screen md:flex-row",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "flex shrink-0 flex-col bg-sidebar text-sidebar-foreground md:h-screen md:w-80",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex items-center gap-3 px-6 pb-5 pt-7",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex size-11 items-center justify-center rounded-2xl bg-sidebar-primary text-sidebar-primary-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, { className: "size-6" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-lg font-extrabold leading-tight",
						children: "دفتریار املاک"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs text-sidebar-foreground/60",
						children: "حسابرسی مشاورین"
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "flex gap-2 px-5 pb-4",
					onSubmit: (e) => {
						e.preventDefault();
						if (name.trim()) add.mutate(name.trim());
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						"aria-label": "نام مشاور جدید",
						placeholder: "نام مشاور جدید",
						value: name,
						onChange: (e) => setName(e.target.value),
						className: "border-sidebar-border bg-sidebar-accent text-sidebar-accent-foreground placeholder:text-sidebar-foreground/50"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						size: "icon",
						"aria-label": "افزودن مشاور",
						disabled: add.isPending || !name.trim(),
						className: "shrink-0 bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between px-6 pb-2 text-xs text-sidebar-foreground/60",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "لیست مشاورین" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [toFaDigits(consultants.length), " نفر"] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "max-h-64 flex-1 space-y-1 overflow-y-auto px-3 pb-4 md:max-h-none",
					children: [consultants.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-3 py-6 text-center text-sm text-sidebar-foreground/60",
						children: "هنوز مشاوری ثبت نشده است."
					}), consultants.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/consultants/$consultantId",
						params: { consultantId: c.id },
						className: "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-sidebar-accent",
						activeProps: { className: "bg-sidebar-accent font-bold text-sidebar-accent-foreground" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex size-8 shrink-0 items-center justify-center rounded-full bg-sidebar-foreground/10",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "min-w-0 truncate",
							children: c.name
						})]
					}, c.id))]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "min-w-0 flex-1 md:overflow-y-auto",
			children
		})]
	});
}
//#endregion
export { formatCardNumber as a, toFaDigits as c, formatAmount as i, toLatinDigits as l, Input as n, money as o, calcVat as r, parseAmount as s, AppShell as t };
