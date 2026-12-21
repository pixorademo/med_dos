import type { Direction, Language } from "@/types";
import { ar } from "./ar";
import { en } from "./en";

export const translations = { ar, en } as const;
export const directionOf = (lang: Language): Direction => (lang === "ar" ? "rtl" : "ltr");
