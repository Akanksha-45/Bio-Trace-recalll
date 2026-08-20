import { r as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-xiK5Rbpk.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Input } from "./input-CdTd0dHn.mjs";
import { C as Activity, S as ArrowRight, _ as FlaskConical, c as Search, g as Funnel, h as Info, l as Scan, m as MapPin, o as Shield, r as TriangleAlert, s as ShieldAlert, t as Zap, u as Radio, v as Database } from "../_libs/lucide-react.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-61pZXSWz.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as motion, r as AnimatePresence, t as useInView } from "../_libs/framer-motion+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CprQ2Jen.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SEVERITY_META = {
	class_i: {
		label: "Class I",
		blurb: "Reasonable probability of serious health consequence or death",
		className: "bg-class-i text-class-i-foreground",
		Icon: ShieldAlert,
		glow: "0 0 20px oklch(0.55 0.22 27 / 0.3)"
	},
	class_ii: {
		label: "Class II",
		blurb: "Temporary or medically reversible adverse health consequence",
		className: "bg-class-ii text-class-ii-foreground",
		Icon: TriangleAlert,
		glow: "0 0 20px oklch(0.68 0.16 60 / 0.3)"
	},
	class_iii: {
		label: "Class III",
		blurb: "Unlikely to cause adverse health consequence",
		className: "bg-class-iii text-class-iii-foreground",
		Icon: Info,
		glow: "0 0 20px oklch(0.55 0.09 220 / 0.3)"
	}
};
var STATUS_LABEL = {
	active: "Active",
	ongoing: "Ongoing",
	completed: "Completed",
	terminated: "Terminated"
};
var FEATURES = [
	{
		icon: Scan,
		title: "Real-time Tracking",
		desc: "Recall notices stream live via Supabase Realtime — no refresh needed."
	},
	{
		icon: Shield,
		title: "Hazard Classification",
		desc: "FDA-grade Class I / II / III severity with batch code indexing."
	},
	{
		icon: Database,
		title: "Batch Traceability",
		desc: "Trace affected lots by distribution area, company, and hazard type."
	},
	{
		icon: Radio,
		title: "Live Registry Feed",
		desc: "Public feed with instant updates as regulators issue new notices."
	}
];
function useAnimatedCounter(target, duration = 800) {
	const [count, setCount] = (0, import_react.useState)(0);
	const ref = (0, import_react.useRef)(null);
	const isInView = useInView(ref, { once: true });
	(0, import_react.useEffect)(() => {
		if (!isInView) return;
		const startTime = performance.now();
		function step(now) {
			const elapsed = now - startTime;
			const progress = Math.min(elapsed / duration, 1);
			const eased = 1 - Math.pow(1 - progress, 3);
			setCount(Math.round(eased * target));
			if (progress < 1) requestAnimationFrame(step);
		}
		requestAnimationFrame(step);
	}, [
		target,
		duration,
		isInView
	]);
	return {
		count,
		ref
	};
}
function Stat({ label, value, tone = "default" }) {
	const tones = {
		default: "text-foreground",
		lab: "text-lab",
		class_i: "text-class-i",
		class_ii: "text-class-ii"
	};
	const { count, ref } = useAnimatedCounter(value);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "label-eyebrow",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `mt-1 text-3xl font-semibold tracking-tight mono ${tones[tone]}`,
			children: String(count).padStart(2, "0")
		})]
	});
}
function AnimatedHeading({ text, className }) {
	const words = text.split(" ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
		className: `${className} heading-animated heading-glow`,
		children: words.map((word, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
			initial: {
				opacity: 0,
				y: 25,
				rotateX: -50
			},
			animate: {
				opacity: 1,
				y: 0,
				rotateX: 0
			},
			transition: {
				delay: .3 + i * .1,
				duration: .6,
				ease: [
					.25,
					.46,
					.45,
					.94
				]
			},
			className: "heading-word",
			style: { perspective: "400px" },
			children: word
		}, i))
	});
}
function SectionReveal({ children, className = "", delay = 0 }) {
	const ref = (0, import_react.useRef)(null);
	const isInView = useInView(ref, {
		once: true,
		margin: "-50px"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		ref,
		initial: {
			opacity: 0,
			y: 30
		},
		animate: isInView ? {
			opacity: 1,
			y: 0
		} : {
			opacity: 0,
			y: 30
		},
		transition: {
			duration: .6,
			delay,
			ease: [
				.25,
				.46,
				.45,
				.94
			]
		},
		className,
		children
	});
}
function RegistryPage() {
	const [recalls, setRecalls] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [q, setQ] = (0, import_react.useState)("");
	const [severity, setSeverity] = (0, import_react.useState)("all");
	const [status, setStatus] = (0, import_react.useState)("all");
	(0, import_react.useEffect)(() => {
		let alive = true;
		supabase.from("recalls").select("*").order("recall_date", { ascending: false }).then(({ data, error }) => {
			if (!alive) return;
			if (error) setError(error.message);
			else setRecalls(data ?? []);
		});
		const channel = supabase.channel("recalls-feed").on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "recalls"
		}, () => {
			supabase.from("recalls").select("*").order("recall_date", { ascending: false }).then(({ data }) => {
				if (alive && data) setRecalls(data);
			});
		}).subscribe();
		return () => {
			alive = false;
			supabase.removeChannel(channel);
		};
	}, []);
	const filtered = (0, import_react.useMemo)(() => {
		if (!recalls) return [];
		const query = q.trim().toLowerCase();
		return recalls.filter((r) => {
			if (severity !== "all" && r.severity !== severity) return false;
			if (status !== "all" && r.status !== status) return false;
			if (!query) return true;
			return r.product_name.toLowerCase().includes(query) || r.brand.toLowerCase().includes(query) || r.recall_number.toLowerCase().includes(query) || r.batch_codes.toLowerCase().includes(query) || r.hazard_type.toLowerCase().includes(query);
		});
	}, [
		recalls,
		q,
		severity,
		status
	]);
	const counts = (0, import_react.useMemo)(() => {
		const base = {
			total: 0,
			i: 0,
			ii: 0,
			iii: 0,
			active: 0
		};
		if (!recalls) return base;
		for (const r of recalls) {
			base.total++;
			if (r.severity === "class_i") base.i++;
			if (r.severity === "class_ii") base.ii++;
			if (r.severity === "class_iii") base.iii++;
			if (r.status === "active" || r.status === "ongoing") base.active++;
		}
		return base;
	}, [recalls]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-7xl px-6 py-10 relative z-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.section, {
				initial: {
					opacity: 0,
					y: 20
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: { duration: .6 },
				className: "glass-card rounded-lg overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-[1.4fr_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-border relative scan-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-class-i via-class-ii to-class-iii opacity-60" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
								initial: {
									opacity: 0,
									x: -20
								},
								animate: {
									opacity: 1,
									x: 0
								},
								transition: {
									delay: .2,
									duration: .5
								},
								className: "label-eyebrow",
								children: "Registry / Public feed"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatedHeading, {
								text: "Food recall management & hazard registry",
								className: "mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-foreground"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
								initial: {
									opacity: 0,
									y: 15
								},
								animate: {
									opacity: 1,
									y: 0
								},
								transition: {
									delay: .7,
									duration: .5
								},
								className: "mt-4 max-w-2xl text-sm md:text-base text-muted-foreground leading-relaxed",
								children: "A biotechnology-grade traceability registry for food safety recalls. Notices are classified by hazard type and severity class, indexed by batch code and distribution area, and streamed live as regulators update the record."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								initial: { scaleX: 0 },
								animate: { scaleX: 1 },
								transition: {
									delay: .85,
									duration: .6,
									ease: "easeOut"
								},
								className: "mt-6 divider-tick origin-left"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								initial: { opacity: 0 },
								animate: { opacity: 1 },
								transition: {
									delay: .95,
									duration: .5
								},
								className: "mt-6 grid grid-cols-4 gap-4 text-left",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
										label: "Notices",
										value: counts.total
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
										label: "Active",
										value: counts.active,
										tone: "lab"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
										label: "Class I",
										value: counts.i,
										tone: "class_i"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
										label: "Class II",
										value: counts.ii,
										tone: "class_ii"
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-8 lg:p-10 bg-muted/30 relative overflow-hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								animate: {
									y: [
										-5,
										5,
										-5
									],
									rotate: [
										0,
										3,
										0
									]
								},
								transition: {
									duration: 6,
									repeat: Infinity,
									ease: "easeInOut"
								},
								className: "absolute top-4 right-4 opacity-[0.06]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
									className: "h-32 w-32",
									strokeWidth: .5
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
								initial: {
									opacity: 0,
									x: 20
								},
								animate: {
									opacity: 1,
									x: 0
								},
								transition: {
									delay: .4,
									duration: .5
								},
								className: "label-eyebrow relative z-10",
								children: "Severity classification"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-4 space-y-4 relative z-10",
								children: [
									"class_i",
									"class_ii",
									"class_iii"
								].map((k, i) => {
									const m = SEVERITY_META[k];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.li, {
										initial: {
											opacity: 0,
											x: 20
										},
										animate: {
											opacity: 1,
											x: 0
										},
										transition: {
											delay: .5 + i * .12,
											duration: .5
										},
										whileHover: {
											x: 4,
											transition: { duration: .2 }
										},
										className: "flex gap-3 p-2 -m-2 rounded-md cursor-default group/item",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `mt-0.5 flex h-6 w-16 items-center justify-center rounded-sm text-[10px] font-semibold tracking-wider transition-shadow duration-300 group-hover/item:shadow-lg ${m.className}`,
											style: { boxShadow: "none" },
											onMouseEnter: (e) => {
												e.currentTarget.style.boxShadow = m.glow;
											},
											onMouseLeave: (e) => {
												e.currentTarget.style.boxShadow = "none";
											},
											children: m.label.toUpperCase()
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs leading-relaxed text-muted-foreground",
											children: m.blurb
										})]
									}, k);
								})
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionReveal, {
				delay: .1,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "mt-8 grid grid-cols-2 md:grid-cols-4 gap-4",
					children: FEATURES.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							y: 20
						},
						whileInView: {
							opacity: 1,
							y: 0
						},
						viewport: { once: true },
						transition: {
							delay: .1 + i * .1,
							duration: .5
						},
						whileHover: {
							y: -4,
							transition: { duration: .2 }
						},
						className: "glass-card rounded-lg p-5 border border-border relative overflow-hidden group scan-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(f.icon, { className: "h-5 w-5 text-lab mb-3 transition-transform duration-300 group-hover:scale-110" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-semibold tracking-tight",
								children: f.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1.5 text-xs text-muted-foreground leading-relaxed",
								children: f.desc
							})
						]
					}, f.title))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionReveal, {
				delay: .15,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1 max-w-xl group",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-lab" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: q,
							onChange: (e) => setQ(e.target.value),
							placeholder: "Search product, brand, batch code, hazard…",
							className: "pl-9 h-10 rounded-sm font-mono text-sm transition-all duration-300 focus:ring-2 focus:ring-lab/20 focus:border-lab/50 hover:border-foreground/20 glass-card"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "h-4 w-4 text-muted-foreground" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: severity,
								onValueChange: setSeverity,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "w-[160px] h-10 rounded-sm glass-card transition-all duration-200 hover:border-foreground/20",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Severity" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "all",
										children: "All severities"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "class_i",
										children: "Class I"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "class_ii",
										children: "Class II"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "class_iii",
										children: "Class III"
									})
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: status,
								onValueChange: setStatus,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									className: "w-[160px] h-10 rounded-sm glass-card transition-all duration-200 hover:border-foreground/20",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Status" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "all",
										children: "All statuses"
									}),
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
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-6",
				children: [
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						initial: {
							opacity: 0,
							scale: .98
						},
						animate: {
							opacity: 1,
							scale: 1
						},
						className: "border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive rounded-sm",
						children: error
					}),
					recalls === null && !error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-4 grid-cols-1 md:grid-cols-2",
						children: [
							0,
							1,
							2,
							3
						].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							initial: {
								opacity: 0,
								y: 10
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: { delay: i * .1 },
							className: "h-56 border border-border glass-card rounded-lg overflow-hidden relative scan-card",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "skeleton-shimmer absolute inset-0" })
						}, i))
					}),
					recalls !== null && filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							scale: .98
						},
						animate: {
							opacity: 1,
							scale: 1
						},
						className: "border border-dashed border-border glass-card rounded-lg p-10 text-center text-sm text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-8 w-8 mx-auto mb-3 text-muted-foreground/40" }), "No recall notices match the current filters."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
						mode: "popLayout",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "grid gap-4 grid-cols-1 md:grid-cols-2",
							children: filtered.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecallCard, {
								r,
								index: i
							}, r.id))
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionReveal, {
				delay: .2,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-10 text-xs text-muted-foreground",
					children: [
						"Are you a safety officer?",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/auth",
							className: "inline-flex items-center gap-1 text-foreground underline underline-offset-4 transition-colors hover:text-lab group",
							children: ["Sign in", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3 transition-transform group-hover:translate-x-0.5" })]
						}),
						" ",
						"to issue or amend recall notices."
					]
				})
			})
		]
	});
}
function RecallCard({ r, index }) {
	const sev = SEVERITY_META[r.severity];
	const isActive = r.status === "active" || r.status === "ongoing";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.li, {
		layout: true,
		initial: {
			opacity: 0,
			y: 30,
			rotateX: -5
		},
		animate: {
			opacity: 1,
			y: 0,
			rotateX: 0
		},
		exit: {
			opacity: 0,
			y: -10,
			scale: .98
		},
		transition: {
			duration: .5,
			delay: index * .06,
			ease: [
				.25,
				.46,
				.45,
				.94
			]
		},
		whileHover: {
			y: -6,
			rotateX: 2,
			rotateY: -1,
			scale: 1.01,
			transition: { duration: .3 }
		},
		style: {
			perspective: "800px",
			transformStyle: "preserve-3d"
		},
		className: "group relative border border-border glass-card rounded-lg transition-all duration-300 hover:border-foreground/30 hover:shadow-2xl hover:shadow-foreground/5 overflow-hidden cursor-default scan-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "scan-line",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute top-0 left-0 w-full h-1 ${sev.className} z-20 transition-all duration-300 group-hover:h-1.5` }),
			r.image_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative h-44 overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: r.image_url,
						alt: r.product_name,
						loading: "lazy",
						className: "h-full w-full object-cover grayscale-[15%] transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute top-3 left-3 flex items-center gap-2 z-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `inline-flex items-center gap-1.5 rounded-sm px-2 py-1 text-[10px] font-semibold tracking-wider backdrop-blur-sm ${sev.className}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(sev.Icon, {
								className: "h-3 w-3",
								strokeWidth: 2.5
							}), sev.label.toUpperCase()]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 text-[10px] font-medium tracking-wider mono backdrop-blur-sm ${isActive ? "border-lab/40 text-lab bg-lab/10" : "border-border/50 text-muted-foreground bg-background/30"}`,
							children: [isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-lab animate-pulse" }), STATUS_LABEL[r.status].toUpperCase()]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute bottom-3 left-3 mono text-[11px] text-white/80 drop-shadow-sm z-10",
						children: r.recall_number
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative h-24 bg-muted/40 flex items-center justify-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, { className: "h-10 w-10 text-muted-foreground/20" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute top-3 left-3 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `inline-flex items-center gap-1.5 rounded-sm px-2 py-1 text-[10px] font-semibold tracking-wider ${sev.className}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(sev.Icon, {
								className: "h-3 w-3",
								strokeWidth: 2.5
							}), sev.label.toUpperCase()]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 text-[10px] font-medium tracking-wider mono ${isActive ? "border-lab/40 text-lab bg-lab/5" : "border-border text-muted-foreground"}`,
							children: [isActive && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-lab animate-pulse" }), STATUS_LABEL[r.status].toUpperCase()]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute bottom-3 left-3 mono text-[11px] text-muted-foreground",
						children: r.recall_number
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "label-eyebrow",
									children: r.category
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-1 text-base font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-lab truncate",
									children: r.product_name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground truncate",
									children: r.brand
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-right shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mono text-[11px] text-muted-foreground",
								children: new Date(r.recall_date).toISOString().slice(0, 10)
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-foreground/80 leading-relaxed line-clamp-2",
						children: r.reason
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 rounded-sm bg-muted/60 px-2 py-0.5 text-[10px] font-medium mono text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "h-2.5 w-2.5" }), r.hazard_type]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 rounded-sm bg-muted/60 px-2 py-0.5 text-[10px] font-medium mono text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-2.5 w-2.5" }), r.distribution_area]
							}),
							r.batch_codes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-flex items-center rounded-sm bg-muted/60 px-2 py-0.5 text-[10px] font-medium mono text-muted-foreground",
								children: r.batch_codes
							})
						]
					}),
					r.company_contact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 pt-3 border-t border-border/50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "label-eyebrow",
							style: { fontSize: 9 },
							children: "Contact"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 mono text-xs text-muted-foreground",
							children: r.company_contact
						})]
					})
				]
			})
		]
	});
}
//#endregion
export { RegistryPage as component };
