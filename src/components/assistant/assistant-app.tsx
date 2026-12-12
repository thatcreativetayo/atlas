"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowUp01Icon, Compass01Icon, Location01Icon, Mic01Icon, MicOff01Icon, VolumeHighIcon, VolumeOffIcon, SparklesIcon, UserCircleIcon } from "@hugeicons/core-free-icons";
import { campuses } from "@/lib/campuses";
import { fetchAssistantStatus, sendAssistantMessage } from "@/lib/api";
import Magnet from "@/components/react-bits/magnet";
import SpotlightCard from "@/components/react-bits/spotlight-card";
import GlareHover from "@/components/react-bits/glare-hover";
import { ShimmerButton } from "@/components/21st/shimmer-button";
import { createSpeechRecognition, speakText, stopSpeaking, supportsSpeechRecognition, type SpeechRecognitionLike } from "@/lib/voice";

type Message = { role: "user" | "assistant"; content: string };
const starters = [
  "Find libraries and study spaces",
  "What places are verified on this campus?",
  "Can I get directions between two buildings?",
  "What campus information do you have?",
];

export function AssistantApp() {
  const [campusSlug, setCampusSlug] = useState(campuses[0].slug);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [aiStatus, setAiStatus] = useState<{ enabled: boolean; model: string; tools: string[] } | null>(null);
  const [error, setError] = useState("");
  const [shareLocation, setShareLocation] = useState(false);
  const [voiceOutput, setVoiceOutput] = useState(true);
  const [listening, setListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | undefined>();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchAssistantStatus().then(setAiStatus).catch(() => setAiStatus({ enabled: false, model: "", tools: [] }));
  }, []);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [messages, sending]);

  function toggleListening() {\n    if (listening) { recognitionRef.current?.stop(); setListening(false); return; }\n    const recognition = createSpeechRecognition();\n    if (!recognition) { setError("Voice input is not supported in this browser. Try a current version of Chrome or Edge, or type your question."); return; }\n    recognitionRef.current = recognition;\n    recognition.onresult = (event) => {\n      let transcript = "";\n      for (let index = event.resultIndex; index < event.results.length; index += 1) transcript += event.results[index][0]?.transcript ?? "";\n      if (transcript.trim()) setDraft((current) => `${current}${current.trim() ? " " : ""}${transcript.trim()}`);\n    };\n    recognition.onerror = (event) => {\n      setListening(false);\n      setError(event.error === "not-allowed" ? "Microphone access was blocked. Allow microphone access in your browser settings." : "Voice input stopped. You can try again or type your question.");\n    };\n    recognition.onend = () => setListening(false);\n    try { recognition.start(); setListening(true); setError(""); }\n    catch { setListening(false); setError("The microphone could not start. Check that another tab is not using it."); }\n  }\n\n  function enableNearby() {
    if (!shareLocation) {
      setShareLocation(true);
      navigator.geolocation?.getCurrentPosition(
        (position) => setLocation({ latitude: position.coords.latitude, longitude: position.coords.longitude }),
        () => { setShareLocation(false); setLocation(undefined); setError("Location permission wasn't granted. You can still use search and campus information."); },
        { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
      );
    } else {
      setShareLocation(false);
      setLocation(undefined);
    }
  }

  async function submit(event?: FormEvent, prompt?: string) {
    event?.preventDefault();
    const content = (prompt ?? draft).trim();
    if (!content || sending) return;
    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setDraft("");
    setSending(true);
    setError("");
    try {
      const result = await sendAssistantMessage({
        campusSlug,
        messages: next.slice(-8),
        ...(shareLocation && location ? { location, shareLocation: true } : {}),
      });
      setMessages((current) => [...current, { role: "assistant", content: result.answer }]);\n      if (voiceOutput) speakText(result.answer);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The assistant couldn't respond.");
      setMessages((current) => [...current, { role: "assistant", content: "I couldn't reach the assistant just now. Your campus search and map tools remain available." }]);
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="min-h-dvh bg-canvas text-ink">
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-surface/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1040px] items-center justify-between px-4 sm:px-6">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-ink-secondary transition hover:text-ink"><HugeiconsIcon icon={ArrowLeft01Icon} size={17} /> Back to Atlas</Link>
          <span className="inline-flex items-center gap-2 text-xs text-ink-muted"><span className={`size-1.5 rounded-full ${aiStatus?.enabled ? "bg-emerald-400" : "bg-amber-400"}`} />{aiStatus?.enabled ? "Nemotron online" : "Assistant setup pending"}</span>
        </div>
      </header>
      <div className="mx-auto grid min-h-[calc(100dvh-64px)] max-w-[1040px] grid-rows-[auto_1fr_auto] px-4 sm:px-6">
        <section className="py-8 sm:py-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-accent text-white"><HugeiconsIcon icon={SparklesIcon} size={21} /></span>
              <div><p className="text-xs text-ink-muted">Atlas assistant</p><h1 className="text-2xl font-medium tracking-[-.06em]">Find your way, with context.</h1></div>
            </div>
            <select value={campusSlug} onChange={(event) => setCampusSlug(event.target.value)} className="h-10 rounded-xl bg-surface px-3 text-xs text-ink ring-1 ring-[var(--border)] outline-none focus:ring-2 focus:ring-accent">
              {campuses.map((campus) => <option key={campus.slug} value={campus.slug}>{campus.shortName}</option>)}
            </select>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-ink-secondary">Ask about verified places, campus knowledge, coverage and walking routes. Atlas checks its own records instead of guessing.</p>
        </section>

        <section className="min-h-[280px] space-y-4 pb-6" aria-label="Conversation">
          {!messages.length ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {starters.map((item, index) => (
                <GlareHover key={item} glareColor={index === 0 ? "#fb7185" : "#ffffff"} glareOpacity={0.12} className="!rounded-2xl">
                  <button type="button" onClick={() => void submit(undefined, item)} disabled={!aiStatus?.enabled || sending} className="flex min-h-[82px] w-full items-center justify-between rounded-2xl bg-surface p-4 text-left text-sm text-ink-secondary transition hover:text-ink disabled:opacity-50">
                    <span className="max-w-[240px]">{item}</span><HugeiconsIcon icon={ArrowUp01Icon} size={16} />
                  </button>
                </GlareHover>
              ))}
            </div>
          ) : messages.map((message, index) => (
            <div key={index} className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}>
              {message.role === "assistant" && <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-accent text-white"><HugeiconsIcon icon={Compass01Icon} size={16} /></span>}
              <SpotlightCard theme="dark" spotlightColor="#fb7185" intensity={0.07} borderGlow={0.05} className={`!max-w-[min(82%,720px)] !rounded-2xl !p-4 ${message.role === "user" ? "!bg-accent-soft" : "!bg-surface"}`}>
                <p className="relative z-[2] whitespace-pre-wrap text-sm leading-6">{message.content}</p>
              </SpotlightCard>
              {message.role === "user" && <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-surface-soft text-ink-muted"><HugeiconsIcon icon={UserCircleIcon} size={17} /></span>}
            </div>
          ))}
          {sending && <div className="flex items-center gap-3 text-xs text-ink-muted"><span className="grid size-8 place-items-center rounded-xl bg-accent-soft text-accent"><HugeiconsIcon icon={SparklesIcon} size={16} /></span><span className="atlas-thinking-dots">Checking Atlas records</span></div>}
          <div ref={bottomRef} />
        </section>

        <section className="sticky bottom-0 -mx-4 border-t border-[var(--border)] bg-canvas/95 px-4 pb-[max(18px,env(safe-area-inset-bottom))] pt-4 backdrop-blur-xl sm:-mx-6 sm:px-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">\n            <div className="flex items-center gap-2 text-xs text-ink-muted"><span className={`size-1.5 rounded-full ${listening ? "animate-pulse bg-rose-400" : "bg-emerald-400"}`} />{listening ? "Listening…" : "Voice-first assistant"}</div>\n            <button type="button" onClick={() => { setVoiceOutput((value) => { if (value) stopSpeaking(); return !value; }); }} className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs text-ink-muted transition hover:bg-surface-soft hover:text-ink" aria-pressed={voiceOutput}>\n              <HugeiconsIcon icon={voiceOutput ? VolumeHighIcon : VolumeOffIcon} size={15} />{voiceOutput ? "Voice replies on" : "Voice replies off"}\n            </button>\n          </div>\n          <form onSubmit={(event) => void submit(event)} className="rounded-[24px] bg-surface p-3 ring-1 ring-[var(--border)] focus-within:ring-2 focus-within:ring-accent/50">
            <textarea value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); void submit(); } }} rows={2} maxLength={3000} placeholder="Ask Atlas anything about UniJos…" className="max-h-36 min-h-[56px] w-full resize-y bg-transparent px-2 py-1 text-sm leading-6 outline-none placeholder:text-ink-muted" />
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap items-center gap-2">\n                <button type="button" onClick={toggleListening} className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs transition ${listening ? "bg-accent-soft text-accent" : "text-ink-muted hover:bg-surface-soft"}`} aria-pressed={listening} aria-label={listening ? "Stop voice input" : "Start voice input"}><HugeiconsIcon icon={listening ? MicOff01Icon : Mic01Icon} size={15} />{listening ? "Stop listening" : "Speak"}</button>\n                <button type="button" onClick={enableNearby} className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs transition ${shareLocation ? "bg-accent-soft text-accent" : "text-ink-muted hover:bg-surface-soft"}`}><HugeiconsIcon icon={Location01Icon} size={15} />{shareLocation ? "Location shared for this chat" : "Use my location"}</button>\n              </div>
              <Magnet padding={30} magnetStrength={7} maxOffset={5}>
                <ShimmerButton type="submit" disabled={!aiStatus?.enabled || sending || !draft.trim()} className="inline-flex h-10 items-center gap-2 rounded-full bg-accent px-5 text-xs font-medium text-white disabled:cursor-not-allowed disabled:opacity-50">
                  {sending ? "Thinking…" : "Ask Atlas"} <HugeiconsIcon icon={ArrowUp01Icon} size={15} />
                </ShimmerButton>
              </Magnet>
            </div>
          </form>
          {error && <p role="alert" className="mt-2 text-xs text-rose-400">{error}</p>}
          {!voiceSupported && <p className="mt-2 text-center text-[11px] text-ink-muted">This browser does not expose speech recognition. Voice replies can still use installed system voices; try Chrome or Edge for voice input.</p>}\n          {!aiStatus?.enabled && <p className="mt-3 text-center text-[11px] text-ink-muted">The NVIDIA key is not configured on the API deployment yet. This assistant will activate when the server secret is added.</p>}
          <p className="mt-2 text-center text-[10px] text-ink-muted">Atlas uses verified campus records. Location is sent only when you explicitly enable it for this chat.</p>
        </section>
      </div>
    </main>
  );
}
