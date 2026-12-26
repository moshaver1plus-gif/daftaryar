import { I as notFound } from "../_libs/@tanstack/react-router~server-CI7rtsMC~router-DH6YZ5BR~routes-B4LCSVk3~routes-BCk5tIa~ol4fh5u3+[...].mjs";
import { n as createFileRoute, t as lazyRouteComponent } from "../_libs/@tanstack/react-router~router-DH6YZ5BR~consultants._consultantId-L0r1UpJt+[...].mjs";
import { n as consultantDetailQuery, r as consultantsQuery } from "./data-D-INu1Vw.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/consultants._consultantId-DR4JWTYA.js
var $$splitNotFoundComponentImporter = () => import("./consultants._consultantId-B9U06Omk.mjs");
var $$splitErrorComponentImporter = () => import("./consultants._consultantId-BcE6ucZy.mjs");
var $$splitComponentImporter = () => import("./consultants._consultantId-L0r1UpJt.mjs");
var TABS = [
	"contracts",
	"cards",
	"debts",
	"credits",
	"deposits",
	"leaves"
];
var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var Route = createFileRoute("/consultants/$consultantId")({
	ssr: false,
	validateSearch: (search) => {
		const tab = search["tab"];
		return TABS.includes(tab) ? { tab } : {};
	},
	loader: ({ context, params }) => {
		if (!UUID.test(params.consultantId)) throw notFound();
		return Promise.all([context.queryClient.ensureQueryData(consultantsQuery), context.queryClient.ensureQueryData(consultantDetailQuery(params.consultantId))]);
	},
	head: () => ({ meta: [
		{ title: "حساب مشاور | دفتریار املاک" },
		{
			name: "description",
			content: "قراردادها، کارت‌ها، بدهی، طلب، بیعانه و مرخصی مشاور"
		},
		{
			property: "og:title",
			content: "حساب مشاور | دفتریار املاک"
		},
		{
			property: "og:description",
			content: "قراردادها، کارت‌ها، بدهی، طلب، بیعانه و مرخصی مشاور"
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
});
//#endregion
export { Route as t };
