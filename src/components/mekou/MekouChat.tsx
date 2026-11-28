"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import mekouAvatar from "@/assets/mekou/mekou-avatar.png";
import { MekouMessage } from "@/components/mekou/MekouMessage";
import { MEKOU_OPEN_EVENT, type MekouOpenDetail } from "@/components/mekou/openMekou";
import { mekouChat, mekouSuggestions } from "@/content/mekou";
import { cn } from "@/lib/cn";

type ChatMessage = { role: "user" | "assistant"; content: string };

const STORAGE_KEY = "mekou-chat-v1";
const HISTORY_SENT = 12;

function loadConversation(): ChatMessage[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as ChatMessage[]) : [];
    return Array.isArray(parsed)
      ? parsed.filter((m) => (m.role === "user" || m.role === "assistant") && m.content)
      : [];
  } catch {
    return [];
  }
}

function saveConversation(messages: ChatMessage[]) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)));
  } catch {
    // Storage unavailable (private mode…): the conversation simply isn't kept.
  }
}

function Avatar({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative block shrink-0 overflow-hidden rounded-full bg-orange/15 ring-1 ring-orange/30",
        className,
      )}
    >
      <Image src={mekouAvatar} alt="" fill sizes="64px" className="object-cover" />
    </span>
  );
}

const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/**
 * Mekou AI: floating launcher + chat panel. Mounted once per site layout;
 * any element can open it with openMekou(). The conversation is kept for
 * the browser tab (sessionStorage).
 */
