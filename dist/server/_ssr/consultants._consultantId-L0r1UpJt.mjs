import { r as __toESM } from "../_runtime.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { n as buttonVariants, r as cn, t as Button } from "./button-C-jFezuF.mjs";
import { r as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { n as useSuspenseQuery, t as useMutation } from "../_libs/tanstack__react-query2.mjs";
import { i as contractTypeInfo, n as consultantDetailQuery, o as deleteRow, r as consultantsQuery, s as saveRow, t as CONTRACT_TYPES } from "./data-D-INu1Vw.mjs";
import { t as Route } from "./consultants._consultantId-DR4JWTYA.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as Plus } from "../_libs/lucide-react.mjs";
import { a as Pencil, c as CreditCard, d as Check, f as CalendarOff, i as Trash2, l as ChevronUp, n as TrendingUp, o as HandCoins, r as TrendingDown, s as FileText, t as X, u as ChevronDown } from "../_libs/lucide-react2.mjs";
import { a as formatCardNumber, c as toFaDigits, i as formatAmount, l as toLatinDigits, n as Input, o as money, r as calcVat, s as parseAmount, t as AppShell } from "./app-shell-9Hw3a2pK.mjs";
import { a as Overlay2, c as Title2, d as DialogContent$1, f as DialogDescription$1, h as DialogTitle$1, i as Description2, l as Dialog$1, m as DialogPortal$1, n as Cancel, o as Portal2, p as DialogOverlay$1, r as Content2, s as Root2, t as Action, u as DialogClose } from "../_libs/@radix-ui/react-alert-dialog~consultants._consultantId-L0r1UpJt+[...].mjs";
import { t as Root } from "../_libs/radix-ui__react-label.mjs";
import { a as SelectItemIndicator, c as SelectPortal, d as SelectSeparator$1, f as SelectTrigger$1, i as SelectItem$1, l as SelectScrollDownButton$1, m as SelectViewport, n as SelectContent$1, o as SelectItemText, p as SelectValue$1, r as SelectIcon, s as SelectLabel$1, t as Select$1, u as SelectScrollUpButton$1 } from "../_libs/@radix-ui/react-select~consultants._consultantId-L0r1UpJt+[...].mjs";
import { n as SwitchThumb, t as Switch$1 } from "../_libs/radix-ui__react-switch.mjs";
import { i as Trigger, n as List, r as Root2$1, t as Content } from "../_libs/radix-ui__react-tabs.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/consultants._consultantId-L0r1UpJt.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var labelVariants = cva("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70");
var Label = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, {
	ref,
	className: cn(labelVariants(), className),
	...props
}));
Label.displayName = Root.displayName;
/** Dates are kept as Persian-calendar text in the form 1405/09/30. */
function todayJalali() {
	const parts = new Intl.DateTimeFormat("en-US-u-ca-persian", {
		year: "numeric",
		month: "2-digit",
		day: "2-digit"
	}).formatToParts(/* @__PURE__ */ new Date());
	const get = (type) => parts.find((p) => p.type === type)?.value ?? "";
	return `${get("year")}/${get("month")}/${get("day")}`;
}
function normalizeJalali(input) {
	const d = toLatinDigits(input).replace(/\D/g, "").slice(0, 8);
	if (d.length <= 4) return d;
	if (d.length <= 6) return `${d.slice(0, 4)}/${d.slice(4)}`;
	return `${d.slice(0, 4)}/${d.slice(4, 6)}/${d.slice(6)}`;
}
function isValidJalali(value) {
	const m = /^(\d{4})\/(\d{2})\/(\d{2})$/.exec(value);
	if (!m) return false;
	const year = Number(m[1]);
	const month = Number(m[2]);
	const day = Number(m[3]);
	if (year < 1300 || year > 1500 || month < 1 || month > 12 || day < 1) return false;
	return day <= (month <= 6 ? 31 : 30);
}
function Field({ label, htmlFor, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
			htmlFor,
			children: label
		}), children]
	});
}
function MoneyInput({ id, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			id,
			dir: "ltr",
			inputMode: "numeric",
			autoComplete: "off",
			placeholder: "۰",
			className: "pl-14 text-left",
			value,
			onChange: (e) => {
				const amount = parseAmount(e.target.value);
				onChange(amount ? formatAmount(amount) : "");
			}
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground",
			children: "تومان"
		})]
	});
}
function DateInput({ id, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			id,
			dir: "ltr",
			inputMode: "numeric",
			autoComplete: "off",
			placeholder: "۱۴۰۵/۰۱/۰۱",
			className: "text-left",
			value: toFaDigits(value),
			onChange: (e) => onChange(normalizeJalali(e.target.value))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			type: "button",
			variant: "outline",
			onClick: () => onChange(todayJalali()),
			children: "امروز"
		})]
	});
}
var Dialog = Dialog$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute left-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-start", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end gap-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
var Select = Select$1;
var SelectValue = SelectValue$1;
var SelectTrigger = import_react.forwardRef(({ className, size = "default", children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectTrigger$1, {
	ref,
	"data-size": size,
	className: cn("flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background cursor-pointer data-[size=sm]:h-8 data-[placeholder]:text-muted-foreground focus:outline-hidden focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectIcon, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 opacity-50" })
	})]
}));
SelectTrigger.displayName = SelectTrigger$1.displayName;
var SelectScrollUpButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4" })
}));
SelectScrollUpButton.displayName = SelectScrollUpButton$1.displayName;
var SelectScrollDownButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4" })
}));
SelectScrollDownButton.displayName = SelectScrollDownButton$1.displayName;
var SelectContent = import_react.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent$1, {
	ref,
	className: cn("relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)", position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", className),
	position,
	...props,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectViewport, {
			className: cn("p-1", position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"),
			children
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton, {})
	]
}) }));
SelectContent.displayName = SelectContent$1.displayName;
var SelectLabel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", className),
	...props
}));
SelectLabel.displayName = SelectLabel$1.displayName;
var SelectItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem$1, {
	ref,
	className: cn("relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm focus:outline-hidden focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemText, { children })]
}));
SelectItem.displayName = SelectItem$1.displayName;
var SelectSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
SelectSeparator.displayName = SelectSeparator$1.displayName;
var Switch = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch$1, {
	className: cn("peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input", className),
	...props,
	ref,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, { className: cn("pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0") })
}));
Switch.displayName = Switch$1.displayName;
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
function useSave(onClose) {
	const queryClient = useQueryClient();
	return useMutation({
		mutationFn: (run) => run(),
		onSuccess: async () => {
			await Promise.all([queryClient.invalidateQueries({ queryKey: ["consultant"] }), queryClient.invalidateQueries({ queryKey: ["consultants"] })]);
			toast.success("ثبت شد");
			onClose();
		},
		onError: () => toast.error("ثبت انجام نشد. دوباره تلاش کنید.")
	});
}
function FormShell({ title, wide, pending, onClose, onSubmit, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (open) => {
			if (!open) onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: `max-h-[92vh] overflow-y-auto ${wide ? "sm:max-w-2xl" : "sm:max-w-md"}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
				className: "sr-only",
				children: title
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-4",
				onSubmit: (e) => {
					e.preventDefault();
					onSubmit();
				},
				children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
					className: "pt-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						onClick: onClose,
						children: "انصراف"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: pending,
						children: pending ? "در حال ثبت…" : "ثبت"
					})]
				})]
			})]
		})
	});
}
var amountText = (n) => n ? formatAmount(n) : "";
function ContractDialog({ consultantId, consultants, initial, onClose }) {
	const ownerId = initial?.consultant_id ?? consultantId;
	const others = consultants.filter((c) => c.id !== ownerId);
	const [type, setType] = (0, import_react.useState)(initial?.contract_type ?? "sale");
	const [partyA, setPartyA] = (0, import_react.useState)(initial?.party_a ?? "");
	const [partyB, setPartyB] = (0, import_react.useState)(initial?.party_b ?? "");
	const [date, setDate] = (0, import_react.useState)(initial?.contract_date ?? todayJalali());
	const [commissionA, setCommissionA] = (0, import_react.useState)(amountText(initial?.commission_a));
	const [commissionB, setCommissionB] = (0, import_react.useState)(amountText(initial?.commission_b));
	const [vat, setVat] = (0, import_react.useState)(amountText(initial?.vat));
	const [vatEdited, setVatEdited] = (0, import_react.useState)(Boolean(initial));
	const [officeShare, setOfficeShare] = (0, import_react.useState)(amountText(initial?.office_share));
	const [consultantShare, setConsultantShare] = (0, import_react.useState)(amountText(initial?.consultant_share));
	const [settlement, setSettlement] = (0, import_react.useState)(initial?.settlement_date ?? "");
	const [oneSided, setOneSided] = (0, import_react.useState)(Boolean(initial?.co_consultant_id));
	const [coId, setCoId] = (0, import_react.useState)(initial?.co_consultant_id ?? "");
	const save = useSave(onClose);
	const info = CONTRACT_TYPES[type];
	const updateCommission = (a, b) => {
		setCommissionA(a);
		setCommissionB(b);
		if (!vatEdited) setVat(amountText(calcVat(parseAmount(a), parseAmount(b))));
	};
	const submit = () => {
		if (!partyA.trim() || !partyB.trim()) {
			toast.error(`نام ${info.partyA} و ${info.partyB} را وارد کنید.`);
			return;
		}
		if (!isValidJalali(date)) {
			toast.error("تاریخ قرارداد درست نیست. نمونه: ۱۴۰۵/۰۹/۳۰");
			return;
		}
		if (settlement && !isValidJalali(settlement)) {
			toast.error("تاریخ تسویه درست نیست. نمونه: ۱۴۰۵/۰۹/۳۰");
			return;
		}
		if (oneSided && !coId) {
			toast.error("برای قرارداد یک‌سر، مشاور طرف دیگر را انتخاب کنید.");
			return;
		}
		save.mutate(() => saveRow("contracts", {
			consultant_id: ownerId,
			co_consultant_id: oneSided ? coId : null,
			contract_type: type,
			party_a: partyA.trim(),
			party_b: partyB.trim(),
			contract_date: date,
			commission_a: parseAmount(commissionA),
			commission_b: parseAmount(commissionB),
			vat: parseAmount(vat),
			office_share: parseAmount(officeShare),
			consultant_share: parseAmount(consultantShare),
			settlement_date: settlement || null
		}, initial?.id));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormShell, {
		title: initial ? "ویرایش قرارداد" : "ثبت قرارداد",
		wide: true,
		pending: save.isPending,
		onClose,
		onSubmit: submit,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-3 gap-2 rounded-xl bg-muted p-1",
				role: "radiogroup",
				children: Object.keys(CONTRACT_TYPES).map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					role: "radio",
					"aria-checked": type === key,
					onClick: () => setType(key),
					className: `rounded-lg px-2 py-2 text-sm font-medium transition-colors ${type === key ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
					children: CONTRACT_TYPES[key].label
				}, key))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: `نام ${info.partyA}`,
						htmlFor: "party-a",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "party-a",
							value: partyA,
							onChange: (e) => setPartyA(e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: `نام ${info.partyB}`,
						htmlFor: "party-b",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "party-b",
							value: partyB,
							onChange: (e) => setPartyB(e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "تاریخ قرارداد",
						htmlFor: "contract-date",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateInput, {
							id: "contract-date",
							value: date,
							onChange: setDate
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "تاریخ تسویه با مشاور",
						htmlFor: "settlement-date",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateInput, {
							id: "settlement-date",
							value: settlement,
							onChange: setSettlement
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: `کمیسیون ${info.partyA}`,
						htmlFor: "commission-a",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoneyInput, {
							id: "commission-a",
							value: commissionA,
							onChange: (v) => updateCommission(v, commissionB)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: `کمیسیون ${info.partyB}`,
						htmlFor: "commission-b",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoneyInput, {
							id: "commission-b",
							value: commissionB,
							onChange: (v) => updateCommission(commissionA, v)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "ده درصد ارزش افزوده",
						htmlFor: "vat",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoneyInput, {
							id: "vat",
							value: vat,
							onChange: (v) => {
								setVatEdited(true);
								setVat(v);
							}
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "سهم دفتر املاک",
						htmlFor: "office-share",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoneyInput, {
							id: "office-share",
							value: officeShare,
							onChange: setOfficeShare
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "سهم مشاور",
						htmlFor: "consultant-share",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoneyInput, {
							id: "consultant-share",
							value: consultantShare,
							onChange: setConsultantShare
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3 rounded-xl border bg-secondary/50 p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "one-sided",
						children: "قرارداد یک‌سر"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: "این قرارداد در بخش مشاور دیگر هم ثبت می‌شود."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						dir: "ltr",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							id: "one-sided",
							checked: oneSided,
							onCheckedChange: setOneSided
						})
					})]
				}), oneSided && (others.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "نام مشاور طرف دیگر",
					htmlFor: "co-consultant",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						dir: "rtl",
						value: coId,
						onValueChange: setCoId,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							id: "co-consultant",
							className: "bg-card",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "انتخاب مشاور" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: others.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: c.id,
							children: c.name
						}, c.id)) })]
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-destructive",
					children: "ابتدا مشاور دیگر را به لیست مشاورین اضافه کنید."
				}))]
			})
		]
	});
}
function CardDialog({ consultantId, initial, onClose }) {
	const [number, setNumber] = (0, import_react.useState)(initial?.card_number ?? "");
	const [bank, setBank] = (0, import_react.useState)(initial?.bank ?? "");
	const save = useSave(onClose);
	const submit = () => {
		if (number.length !== 16) {
			toast.error("شماره کارت باید ۱۶ رقم باشد.");
			return;
		}
		if (!bank.trim()) {
			toast.error("نام بانک را وارد کنید.");
			return;
		}
		save.mutate(() => saveRow("cards", {
			consultant_id: consultantId,
			card_number: number,
			bank: bank.trim()
		}, initial?.id));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormShell, {
		title: initial ? "ویرایش شماره کارت" : "ثبت شماره کارت",
		pending: save.isPending,
		onClose,
		onSubmit: submit,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "شماره کارت",
			htmlFor: "card-number",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id: "card-number",
				dir: "ltr",
				inputMode: "numeric",
				autoComplete: "off",
				placeholder: "۶۰۳۷-۰۰۰۰-۰۰۰۰-۰۰۰۰",
				className: "text-left tracking-wider",
				value: toFaDigits(formatCardNumber(number)),
				onChange: (e) => setNumber(formatCardNumber(e.target.value).replace(/-/g, ""))
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "بانک",
			htmlFor: "card-bank",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id: "card-bank",
				value: bank,
				onChange: (e) => setBank(e.target.value)
			})
		})]
	});
}
function LedgerDialog({ consultantId, kind, initial, onClose }) {
	const [amount, setAmount] = (0, import_react.useState)(amountText(initial?.amount));
	const [date, setDate] = (0, import_react.useState)(initial?.entry_date ?? todayJalali());
	const [note, setNote] = (0, import_react.useState)(initial?.note ?? "");
	const save = useSave(onClose);
	const name = kind === "debt" ? "بدهی" : "طلب";
	const submit = () => {
		if (!parseAmount(amount)) {
			toast.error("مبلغ را وارد کنید.");
			return;
		}
		if (!isValidJalali(date)) {
			toast.error("تاریخ درست نیست. نمونه: ۱۴۰۵/۰۹/۳۰");
			return;
		}
		save.mutate(() => saveRow("ledger_entries", {
			consultant_id: consultantId,
			kind,
			amount: parseAmount(amount),
			entry_date: date,
			note: note.trim()
		}, initial?.id));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormShell, {
		title: initial ? `ویرایش ${name}` : `ثبت ${name}`,
		pending: save.isPending,
		onClose,
		onSubmit: submit,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "مبلغ",
				htmlFor: "ledger-amount",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoneyInput, {
					id: "ledger-amount",
					value: amount,
					onChange: setAmount
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "تاریخ",
				htmlFor: "ledger-date",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateInput, {
					id: "ledger-date",
					value: date,
					onChange: setDate
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "یادداشت",
				htmlFor: "ledger-note",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id: "ledger-note",
					rows: 3,
					value: note,
					onChange: (e) => setNote(e.target.value)
				})
			})
		]
	});
}
function DepositDialog({ consultantId, initial, onClose }) {
	const [payer, setPayer] = (0, import_react.useState)(initial?.payer_name ?? "");
	const [owner, setOwner] = (0, import_react.useState)(initial?.owner_name ?? "");
	const [date, setDate] = (0, import_react.useState)(initial?.deposit_date ?? todayJalali());
	const [amount, setAmount] = (0, import_react.useState)(amountText(initial?.amount));
	const [account, setAccount] = (0, import_react.useState)(initial?.account_number ?? "");
	const save = useSave(onClose);
	const submit = () => {
		if (!payer.trim() || !owner.trim()) {
			toast.error("نام بیعانه‌دهنده و مالک خانه را وارد کنید.");
			return;
		}
		if (!isValidJalali(date)) {
			toast.error("تاریخ درست نیست. نمونه: ۱۴۰۵/۰۹/۳۰");
			return;
		}
		if (!parseAmount(amount)) {
			toast.error("مبلغ بیعانه را وارد کنید.");
			return;
		}
		save.mutate(() => saveRow("deposits", {
			consultant_id: consultantId,
			payer_name: payer.trim(),
			owner_name: owner.trim(),
			deposit_date: date,
			amount: parseAmount(amount),
			account_number: account.trim()
		}, initial?.id));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormShell, {
		title: initial ? "ویرایش بیعانه" : "ثبت بیعانه",
		pending: save.isPending,
		onClose,
		onSubmit: submit,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "نام بیعانه‌دهنده",
				htmlFor: "deposit-payer",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "deposit-payer",
					value: payer,
					onChange: (e) => setPayer(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "نام مالک خانه",
				htmlFor: "deposit-owner",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "deposit-owner",
					value: owner,
					onChange: (e) => setOwner(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "تاریخ",
				htmlFor: "deposit-date",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateInput, {
					id: "deposit-date",
					value: date,
					onChange: setDate
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "مبلغ",
				htmlFor: "deposit-amount",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoneyInput, {
					id: "deposit-amount",
					value: amount,
					onChange: setAmount
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "شماره حساب واریزی بیعانه",
				htmlFor: "deposit-account",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "deposit-account",
					dir: "ltr",
					className: "text-left",
					autoComplete: "off",
					value: account,
					onChange: (e) => setAccount(e.target.value)
				})
			})
		]
	});
}
function LeaveDialog({ consultantId, initial, onClose }) {
	const [from, setFrom] = (0, import_react.useState)(initial?.from_date ?? todayJalali());
	const [to, setTo] = (0, import_react.useState)(initial?.to_date ?? todayJalali());
	const [note, setNote] = (0, import_react.useState)(initial?.note ?? "");
	const save = useSave(onClose);
	const submit = () => {
		if (!isValidJalali(from) || !isValidJalali(to)) {
			toast.error("تاریخ درست نیست. نمونه: ۱۴۰۵/۰۹/۳۰");
			return;
		}
		if (to < from) {
			toast.error("تاریخ پایان نمی‌تواند قبل از تاریخ شروع باشد.");
			return;
		}
		save.mutate(() => saveRow("leaves", {
			consultant_id: consultantId,
			from_date: from,
			to_date: to,
			note: note.trim()
		}, initial?.id));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FormShell, {
		title: initial ? "ویرایش مرخصی" : "ثبت مرخصی",
		pending: save.isPending,
		onClose,
		onSubmit: submit,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "از تاریخ",
				htmlFor: "leave-from",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateInput, {
					id: "leave-from",
					value: from,
					onChange: setFrom
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "تا تاریخ",
				htmlFor: "leave-to",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateInput, {
					id: "leave-to",
					value: to,
					onChange: setTo
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "یادداشت",
				htmlFor: "leave-note",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id: "leave-note",
					rows: 3,
					value: note,
					onChange: (e) => setNote(e.target.value)
				})
			})
		]
	});
}
function RenameDialog({ consultant, onClose }) {
	const [name, setName] = (0, import_react.useState)(consultant.name);
	const save = useSave(onClose);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormShell, {
		title: "تغییر نام مشاور",
		pending: save.isPending,
		onClose,
		onSubmit: () => {
			if (!name.trim()) {
				toast.error("نام مشاور را وارد کنید.");
				return;
			}
			save.mutate(() => saveRow("consultants", { name: name.trim() }, consultant.id));
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "نام مشاور",
			htmlFor: "rename",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id: "rename",
				value: name,
				onChange: (e) => setName(e.target.value)
			})
		})
	});
}
var AlertDialog = Root2;
var AlertDialogPortal = Portal2;
var AlertDialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overlay2, {
	className: cn("fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
AlertDialogOverlay.displayName = Overlay2.displayName;
var AlertDialogContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props
})] }));
AlertDialogContent.displayName = Content2.displayName;
var AlertDialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-start", className),
	...props
});
AlertDialogHeader.displayName = "AlertDialogHeader";
var AlertDialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end gap-2", className),
	...props
});
AlertDialogFooter.displayName = "AlertDialogFooter";
var AlertDialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Title2, {
	ref,
	className: cn("text-lg font-semibold", className),
	...props
}));
AlertDialogTitle.displayName = Title2.displayName;
var AlertDialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Description2, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
AlertDialogDescription.displayName = Description2.displayName;
var AlertDialogAction = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Action, {
	ref,
	className: cn(buttonVariants(), className),
	...props
}));
AlertDialogAction.displayName = Action.displayName;
var AlertDialogCancel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cancel, {
	ref,
	className: cn(buttonVariants({ variant: "outline" }), "mt-2 sm:mt-0", className),
	...props
}));
AlertDialogCancel.displayName = Cancel.displayName;
var badgeVariants = cva("inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-hidden focus:ring-2 focus:ring-ring focus:ring-offset-2", {
	variants: { variant: {
		default: "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
		secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
		destructive: "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
		outline: "text-foreground"
	} },
	defaultVariants: { variant: "default" }
});
function Badge({ className, variant, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn(badgeVariants({ variant }), className),
		...props
	});
}
var Table = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: "relative w-full overflow-auto",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
		ref,
		className: cn("w-full caption-bottom text-sm", className),
		...props
	})
}));
Table.displayName = "Table";
var TableHeader = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
	ref,
	className: cn("[&_tr]:border-b", className),
	...props
}));
TableHeader.displayName = "TableHeader";
var TableBody = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
	ref,
	className: cn("[&_tr:last-child]:border-0", className),
	...props
}));
TableBody.displayName = "TableBody";
var TableFooter = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tfoot", {
	ref,
	className: cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className),
	...props
}));
TableFooter.displayName = "TableFooter";
var TableRow = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
	ref,
	className: cn("border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted", className),
	...props
}));
TableRow.displayName = "TableRow";
var TableHead = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
	ref,
	className: cn("h-10 px-2 text-start align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
	...props
}));
TableHead.displayName = "TableHead";
var TableCell = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
	ref,
	className: cn("p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
	...props
}));
TableCell.displayName = "TableCell";
var TableCaption = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("caption", {
	ref,
	className: cn("mt-4 text-sm text-muted-foreground", className),
	...props
}));
TableCaption.displayName = "TableCaption";
var Tabs = Root2$1;
var TabsList = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
	ref,
	className: cn("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground", className),
	...props
}));
TabsList.displayName = List.displayName;
var TabsTrigger = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trigger, {
	ref,
	className: cn("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background cursor-pointer transition-all focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow", className),
	...props
}));
TabsTrigger.displayName = Trigger.displayName;
var TabsContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content, {
	ref,
	className: cn("mt-2 ring-offset-background focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", className),
	...props
}));
TabsContent.displayName = Content.displayName;
var sum = (values) => values.reduce((total, v) => total + v, 0);
function ConsultantRoute() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConsultantPage, {}) });
}
function ConsultantPage() {
	const { consultantId } = Route.useParams();
	const { tab } = Route.useSearch();
	const navigate = Route.useNavigate();
	const queryClient = useQueryClient();
	const { data } = useSuspenseQuery(consultantDetailQuery(consultantId));
	const { data: consultants } = useSuspenseQuery(consultantsQuery);
	const [dialog, setDialog] = (0, import_react.useState)(null);
	const [deleting, setDeleting] = (0, import_react.useState)(null);
	const close = () => setDialog(null);
	const nameOf = (id) => consultants.find((c) => c.id === id)?.name ?? "مشاور حذف‌شده";
	const remove = useMutation({
		mutationFn: (target) => deleteRow(target.table, target.id),
		onSuccess: async (_result, target) => {
			setDeleting(null);
			toast.success("حذف شد");
			if (target.table === "consultants") {
				await navigate({ to: "/" });
				queryClient.removeQueries({ queryKey: ["consultant", target.id] });
				await queryClient.invalidateQueries({ queryKey: ["consultants"] });
				return;
			}
			await queryClient.invalidateQueries({ queryKey: ["consultant"] });
		},
		onError: () => toast.error("حذف انجام نشد. دوباره تلاش کنید.")
	});
	const actions = (onEdit, target) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex justify-end gap-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "ghost",
			size: "icon",
			"aria-label": "ویرایش",
			onClick: onEdit,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "ghost",
			size: "icon",
			"aria-label": "حذف",
			className: "text-destructive hover:text-destructive",
			onClick: () => setDeleting(target),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
		})]
	});
	const sections = [
		{
			tab: "contracts",
			label: "قراردادها",
			icon: FileText,
			count: data.contracts.length,
			add: "ثبت قرارداد",
			onAdd: () => setDialog({
				kind: "contract",
				initial: null
			}),
			head: [
				"نوع",
				"طرفین",
				"تاریخ",
				"کمیسیون",
				"ارزش افزوده",
				"سهم دفتر",
				"سهم مشاور",
				"تسویه با مشاور",
				""
			],
			rows: data.contracts.map((c) => {
				const info = contractTypeInfo(c.contract_type);
				const partner = c.consultant_id === consultantId ? c.co_consultant_id : c.consultant_id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-start gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "secondary",
							children: info.label
						}), c.co_consultant_id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
							className: "bg-gold text-foreground hover:bg-gold",
							children: ["یک‌سر با ", nameOf(partner)]
						})]
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						info.partyA,
						": ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: c.party_a })
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						info.partyB,
						": ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: c.party_b })
					] })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "whitespace-nowrap",
						children: toFaDigits(c.contract_date)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
						className: "whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							info.partyA,
							": ",
							money(c.commission_a)
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							info.partyB,
							": ",
							money(c.commission_b)
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "whitespace-nowrap",
						children: money(c.vat)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "whitespace-nowrap",
						children: money(c.office_share)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "whitespace-nowrap font-bold text-primary",
						children: money(c.consultant_share)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "whitespace-nowrap",
						children: c.settlement_date ? toFaDigits(c.settlement_date) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							variant: "outline",
							className: "border-destructive/40 text-destructive",
							children: "تسویه نشده"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: actions(() => setDialog({
						kind: "contract",
						initial: c
					}), {
						table: "contracts",
						id: c.id,
						text: "این قرارداد از بخش همه مشاورین مرتبط حذف می‌شود."
					}) })
				] }, c.id);
			})
		},
		{
			tab: "cards",
			label: "شماره کارت",
			icon: CreditCard,
			count: data.cards.length,
			add: "ثبت شماره کارت",
			onAdd: () => setDialog({
				kind: "card",
				initial: null
			}),
			head: [
				"شماره کارت",
				"بانک",
				""
			],
			rows: data.cards.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					dir: "ltr",
					className: "text-right font-medium tracking-wider",
					children: toFaDigits(formatCardNumber(c.card_number))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: c.bank }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: actions(() => setDialog({
					kind: "card",
					initial: c
				}), {
					table: "cards",
					id: c.id,
					text: "این شماره کارت حذف می‌شود."
				}) })
			] }, c.id))
		},
		...["debt", "credit"].map((kind) => {
			const list = kind === "debt" ? data.debts : data.credits;
			const name = kind === "debt" ? "بدهی" : "طلب";
			return {
				tab: kind === "debt" ? "debts" : "credits",
				label: name,
				icon: kind === "debt" ? TrendingDown : TrendingUp,
				count: list.length,
				add: `ثبت ${name}`,
				onAdd: () => setDialog({
					kind: "ledger",
					ledgerKind: kind,
					initial: null
				}),
				head: [
					"مبلغ",
					"تاریخ",
					"یادداشت",
					""
				],
				rows: list.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: `whitespace-nowrap font-bold ${kind === "debt" ? "text-destructive" : "text-primary"}`,
						children: money(e.amount)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "whitespace-nowrap",
						children: toFaDigits(e.entry_date)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
						className: "max-w-md whitespace-pre-wrap text-muted-foreground",
						children: e.note || "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: actions(() => setDialog({
						kind: "ledger",
						ledgerKind: kind,
						initial: e
					}), {
						table: "ledger_entries",
						id: e.id,
						text: `این ${name} حذف می‌شود.`
					}) })
				] }, e.id))
			};
		}),
		{
			tab: "deposits",
			label: "بیعانه",
			icon: HandCoins,
			count: data.deposits.length,
			add: "ثبت بیعانه",
			onAdd: () => setDialog({
				kind: "deposit",
				initial: null
			}),
			head: [
				"بیعانه‌دهنده",
				"مالک خانه",
				"تاریخ",
				"مبلغ",
				"شماره حساب واریزی",
				""
			],
			rows: data.deposits.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "font-medium",
					children: d.payer_name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: d.owner_name }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "whitespace-nowrap",
					children: toFaDigits(d.deposit_date)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "whitespace-nowrap font-bold",
					children: money(d.amount)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					dir: "ltr",
					className: "text-right",
					children: d.account_number ? toFaDigits(d.account_number) : "—"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: actions(() => setDialog({
					kind: "deposit",
					initial: d
				}), {
					table: "deposits",
					id: d.id,
					text: "این بیعانه حذف می‌شود."
				}) })
			] }, d.id))
		},
		{
			tab: "leaves",
			label: "مرخصی",
			icon: CalendarOff,
			count: data.leaves.length,
			add: "ثبت مرخصی",
			onAdd: () => setDialog({
				kind: "leave",
				initial: null
			}),
			head: [
				"از تاریخ",
				"تا تاریخ",
				"یادداشت",
				""
			],
			rows: data.leaves.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "whitespace-nowrap",
					children: toFaDigits(l.from_date)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "whitespace-nowrap",
					children: toFaDigits(l.to_date)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "max-w-md whitespace-pre-wrap text-muted-foreground",
					children: l.note || "—"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: actions(() => setDialog({
					kind: "leave",
					initial: l
				}), {
					table: "leaves",
					id: l.id,
					text: "این مرخصی حذف می‌شود."
				}) })
			] }, l.id))
		}
	];
	const stats = [
		{
			label: "مجموع سهم مشاور",
			value: money(sum(data.contracts.map((c) => c.consultant_share)))
		},
		{
			label: "مجموع بدهی",
			value: money(sum(data.debts.map((e) => e.amount)))
		},
		{
			label: "مجموع طلب",
			value: money(sum(data.credits.map((e) => e.amount)))
		},
		{
			label: "مجموع بیعانه",
			value: money(sum(data.deposits.map((d) => d.amount)))
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl p-6 md:p-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-wrap items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "حساب مشاور"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "truncate text-3xl font-extrabold",
						children: data.consultant.name
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						onClick: () => setDialog({ kind: "rename" }),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" }), "تغییر نام"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						className: "text-destructive hover:text-destructive",
						onClick: () => setDeleting({
							table: "consultants",
							id: consultantId,
							text: `«${data.consultant.name}» با همه اطلاعات ثبت‌شده‌اش حذف می‌شود.`
						}),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }), "حذف مشاور"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6",
				children: sections.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: s.onAdd,
					className: "h-auto flex-col gap-2 rounded-2xl py-4 text-sm font-bold shadow-soft",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, { className: "size-6" }), s.add]
				}, s.tab))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
				children: stats.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border bg-card p-5 shadow-soft",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: s.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xl font-extrabold",
						children: s.value
					})]
				}, s.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
				dir: "rtl",
				className: "mt-8",
				value: tab ?? "contracts",
				onValueChange: (value) => void navigate({
					to: ".",
					search: { tab: value }
				}),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsList, {
					className: "h-auto w-full flex-wrap justify-start gap-1 rounded-2xl bg-secondary p-1.5",
					children: sections.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
						value: s.tab,
						className: "gap-2 rounded-xl px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, { className: "size-4" }),
							s.label,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs opacity-70",
								children: toFaDigits(s.count)
							})
						]
					}, s.tab))
				}), sections.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
					value: s.tab,
					className: "mt-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border bg-card shadow-soft",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-4 border-b p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-bold",
								children: s.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: s.onAdd,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), s.add]
							})]
						}), s.rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-center gap-3 p-12 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex size-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, { className: "size-7" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "هنوز چیزی ثبت نشده است."
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: s.head.map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
							className: "whitespace-nowrap px-4",
							children: h
						}, i)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableBody, {
							className: "[&_td]:px-4 [&_td]:py-3",
							children: s.rows
						})] })]
					})
				}, s.tab))]
			}),
			dialog?.kind === "contract" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContractDialog, {
				consultantId,
				consultants,
				initial: dialog.initial,
				onClose: close
			}),
			dialog?.kind === "card" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardDialog, {
				consultantId,
				initial: dialog.initial,
				onClose: close
			}),
			dialog?.kind === "ledger" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LedgerDialog, {
				consultantId,
				kind: dialog.ledgerKind,
				initial: dialog.initial,
				onClose: close
			}),
			dialog?.kind === "deposit" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DepositDialog, {
				consultantId,
				initial: dialog.initial,
				onClose: close
			}),
			dialog?.kind === "leave" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LeaveDialog, {
				consultantId,
				initial: dialog.initial,
				onClose: close
			}),
			dialog?.kind === "rename" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RenameDialog, {
				consultant: data.consultant,
				onClose: close
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: deleting !== null,
				onOpenChange: (open) => {
					if (!open) setDeleting(null);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, { children: "حذف شود؟" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, { children: deleting?.text })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "انصراف" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
					className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
					disabled: remove.isPending,
					onClick: (e) => {
						e.preventDefault();
						if (deleting) remove.mutate(deleting);
					},
					children: "حذف"
				})] })] })
			})
		]
	});
}
//#endregion
export { ConsultantRoute as component };
