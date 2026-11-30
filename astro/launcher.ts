/**
 * Fetch the signed-in person's apps from the family hub, on the server, with their cookie
 * (scoped to the parent domain). Returns null when there is no hub, no cookie, or no apps,
 * and Header then leaves the apps button out.
 *
 *   const launcher = await getLauncher(Astro.request, process.env.HUB_INTERNAL_URL);
 */
import type { Launcher } from "./types";

export async function getLauncher(request: Request, hub: string | undefined, timeout = 2500): Promise<Launcher | null> {
	const cookie = request.headers.get("cookie");
	if (!hub || !cookie) return null;
	try {
		const res = await fetch(`${hub.replace(/\/+$/, "")}/api/apps`, {
			headers: { cookie, accept: "application/json" },
			signal: AbortSignal.timeout(timeout),
		});
		if (!res.ok) return null;
		const data = (await res.json()) as Launcher;
		return data.favorites?.length || data.sections?.length ? data : null;
	} catch {
		return null;
	}
}
