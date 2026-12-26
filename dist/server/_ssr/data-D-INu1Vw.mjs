import { I as notFound } from "../_libs/@tanstack/react-router~server-CI7rtsMC~router-DH6YZ5BR~routes-B4LCSVk3~routes-BCk5tIa~ol4fh5u3+[...].mjs";
import { t as queryOptions } from "../_libs/tanstack__react-query.mjs";
//#region ../persist/node_modules/.nitro/vite/services/ssr/assets/data-D-INu1Vw.js
var STORAGE_KEY = "daftaryar-amlak-data-v1";
var CONTRACT_TYPES = {
	sale: {
		label: "قرارداد فروش",
		partyA: "فروشنده",
		partyB: "خریدار"
	},
	rent: {
		label: "قرارداد اجاره",
		partyA: "موجر",
		partyB: "مستاجر"
	},
	partnership: {
		label: "قرارداد مشارکت",
		partyA: "مالک",
		partyB: "سازنده"
	}
};
function contractTypeInfo(type) {
	return CONTRACT_TYPES[type] ?? CONTRACT_TYPES.sale;
}
function emptyStore() {
	return {
		consultants: [],
		contracts: [],
		cards: [],
		ledger_entries: [],
		deposits: [],
		leaves: []
	};
}
function readStore() {
	const raw = window.localStorage.getItem(STORAGE_KEY);
	if (!raw) return emptyStore();
	return {
		...emptyStore(),
		...JSON.parse(raw)
	};
}
function writeStore(store) {
	window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}
var newestFirst = (date) => (a, b) => date(b).localeCompare(date(a));
var consultantsQuery = queryOptions({
	queryKey: ["consultants"],
	queryFn: async () => readStore().consultants
});
var consultantDetailQuery = (id) => queryOptions({
	queryKey: ["consultant", id],
	queryFn: async () => {
		const store = readStore();
		const consultant = store.consultants.find((c) => c.id === id);
		if (!consultant) throw notFound();
		const own = (rows) => rows.filter((r) => r.consultant_id === id);
		const ledger = own(store.ledger_entries).sort(newestFirst((e) => e.entry_date));
		return {
			consultant,
			contracts: store.contracts.filter((c) => c.consultant_id === id || c.co_consultant_id === id).sort(newestFirst((c) => c.contract_date)),
			cards: own(store.cards),
			debts: ledger.filter((e) => e.kind === "debt"),
			credits: ledger.filter((e) => e.kind === "credit"),
			deposits: own(store.deposits).sort(newestFirst((d) => d.deposit_date)),
			leaves: own(store.leaves).sort(newestFirst((l) => l.from_date))
		};
	}
});
async function saveRow(table, values, id) {
	const store = readStore();
	const rows = store[table];
	if (id) {
		const index = rows.findIndex((r) => r.id === id);
		if (index === -1) throw new Error("Row not found");
		rows[index] = {
			...values,
			id
		};
	} else rows.push({
		...values,
		id: crypto.randomUUID()
	});
	writeStore(store);
}
async function deleteRow(table, id) {
	const store = readStore();
	if (table === "consultants") {
		store.consultants = store.consultants.filter((c) => c.id !== id);
		store.contracts = store.contracts.filter((c) => c.consultant_id !== id).map((c) => c.co_consultant_id === id ? {
			...c,
			co_consultant_id: null
		} : c);
		store.cards = store.cards.filter((r) => r.consultant_id !== id);
		store.ledger_entries = store.ledger_entries.filter((r) => r.consultant_id !== id);
		store.deposits = store.deposits.filter((r) => r.consultant_id !== id);
		store.leaves = store.leaves.filter((r) => r.consultant_id !== id);
	} else store[table] = store[table].filter((r) => r.id !== id);
	writeStore(store);
}
async function createConsultant(name) {
	const store = readStore();
	const id = crypto.randomUUID();
	store.consultants.push({
		id,
		name
	});
	writeStore(store);
	return id;
}
//#endregion
export { createConsultant as a, contractTypeInfo as i, consultantDetailQuery as n, deleteRow as o, consultantsQuery as r, saveRow as s, CONTRACT_TYPES as t };
