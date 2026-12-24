import { useEffect, useRef, useState, type RefObject } from "react";
import { useLocation } from "react-router-dom";

export const topics = ["partnership", "institutional", "business", "other"] as const;
export type Topic = (typeof topics)[number];
export interface Inquiry {
  /** Empty until the visitor chooses, or arrives from a link that names one. */
  topic: Topic | "";
  name: string;
  company: string;
  email: string;
  message: string;
}

const KEY = "med-dose-inquiry";
/** The navigation whose preselected topic was last applied. */
const TOPIC_FROM = "med-dose-inquiry-topic-from";
const empty: Inquiry = { topic: "", name: "", company: "", email: "", message: "" };

/** What is already in the fields: typed on the static page before this script arrived, or filled in by the browser. */
function typedIn(form: HTMLFormElement | null): Partial<Inquiry> {
  if (!form) return {};
  const values = [...new FormData(form)].filter(([name, value]) => name in empty && value !== "");
  return Object.fromEntries(values) as Partial<Inquiry>;
}

/**
 * Form values that survive a language switch, a page change or a reload in the same tab.
 * `ready` is false until the form is live, so it cannot be submitted before the script can handle it.
 */
export function useInquiryDraft(form: RefObject<HTMLFormElement>) {
  const { state, key } = useLocation();
  const [draft, setDraft] = useState<Inquiry>(empty);
  const [ready, setReady] = useState(false);
  const mounted = useRef(false);

  useEffect(() => {
    const typed = mounted.current ? {} : typedIn(form.current);
    mounted.current = true;
    let saved: Partial<Inquiry> = {};
    let topicFrom: string | null = null;
    try {
      saved = JSON.parse(sessionStorage.getItem(KEY) ?? "{}");
      topicFrom = sessionStorage.getItem(TOPIC_FROM);
    } catch { /* storage unavailable */ }
    // A link can preselect a topic. Apply it once per click: the browser keeps it across a reload,
    // and it must not then replace a topic the visitor has changed since.
    const linked = (state as { topic?: Topic } | null)?.topic;
    const topic = linked && topicFrom !== key ? linked : undefined;
    if (topic) {
      try { sessionStorage.setItem(TOPIC_FROM, key); } catch { /* storage unavailable */ }
    }
    setDraft({ ...empty, ...saved, ...typed, ...(topic ? { topic } : {}) });
    setReady(true);
  }, [state, key, form]);

  useEffect(() => {
    if (!ready) return;
    try { sessionStorage.setItem(KEY, JSON.stringify(draft)); } catch { /* storage unavailable */ }
  }, [draft, ready]);

  return { draft, setDraft, ready, clear: () => setDraft(empty) };
}
