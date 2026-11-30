/** Types shared by the bridgewater.digital Astro components. They mirror components/index.d.ts. */

/** One app in the launcher, from the family hub's GET /api/apps. */
export interface LauncherApp {
	name: string;
	url: string;
	description?: string | null;
	icon?: string | null;
	glyph?: string | null;
}
/** The hub's apps list: the signed-in person's favorites, then sections. */
export interface Launcher {
	favorites: LauncherApp[];
	sections: { title: string; apps: LauncherApp[] }[];
}
export interface NavItem {
	label: string;
	href?: string;
	current?: boolean;
	children?: { label: string; href: string; current?: boolean }[];
}
export interface NavAccount {
	/** Usually the first name. */
	label: string;
	name?: string;
	/** A mono detail under the name: an email, username or role. */
	detail?: string;
	items: { label: string; href: string }[];
}
export interface NotificationItem {
	text: string;
	state?: "ok" | "warn" | "err" | "off";
	time?: Date | string | number;
	unread?: boolean;
	href?: string;
}
export interface NotificationsProps {
	items?: NotificationItem[];
	title?: string;
	href?: string;
	hrefLabel?: string;
	empty?: string;
}
