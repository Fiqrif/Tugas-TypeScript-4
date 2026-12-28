interface TodoCardProps {
	label: string;
	value: number | string;
	badgeText?: string;
	variant?: "default" | "success" | "warning";
}

export function TodoCard({
	label,
	value,
	badgeText,
	variant = "default",
}: TodoCardProps) {
	const badgeStyles: Record<"default" | "success" | "warning", string> = {
		default: "bg-slate-100 text-slate-700",
		success: "bg-emerald-100 text-emerald-700",
		warning: "bg-amber-100 text-amber-700",
	};

	return (
		<div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
			<div className="flex items-center justify-between">
				<span className="text-sm font-medium text-slate-600">{label}</span>
				{badgeText ? (
					<span
						className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeStyles[variant]}`}
					>
						{badgeText}
					</span>
				) : null}
			</div>
			<p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
		</div>
	);
}
