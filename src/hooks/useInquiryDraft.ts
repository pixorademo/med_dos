import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export const topics = ["partnership", "institutional", "business", "other"] as const;
type Topic = (typeof topics)[number];
export interface Inquiry {
  topic: Topic;
  name: string;
  company: string;
  email: string;
  message: string;
}

const KEY = "med-dose-inquiry";
const empty: Inquiry = { topic: "partnership", name: "", company: "", email: "", message: "" };

/** Form values that survive a language switch, a page change or a reload in the same tab. */
export function useInquiryDraft() {
  const { state } = useLocation();
  const [draft, setDraft] = useState<Inquiry>(empty);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let saved: Partial<Inquiry> = {};
    try { saved = JSON.parse(sessionStorage.getItem(KEY) ?? "{}"); } catch { /* storage unavailable */ }
    const topic = (state as { topic?: Topic } | null)?.topic;
    setDraft({ ...empty, ...saved, ...(topic ? { topic } : {}) });
    setReady(true);
  }, [state]);

  useEffect(() => {
    if (!ready) return;
    try { sessionStorage.setItem(KEY, JSON.stringify(draft)); } catch { /* storage unavailable */ }
  }, [draft, ready]);

  return { draft, setDraft, clear: () => setDraft(empty) };
}
