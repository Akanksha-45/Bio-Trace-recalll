import { r as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-xiK5Rbpk.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { _ as FlaskConical, a as Sun, p as Moon } from "../_libs/lucide-react.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { _ as useRouter, c as HeadContent, d as Outlet, f as lazyRouteComponent, h as Link, k as redirect, m as createRootRouteWithContext, p as createFileRoute, s as Scripts, u as createRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as motion, r as AnimatePresence } from "../_libs/framer-motion+[...].mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BRacc1IV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-tiweSX2I.css";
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
var ThemeContext = (0, import_react.createContext)({
	theme: "light",
	toggle: () => {}
});
var useTheme = () => (0, import_react.useContext)(ThemeContext);
function getInitialTheme() {
	if (typeof window === "undefined") return "light";
	const stored = document.documentElement.getAttribute("data-theme");
	if (stored) return stored;
	const ls = localStorage.getItem("biotrace-theme");
	if (ls) return ls;
	return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: {
				opacity: 0,
				scale: .95
			},
			animate: {
				opacity: 1,
				scale: 1
			},
			transition: { duration: .4 },
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "label-eyebrow",
					children: "Error / 404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 text-4xl font-semibold tracking-tight text-foreground",
					children: "Record not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted-foreground",
					children: "The recall notice or page you requested is not in the registry."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "mt-6 inline-flex items-center justify-center rounded-sm bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20",
					children: "Return to registry"
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: {
				opacity: 0,
				scale: .95
			},
			animate: {
				opacity: 1,
				scale: 1
			},
			transition: { duration: .4 },
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "label-eyebrow",
					children: "System fault"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 text-2xl font-semibold text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted-foreground",
					children: "A downstream service returned an error. Retry or return to the registry home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-sm bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20",
						children: "Retry"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-sm border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-all duration-300 hover:bg-accent hover:shadow-sm",
						children: "Registry home"
					})]
				})
			]
		})
	});
}
var Route$4 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "BioTrace · Food Recall Management System" },
			{
				name: "description",
				content: "BioTrace is a food recall management system for tracking, classifying, and communicating food safety recalls — batch codes, hazard type, severity class, and distribution area in one registry."
			},
			{
				name: "author",
				content: "BioTrace"
			},
			{
				property: "og:title",
				content: "BioTrace · Food Recall Management System"
			},
			{
				property: "og:description",
				content: "Track and communicate food safety recalls with hazard classification, batch codes and distribution area."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@300;400;500;600;700&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("head", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", { dangerouslySetInnerHTML: { __html: `
    (function() {
      try {
        var t = localStorage.getItem('biotrace-theme');
        if (!t) t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        document.documentElement.classList.toggle('dark', t === 'dark');
        document.documentElement.setAttribute('data-theme', t);
      } catch(e) {}
    })()
  ` } }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function ThreeDBackground() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "three-d-bg",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "three-d-orb" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "three-d-orb" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "three-d-orb" })
		]
	});
}
function ThemeToggle() {
	const { theme, toggle } = useTheme();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
		whileHover: {
			scale: 1.1,
			rotate: 15
		},
		whileTap: { scale: .9 },
		onClick: toggle,
		className: "relative flex h-9 w-9 items-center justify-center rounded-sm border border-border bg-card/60 backdrop-blur-sm text-muted-foreground transition-colors hover:text-foreground hover:border-foreground/30",
		"aria-label": `Switch to ${theme === "light" ? "dark" : "light"} mode`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
			mode: "wait",
			children: theme === "light" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					rotate: -90,
					opacity: 0
				},
				animate: {
					rotate: 0,
					opacity: 1
				},
				exit: {
					rotate: 90,
					opacity: 0
				},
				transition: { duration: .2 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-4 w-4" })
			}, "moon") : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					rotate: 90,
					opacity: 0
				},
				animate: {
					rotate: 0,
					opacity: 1
				},
				exit: {
					rotate: -90,
					opacity: 0
				},
				transition: { duration: .2 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "h-4 w-4" })
			}, "sun")
		})
	});
}
function SiteHeader() {
	const [isAuthed, setIsAuthed] = (0, import_react.useState)(false);
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		supabase.auth.getSession().then(({ data }) => setIsAuthed(!!data.session));
		const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
			setIsAuthed(!!session);
		});
		return () => sub.subscription.unsubscribe();
	}, []);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 10);
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	async function signOut() {
		await supabase.auth.signOut();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.header, {
		initial: {
			y: -20,
			opacity: 0
		},
		animate: {
			y: 0,
			opacity: 1
		},
		transition: {
			duration: .4,
			ease: [
				.25,
				.46,
				.45,
				.94
			]
		},
		className: `border-b border-border sticky top-0 z-50 transition-all duration-300 ${scrolled ? "glass-card shadow-sm" : "bg-card/70 backdrop-blur-sm"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-7xl items-center justify-between px-6 py-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				className: "flex items-center gap-3 group",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					whileHover: {
						rotate: -8,
						scale: 1.05
					},
					transition: { duration: .2 },
					className: "flex h-9 w-9 items-center justify-center rounded-sm bg-primary text-primary-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, {
						className: "h-4 w-4",
						strokeWidth: 2.25
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "leading-tight",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-sm font-semibold tracking-tight",
						children: "BioTrace"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "label-eyebrow",
						style: { fontSize: 9 },
						children: "Food Recall Registry"
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "flex items-center gap-5 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "text-muted-foreground transition-all duration-200 hover:text-foreground relative after:absolute after:bottom-[-2px] after:left-0 after:h-[1.5px] after:w-0 after:bg-lab after:transition-all after:duration-300 hover:after:w-full",
						activeProps: { className: "text-foreground font-medium after:w-full after:bg-lab" },
						activeOptions: { exact: true },
						children: "Registry"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
						mode: "wait",
						children: isAuthed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							initial: {
								opacity: 0,
								x: 10
							},
							animate: {
								opacity: 1,
								x: 0
							},
							exit: {
								opacity: 0,
								x: -10
							},
							transition: { duration: .2 },
							className: "flex items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/admin",
								className: "text-muted-foreground transition-all duration-200 hover:text-foreground relative after:absolute after:bottom-[-2px] after:left-0 after:h-[1.5px] after:w-0 after:bg-lab after:transition-all after:duration-300 hover:after:w-full",
								activeProps: { className: "text-foreground font-medium after:w-full after:bg-lab" },
								children: "Admin"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: signOut,
								className: "rounded-sm border border-input px-3 py-1.5 text-xs font-medium text-foreground transition-all duration-200 hover:bg-accent hover:shadow-sm active:scale-[0.98]",
								children: "Sign out"
							})]
						}, "authed") : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							initial: {
								opacity: 0,
								x: 10
							},
							animate: {
								opacity: 1,
								x: 0
							},
							exit: {
								opacity: 0,
								x: -10
							},
							transition: { duration: .2 },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/auth",
								className: "rounded-sm bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-all duration-200 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98]",
								children: "Staff sign in"
							})
						}, "unauthed")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {})
				]
			})]
		})
	});
}
function RootComponent() {
	const { queryClient } = Route$4.useRouteContext();
	const router = useRouter();
	const [theme, setTheme] = (0, import_react.useState)("light");
	const [mounted, setMounted] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const t = getInitialTheme();
		setTheme(t);
		document.documentElement.classList.toggle("dark", t === "dark");
		requestAnimationFrame(() => setMounted(true));
	}, []);
	const toggleTheme = () => {
		setTheme((prev) => {
			const next = prev === "light" ? "dark" : "light";
			localStorage.setItem("biotrace-theme", next);
			document.documentElement.classList.toggle("dark", next === "dark");
			return next;
		});
	};
	(0, import_react.useEffect)(() => {
		const { data: sub } = supabase.auth.onAuthStateChange((event) => {
			if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
			router.invalidate();
			if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
		});
		return () => sub.subscription.unsubscribe();
	}, [router, queryClient]);
	if (!mounted) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThreeDBackground, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-h-screen flex flex-col",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-16 border-b border-border bg-card/70" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex-1" })]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeContext.Provider, {
		value: {
			theme,
			toggle: toggleTheme
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
			client: queryClient,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThreeDBackground, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-h-screen flex flex-col relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
							className: "border-t border-border bg-card/50 backdrop-blur-sm mt-16 relative z-10",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mx-auto max-w-7xl px-6 py-6 flex items-center justify-between text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mono",
									children: "BIOTRACE//v1.0"
								}), " — food recall registry"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "mono",
									children: ["Registry updated ", (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)]
								})]
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
					richColors: true,
					position: "top-right"
				})
			]
		})
	});
}
var $$splitComponentImporter$3 = () => import("./routes-CprQ2Jen.mjs");
var Route$3 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Recall Registry · BioTrace" },
		{
			name: "description",
			content: "Browse active and historical food recall notices. Filter by hazard class, category and status. Batch codes, distribution area and severity in one registry."
		},
		{
			property: "og:title",
			content: "Recall Registry · BioTrace"
		},
		{
			property: "og:description",
			content: "Active food recall notices with hazard class, batch codes, and distribution area."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./route-Di7iQBCH.mjs");
var Route$2 = createFileRoute("/_authenticated")({
	ssr: false,
	beforeLoad: async () => {
		const { data, error } = await supabase.auth.getUser();
		if (error || !data.user) throw redirect({ to: "/auth" });
		return { user: data.user };
	},
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./auth-CiIG6_L9.mjs");
var Route$1 = createFileRoute("/auth")({
	head: () => ({ meta: [
		{ title: "Staff sign in · BioTrace" },
		{
			name: "description",
			content: "Sign in to the BioTrace food recall management console to issue, classify, and update recall notices."
		},
		{
			property: "og:title",
			content: "Staff sign in · BioTrace"
		},
		{
			property: "og:description",
			content: "Sign in to manage food recall notices in the BioTrace registry."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./admin-TMhnlwu9.mjs");
var Route = createFileRoute("/_authenticated/admin")({
	head: () => ({ meta: [
		{ title: "Admin console · BioTrace" },
		{
			name: "description",
			content: "Issue and manage food recall notices."
		},
		{
			name: "robots",
			content: "noindex"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$3.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$4
});
var AuthenticatedRouteRoute = Route$2.update({
	id: "/_authenticated",
	getParentRoute: () => Route$4
});
var AuthRoute = Route$1.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$4
});
var AuthenticatedRouteRouteChildren = { AuthenticatedAdminRoute: Route.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => AuthenticatedRouteRoute
}) };
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRouteRoute: AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren),
	AuthRoute
};
var routeTree = Route$4._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
