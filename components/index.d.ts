/** Bridgewater: JS components for the *.bridgewater.digital sites. Every factory returns a DOM node. */
type Sig = 'teal' | 'green' | 'purple' | 'amber' | 'orange' | 'pink';
type Children = Node | string | number | null | undefined | false | Children[];

export interface MarkProps { size?: number; simple?: boolean; title?: string }
export interface WordmarkProps {
  /** Logotype height in px. Default 28, or 20 with a site (the lockup is taller). */
  height?: number; mark?: boolean;
  /** Where the wordmark links; with a site, default the family hub. */
  href?: string;
  /** A site name drawn above the wordmark, joined to it by trace: a subdomain, in a-z, 0-9 and -. Implies the mark. */
  site?: string;
  /** Where the site name links. Default '/', the top of this app. */
  siteHref?: string;
}
export interface AuthOptions {
  /** A fixed signed-in user; skips the request. */
  user?: string;
  /** A same-origin JSON endpoint for the current user, e.g. '/oauth2/userinfo'. Omit on sites without sign-in. */
  source?: string;
  /** Reads the username from the response body; return false for signed out. */
  pick?: (body: any) => string | false | null | undefined;
}
export type AuthState = 'signed-in' | 'signed-out' | 'unknown';
export interface WhoamiResult { state: AuthState; user: string }
export interface WhoamiProps extends AuthOptions { host?: string; signIn?: string; signOut?: string; onResolve?: (r: WhoamiResult) => void }
/** The prompt is read off the URL: user@<subdomain>:~/<path>. Only the user and segment labels are yours to set. */
export interface PromptProps {
  user?: string; auth?: AuthOptions;
  /** Where the user name links: the person's home. Default https://social.bridgewater.digital; pass null for plain text. */
  userHref?: string | null;
  /** Relabel path segments, keyed by their path: { '/plants/3f9a': 'monstera' }. Hrefs and depth always follow the URL. */
  labels?: Record<string, string>;
  /** The URL to describe. Default location.href; set it only for previews and server rendering. */
  url?: string;
}
export interface NavItem { label: string; href?: string; current?: boolean; children?: { label: string; href: string; current?: boolean }[] }
/** One app in the launcher list served by the family hub. */
export interface LauncherApp { name: string; url: string; description?: string; icon?: string | null; glyph?: string | null }
/** GET https://social.bridgewater.digital/api/apps, with the Authelia cookie: 200 with this, or 401 when signed out. */
export interface LauncherList { favorites: LauncherApp[]; sections: { title: string; apps: LauncherApp[] }[] }
export interface NavAccount { label: string; name?: string; detail?: string; items: { label: string; href: string }[] }
export interface HeaderProps extends PromptProps {
  /** Where the wordmark goes. Default the family hub, https://social.bridgewater.digital. */
  home?: string; themeToggle?: boolean;
  /** Site menu in the bar after the wordmark. */
  nav?: NavItem[]; navLabel?: string;
  /** Signed in: the account dropdown (label is usually the first name). */
  account?: NavAccount;
  /** Signed out: where Sign in goes. Sign in is always shown without an account; by default it goes to https://authelia.bridgewater.digital/?rd=<this page>. */
  signIn?: string;
  /** The site name above the wordmark is read off the URL (the subdomain, as in the prompt); false leaves it out. The root site has none. */
  site?: false;
  /** The apps launcher: the URL of the apps list (default https://social.bridgewater.digital/api/apps), or false for none. */
  apps?: string | false;
  /** The bell in the bar, with its panel. */
  notifications?: NotificationsProps;
  /** The skip link's target id (default 'main', else the first main element), or false for none. */
  skip?: string | false;
}
export interface ButtonProps {
  label?: string; variant?: 'primary' | 'secondary' | 'quiet' | 'danger'; size?: 'sm';
  icon?: string; iconOnly?: boolean; ariaLabel?: string; href?: string; disabled?: boolean;
  type?: 'button' | 'submit' | 'reset'; pressed?: boolean; onClick?: (e: MouseEvent) => void;
}
export interface StatusProps { state?: 'public' | 'ok' | 'private' | 'attention' | 'down' | 'off'; label?: string }
export interface CountProps { value?: number | string }
export interface FieldProps {
  label?: string; type?: 'text' | 'email' | 'password' | 'url' | 'number' | 'select' | 'textarea' | 'checkbox';
  id?: string; name?: string; value?: string | number; placeholder?: string; options?: (string | { value: string; label: string })[];
  hint?: string; error?: string; mono?: boolean; disabled?: boolean; checked?: boolean; rows?: number;
  autocomplete?: string; onInput?: (e: Event) => void;
}
export interface PanelProps { role?: Sig | 'red'; title?: string }
export interface DialogAction {
  label: string; value?: string; variant?: ButtonProps['variant']; icon?: string; disabled?: boolean; autofocus?: boolean;
  /** Runs before the dialog closes; call e.preventDefault() to keep it open. */
  onClick?: (e: MouseEvent) => void;
}
export interface DialogProps {
  /** The heading; without one, give a label. */
  title?: string; label?: string;
  /** Adds a rule-weight top border in a role color: 'red' to destroy, 'amber' for attention. */
  role?: Sig | 'red' | 'sig';
  /** Buttons at the bottom right, safe choice first. Each closes the dialog with its value (default: its label). */
  actions?: (DialogAction | HTMLElement)[];
  /** false hides the close button in the head. */
  close?: boolean;
  /** false keeps Escape and backdrop clicks from closing it. */
  dismiss?: boolean;
  /** false leaves it unattached; otherwise it is appended to the body. */
  mount?: boolean;
  className?: string;
  onClose?: (returnValue: string) => void;
}
export interface ConfirmOptions {
  title?: string; message?: string | Node;
  /** The verb on the confirm button, e.g. "Delete backup". */
  confirm?: string; cancel?: string;
  /** Default true: a red rule and a danger button. false: an amber rule and a primary button. */
  danger?: boolean; role?: DialogProps['role'];
}
export interface RowItem { name: string; host?: string; state?: StatusProps['state']; stateLabel?: string; count?: number | string; href?: string; tile?: boolean; icon?: string }
export interface RowsProps { rows: RowItem[] }
export interface AppTileProps { name?: string; icon?: string }
export interface IconProps { name: string; size?: number; title?: string }
export interface ThemeToggleProps { size?: 'sm' }
export interface SkylineProps { title?: string }
export interface ActionLink { label: string; href: string }
export interface ActionButton { label: string; onClick?: (e: MouseEvent) => void; variant?: ButtonProps['variant'] }
/** A node, a link ({ label, href }) or a quiet button ({ label, onClick }). */
export type Action = ActionLink | ActionButton | HTMLElement;
export interface BannerProps {
  /** sig (news), attention, or err (something is down). Default sig. */
  role?: 'sig' | 'attention' | 'err';
  message: Children; action?: Action;
  /** false: no close button, for a banner that stays while it is still true. */
  dismiss?: boolean;
  /** Remembers a dismissal in localStorage under this id, so the banner stays gone. */
  id?: string; onDismiss?: () => void;
}
export interface NoticeProps { role?: 'ok' | 'err'; message: Children }
export interface ToastOptions {
  message: Children; role?: 'ok' | 'err'; action?: ActionButton;
  /** ms before it leaves. Default 5000, or 0 (stays until dismissed) for err. */
  timeout?: number; onClose?: () => void;
}
export interface NotificationItem {
  text: Children; state?: 'ok' | 'warn' | 'err' | 'off'; time?: Date | string | number; unread?: boolean; href?: string;
}
export interface NotificationsProps {
  items?: NotificationItem[]; title?: string;
  /** Link to the full list, under the panel. */
  href?: string; hrefLabel?: string;
  /** What the panel says with no items. Default "Nothing new." */
  empty?: string;
  onMarkAllRead?: () => void; onOpen?: () => void;
}
export interface StateProps {
  kind?: 'empty' | 'loading' | 'error';
  /** Empty and error: the state, said plainly ("No backups yet"). */
  title?: string;
  /** Empty and error: what to do. Loading: the mono line (default "Loading"). */
  message?: Children;
  action?: ActionButton | ActionLink | HTMLElement; actions?: (ActionButton | ActionLink | HTMLElement)[];
  /** Loading: how many placeholder rows. Default 3. */
  rows?: number;
}
export interface TooltipProps { label: string }
export interface MeterProps {
  label: string; value: number; max?: number;
  /** The value as people say it, shown before the percent: "1.7 / 4 TB". */
  text?: string;
  /** Fractions of max where it turns amber and err. Default 0.8 and 0.95. */
  warn?: number; danger?: number;
  /** A target on the bar, in the same units as value: an ink tick. */
  mark?: number;
  /** What the mark is, in the key under the bar: "12 d planned". */
  markLabel?: string;
  /** A note in the key, amber when value is past the mark: "2 d over plan". */
  note?: string;
}
export interface ProgressProps {
  label: string;
  /** Omit while the amount of work is unknown: the bar slides. */
  value?: number; max?: number;
  /** Shown before the percent, or in its place: "1.3 / 3.1 GB". */
  text?: string;
  /** Turns it err and says where it stopped. */
  failed?: boolean;
}
export interface DataTableColumn<R = any> {
  key: string; label: string;
  /** Right-aligned mono numbers. */
  num?: boolean; mono?: boolean; sortable?: boolean;
  render?: (row: R) => Children; sortValue?: (row: R) => string | number;
}
export interface DataTableProps<R = any> {
  columns: DataTableColumn<R>[]; rows: R[];
  /** The field that identifies a row; with current, that row is tinted. */
  rowKey?: string; current?: unknown;
  sort?: { key: string; dir: 'asc' | 'desc' }; onSort?: (sort: { key: string; dir: 'asc' | 'desc' }) => void;
}
export type HistoryValue = 'full' | 'mid' | 'line' | 'none';
export interface HistoryProps {
  /** Oldest first. */
  days: (HistoryValue | { value?: HistoryValue; hue?: 'green' | 'amber' | 'err' | 'ink' })[];
  hue?: 'green' | 'amber' | 'err' | 'ink';
  /** Read aloud in place of the squares: "nas, last 30 days: up 28, down 2". */
  label: string;
  start?: string; summary?: string; end?: string;
}
export interface TimeProps { date: Date | string | number; live?: boolean }
export interface BadgeProps { label: string; role?: 'sig' | 'purple' | 'green' | 'amber' | 'err' }
export interface AvatarProps { name?: string; src?: string; size?: 'sm' | 'lg'; title?: false }
export interface AvatarsProps { people: { name: string; src?: string }[]; max?: number; size?: 'sm' | 'lg' }
export interface TabItem { label: string; count?: number | string; panel?: Children | (() => Children) }
export interface TabsProps { tabs: TabItem[]; selected?: number; label?: string; onChange?: (index: number, tab: TabItem) => void }
export interface BreadcrumbsProps { items: { label: string; href?: string }[]; label?: string }
export interface SwitchProps {
  label: Children; checked?: boolean; name?: string; id?: string; disabled?: boolean;
  /** The words beside the track. Default "on" and "off". */
  on?: string; off?: string;
  onChange?: (checked: boolean, e: Event) => void;
}
export interface CopyFieldProps { value: string; label?: string }
export interface SkipLinkProps { target?: string; label?: string }
export interface InitOptions { sig?: Sig; theme?: 'light' | 'dark' }

