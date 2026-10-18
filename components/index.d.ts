/** Bridgewater: JS components for the *.bridgewater.digital sites. Every factory returns a DOM node. */
type Sig = 'teal' | 'green' | 'purple' | 'amber' | 'orange' | 'pink';
type Children = Node | string | number | null | undefined | false | Children[];
type PathSeg = string | { label: string; href?: string };

export interface MarkProps { size?: number; simple?: boolean; title?: string }
export interface WordmarkProps { height?: number; mark?: boolean; href?: string }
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
export interface PromptProps {
  user?: string; auth?: AuthOptions;
  /** Where the user name links: the person's home. Default https://social.bridgewater.digital; pass null for plain text. */
  userHref?: string | null;
  /** The current app, shown after the @ and linked to its homepage. A string links to "/". Replaces host. */
  app?: string | { label: string; href?: string };
  /** Shown after the @ when there is no app. Default omega. */
  host?: string;
  path?: string | PathSeg[];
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
  /** Signed out: where Sign in goes. */
  signIn?: string;
  /** The apps launcher: the URL of the apps list (default https://social.bridgewater.digital/api/apps), or false for none. */
  apps?: string | false;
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
export interface RowItem { name: string; host?: string; state?: StatusProps['state']; stateLabel?: string; count?: number | string; href?: string; tile?: boolean; icon?: string }
export interface RowsProps { rows: RowItem[] }
export interface AppTileProps { name?: string; icon?: string }
export interface IconProps { name: string; size?: number; title?: string }
export interface ThemeToggleProps { size?: 'sm' }
export interface SkylineProps { title?: string }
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
  Rows(p: RowsProps): HTMLElement;
  AppTile(p?: AppTileProps): HTMLElement;
  Icon(p: IconProps): SVGSVGElement;
  ThemeToggle(p?: ThemeToggleProps): HTMLElement;
  Skyline(p?: SkylineProps): SVGSVGElement;
  theme: { get(): 'light' | 'dark'; set(t: 'light' | 'dark', persist?: boolean): void; toggle(): 'light' | 'dark' };
  /** Resolves the current user: signed-in → name, signed-out → 'you', no sign-in → 'nobody'. */
  whoami(p?: AuthOptions): Promise<WhoamiResult>;
  /** Sets data-sig, and data-theme from storage or prefers-color-scheme when html has none. */
  init(opts?: InitOptions): HTMLElement;
  /** Appends node to a selector or element and returns it. */
  mount<T extends Node>(target: string | Element, node: T): T;
}
declare global { interface Window { Bridgewater: BridgewaterNamespace } }
