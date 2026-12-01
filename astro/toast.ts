/**
 * Show a toast at the foot of the page (the bundle's toast()). Import it in a client script:
 *   import { toast } from "../components/bridgewater/toast";
 *   toast({ message: "Saved." });
 * Errors stay until dismissed; the rest leave after 5 seconds, paused while hovered or focused.
 */
export interface ToastOptions {
	message: string;
	role?: "ok" | "err";
	action?: { label: string; onClick?: (e: MouseEvent) => void };
	timeout?: number;
	onClose?: () => void;
}
const CLOSE = '<svg class="bw-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M6 6 L18 18 M18 6 L6 18"/></svg>';

export function toast(o: ToastOptions | string): { el: HTMLElement; close(): void } {
	const opts = typeof o === "string" ? { message: o } : o;
	let box = document.querySelector<HTMLElement>(".bw-toasts");
	if (!box) {
		box = document.createElement("div");
		box.className = "bw-toasts";
		document.body.appendChild(box);
	}
	const err = opts.role === "err";
	const el = document.createElement("div");
	el.className = "bw-toast";
	if (err) el.dataset.role = "err";
	el.setAttribute("role", err ? "alert" : "status");
	const text = document.createElement("p");
	text.className = "bw-toast__text";
	text.textContent = opts.message;
	el.appendChild(text);
	let timer: ReturnType<typeof setTimeout> | undefined;
	const close = () => {
		clearTimeout(timer);
		el.remove();
		opts.onClose?.();
	};
	if (opts.action) {
		const b = document.createElement("button");
		b.type = "button";
		b.className = "bw-btn bw-btn--quiet";
		b.textContent = opts.action.label;
		b.addEventListener("click", (e) => {
			opts.action!.onClick?.(e);
			close();
		});
		el.appendChild(b);
	}
	const x = document.createElement("button");
	x.type = "button";
	x.className = "bw-dismiss";
	x.setAttribute("aria-label", "Dismiss");
	x.innerHTML = CLOSE;
	x.addEventListener("click", close);
	el.appendChild(x);
	const ms = opts.timeout ?? (err ? 0 : 5000);
	const start = () => {
		if (ms) timer = setTimeout(close, ms);
	};
	const stop = () => clearTimeout(timer);
	el.addEventListener("mouseenter", stop);
	el.addEventListener("mouseleave", start);
	el.addEventListener("focusin", stop);
	el.addEventListener("focusout", start);
	box.appendChild(el);
	start();
	return { el, close };
}
