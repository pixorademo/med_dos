export type Language = "ar" | "en";
export type Direction = "rtl" | "ltr";

/** Widens every string leaf to `string`, so en.ts must mirror the structure of ar.ts. */
export type DeepString<T> = { [K in keyof T]: T[K] extends string ? string : DeepString<T[K]> };

export type PageKey = "home" | "about" | "capabilities" | "model" | "partnerships" | "contact";
