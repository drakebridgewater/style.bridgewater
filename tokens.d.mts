// Generated from tokens.json by scripts/build.mjs. Do not edit; change tokens.json and run npm run build.
export type Theme = "light" | "dark";
export type ColorToken = "page" | "panel" | "line" | "line-strong" | "ink" | "comment" | "soft" | "teal" | "green" | "purple" | "amber-text" | "orange" | "err" | "red" | "pink" | "pink-text" | "amber" | "teal-bright" | "green-bright" | "orange-bright" | "teal-tint" | "green-tint" | "purple-tint" | "amber-tint" | "orange-tint" | "red-tint" | "pink-tint" | "on-fill" | "on-bright" | "sig" | "sig-fill" | "sig-bright" | "sig-tint" | "on-sig";
export type Signature = "teal" | "green" | "purple" | "amber" | "orange" | "pink";
export type SignatureToken = "sig" | "sig-fill" | "sig-bright" | "sig-tint" | "on-sig";
export declare const version: string;
export declare const colors: Record<Theme, Record<ColorToken, string>>;
export declare const signatures: Record<Signature, Record<SignatureToken, ColorToken>>;
export declare function sig(hue: Signature, token: SignatureToken, theme?: Theme): string;
