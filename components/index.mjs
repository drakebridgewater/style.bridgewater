/* Bridgewater as an ES module: import { Header } from '@drakebridgewater/style'. The components
   are the same ones bundle.js puts on window.Bridgewater; they build DOM, so call them in the browser. */
import "./bundle.js";

/* bundle.js is a plain script, so it works from a script tag, a bundler, Node and a browser loading
   this file directly; it leaves the namespace on the global object in every case. */
const Bridgewater = globalThis.Bridgewater;

export default Bridgewater;
export const {
  version, icons, Mark, Wordmark, Strip, Prompt, Whoami, Header, Button, Status, Count, Field, Panel, Dialog,
  Rows, AppTile, Icon, ThemeToggle, Skyline, Banner, Notice, toast, Notifications, State, Tooltip, Meter, Progress, DataTable,
  History, Time, ago, Badge, Avatar, Avatars, Tabs, Breadcrumbs, Switch, CopyField, SkipLink,
  openApps, confirm, theme, whoami, init, mount
} = Bridgewater;
