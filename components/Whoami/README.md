Who is signed in, as `user@omega`, set in Fira Code with a state dot. Use it in an app's own chrome; the header's prompt line uses the same lookup through `auth`.

Provide one of:

- `source`: a same-origin JSON endpoint for the current user, such as `/oauth2/userinfo` (oauth2-proxy), `/api/v3/core/users/me/` (authentik) or `/api/user` (tinyauth). It is fetched once per page with cookies and without following redirects.
- `user`: a name the app already knows, such as one rendered by the server.
- neither: the site has no sign-in.

Optionally `host` (default `omega`), `signIn` and `signOut` hrefs, `pick(body)` to read the name from an unusual response, and `onResolve({ state, user })`.

| State | Shown | When |
|---|---|---|
| `signed-in` | `drake@omega`, green dot | `source` returned a user, or `user` was given |
| `signed-out` | `you@omega`, grey dot, `Sign in` | `source` answered 401, 403 or a redirect to a login page |
| `unknown` | `nobody@omega`, open dot | no `source`, or it is unreachable or names no one |

- `nobody` is the Unix name for the unknown user. Use it only when the site has no sign-in or the session cannot be read, never as a stand-in for signed out.
- The name comes from `preferred_username`, `username`, `user`, then the email's local part, then the first word of the display name.
- `Bridgewater.whoami(opts)` returns the same result as a promise, for apps that need the name elsewhere.
