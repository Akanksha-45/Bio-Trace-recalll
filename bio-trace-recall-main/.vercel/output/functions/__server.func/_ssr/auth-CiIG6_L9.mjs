import { r as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-xiK5Rbpk.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Input } from "./input-CdTd0dHn.mjs";
import { n as Label, t as Button } from "./label-CRMRDfh9.mjs";
import { S as ArrowRight, _ as FlaskConical } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { g as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as motion, r as AnimatePresence } from "../_libs/framer-motion+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-CiIG6_L9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AuthPage() {
	const navigate = useNavigate();
	const [mode, setMode] = (0, import_react.useState)("signin");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		supabase.auth.getSession().then(({ data }) => {
			if (data.session) navigate({
				to: "/admin",
				replace: true
			});
		});
	}, [navigate]);
	async function handleEmailAuth(e) {
		e.preventDefault();
		setLoading(true);
		try {
			if (mode === "signup") {
				const { error } = await supabase.auth.signUp({
					email,
					password,
					options: { emailRedirectTo: window.location.origin }
				});
				if (error) throw error;
				toast.success("Account created. Ask an admin to grant recall management access.");
			} else {
				const { error } = await supabase.auth.signInWithPassword({
					email,
					password
				});
				if (error) throw error;
				toast.success("Signed in");
				navigate({ to: "/admin" });
			}
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Authentication failed");
		} finally {
			setLoading(false);
		}
	}
	async function handleGoogle() {
		const { error } = await supabase.auth.signInWithOAuth({
			provider: "google",
			options: { redirectTo: window.location.origin }
		});
		if (error) toast.error(error.message ?? "Google sign in failed");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto max-w-5xl px-6 py-16 relative z-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: {
				opacity: 0,
				y: 20
			},
			animate: {
				opacity: 1,
				y: 0
			},
			transition: {
				duration: .5,
				ease: [
					.25,
					.46,
					.45,
					.94
				]
			},
			className: "grid grid-cols-1 md:grid-cols-2 glass-card rounded-lg border border-border overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "hidden md:block border-r border-border p-10 bg-muted/40 relative overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					animate: {
						y: [
							-8,
							8,
							-8
						],
						rotate: [
							0,
							5,
							0
						]
					},
					transition: {
						duration: 8,
						repeat: Infinity,
						ease: "easeInOut"
					},
					className: "absolute bottom-8 right-8 opacity-[0.05]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, {
						className: "h-40 w-40",
						strokeWidth: .5
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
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
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-10 w-10 items-center justify-center rounded-sm bg-primary text-primary-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, {
								className: "h-5 w-5",
								strokeWidth: 2.25
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "label-eyebrow mt-8",
							children: "Restricted / Staff"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-2 text-2xl font-semibold tracking-tight",
							children: "Recall management console"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted-foreground leading-relaxed",
							children: "The BioTrace console lets accredited food-safety officers issue new recall notices, escalate hazard class, and update lifecycle status in real time."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-8 space-y-3 text-xs text-muted-foreground",
							children: [
								{
									num: "01",
									text: "Issue Class I–III recalls"
								},
								{
									num: "02",
									text: "Track batch codes & distribution"
								},
								{
									num: "03",
									text: "Terminate resolved notices"
								}
							].map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.li, {
								initial: {
									opacity: 0,
									x: -10
								},
								animate: {
									opacity: 1,
									x: 0
								},
								transition: { delay: .4 + i * .1 },
								className: "flex gap-2 items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mono text-lab",
									children: item.num
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.text })]
							}, item.num))
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-8 md:p-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center gap-1 border-b border-border",
						children: ["signin", "signup"].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setMode(m),
							className: `relative px-4 py-2 text-sm transition-colors ${mode === m ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"}`,
							children: [m === "signin" ? "Sign in" : "Create account", mode === m && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								layoutId: "auth-tab-indicator",
								className: "absolute bottom-0 left-0 right-0 h-[2px] bg-primary -mb-px",
								transition: {
									type: "spring",
									stiffness: 500,
									damping: 30
								}
							})]
						}, m))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
						mode: "wait",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.form, {
							initial: {
								opacity: 0,
								y: 8
							},
							animate: {
								opacity: 1,
								y: 0
							},
							exit: {
								opacity: 0,
								y: -8
							},
							transition: { duration: .2 },
							onSubmit: handleEmailAuth,
							className: "mt-6 space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "email",
									className: "label-eyebrow",
									children: "Work email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "email",
									type: "email",
									required: true,
									value: email,
									onChange: (e) => setEmail(e.target.value),
									className: "mt-2 h-10 rounded-sm font-mono text-sm transition-all duration-200 focus:ring-2 focus:ring-lab/20",
									placeholder: "officer@agency.gov"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "password",
									className: "label-eyebrow",
									children: "Password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "password",
									type: "password",
									required: true,
									minLength: 8,
									value: password,
									onChange: (e) => setPassword(e.target.value),
									className: "mt-2 h-10 rounded-sm font-mono text-sm transition-all duration-200 focus:ring-2 focus:ring-lab/20",
									placeholder: "••••••••"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									disabled: loading,
									className: "w-full h-10 rounded-sm transition-all duration-200 hover:shadow-lg hover:shadow-primary/20 active:scale-[0.99]",
									children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
										animate: { opacity: [
											1,
											.5,
											1
										] },
										transition: {
											duration: 1.2,
											repeat: Infinity
										},
										children: "Working…"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-2",
										children: [mode === "signin" ? "Sign in to console" : "Create account", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5" })]
									})
								})
							]
						}, mode)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "my-6 flex items-center gap-3 text-[10px] tracking-widest text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-border" }),
							"OR",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px flex-1 bg-border" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						onClick: handleGoogle,
						className: "w-full h-10 rounded-sm transition-all duration-200 hover:shadow-sm active:scale-[0.99]",
						children: "Continue with Google"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-6 text-xs text-muted-foreground",
						children: [
							"New accounts don't get admin access automatically — an existing admin must grant the ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mono",
								children: "admin"
							}),
							" role."
						]
					})
				]
			})]
		})
	});
}
//#endregion
export { AuthPage as component };
