import { createFileRoute, Link, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_app")({
	component: AppLayout,
});

function AppLayout() {
	return (
		<div className="min-h-screen bg-slate-100 text-slate-900">
			<header className="border-b border-slate-200 bg-white">
				<nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
					<Link
						to="/"
						className="text-lg font-bold tracking-tight text-indigo-600"
					>
						TodoFace
					</Link>
					<div className="flex items-center gap-6 text-sm font-medium">
						<Link
							to="/"
							activeProps={{ className: "text-indigo-600 font-semibold" }}
							inactiveProps={{
								className: "text-slate-600 hover:text-slate-900",
							}}
						>
							Dashboard
						</Link>
						<Link
							to="/todos"
							activeProps={{ className: "text-indigo-600 font-semibold" }}
							inactiveProps={{
								className: "text-slate-600 hover:text-slate-900",
							}}
						>
							Todos
						</Link>
					</div>
				</nav>
			</header>

			<main className="mx-auto max-w-4xl px-4 py-8">
				<Outlet />
			</main>
		</div>
	);
}
