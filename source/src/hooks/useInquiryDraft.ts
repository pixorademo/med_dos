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
/** The navigation whose preselected topic was last applied. */
const TOPIC_FROM = "med-dose-inquiry-topic-from";
const empty: Inquiry = { topic: "partnership", name: "", company: "", email: "", message: "" };

/** Form values that survive a language switch, a page change or a reload in the same tab. */
export function useInquiryDraft() {
  const { state, key } = useLocation();
  const [draft, setDraft] = useState<Inquiry>(empty);
  const [ready, setReady] = useState(false);

  useEffect(() => {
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
    setDraft({ ...empty, ...saved, ...(topic ? { topic } : {}) });
    setReady(true);
  }, [state, key]);

  useEffect(() => {
    if (!ready) return;
    try { sessionStorage.setItem(KEY, JSON.stringify(draft)); } catch { /* storage unavailable */ }
  }, [draft, ready]);

  return { draft, setDraft, clear: () => setDraft(empty) };
}