export interface BridgewaterNamespace {
  version: string; icons: string[];
  Mark(p?: MarkProps): SVGSVGElement;
  Wordmark(p?: WordmarkProps): HTMLElement;
  Strip(): HTMLElement;
  Prompt(p?: PromptProps): HTMLElement;
  /** user@omega with a state dot, filled in once the user is known. */
  Whoami(p?: WhoamiProps): HTMLElement;
  Header(p?: HeaderProps): HTMLElement;
  /** Open the apps launcher from code (it is also on "/" and Ctrl/Cmd+K once a Header with apps is on the page). */
  openApps(source?: string): void;
  Button(p?: ButtonProps, children?: Children): HTMLElement;
  Status(p?: StatusProps): HTMLElement;
  Count(p?: CountProps): HTMLElement;
  Field(p?: FieldProps): HTMLElement & { control: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement };
  Panel(p?: PanelProps, children?: Children): HTMLElement;
  /** A modal dialog, appended to the body; open it with showModal(). */
  Dialog(p?: DialogProps, children?: Children): HTMLDialogElement;
  /** Asks before an action; resolves true only on the confirm button. The dialog removes itself. */
  confirm(o?: ConfirmOptions | string): Promise<boolean>;
  Rows(p: RowsProps): HTMLElement;
  AppTile(p?: AppTileProps): HTMLElement;
  Icon(p: IconProps): SVGSVGElement;
  ThemeToggle(p?: ThemeToggleProps): HTMLElement;
  Skyline(p?: SkylineProps): SVGSVGElement;
  Banner(p: BannerProps): HTMLElement;
  Notice(p: NoticeProps): HTMLElement;
  /** Shows a toast at the foot of the page. */
  toast(o: ToastOptions | string): { el: HTMLElement; close(): void };
  Notifications(p?: NotificationsProps): HTMLDetailsElement & { update(items: NotificationItem[]): void };
  State(p?: StateProps): HTMLElement;
  /** Wraps an icon-only button and names it. */
  Tooltip(p: TooltipProps, target: HTMLElement): HTMLElement;
  Meter(p: MeterProps): HTMLElement;
  /** Work under way; call update() as it moves. On success, replace it with a Notice. */
  Progress(p: ProgressProps): HTMLElement & { update(o: Partial<ProgressProps>): void };
  DataTable<R = any>(p: DataTableProps<R>): HTMLTableElement;
  History(p: HistoryProps): HTMLElement;
  /** A relative time that keeps itself current. */
  Time(p: TimeProps): HTMLTimeElement;
  /** "14 min ago", "in 12 h", "yesterday", or the date past a week. */
  ago(date: Date | string | number, now?: Date | string | number): string;
  Badge(p: BadgeProps): HTMLElement;
  Avatar(p?: AvatarProps): HTMLElement;
  Avatars(p: AvatarsProps): HTMLElement;
  Tabs(p: TabsProps): HTMLElement & { select(index: number): void };
  Breadcrumbs(p: BreadcrumbsProps): HTMLElement;
  Switch(p: SwitchProps): HTMLLabelElement & { control: HTMLInputElement };
  CopyField(p: CopyFieldProps): HTMLElement;
  SkipLink(p?: SkipLinkProps): HTMLAnchorElement;
  theme: { get(): 'light' | 'dark'; set(t: 'light' | 'dark', persist?: boolean): void; toggle(): 'light' | 'dark' };
  /** Resolves the current user: signed-in → name, signed-out → 'you', no sign-in → 'nobody'. */
  whoami(p?: AuthOptions): Promise<WhoamiResult>;
  /** Sets data-sig, and data-theme from storage or prefers-color-scheme when html has none. */
  init(opts?: InitOptions): HTMLElement;
  /** Appends node to a selector or element and returns it. */
  mount<T extends Node>(target: string | Element, node: T): T;
}
declare global { interface Window { Bridgewater: BridgewaterNamespace } }
