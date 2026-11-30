// Bridgewater tokens 2.0.1. Generated from tokens.json by scripts/build.mjs. Do not edit; change tokens.json and run npm run build.
export const version = "2.0.1";
/** Every color token as a resolved hex, per theme: colors.dark.teal. */
export const colors = {
  "light": {
    "page": "#fafcfc",
    "panel": "#eef4f5",
    "line": "#e4ebec",
    "line-strong": "#6f8a8d",
    "ink": "#14282b",
    "comment": "#576e71",
    "soft": "#4e6b6e",
    "teal": "#00748a",
    "green": "#007b52",
    "purple": "#5b4be0",
    "amber-text": "#916600",
    "orange": "#b64914",
    "err": "#ad3a17",
    "red": "#c0282d",
    "pink": "#e0457b",
    "pink-text": "#c4285f",
    "amber": "#d99a00",
    "teal-bright": "#0087a0",
    "green-bright": "#00a36c",
    "orange-bright": "#e86a2c",
    "teal-tint": "#ebf4f5",
    "green-tint": "#ebf4f2",
    "purple-tint": "#f0f1fa",
    "amber-tint": "#f8f6ed",
    "orange-tint": "#f6f1ee",
    "red-tint": "#f7eff0",
    "pink-tint": "#f8f1f4",
    "on-fill": "#ffffff",
    "on-bright": "#14282b",
    "sig": "#00748a",
    "sig-fill": "#00748a",
    "sig-bright": "#0087a0",
    "sig-tint": "#ebf4f5",
    "on-sig": "#ffffff"
  },
  "dark": {
    "page": "#0a1b1e",
    "panel": "#0f2428",
    "line": "#1c373c",
    "line-strong": "#5f8389",
    "ink": "#e6f0f1",
    "comment": "#92b0b4",
    "soft": "#a4c0c3",
    "teal": "#38c3dc",
    "green": "#3fd69b",
    "purple": "#a99cff",
    "amber-text": "#f2b53a",
    "orange": "#ff8d57",
    "err": "#ff7448",
    "red": "#ff6b6b",
    "pink": "#ff7fa9",
    "pink-text": "#ff7fa9",
    "amber": "#f2b53a",
    "teal-bright": "#4fd3ea",
    "green-bright": "#52e0a8",
    "orange-bright": "#ff9d6c",
    "teal-tint": "#103339",
    "green-tint": "#113530",
    "purple-tint": "#202d3e",
    "amber-tint": "#2a3122",
    "orange-tint": "#2c2b26",
    "red-tint": "#2c2629",
    "pink-tint": "#2c2931",
    "on-fill": "#06161a",
    "on-bright": "#06161a",
    "sig": "#38c3dc",
    "sig-fill": "#38c3dc",
    "sig-bright": "#4fd3ea",
    "sig-tint": "#103339",
    "on-sig": "#06161a"
  }
};
/** Which role token each sig-* token points at, per signature hue. */
export const signatures = {
  "teal": {
    "sig": "teal",
    "sig-fill": "teal",
    "sig-bright": "teal-bright",
    "sig-tint": "teal-tint",
    "on-sig": "on-fill"
  },
  "green": {
    "sig": "green",
    "sig-fill": "green",
    "sig-bright": "green-bright",
    "sig-tint": "green-tint",
    "on-sig": "on-fill"
  },
  "purple": {
    "sig": "purple",
    "sig-fill": "purple",
    "sig-bright": "purple",
    "sig-tint": "purple-tint",
    "on-sig": "on-fill"
  },
  "amber": {
    "sig": "amber-text",
    "sig-fill": "amber",
    "sig-bright": "amber",
    "sig-tint": "amber-tint",
    "on-sig": "on-bright"
  },
  "orange": {
    "sig": "orange",
    "sig-fill": "orange",
    "sig-bright": "orange-bright",
    "sig-tint": "orange-tint",
    "on-sig": "on-fill"
  },
  "pink": {
    "sig": "pink-text",
    "sig-fill": "pink-text",
    "sig-bright": "pink",
    "sig-tint": "pink-tint",
    "on-sig": "on-fill"
  }
};
/** The resolved hex of a signature token: sig("pink", "sig-fill", "dark"). */
export function sig(hue, token, theme = "light") { return colors[theme][signatures[hue][token]]; }
