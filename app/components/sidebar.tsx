 "use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
	FiCode,
	FiFile,
	FiGrid,
	FiHardDrive,
	FiImage,
	FiMonitor,
	FiPlus,
	FiStar,
	FiTable,
	FiTrash2,
} from "react-icons/fi";

const navigationItems = [
	{ label: "All files", href: "/dashboard/allFiles", icon: FiGrid },
	{ label: "Favorites", href: "/dashboard/favorites", icon: FiStar },
	{ label: "Images", href: "/dashboard/images", icon: FiImage },
	{ label: "Documents", href: "/dashboard/documents", icon: FiFile },
	{ label: "Sheets", href: "/dashboard/sheets", icon: FiTable },
	{ label: "Presentations", href: "/dashboard/presentations", icon: FiMonitor },
	{ label: "Svgs", href: "/dashboard/svgs", icon: FiCode },
	{ label: "Bin", href: "/dashboard/bin", icon: FiTrash2 },
];

export default function Sidebar() {
	const pathname = usePathname();

	return (
		<aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-neutral-200 bg-white px-4 py-6 text-neutral-950">
			<div className="mb-7 flex items-center gap-3 px-2">
				<FiHardDrive aria-hidden="true" className="h-5 w-5" />
				<span className="text-base font-semibold">MicroDrive</span>
			</div>

			<label
				htmlFor="sidebar-file-upload"
				className="mb-7 flex h-11 items-center justify-center gap-2 rounded-md bg-black px-4 text-sm font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
			>
				<FiPlus aria-hidden="true" className="h-4 w-4" />
				Add file
				<input
					id="sidebar-file-upload"
					type="file"
					className="sr-only"
				/>
			</label>

			<nav aria-label="File categories" className="flex flex-col gap-1">
				{navigationItems.map(({ label, href, icon: Icon }) => {
					const active = pathname === href;

					return (
						<Link
							key={label}
							href={href}
							aria-current={active ? "page" : undefined}
							className={`flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors ${
								active
									? "bg-black text-white"
									: "text-neutral-600 hover:bg-neutral-100 hover:text-black"
							}`}
						>
							<Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
							<span>{label}</span>
						</Link>
					);
				})}
			</nav>
		</aside>
	);
}
