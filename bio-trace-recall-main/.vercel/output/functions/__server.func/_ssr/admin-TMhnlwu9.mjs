import { r as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-xiK5Rbpk.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as cn, t as Input } from "./input-CdTd0dHn.mjs";
import { a as DialogOverlay$1, c as DialogTrigger$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { n as Label, t as Button } from "./label-CRMRDfh9.mjs";
import { d as Plus, f as Pencil, i as Trash2, n as X, s as ShieldAlert } from "../_libs/lucide-react.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-61pZXSWz.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-TMhnlwu9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
var Dialog = Dialog$1;
var DialogTrigger = DialogTrigger$1;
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
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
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
var EMPTY = {
	recall_number: "",
	product_name: "",
	brand: "",
	category: "",
	batch_codes: "",
	distribution_area: "",
	reason: "",
	hazard_type: "",
	severity: "class_ii",
	status: "active",
	recall_date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
	company_contact: "",
	image_url: ""
};
function AdminPage() {
	const [isAdmin, setIsAdmin] = (0, import_react.useState)(null);
	const [recalls, setRecalls] = (0, import_react.useState)([]);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [open, setOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		(async () => {
			const { data: userData } = await supabase.auth.getUser();
			const uid = userData.user?.id;
			if (!uid) return;
			const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", uid);
			setIsAdmin(!!roles?.some((r) => r.role === "admin"));
		})();
	}, []);
	async function reload() {
		const { data } = await supabase.from("recalls").select("*").order("recall_date", { ascending: false });
		setRecalls(data ?? []);
	}
	(0, import_react.useEffect)(() => {
		reload();
	}, []);
	async function handleDelete(id) {
		if (!confirm("Terminate and remove this recall notice?")) return;
		const { error } = await supabase.from("recalls").delete().eq("id", id);
		if (error) toast.error(error.message);
		else {
			toast.success("Recall removed");
			reload();
		}
	}
	function openNew() {
		setEditing({
			id: "",
			...EMPTY
		});
		setOpen(true);
	}
	function openEdit(r) {
		setEditing(r);
		setOpen(true);
	}
	if (isAdmin === null) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto max-w-7xl px-6 py-16 relative z-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "skeleton-shimmer h-40 border border-border glass-card rounded-lg" })
	});
	if (!isAdmin) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto max-w-3xl px-6 py-16 relative z-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "glass-card rounded-lg border border-border p-10 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-8 w-8 mx-auto text-class-ii" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "label-eyebrow mt-4",
					children: "Access denied"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 text-2xl font-semibold tracking-tight",
					children: "You need the admin role"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-muted-foreground",
					children: [
						"You're signed in, but your account isn't authorized to issue recall notices. Ask an existing administrator to grant the",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mono",
							children: "admin"
						}),
						" role to your user in the",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mono",
							children: " user_roles"
						}),
						" table."
					]
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-7xl px-6 py-10 relative z-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-end justify-between gap-4 border-b border-border pb-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "label-eyebrow",
					children: "Console / Recall management"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "mt-2 text-3xl font-semibold tracking-tight",
					children: [
						"Recall notices (",
						recalls.length,
						")"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Issue new notices, escalate hazard class, and update lifecycle status. Changes stream live to the public registry."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
				open,
				onOpenChange: setOpen,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTrigger, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: openNew,
						className: "rounded-sm transition-all duration-200 hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4 mr-1.5" }), " Issue notice"]
					})
				}), editing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecallForm, {
					initial: editing,
					onDone: () => {
						setOpen(false);
						reload();
					}
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 glass-card rounded-lg border border-border overflow-hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "bg-muted/50 text-left",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: [
						"Number",
						"Product",
						"Class",
						"Status",
						"Date",
						""
					].map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "label-eyebrow px-4 py-3 font-normal text-muted-foreground",
						style: { fontSize: 10 },
						children: h
					}, h)) })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", { children: [recalls.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-t border-border hover:bg-muted/30 transition-colors duration-200",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3 mono text-xs",
							children: r.recall_number
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-medium",
								children: r.product_name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: r.brand
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `inline-flex rounded-sm px-2 py-0.5 text-[10px] font-semibold tracking-wider ${r.severity === "class_i" ? "bg-class-i text-class-i-foreground" : r.severity === "class_ii" ? "bg-class-ii text-class-ii-foreground" : "bg-class-iii text-class-iii-foreground"}`,
								children: r.severity.replace("_", " ").toUpperCase()
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3 mono text-xs uppercase text-muted-foreground",
							children: r.status
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-4 py-3 mono text-xs",
							children: r.recall_date
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
							className: "px-4 py-3 text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => openEdit(r),
								className: "p-1.5 text-muted-foreground hover:text-foreground transition-colors duration-200",
								"aria-label": "Edit",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => handleDelete(r.id),
								className: "p-1.5 text-muted-foreground hover:text-destructive transition-colors duration-200",
								"aria-label": "Delete",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
							})]
						})
					]
				}, r.id)), recalls.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					colSpan: 6,
					className: "px-4 py-10 text-center text-sm text-muted-foreground",
					children: "No recall notices issued yet."
				}) })] })]
			})
		})]
	});
}
function RecallForm({ initial, onDone }) {
	const isNew = !initial.id;
	const [form, setForm] = (0, import_react.useState)(initial);
	const [saving, setSaving] = (0, import_react.useState)(false);
	function set(k, v) {
		setForm((f) => ({
			...f,
			[k]: v
		}));
	}
	async function save(e) {
		e.preventDefault();
		setSaving(true);
		try {
			const payload = {
				recall_number: form.recall_number,
				product_name: form.product_name,
				brand: form.brand,
				category: form.category,
				batch_codes: form.batch_codes,
				distribution_area: form.distribution_area,
				reason: form.reason,
				hazard_type: form.hazard_type,
				severity: form.severity,
				status: form.status,
				recall_date: form.recall_date,
				company_contact: form.company_contact || null,
				image_url: form.image_url || null
			};
			if (isNew) {
				const { error } = await supabase.from("recalls").insert(payload);
				if (error) throw error;
				toast.success("Recall notice issued");
			} else {
				const { error } = await supabase.from("recalls").update(payload).eq("id", initial.id);
				if (error) throw error;
				toast.success("Recall notice updated");
			}
			onDone();
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Save failed");
		} finally {
			setSaving(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
		className: "max-w-2xl rounded-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
			className: "font-semibold tracking-tight",
			children: isNew ? "Issue new recall notice" : `Edit ${initial.recall_number}`
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: save,
			className: "grid grid-cols-2 gap-4 mt-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Recall number",
					required: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: form.recall_number,
						onChange: (e) => set("recall_number", e.target.value),
						className: "rounded-sm mono",
						placeholder: "FDA-2026-XXXX",
						required: true
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Recall date",
					required: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						type: "date",
						value: form.recall_date,
						onChange: (e) => set("recall_date", e.target.value),
						className: "rounded-sm mono",
						required: true
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Product name",
					required: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: form.product_name,
						onChange: (e) => set("product_name", e.target.value),
						className: "rounded-sm",
						required: true
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Brand",
					required: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: form.brand,
						onChange: (e) => set("brand", e.target.value),
						className: "rounded-sm",
						required: true
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Category",
					required: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: form.category,
						onChange: (e) => set("category", e.target.value),
						className: "rounded-sm",
						placeholder: "Dairy, Produce, Seafood…",
						required: true
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Hazard type",
					required: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: form.hazard_type,
						onChange: (e) => set("hazard_type", e.target.value),
						className: "rounded-sm",
						placeholder: "Microbial — Listeria",
						required: true
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Severity class",
					required: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: form.severity,
						onValueChange: (v) => set("severity", v),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "rounded-sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "class_i",
								children: "Class I — serious/death"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "class_ii",
								children: "Class II — reversible"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "class_iii",
								children: "Class III — unlikely harm"
							})
						] })]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Status",
					required: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: form.status,
						onValueChange: (v) => set("status", v),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							className: "rounded-sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "active",
								children: "Active"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "ongoing",
								children: "Ongoing"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "completed",
								children: "Completed"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "terminated",
								children: "Terminated"
							})
						] })]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Batch codes",
					required: true,
					span2: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: form.batch_codes,
						onChange: (e) => set("batch_codes", e.target.value),
						className: "rounded-sm mono",
						placeholder: "Lot #A-123, B-456",
						required: true
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Distribution area",
					required: true,
					span2: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: form.distribution_area,
						onChange: (e) => set("distribution_area", e.target.value),
						className: "rounded-sm",
						placeholder: "Nationwide, CA/OR/WA…",
						required: true
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Reason / description",
					required: true,
					span2: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						value: form.reason,
						onChange: (e) => set("reason", e.target.value),
						className: "rounded-sm min-h-[90px]",
						required: true
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Company contact",
					span2: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: form.company_contact ?? "",
						onChange: (e) => set("company_contact", e.target.value),
						className: "rounded-sm mono",
						placeholder: "recalls@brand.com | 1-800-…"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Field, {
					label: "Product image URL",
					span2: true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: form.image_url ?? "",
						onChange: (e) => set("image_url", e.target.value),
						className: "rounded-sm mono",
						placeholder: "https://…/product.jpg"
					}), form.image_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: form.image_url,
						alt: "preview",
						className: "mt-2 h-24 w-24 object-cover border border-border rounded-sm"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, {
					className: "col-span-2 mt-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: saving,
						className: "rounded-sm",
						children: saving ? "Saving…" : isNew ? "Issue notice" : "Save changes"
					})
				})
			]
		})]
	});
}
function Field({ label, children, required, span2 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: span2 ? "col-span-2" : "",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
			className: "label-eyebrow",
			children: [label, required && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-destructive ml-1",
				children: "*"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-1.5",
			children
		})]
	});
}
//#endregion
export { AdminPage as component };
