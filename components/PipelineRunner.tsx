"use client";

import { useState, useRef, useEffect } from "react";
import {
  Send,
  Loader2,
  Copy,
  Check,
  AlertCircle,
  Lightbulb,
  ImageIcon,
  Volume2,
  MessageSquare,
  MessagesSquare,
  ChevronDown,
} from "lucide-react";
import clsx from "clsx";
import { type Pipeline, DEMO_PIPELINES, type FloomRunResponse } from "@/lib/floom";

/* ─────────────────────────────────────────────
   Types
───────────────────────────────────────────── */
interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  type: "text" | "image" | "audio" | "error";
  timestamp: Date;
}

/* ─────────────────────────────────────────────
   Icon helper
───────────────────────────────────────────── */
function PipelineIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "ImageIcon":
      return <ImageIcon className={className} />;
    case "Volume2":
      return <Volume2 className={className} />;
    case "MessagesSquare":
      return <MessagesSquare className={className} />;
    default:
      return <MessageSquare className={className} />;
  }
}

/* ─────────────────────────────────────────────
   Copy Button
───────────────────────────────────────────── */
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="rounded p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
      title="Copy"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-emerald-500" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
    </button>
  );
}

/* ─────────────────────────────────────────────
   Message Bubble
───────────────────────────────────────────── */
function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="message-enter flex justify-end">
        <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-indigo-600 px-4 py-2.5 text-sm text-white shadow-sm">
          {message.content}
        </div>
      </div>
    );
  }

  if (message.type === "error") {
    return (
      <div className="message-enter flex items-start gap-2">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-100">
          <AlertCircle className="h-3.5 w-3.5 text-red-500" />
        </div>
        <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-red-50 px-4 py-2.5 text-sm text-red-700 border border-red-200">
          {message.content}
        </div>
      </div>
    );
  }

  if (message.type === "image") {
    return (
      <div className="message-enter flex items-start gap-2">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-rose-600">
          <ImageIcon className="h-3.5 w-3.5 text-white" />
        </div>
        <div className="max-w-[80%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:image/png;base64,${message.content}`}
            alt="Generated image"
            className="rounded-2xl rounded-tl-sm shadow-md max-w-full"
          />
        </div>
      </div>
    );
  }

  if (message.type === "audio") {
    return (
      <div className="message-enter flex items-start gap-2">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600">
          <Volume2 className="h-3.5 w-3.5 text-white" />
        </div>
        <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm border border-slate-200">
          <audio
            controls
            src={`data:audio/mp3;base64,${message.content}`}
            className="w-full"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="message-enter flex items-start gap-2 group">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600">
        <svg
          className="h-3.5 w-3.5 text-white"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      </div>
      <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-white px-4 py-2.5 text-sm text-slate-700 shadow-sm border border-slate-100 relative">
        <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
        <div className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <CopyButton text={message.content} />
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Typing indicator
───────────────────────────────────────────── */
function TypingIndicator() {
  return (
    <div className="flex items-start gap-2">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600">
        <svg
          className="h-3.5 w-3.5 text-white"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      </div>
      <div className="rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm border border-slate-100">
        <div className="flex gap-1 items-center h-4">
          <span className="typing-dot h-2 w-2 rounded-full bg-slate-400 block" />
          <span className="typing-dot h-2 w-2 rounded-full bg-slate-400 block" />
          <span className="typing-dot h-2 w-2 rounded-full bg-slate-400 block" />
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Pipeline Selector
───────────────────────────────────────────── */
function PipelineSelector({
  selected,
  onSelect,
}: {
  selected: Pipeline;
  onSelect: (p: Pipeline) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className={clsx(
          "flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-all border",
          "bg-white border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 text-slate-700"
        )}
      >
        <div
          className={clsx(
            "flex h-5 w-5 items-center justify-center rounded-md bg-gradient-to-br",
            selected.color
          )}
        >
          <PipelineIcon name={selected.icon} className="h-3 w-3 text-white" />
        </div>
        <span className="hidden sm:inline">{selected.name}</span>
        <ChevronDown
          className={clsx(
            "h-3.5 w-3.5 text-slate-400 transition-transform",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-20 mt-1.5 w-64 rounded-xl border border-slate-200 bg-white shadow-lg overflow-hidden">
          {DEMO_PIPELINES.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                onSelect(p);
                setOpen(false);
              }}
              className={clsx(
                "flex w-full items-start gap-3 px-3 py-2.5 text-left transition-colors hover:bg-slate-50",
                p.id === selected.id && "bg-indigo-50"
              )}
            >
              <div
                className={clsx(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br mt-0.5",
                  p.color
                )}
              >
                <PipelineIcon name={p.icon} className="h-4 w-4 text-white" />
              </div>
              <div>
                <p
                  className={clsx(
                    "text-sm font-medium",
                    p.id === selected.id ? "text-indigo-700" : "text-slate-800"
                  )}
                >
                  {p.name}
                </p>
                <p className="text-xs text-slate-500 line-clamp-1">
                  {p.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main component
───────────────────────────────────────────── */
export default function PipelineRunner() {
  const [selectedPipeline, setSelectedPipeline] = useState<Pipeline>(
    DEMO_PIPELINES[0]
  );
  const [messages, setMessages] = useState<Message[]>([]);
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${Math.min(ta.scrollHeight, 160)}px`;
  }, [prompt]);

  // Clear chat when pipeline changes
  const handlePipelineChange = (p: Pipeline) => {
    setSelectedPipeline(p);
    setMessages([]);
    setPrompt("");
  };

  const handleSubmit = async () => {
    const trimmed = prompt.trim();
    if (!trimmed || isLoading) return;

    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmed,
      type: "text",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setPrompt("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/pipeline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pipelineId: selectedPipeline.id,
          prompt: trimmed,
        }),
      });

      const data = (await res.json()) as FloomRunResponse & { error?: { detail?: string } };

      let assistantMsg: Message;

      if (data.success && data.values?.length) {
        const value = data.values[0];
        const msgType =
          value.type === "Image"
            ? "image"
            : value.type === "Audio"
            ? "audio"
            : "text";

        assistantMsg = {
          id: crypto.randomUUID(),
          role: "assistant",
          content: value.value,
          type: msgType,
          timestamp: new Date(),
        };
      } else {
        const detail =
          data.error?.detail ?? "Unknown error from Floom pipeline.";
        assistantMsg = {
          id: crypto.randomUUID(),
          role: "assistant",
          content: detail,
          type: "error",
          timestamp: new Date(),
        };
      }

      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: "Network error — could not reach the Floom API.",
          type: "error",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleExample = () => {
    setPrompt(selectedPipeline.example);
    textareaRef.current?.focus();
  };

  return (
    <div className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 shadow-sm overflow-hidden h-[600px]">
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3">
        <PipelineSelector
          selected={selectedPipeline}
          onSelect={handlePipelineChange}
        />
        <div className="flex items-center gap-2">
          <button
            onClick={handleExample}
            className="hidden sm:flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-amber-50 hover:border-amber-300 hover:text-amber-700"
          >
            <Lightbulb className="h-3.5 w-3.5" />
            Example
          </button>
          {messages.length > 0 && (
            <button
              onClick={() => setMessages([])}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:bg-red-50 hover:border-red-200 hover:text-red-600"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.length === 0 && (
          <div className="flex h-full flex-col items-center justify-center text-center gap-3 py-8">
            <div
              className={clsx(
                "flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br shadow-md",
                selectedPipeline.color
              )}
            >
              <PipelineIcon
                name={selectedPipeline.icon}
                className="h-7 w-7 text-white"
              />
            </div>
            <div>
              <p className="font-semibold text-slate-800">
                {selectedPipeline.name}
              </p>
              <p className="mt-1 text-sm text-slate-500 max-w-xs">
                {selectedPipeline.description}
              </p>
            </div>
            <button
              onClick={handleExample}
              className="mt-1 flex items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-600 hover:bg-indigo-100 transition-colors"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              Try an example
            </button>
          </div>
        )}

        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}

        {isLoading && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-slate-200 bg-white px-4 py-3">
        <div className="flex items-end gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
          <textarea
            ref={textareaRef}
            rows={1}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={selectedPipeline.placeholder}
            disabled={isLoading}
            className="flex-1 resize-none bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none disabled:opacity-50 leading-relaxed"
          />
          <button
            onClick={handleSubmit}
            disabled={!prompt.trim() || isLoading}
            className={clsx(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all",
              prompt.trim() && !isLoading
                ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm"
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
            )}
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </button>
        </div>
        <p className="mt-1.5 text-center text-[11px] text-slate-400">
          Press <kbd className="font-mono">Enter</kbd> to send •{" "}
          <kbd className="font-mono">Shift+Enter</kbd> for new line
        </p>
      </div>
    </div>
  );
}