export function MekouChat({ launcher = true }: { launcher?: boolean }) {
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [messages, setMessagesState] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const messagesRef = useRef<ChatMessage[]>([]);
  const loadedRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const logRef = useRef<HTMLDivElement>(null);

  const setMessages = (next: ChatMessage[]) => {
    messagesRef.current = next;
    setMessagesState(next);
  };

  const scrollToEnd = () =>
    requestAnimationFrame(() => {
      const log = logRef.current;
      if (log) log.scrollTop = log.scrollHeight;
    });

  async function ask(question: string) {
    const text = question.trim().slice(0, 800);
    if (!text || busy) return;
    const history: ChatMessage[] = [...messagesRef.current, { role: "user", content: text }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    setAnnouncement("");
    scrollToEnd();

    const controller = new AbortController();
    abortRef.current = controller;
    let answer = "";
    try {
      const res = await fetch("/api/mekou", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-HISTORY_SENT) }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) {
        answer = res.status === 429 ? await res.text() : mekouChat.error;
      } else {
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          answer += decoder.decode(value, { stream: true });
          setMessages([...history, { role: "assistant", content: answer }]);
          scrollToEnd();
        }
        answer = answer.trim() || mekouChat.error;
      }
    } catch (error) {
      if ((error as Error).name === "AbortError") return;
      answer = answer.trim() || mekouChat.error;
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
        setBusy(false);
      }
    }
    const final: ChatMessage[] = [...history, { role: "assistant", content: answer }];
    setMessages(final);
    saveConversation(final);
    setAnnouncement(answer);
    scrollToEnd();
  }

  function show(question?: string) {
    if (!loadedRef.current) {
      loadedRef.current = true;
      if (!messagesRef.current.length) setMessages(loadConversation());
    }
    if (!open) {
      returnFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    setOpen(true);
    scrollToEnd();
    requestAnimationFrame(() => inputRef.current?.focus());
    if (question) void ask(question);
  }

  function hide() {
    setOpen(false);
    requestAnimationFrame(() => (launcherRef.current ?? returnFocusRef.current)?.focus());
  }

  function reset() {
    abortRef.current?.abort();
    abortRef.current = null;
    setBusy(false);
    setMessages([]);
    saveConversation([]);
    setAnnouncement("");
    inputRef.current?.focus();
  }

  // Opening requests from anywhere on the page (openMekou()).
  const showRef = useRef(show);
  useEffect(() => {
    showRef.current = show;
  });
  useEffect(() => {
    const onOpen = (e: Event) =>
      showRef.current((e as CustomEvent<MekouOpenDetail>).detail?.question);
    window.addEventListener(MEKOU_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(MEKOU_OPEN_EVENT, onOpen);
  }, []);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void ask(input);
  }

  function onInputKey(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void ask(input);
    }
  }

  const closeOnSmallScreens = () => {
    if (window.matchMedia("(max-width: 639px)").matches) setOpen(false);
  };

  const hasConversation = messages.length > 0;

  return (
    <>
      {launcher && !open ? (
        <button
          ref={launcherRef}
          type="button"
          onClick={() => show()}
          aria-haspopup="dialog"
          aria-label={mekouChat.launcherLabel}
          className="group fixed right-4 bottom-4 z-[65] flex items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-deep sm:right-6 sm:bottom-6"
        >
          <span className="hidden rounded-full bg-white px-4 py-2.5 font-heading text-[0.9375rem] font-medium text-ink shadow-[0_8px_28px_-10px_rgb(23_27_29/0.35)] ring-1 ring-line transition-transform duration-300 ease-(--ease-soft) group-hover:-translate-x-1 sm:block">
            {mekouChat.launcherLabel}
          </span>
          <Avatar className="h-14 w-14 shadow-[0_10px_30px_-8px_rgb(255_107_0/0.55)] ring-2 ring-white sm:h-16 sm:w-16" />
        </button>
      ) : null}

      {open ? (
        <div
          role="dialog"
          aria-labelledby={titleId}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.stopPropagation();
              hide();
            }
          }}
          className="mekou-panel fixed inset-x-2 bottom-2 z-[65] flex h-[min(86dvh,42rem)] flex-col overflow-hidden rounded-[1.5rem] border border-line bg-white text-ink shadow-[0_24px_70px_-20px_rgb(23_27_29/0.45)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[25rem]"
        >
          <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
            <Avatar className="h-11 w-11" />
            <div className="min-w-0 flex-1">
              <h2 id={titleId} className="font-heading text-base leading-tight font-semibold">
                {mekouChat.title}
              </h2>
              <p className="truncate text-[0.8125rem] text-ink-muted">{mekouChat.subtitle}</p>
            </div>
            {hasConversation ? (
              <button
                type="button"
                onClick={reset}
                className="flex h-10 w-10 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-gray-light hover:text-ink"
              >
                <svg {...iconProps}>
                  <path d="M4 12a8 8 0 1 0 2.4-5.7" />
                  <path d="M4 4v4.5h4.5" />
                </svg>
                <span className="sr-only">{mekouChat.reset}</span>
              </button>
            ) : null}
            <button
              type="button"
              onClick={hide}
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-gray-light hover:text-ink"
            >
              <svg {...iconProps}>
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
              <span className="sr-only">{mekouChat.close}</span>
            </button>
          </div>

          <div
            ref={logRef}
            aria-live="off"
            className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-5 text-[0.9375rem] leading-relaxed"
          >
            <div className="flex items-end gap-2.5">
              <Avatar className="h-8 w-8" />
              <div className="max-w-[85%] rounded-[1.125rem] rounded-bl-md bg-gray-light px-4 py-3">
                {mekouChat.welcome}
              </div>
            </div>

            {!hasConversation ? (
              <ul className="flex flex-wrap gap-2 pl-[2.625rem]" aria-label="Suggestions">
                {mekouSuggestions.map((q) => (
                  <li key={q}>
                    <button
                      type="button"
                      onClick={() => void ask(q)}
                      className="rounded-full border border-orange/45 bg-white px-3.5 py-2 text-left text-sm leading-snug text-ink transition-colors hover:border-orange-deep hover:bg-orange/10"
                    >
                      {q}
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}

            {messages.map((m, i) =>
              m.role === "user" ? (
                <div key={i} className="flex justify-end">
                  <p className="max-w-[85%] rounded-[1.125rem] rounded-br-md bg-charcoal px-4 py-3 whitespace-pre-wrap text-white">
                    <span className="sr-only">Vous : </span>
                    {m.content}
                  </p>
                </div>
              ) : (
                <div key={i} className="flex items-end gap-2.5">
                  <Avatar className="h-8 w-8" />
                  <div className="max-w-[85%] rounded-[1.125rem] rounded-bl-md bg-gray-light px-4 py-3">
                    <span className="sr-only">Mekou : </span>
                    {m.content ? (
                      <MekouMessage text={m.content} onNavigate={closeOnSmallScreens} />
                    ) : (
                      <span className="flex items-center gap-1 py-1.5" role="status">
                        <span className="sr-only">{mekouChat.thinking}</span>
                        {[0, 1, 2].map((d) => (
                          <span
                            key={d}
                            aria-hidden="true"
                            className="mekou-dot h-2 w-2 rounded-full bg-ink-subtle"
                            style={{ animationDelay: `${d * 160}ms` }}
                          />
                        ))}
                      </span>
                    )}
                  </div>
                </div>
              ),
            )}
          </div>

          <p className="sr-only" aria-live="polite">
            {announcement}
          </p>

          <form onSubmit={onSubmit} className="border-t border-line px-3 pt-3 pb-2.5">
            <div className="flex items-end gap-2 rounded-[1.25rem] border border-field/60 bg-white py-1.5 pr-1.5 pl-4 focus-within:border-charcoal focus-within:ring-1 focus-within:ring-charcoal">
              <label htmlFor={`${titleId}-input`} className="sr-only">
                {mekouChat.placeholder}
              </label>
              <textarea
                id={`${titleId}-input`}
                ref={inputRef}
                rows={1}
                value={input}
                maxLength={800}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onInputKey}
                placeholder={mekouChat.placeholder}
                className="[field-sizing:content] max-h-28 min-h-10 flex-1 resize-none bg-transparent py-2 text-base leading-snug text-ink outline-none placeholder:text-ink-subtle"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-deep text-charcoal transition-colors hover:bg-orange disabled:bg-gray-light disabled:text-ink-subtle"
              >
                <svg {...iconProps}>
                  <path d="M12 19V5M6 11l6-6 6 6" />
                </svg>
                <span className="sr-only">{mekouChat.send}</span>
              </button>
            </div>
            <p className="mt-2 px-1 text-[0.75rem] leading-snug text-ink-subtle">
              {mekouChat.disclaimer}
            </p>
          </form>
        </div>
      ) : null}
    </>
  );
}
