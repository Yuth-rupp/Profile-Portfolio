import {
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  ArrowUp,
  MessageSquare,
  RotateCcw,
  Square,
  X,
} from "lucide-react";
import { useLanguage } from "../hooks/useLanguage";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  error?: boolean;
}

const STARTER_PROMPTS_EN = [
  "Tell me about PyPath AI Lab",
  "What ML projects has Phatyuth shipped?",
  "How can I contact or hire Phatyuth?",
  "Explain Ridge vs XGBoost simply",
] as const;

const STARTER_PROMPTS_KM = [
  "ប្រាប់ខ្ញុំអំពីកម្មវិធី PyPath AI Lab",
  "តើផាត់យុទ្ធបានបង្កើតគម្រោង ML អ្វីខ្លះ?",
  "តើខ្ញុំអាចទាក់ទង ឬជួលផាត់យុទ្ធធ្វើការតាមវិធីណា?",
  "ពន្យល់ភាពខុសគ្នារវាង Ridge និង XGBoost ឱ្យងាយយល់",
] as const;

const REMARK_PLUGINS = [remarkGfm];

const markdownComponents: Components = {
  h1: ({ children }) => (
    <h2 className="mt-3 mb-1.5 text-sm font-bold text-[#140D0B] first:mt-0">
      {children}
    </h2>
  ),
  h2: ({ children }) => (
    <h2 className="mt-3 mb-1.5 text-sm font-bold text-[#140D0B] first:mt-0">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-3 mb-1.5 text-sm font-bold text-[#140D0B] first:mt-0">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="mt-3 mb-1.5 text-sm font-bold text-[#140D0B] first:mt-0">
      {children}
    </h4>
  ),
  p: ({ children }) => (
    <p className="leading-[1.6] text-[#140D0B]/95 break-words">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="list-disc pl-4 space-y-1 text-[#140D0B]/95">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal pl-4 space-y-1 text-[#140D0B]/95">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="leading-[1.55] pl-0.5 break-words">{children}</li>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-[#140D0B]">{children}</strong>
  ),
  em: ({ children }) => (
    <em className="italic text-[#140D0B]/90">{children}</em>
  ),
  a: ({ href, children }) => {
    const isMailto = href?.startsWith("mailto:") ?? false;
    return (
      <a
        href={href}
        target={isMailto ? undefined : "_blank"}
        rel={isMailto ? undefined : "noopener noreferrer"}
        className="text-[#8E1C13] font-medium underline underline-offset-2 hover:text-[#140D0B] break-words"
      >
        {children}
      </a>
    );
  },
  code: ({ children }) => (
    <code className="px-1.5 py-0.5 rounded bg-[#140D0B]/[0.07] text-[#8E1C13] text-[12px] font-mono break-words">
      {children}
    </code>
  ),
  pre: ({ children }) => (
    <pre className="my-2 p-3 rounded-lg bg-[#140D0B] text-[#FFF6E8] text-xs leading-relaxed overflow-x-auto font-mono [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-[#FFF6E8] [&>code]:rounded-none [&>code]:text-xs [&>code]:whitespace-pre">
      {children}
    </pre>
  ),
  hr: () => <hr className="my-3 border-[#140D0B]/15" />,
  blockquote: ({ children }) => (
    <blockquote className="my-2 pl-3 border-l-2 border-[#D9A032] text-[#140D0B]/80 italic space-y-1">
      {children}
    </blockquote>
  ),
  table: ({ children }) => (
    <div className="my-2.5 w-full overflow-x-auto rounded-lg border border-[#140D0B]/15 bg-white">
      <table className="w-full border-collapse text-left">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-[#140D0B]/[0.06]">{children}</thead>
  ),
  tbody: ({ children }) => (
    <tbody className="divide-y divide-[#140D0B]/10">{children}</tbody>
  ),
  tr: ({ children }) => (
    <tr className="even:bg-[#FFF6E8]/50">{children}</tr>
  ),
  th: ({ children }) => (
    <th className="px-2.5 py-2 text-left text-xs font-semibold text-[#140D0B] whitespace-nowrap">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-2.5 py-2 text-xs text-[#140D0B]/90 align-top leading-relaxed">
      {children}
    </td>
  ),
};

const FormattedReply = memo(function FormattedReply({
  content,
}: {
  content: string;
}) {
  return (
    <div className="min-w-0 max-w-full space-y-1.5 text-[14px] leading-[1.6] text-[#140D0B]">
      <ReactMarkdown
        remarkPlugins={REMARK_PLUGINS}
        components={markdownComponents}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
});

const MAX_CLIENT_HISTORY_MESSAGES = 20;
const MAX_CLIENT_MESSAGE_CHARS = 1000;

export default function PortfolioChatbot() {
  const { isKhmer } = useLanguage();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const starterPrompts = isKhmer ? STARTER_PROMPTS_KM : STARTER_PROMPTS_EN;

  const scrollEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const messagesRef = useRef<ChatMessage[]>([]);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    if (open) {
      window.requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isStreaming]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const stopStreaming = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsStreaming(false);
  }, []);

  const sendMessage = useCallback(
    async (rawText: string) => {
      const text = rawText.trim().slice(0, MAX_CLIENT_MESSAGE_CHARS);
      if (!text || isStreaming) return;

      setErrorBanner(null);
      setInput("");

      const historyPayload = messagesRef.current
        .filter((m) => !m.error && m.content.trim().length > 0)
        .slice(-MAX_CLIENT_HISTORY_MESSAGES)
        .map((m) => ({
          role: m.role,
          content: m.content.trim().slice(0, MAX_CLIENT_MESSAGE_CHARS),
        }));

      const userMsgId = `u-${Date.now()}`;
      const assistantMsgId = `a-${Date.now() + 1}`;

      setMessages((prev) => [
        ...prev,
        { id: userMsgId, role: "user", content: text },
        { id: assistantMsgId, role: "assistant", content: "" },
      ]);
      setIsStreaming(true);

      const controller = new AbortController();
      abortControllerRef.current = controller;

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text, history: historyPayload }),
          signal: controller.signal,
        });

        const contentType = response.headers.get("content-type") ?? "";

        if (!response.ok || !contentType.includes("text/event-stream")) {
          const errPayload = await response
            .json()
            .catch(() => ({ error: "Unable to reach the AI assistant." }));
          const message =
            typeof errPayload?.error === "string"
              ? errPayload.error
              : "Unable to reach the AI assistant.";
          throw new Error(message);
        }

        const reader = response.body?.getReader();
        if (!reader) {
          throw new Error("Streaming response unavailable.");
        }

        const decoder = new TextDecoder();
        let buffer = "";
        let accumulated = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const events = buffer.split(/\r?\n\r?\n/);
          buffer = events.pop() ?? "";

          for (const rawEvent of events) {
            const dataLine = rawEvent
              .split(/\r?\n/)
              .find((line) => line.startsWith("data: "));
            if (!dataLine) continue;

            const jsonStr = dataLine.slice(6).trim();
            if (!jsonStr) continue;

            let parsed: {
              type?: string;
              text?: string;
              error?: string;
            };
            try {
              parsed = JSON.parse(jsonStr);
            } catch {
              continue;
            }

            if (parsed.type === "delta" && parsed.text) {
              accumulated += parsed.text;
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantMsgId ? { ...m, content: accumulated } : m,
                ),
              );
            } else if (parsed.type === "error") {
              throw new Error(
                parsed.error || "Failed to generate a response.",
              );
            }
          }
        }

        if (!accumulated.trim()) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsgId
                ? {
                    ...m,
                    content: "No response received. Please try asking again.",
                    error: true,
                  }
                : m,
            ),
          );
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          setMessages((prev) =>
            prev.filter(
              (m) => !(m.id === assistantMsgId && m.content.trim() === ""),
            ),
          );
        } else {
          const msg =
            err instanceof Error
              ? err.message
              : "Something went wrong. Please try again.";
          setErrorBanner(msg);
          setMessages((prev) =>
            prev.filter(
              (m) => !(m.id === assistantMsgId && m.content.trim() === ""),
            ),
          );
        }
      } finally {
        abortControllerRef.current = null;
        setIsStreaming(false);
      }
    },
    [isStreaming],
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleTextareaKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  const handleReset = () => {
    stopStreaming();
    setMessages([]);
    setErrorBanner(null);
  };

  return (
    <>
      {/* Compact Icon-Only Floating Pill Launcher docked in bottom-right control group */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={
          open
            ? isKhmer
              ? "បិទជំនួយការ AI"
              : "Close AI assistant chat"
            : isKhmer
              ? "បើកជំនួយការ AI"
              : "Open AI assistant chat"
        }
        aria-expanded={open}
        title={isKhmer ? "សួរ AI" : "Ask AI"}
        className={`inline-flex items-center justify-center w-11 h-11 rounded-full border backdrop-blur-md transition-all duration-200 shrink-0 shadow-[0_10px_28px_rgba(18,11,10,0.42)] hover:-translate-y-0.5 ${
          open
            ? "bg-crimson text-white border-crimson hover:bg-crimson-deep"
            : "bg-ink/90 text-white border-white/25 hover:border-gold hover:text-gold"
        }`}
      >
        {open ? (
          <X className="w-4 h-4 shrink-0" aria-hidden="true" />
        ) : (
          <MessageSquare
            className="w-4 h-4 text-gold shrink-0"
            aria-hidden="true"
          />
        )}
      </button>

      {/* Editorial Chat Drawer anchored above bottom-right dock */}
      {open && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label={isKhmer ? "ជំនួយការ AI" : "AI Portfolio Assistant"}
          className="fixed bottom-[72px] right-3 sm:right-5 z-50 w-[min(420px,calc(100vw-1.5rem))] h-[min(600px,calc(100dvh-10rem))] max-h-[min(600px,calc(100vh-10rem))] flex flex-col bg-paper text-ink border border-ink rounded-[12px] shadow-[0_24px_60px_rgba(18,11,10,0.45)] overflow-hidden"
        >
          {/* Ink Header with Crimson Rule */}
          <header className="bg-ink text-white px-4 py-3.5 border-b-2 border-crimson flex items-center justify-between gap-3 shrink-0">
            <div className="min-w-0">
              <h2 className="font-editorial font-bold text-[17px] leading-tight text-white truncate">
                {isKhmer ? "សួរជំនួយការ AI របស់ផាត់យុទ្ធ" : "Ask Phatyuth's AI"}
              </h2>
              <p className="text-[12px] text-white/75 truncate mt-0.5">
                {isKhmer
                  ? "ព័ត៌មានស្នាដៃ និងសំណួរទូទៅ · ខ្មែរ / EN"
                  : "Portfolio & any question · EN / ខ្មែរ"}
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label={isKhmer ? "ចាប់ផ្តើមសន្ទនាថ្មី" : "Reset conversation"}
                  title={isKhmer ? "សន្ទនាថ្មី" : "New conversation"}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-[4px] border border-white/20 text-white/85 hover:border-gold hover:text-gold transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={isKhmer ? "បិទប្រអប់សន្ទនា AI" : "Close AI chat"}
                className="inline-flex items-center justify-center w-8 h-8 rounded-[4px] border border-white/20 text-white/85 hover:border-gold hover:text-gold transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Message Feed */}
          <div className="flex-1 min-h-0 overflow-y-auto px-4 py-4 space-y-4 bg-paper">
            {messages.length === 0 ? (
              <div className="space-y-5 pt-2">
                <div className="space-y-2 pb-4 border-b border-ink/15">
                  <p className="font-editorial font-bold text-xl leading-snug text-ink">
                    {isKhmer
                      ? "សួរអ្វីក៏បានអំពី យូ ផាត់យុទ្ធ ឬប្រធានបទបច្ចេកវិទ្យាផ្សេងៗ។"
                      : "Ask anything about You Phatyuth or any topic you need help with."}
                  </p>
                  <p className="text-[15px] leading-[1.6] text-ink/75">
                    {isKhmer
                      ? "គម្រោង លទ្ធផល ML ជំនាញបច្ចេកទេស វិញ្ញាបនបត្រ ព័ត៌មានទំនាក់ទំនង ឬសំណួរទូទៅអំពីការសរសេរកូដ និងវិទ្យាសាស្ត្រទិន្នន័យ។"
                      : "Projects, ML benchmarks, tech stack, certificates, contact info, or general coding and data science questions."}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-[13px] font-semibold text-ink/65">
                    {isKhmer ? "សំណួរណែនាំ" : "Suggested questions"}
                  </p>
                  <div className="flex flex-col gap-2">
                    {starterPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendMessage(prompt)}
                        className="text-left px-3.5 py-2.5 rounded-[4px] border border-ink/20 text-[14px] font-medium text-ink hover:border-crimson hover:text-crimson hover:bg-ink/[0.02] transition-colors"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              messages.map((msg) => {
                if (msg.role === "user") {
                  return (
                    <div key={msg.id} className="flex justify-end">
                      <div className="max-w-[85%] px-3.5 py-2.5 rounded-[4px] bg-crimson text-white text-[15px] leading-[1.55] whitespace-pre-wrap break-words">
                        {msg.content}
                      </div>
                    </div>
                  );
                }

                const isPendingFirstToken =
                  isStreaming && msg.content.length === 0;

                return (
                  <div
                    key={msg.id}
                    className="min-w-0 max-w-full overflow-x-hidden pb-3 border-b border-ink/10 last:border-b-0"
                  >
                    <span className="block text-[12px] font-semibold text-crimson mb-1">
                      {isKhmer ? "ជំនួយការ AI" : "Assistant"}
                    </span>
                    {isPendingFirstToken ? (
                      <p className="text-[14px] text-ink/65">
                        {isKhmer ? "កំពុងគិត…" : "Thinking…"}
                      </p>
                    ) : (
                      <FormattedReply content={msg.content} />
                    )}
                  </div>
                );
              })
            )}

            {errorBanner && (
              <div
                role="alert"
                className="p-3 rounded-[4px] bg-crimson/10 border border-crimson text-[14px] text-crimson"
              >
                {errorBanner}
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-ink border-t border-white/15 shrink-0"
          >
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleTextareaKeyDown}
                placeholder={isKhmer ? "សួរអ្វីក៏បាន…" : "Ask anything…"}
                aria-label={isKhmer ? "សួរសំណួរ" : "Ask a question"}
                maxLength={MAX_CLIENT_MESSAGE_CHARS}
                className="flex-1 min-h-[42px] max-h-[120px] resize-none rounded-[4px] bg-white text-ink placeholder:text-ink/50 px-3 py-2.5 text-[15px] leading-snug focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              />

              {isStreaming ? (
                <button
                  type="button"
                  onClick={stopStreaming}
                  aria-label={isKhmer ? "បញ្ឈប់ការឆ្លើយ" : "Stop response"}
                  className="inline-flex items-center justify-center w-[42px] h-[42px] rounded-[4px] bg-crimson text-white hover:bg-crimson-deep transition-colors shrink-0"
                >
                  <Square className="w-4 h-4 fill-current" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label={isKhmer ? "ផ្ញើសារ" : "Send message"}
                  className="inline-flex items-center justify-center w-[42px] h-[42px] rounded-[4px] bg-gold text-ink hover:bg-gold-hover disabled:opacity-45 disabled:cursor-not-allowed transition-colors shrink-0"
                >
                  <ArrowUp className="w-5 h-5" aria-hidden="true" />
                </button>
              )}
            </div>
          </form>
        </section>
      )}
    </>
  );
}
