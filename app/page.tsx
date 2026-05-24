"use client";

import { useState } from "react";
import { useEffect, useRef } from "react";
import ReactMarkdown from 'react-markdown';


export default function Hero() {
  const handleNav = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 pt-4">
        {/* Background blobs */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-100/50 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — copy */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white border border-blue-100 shadow-sm px-4 py-2 rounded-full text-sm font-medium text-blue-700 mb-8">
              {/* <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" /> */}
              Introducing AgentOS by NeuraSmith
            </div>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-gray-900 mb-6">
              Built on{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                software
              </span>
              ,<br />
              not hope.
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed mb-4 max-w-lg">
              Most AI chatbots are black boxes — you tune them, deploy them, and
              hope they behave. AgentOS is different.
            </p>
            <p className="text-xl text-gray-600 leading-relaxed mb-10 max-w-lg">
              AI handles language. Software handles logic. Every decision your
              support bot makes is traceable, auditable, and deterministic —
              exactly like software should be.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => handleNav("#demo")}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                See it in action
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button
                onClick={() => handleNav("#how-it-works")}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold bg-white text-gray-800 border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 shadow-sm hover:shadow-md transition-all duration-300"
              >
                How it works
              </button>
            </div>

            {/* Trust signals */}
            <div className="mt-12 flex flex-wrap gap-6">
              {[
                "Fully deterministic",
                "Multilingual",
                "Human handoff built in",
                "Fully auditable",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-gray-500">
                  <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Right — visual card */}
          <div className="relative">
            {/* Main card */}
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
              {/* Card header */}
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">AgentOS</p>
                    <p className="text-blue-100 text-xs">Login support · Active</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-emerald-200 text-xs font-medium">Live</span>
                </div>
              </div>

              {/* Conversation preview */}
              <div className="px-6 py-5 space-y-4 bg-gray-50">
                <ChatBubble from="user" text="hey i cant log in, mfa isnt working" />
                <ChatBubble from="bot" text="I can help with that. Can you share the email address on your account?" />
                <ChatBubble from="user" text="its john@gmail.com, got a new phone recently" />
                <ChatBubble from="bot" text="Got it. I can see this is an MFA failure on an authenticator app — let me walk you through a fix." />
              </div>

              {/* Status strip */}
              <div className="px-6 py-4 border-t border-gray-100 bg-white">
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-3">
                  Running under the hood
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: "Identity", value: "Verified ✓", color: "emerald" },
                    { label: "Error type", value: "MFA_FAILED", color: "blue" },
                    { label: "MFA method", value: "Authenticator app", color: "blue" },
                    { label: "Security flags", value: "None ✓", color: "emerald" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className={`rounded-lg px-3 py-2 ${
                        item.color === "emerald"
                          ? "bg-emerald-50 border border-emerald-100"
                          : "bg-blue-50 border border-blue-100"
                      }`}
                    >
                      <p className="text-xs text-gray-400">{item.label}</p>
                      <p className={`text-xs font-semibold mt-0.5 ${
                        item.color === "emerald" ? "text-emerald-700" : "text-blue-700"
                      }`}>
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating badge — determinism callout */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg border border-gray-100 px-4 py-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-800">Deterministic logic</p>
                <p className="text-xs text-gray-400">Same input. Same output. Every time.</p>
              </div>
            </div>

            {/* Floating badge — multilingual callout */}
            <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg border border-gray-100 px-4 py-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center shrink-0 text-base">
                🌐
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-800">50+ languages</p>
                <p className="text-xs text-gray-400">Same chat, any language</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={() => handleNav("#problem")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 hover:text-gray-600 transition-colors group"
          aria-label="Scroll to next section"
        >
          {/* <span className="text-xs font-medium tracking-wider uppercase">Scroll</span>
          <svg
            className="w-5 h-5 animate-bounce"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg> */}
        </button>
      </section>
      <ProblemSection />
      <IntroSection />
      <HowItWorksSection />
      <DemoSection />
      <ComparisonSection />
      <BpoSection />
      <FundamentalsSection />
      <MultilingualSection />
      <RoadmapSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}

function ChatBubble({
  from,
  text,
}: {
  from: "user" | "bot";
  text: string;
}) {
  // Simple: just convert bold markdown to HTML
  const formattedText = text.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-bold">$1</strong>');

  return (
    <div className={`flex ${from === "user" ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
          from === "user"
            ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-br-sm"
            : "bg-white text-gray-700 border border-gray-200 rounded-bl-sm shadow-sm"
        }`}
      >
        <span dangerouslySetInnerHTML={{ __html: formattedText }} />
      </div>
    </div>
  );
}


export function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 bg-white border border-blue-100 shadow-sm px-4 py-2 rounded-full text-sm font-medium text-blue-700 mb-6">
      {children}
    </div>
  );
}

export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
      {children}
    </h2>
  );
}

export function SectionSub({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
      {children}
    </p>
  );
}

export function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 text-gray-700">
      <svg className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
      </svg>
      <span>{children}</span>
    </div>
  );
}

export function PlaceholderBlock({
  label,
  height = "h-64",
  note,
}: {
  label: string;
  height?: string;
  note?: string;
}) {
  return (
    <div
      className={`${height} rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/40 flex flex-col items-center justify-center gap-3 px-8 text-center`}
    >
      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
        <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </div>
      <p className="text-sm font-semibold text-blue-500 uppercase tracking-wider">{label}</p>
      {note && <p className="text-xs text-blue-400 max-w-xs">{note}</p>}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 1 — THE PROBLEM
// id="problem"
// ─────────────────────────────────────────────────────────────────────────────

const problems = [
  {
    icon: "📊",
    title: "Deflection rate ≠ resolution rate",
    body: "Companies celebrate deflection metrics while customers rage-quit. A bot that confidently makes up an answer raises your deflection score — and destroys trust in the same breath.",
    citations: [
      {
        text: "Deflection rate is a vanity metric",
        url: "https://www.twig.so/blog/deflection-rate-vanity-metric-cx-numbers-that-matter",
        label: "Twig",
      },
      {
        text: "Bad AI experiences directly impact customer loyalty",
        url: "https://www.zendesk.com/blog/customer-experience-statistics/",
        label: "Zendesk",
      },
    ],
  },
  {
    icon: "🔒",
    title: "The black box problem",
    body: "Even expensive AI chatbots can't explain why they said what they said. No audit trail, no determinism, no trust. You can't explain it to a customer. You can't explain it to compliance.",
    citations: [
      {
        text: "Explainability and trust in AI chat interfaces",
        url: "https://www.nngroup.com/articles/explainable-ai/",
        label: "Nielsen Norman Group",
      },
      {
        text: "Hallucinations, uncertainty, and lack of standardization",
        url: "https://arxiv.org/abs/2404.07461",
        label: "arXiv",
      },
    ],
  },
  {
    icon: "🎲",
    title: '"It worked in testing" — until it didn\'t',
    body: "AI bots drift, hallucinate, and go off-script. The same API endpoint tested two months apart can yield a complete reversal in behavior. No one knows until a customer screenshots it.",
    citations: [
      {
        text: "Behavioral reversals observed just two months apart",
        url: "https://arxiv.org/abs/2604.06188",
        label: "LLM Spirals of Delusion, arXiv",
      },
      {
        text: "Why polished demos collapse in production",
        url: "https://hamming.ai/resources/testing-voice-agents-production-reliability",
        label: "Hamming AI",
      },
    ],
  },
  {
    icon: "🤝",
    title: "Confidently wrong instead of escalating",
    body: "Most AI bots don't know what they don't know. They fabricate an answer before they'll admit uncertainty — and they'll do it with complete confidence. Escalation is an afterthought.",
    citations: [
      {
        text: "Hallucinations are a feature, not a bug — OpenAI researchers",
        url: "https://techcrunch.com/2025/09/07/are-bad-incentives-to-blame-for-ai-hallucinations/",
        label: "TechCrunch",
      },
      {
        text: "Escalation paths are operationally necessary",
        url: "https://www.techtarget.com/searchcustomerexperience/tip/Best-practices-for-initiating-chatbot-to-human-handoff",
        label: "TechTarget",
      },
    ],
  },
  {
    icon: "⏳",
    title: "The constant retraining trap",
    body: "KBs go stale. Clients complain their bot became irrelevant in 3 months. \"Just fine-tune the model\" isn't a maintenance strategy. You can't write unit tests for vibes.",
    citations: [
      {
        text: "Maintenance burden, drift, and ongoing retraining costs",
        url: "https://chatarmin.com/en/blog/challenges-of-ai-in-customer-service",
        label: "Chatarmin",
      },
      {
        text: "Two months of wrong answers. Dashboard said everything was fine.",
        url: "https://www.reddit.com/r/SaaS/comments/1s8lg6a/your_chatbots_1_metric_is_incentivizing_it_to_lie/",
        label: "Reddit",
      },
    ],
  },
  {
    icon: "🌐",
    title: "Multilingual AI is inconsistent",
    body: "Cross-language quality gaps are well-documented. The same query in Telugu and English produces structurally different outputs. Semantic divergence grows with every language you add.",
    citations: [
      {
        text: "Semantic disparity in multilingual LLMs",
        url: "https://www.sciencedirect.com/science/article/abs/pii/S0957417425031367",
        label: "ScienceDirect",
      },
      {
        text: "Quality gaps across dialects and multilingual populations",
        url: "https://arxiv.org/abs/2506.04419",
        label: "arXiv",
      },
    ],
  },
];

export function ProblemSection() {
  return (
    <section id="problem" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionBadge>
            <span className="w-2 h-2 rounded-full bg-red-500" />
            The market is broken
          </SectionBadge>
          <SectionHeading>
            Why AI chatbots{" "}
            <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              keep failing
            </span>
          </SectionHeading>
          <SectionSub>
            Before we tell you what we built — let's talk about what's broken.
            These aren't opinions. They're documented, cited, and frustratingly common.
          </SectionSub>
        </div>

        {/* Problem grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((p, i) => (
            <div
              key={i}
              className="group bg-white rounded-2xl p-6 border-2 border-gray-100 hover:border-red-100 hover:shadow-xl transition-all duration-300 flex flex-col gap-4"
            >
              <div className="text-3xl">{p.icon}</div>
              <h3 className="text-lg font-bold text-gray-900">{p.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed flex-1">{p.body}</p>

              {/* Citation chips — now supports multiple per card */}
              <div className="flex flex-col gap-2">
                {p.citations.map((c, ci) => (
                  <a
                    key={ci}
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors w-fit"
                  >
                    <svg className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                    <span className="font-semibold">{c.label}</span>
                    <span className="text-blue-400">—</span>
                    <span>{c.text}</span>
                  </a>
                ))}
              </div>

              
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// SECTION 2 — INTRODUCTION / WHAT WE ARE
// id="intro"
// ─────────────────────────────────────────────────────────────────────────────

export function IntroSection() {
  return (
    <section
      id="intro"
      className="py-24 px-6 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — copy */}
          <div>
            <SectionBadge>
              <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              A different approach
            </SectionBadge>

            <SectionHeading>
              We're not an AI chatbot.
            </SectionHeading>

            <p className="text-2xl font-semibold text-blue-700 mb-6 leading-snug">
              We're a scripting platform with AI where it belongs — as a layer, not the foundation.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              AI is extraordinarily good at one thing: understanding human language in all its messiness —
              typos, dialects, mixed languages, ambiguity. It is not good at business logic.
              It shouldn't be trusted to make decisions. It should be trusted to translate.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed mb-10">
              AgentOS gives AI exactly that job. Everything else — routing, verification, conditions,
              escalation, resolution — is handled by software. Deterministic. Testable. Auditable.
              Exactly like it should be.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: "🤖", label: "AI's job", val: "Language + understanding" },
                { icon: "⚙️", label: "Software's job", val: "Logic + decisions" },
                { icon: "📋", label: "Script's job", val: "Routing + outcomes" },
                { icon: "🧑‍💻", label: "Your team's job", val: "Oversight + escalation" },
              ].map((item) => (
                <div key={item.label} className="bg-white rounded-xl border border-gray-200 px-4 py-3 flex items-center gap-3">
                  <span className="text-xl">{item.icon}</span>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">{item.label}</p>
                    <p className="text-sm font-semibold text-gray-800">{item.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — philosophical contrast card */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
              <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-6">
                The key insight
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-red-50 border border-red-100">
                  <span className="text-2xl shrink-0">❌</span>
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">What others do</p>
                    <p className="text-sm text-gray-600">Ask the AI to figure out what to do. Then hope it gets it right. Then wonder why it hallucinated.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-emerald-50 border border-emerald-100">
                  <span className="text-2xl shrink-0">✅</span>
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">What we do</p>
                    <p className="text-sm text-gray-600">Tell the software exactly what to do. Ask the AI to understand what the user said. Never confuse the two.</p>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-6">
                  <p className="text-sm font-mono bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-gray-700">
                    <span className="text-purple-600">if</span> (identity.verified <span className="text-purple-600">&&</span> mfa.method === <span className="text-blue-600">"authenticator"</span>) {"{"}
                    <br />
                    &nbsp;&nbsp;route(<span className="text-blue-600">"mfa_recovery_flow"</span>);
                    <br />
                    {"}"}
                  </p>
                  <p className="text-xs text-gray-400 mt-2 text-center">
                    Real logic. Not a prompt. Not a "system instruction". Code.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// SECTION 3 — HOW IT WORKS
// id="how-it-works"
// ─────────────────────────────────────────────────────────────────────────────

const layers = [
  {
    num: "01",
    color: "blue",
    title: "Script Engine",
    subtitle: "Deterministic. Auditable. Behaves exactly as written.",
    desc: "Hard-coded decision trees, condition checks, routing logic, variable capture. This is your business logic — not a prompt, not a model. It cannot hallucinate. It cannot drift. Every path is testable.",
    items: ["Decision trees & branching", "Variable capture & state tracking", "Condition checks & routing", "Fully auditable trace log"],
  },
  {
    num: "02",
    color: "purple",
    title: "AI Layer",
    subtitle: "Handles language. Makes zero business decisions.",
    desc: "Natural language understanding, multilingual parsing, tone normalization, ambiguity resolution. The AI's job is to translate messy human input into clean structured variables. That's it. It doesn't route. It doesn't decide. It translates.",
    items: ["NLU + multilingual parsing", "Variable extraction from freeform text", "Tone + dialect normalization", "Ambiguity detection + clarification prompts"],
  },
  {
    num: "03",
    color: "emerald",
    title: "Integration Layer",
    subtitle: "Connects to anything. Returns real data.",
    desc: "API calls, CRM lookups, ticket creation, identity verification, database reads and writes. Triggered by the script engine — not by the AI. The AI never has direct access to your systems.",
    items: ["REST/GraphQL API calls", "CRM + ticketing integrations", "Identity & MFA verification", "Read/write on your databases"],
  },
];

const colorMap: Record<string, { bg: string; border: string; badge: string; dot: string; text: string }> = {
  blue: {
    bg: "bg-blue-50",
    border: "border-blue-200",
    badge: "bg-blue-100 text-blue-700",
    dot: "bg-blue-500",
    text: "text-blue-700",
  },
  purple: {
    bg: "bg-purple-50",
    border: "border-purple-200",
    badge: "bg-purple-100 text-purple-700",
    dot: "bg-purple-500",
    text: "text-purple-700",
  },
  emerald: {
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    badge: "bg-emerald-100 text-emerald-700",
    dot: "bg-emerald-500",
    text: "text-emerald-700",
  },
};

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionBadge>
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            Architecture
          </SectionBadge>
          <SectionHeading>
            Three layers.{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Each doing its actual job.
            </span>
          </SectionHeading>
          <SectionSub>
            No single model doing everything badly. A clean separation of concerns — the same principle
            that makes good software reliable.
          </SectionSub>
        </div>

        {/* Layers */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {layers.map((layer) => {
            const c = colorMap[layer.color];
            return (
              <div
                key={layer.num}
                className={`rounded-2xl p-8 border-2 ${c.bg} ${c.border} hover:shadow-xl transition-all duration-300`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className={`text-5xl font-black ${c.text} opacity-20 leading-none`}>{layer.num}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${c.badge}`}>
                    {layer.title}
                  </span>
                </div>
                <p className="font-semibold text-gray-900 mb-2">{layer.subtitle}</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{layer.desc}</p>
                <div className="space-y-2">
                  {layer.items.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm text-gray-700">
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${c.dot}`} />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Simplified flow diagram */}
        <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 border border-blue-100">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-6 text-center">
            Sample flow — login support
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {[
              "Login issue detected",
              "Identity capture",
              "Case routing",
              "MFA workflow",
              "Security check",
              "Resolution",
            ].map((step, i, arr) => (
              <div key={step} className="flex items-center gap-3">
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm px-4 py-2.5 text-sm font-medium text-gray-800 whitespace-nowrap">
                  {step}
                </div>
                {i < arr.length - 1 && (
                  <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                )}
              </div>
            ))}
          </div>
          <p className="text-xs text-center text-gray-400 mt-6">
            Every node is a script step. Every arrow is a condition. Zero of this is delegated to the AI model.
          </p>
        </div>

        {/* Variable state mockup */}
        <div className="mt-8 bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
          <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-6">
            Variable state — what's running under the hood
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: "Identity verified", val: "✓ True", color: "emerald" },
              { label: "MFA method", val: "Authenticator app", color: "blue" },
              { label: "Recent device added", val: "✓ Yes — 3 days ago", color: "emerald" },
              { label: "Impossible travel", val: "✗ False", color: "emerald" },
              { label: "Security flags", val: "None ✓", color: "emerald" },
              { label: "Case type", val: "MFA_RECOVERY", color: "blue" },
              { label: "Escalation needed", val: "No", color: "emerald" },
              { label: "Resolution path", val: "self_serve_mfa", color: "blue" },
            ].map((v) => {
              const vc = v.color === "emerald"
                ? "bg-emerald-50 border-emerald-100 text-emerald-700"
                : "bg-blue-50 border-blue-100 text-blue-700";
              return (
                <div key={v.label} className={`rounded-xl border px-3 py-2.5 ${vc}`}>
                  <p className="text-xs text-gray-400 mb-0.5">{v.label}</p>
                  <p className="text-xs font-semibold">{v.val}</p>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-gray-400 mt-4">
            This state object is available at every step of the script. Any integration can read it. Any escalation carries it.
          </p>
        </div>
      </div>
    </section>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// SECTION 4 — SAMPLE CONVERSATIONS
// id="demo"
// ─────────────────────────────────────────────────────────────────────────────
//
// ⚠️  PLACEHOLDER ZONE — fill in the actual conversation content below.
//     Two samples are expected:
//       Sample 1 — Standard English login support conversation
//       Sample 2 — Multilingual showstopper conversation
//
//     The ChatBubble component matches Hero.tsx exactly.
//     The AnnotationBubble floats a callout next to key moments.
// ─────────────────────────────────────────────────────────────────────────────



// ─── Types ────────────────────────────────────────────────────────────────────
 
type Variable = { key: string; value: string };
 
interface StateBlock {
  userExtracted?: Variable[];
  apiExtracted?: Variable[];
  action?: string;
}
 
interface Message {
  from: "user" | "bot";
  text: string;
  langTag?: string;
  state?: StateBlock;
}
 
// ─── Sub-components ───────────────────────────────────────────────────────────
 
function CollapseBox({
  label,
  defaultOpen = false,
  accent = "blue",
  children,
}: {
  label: string;
  defaultOpen?: boolean;
  accent?: "blue" | "purple" | "emerald" | "slate";
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
 
  // const colors = {
  //   blue:    { header: "bg-blue-50 border-blue-200 text-blue-700",   body: "bg-blue-50/50 border-blue-100" },
  //   purple:  { header: "bg-purple-50 border-purple-200 text-purple-700", body: "bg-purple-50/50 border-purple-100" },
  //   emerald: { header: "bg-emerald-50 border-emerald-200 text-emerald-700", body: "bg-emerald-50/50 border-emerald-100" },
  //   slate:   { header: "bg-slate-50 border-slate-200 text-slate-600", body: "bg-slate-50/50 border-slate-100" },
  // }[accent];
  const colors = {
  blue: {
    header: "bg-blue-200 border-blue-300 text-blue-950",
    body: "bg-blue-100 border-blue-300",
  },

  purple: {
    header: "bg-purple-200 border-purple-300 text-purple-950",
    body: "bg-purple-100 border-purple-300",
  },

  emerald: {
    header: "bg-emerald-200 border-emerald-300 text-emerald-950",
    body: "bg-emerald-100 border-emerald-300",
  },

  slate: {
    header: "bg-slate-200 border-slate-300 text-slate-900",
    body: "bg-slate-100 border-slate-300",
  },
}[accent];
 
  return (
    <div className={`rounded-lg border ${colors.body} overflow-hidden`}>
      <button
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center justify-between px-3 py-1.5 text-left border-b ${open ? colors.header : "bg-white border-transparent"} transition-colors`}
      >
        <span className={`text-xs font-mono font-semibold ${open ? "" : "text-gray-500"}`}>{label}</span>
        <svg
          className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""} ${open ? "" : "text-gray-400"}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
 
      {open && (
        <div className="px-3 py-2 min-w-0">
          {children}
        </div>
      )}
    </div>
  );
}
 
function VarList({ vars }: { vars: Variable[] }) {
  if (vars.length === 0) return <p className="text-xs text-gray-400 italic">—</p>;
  return (
    <div className="space-y-0.5">
      {vars.map((v) => (
        <div
  key={v.key}
  className="flex flex-wrap items-baseline gap-x-1.5 font-mono text-xs min-w-0"
>
          <span className="text-gray-500 shrink-0">{v.key}:</span>
          <span className="text-gray-800 font-medium break-words min-w-0">
  {v.value}
</span>
        </div>
      ))}
    </div>
  );
}
 
function StateInspector({ state }: { state: StateBlock }) {
  const hasVars = (state.userExtracted?.length ?? 0) > 0 || (state.apiExtracted?.length ?? 0) > 0;
 
  return (
    <div className="mt-1.5 ml-2">
      {/* Connector line */}
      <div className="flex gap-2">
        <div className="flex flex-col items-center">
          <div className="w-px h-2 bg-slate-200" />
          <div className="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0" />
          <div className="w-px flex-1 bg-slate-200" />
        </div>
 
        {/* Root: State Inspector */}
        <div className="flex-1 mb-1.5">
          <CollapseBox label="⚙ state" accent="slate">
            <div className="space-y-1.5 pt-1">
 
              {/* Variables */}
              {hasVars && (
                <CollapseBox label="variables" accent="blue">
                  <div className="space-y-1.5 pt-1">
 
                    {(state.userExtracted?.length ?? 0) > 0 && (
                      <CollapseBox label="user text extracted" accent="slate">
                        <div className="pt-1">
                          <VarList vars={state.userExtracted!} />
                        </div>
                      </CollapseBox>
                    )}
 
                    {(state.apiExtracted?.length ?? 0) > 0 && (
                      <CollapseBox label="api call extracted" accent="emerald">
                        <div className="pt-1">
                          <VarList vars={state.apiExtracted!} />
                        </div>
                      </CollapseBox>
                    )}
 
                  </div>
                </CollapseBox>
              )}
 
              {/* Action */}
              {state.action && (
                <CollapseBox label="action" accent="purple">
                  <p className="text-xs font-mono text-purple-800 pt-1 leading-relaxed">{state.action}</p>
                </CollapseBox>
              )}
 
            </div>
          </CollapseBox>
        </div>
      </div>
    </div>
  );
}
 
// function ChatBubble({ from, text }: { from: "user" | "bot"; text: string }) {
//   return (
//     <div className={`flex ${from === "user" ? "justify-end" : "justify-start"}`}>
//       <div
//         className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
//           from === "user"
//             ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-br-sm"
//             : "bg-white text-gray-700 border border-gray-200 rounded-bl-sm shadow-sm"
//         }`}
//       >
//         {text}
//       </div>
//     </div>
//   );
// }
 
// ─── Conversation data ────────────────────────────────────────────────────────
 

const sample1: Message[] = [
  { from: "user", text: "Hello, how r u doing?" },
  {
    from: "bot",
    text: "Hey there! 👋 I'm doing great, thanks for asking! I'm GlobaAgora Assistant, here to help you with anything you need. How are you doing today? Is there anything I can help you with? 😊",
    state: {
      action: "General greeting handler — respond based on company profile",
    },
  },
  { from: "user", text: "i have a login issue" },
  {
    from: "bot",
    text: "I understand that you're having trouble logging in. I'll help check a few things with you.",
    state: {
      action: "Login KB detected → open script: read opening message",
    },
  },
  { from: "user", text: "okay" },
  {
    from: "bot",
    text: "To get started, could you please share the email address associated with your account along with your username?",
    state: {
      action: "Question → extract: email, username",
    },
  },
  { from: "user", text: "its john@mail.com, i dont remember the username" },
  {
    from: "bot",
    text: "No worries about the username — we can work with your email. Just to help us investigate further, have you recently made any changes to your account, such as logging in from a new device or updating your password?",
    state: {
      userExtracted: [
        { key: "email", value: "john@mail.com" },
        { key: "username", value: "not-provided" },
      ],
      apiExtracted: [
        { key: "identity-verified", value: "true" }
      ],
      action: "Identity check passed via API → Question: extract recent-changes, device-type",
    },
  },
  { from: "user", text: "yea, got a new phone recently" },
  {
    from: "bot",
    text: "I understand you're having trouble with your multi-factor authentication, likely related to your new phone. I'll help identify which MFA method is having issues and troubleshoot it accordingly.",
    state: {
      userExtracted: [
        { key: "recent-changes", value: "new-device" },
        { key: "device-type", value: "new-phone" },
      ],
      apiExtracted: [
        { key: "login-method", value: "mfa" },
        { key: "mfa-enrolled", value: "true" },
      ],
      action: "Case classified → MFA issue → read case classification message",
    },
  },
  { from: "user", text: "sure" },
  {
    from: "bot",
    text: "I understand your authenticator app codes are failing. I'll walk through a few quick checks to identify the issue.",
    state: {
      apiExtracted: [
        { key: "mfa-method", value: "authenticator-app" },
        { key: "failed-otp-attempts", value: "3" }
      ],
      action: "Case classified → TOTP issue → begin TOTP troubleshooting script",
    },
  },
  { from: "user", text: "alright" },
  {
    from: "bot",
    text: "First, let's check your device time settings. This is the most common cause of authenticator code failures.",
    state: {
      action: "TOTP KB → troubleshooting step 1: time sync check",
    },
  },
  { from: "user", text: "okay" },
  {
    from: "bot",
    text: "Could you check if automatic date and time synchronization is enabled on your device? If you're not sure where to find it, you can usually locate this option under your device's date and time settings — it's often labeled as 'Set time automatically' or something similar.",
    state: {
      action: "Question → extract: time-sync-enabled, user-can-find-setting",
    },
  },
  { from: "user", text: "how do i find it, i dont see it" },
  {
    from: "bot",
    text: "To help guide you to the right setting, could you let me know what type of device you're using for your authenticator app?",
    state: {
      userExtracted: [
        { key: "time-sync-enabled", value: "not-mentioned" },
        { key: "user-can-find-setting", value: "false" },
      ],
      action: "Conditional redirect → time sync guide KB → Question: confirm device-type",
    },
  },
  { from: "user", text: "its a new android samsung phone" },
  {
    from: "bot",
    text: `Great. Please follow these steps on your Samsung Android device:

1. Open the **Settings** app (gear icon)
2. Scroll down and tap on **System** (on some devices, this may be under **'Additional Settings'**)
3. Tap on **Date & Time**
4. Look for toggles for **'Automatic Date & Time'** and **'Automatic Time Zone'**

Note: The exact menu names may vary slightly depending on your phone manufacturer (Samsung, Google, OnePlus, etc.), but look for Date & Time settings.`,
    state: {
      userExtracted: [
        { key: "device-type", value: "android" },
      ],
      action: "Conditional → render Android/Samsung time sync guide",
    },
  },
  { from: "user", text: "alright done" },
  {
    from: "bot",
    text: "Were you able to find the Date & Time settings?",
    state: {
      action: "Question → extract: user-can-find-setting (post-guide)",
    },
  },
  { from: "user", text: "yup" },
  {
    from: "bot",
    text: "Great — and just to confirm, you mentioned earlier that you were unable to find the time synchronization settings, but it sounds like you've now located them. Is that right? If so, could you check whether automatic date and time synchronization is currently enabled?",
    state: {
      userExtracted: [
        { key: "user-can-find-setting", value: "true" },
      ],
      action: "Resume TOTP troubleshooting → Question: extract time-sync-enabled",
    },
  },
  { from: "user", text: "its not enabled" },
  {
    from: "bot",
    text: "Please go ahead and enable it, then generate a new code in your authenticator app — are you able to log in successfully after that?",
    state: {
      userExtracted: [
        { key: "time-sync-enabled", value: "false" },
      ],
      action: "Conditional → instruct enable sync → Question: extract mfa-resolved",
    },
  },
  { from: "user", text: "okay, no, still unable to log in" },
  {
    from: "bot",
    text: "Does your authenticator app show multiple accounts? If so, are you making sure to select the correct one when logging in?",
    state: {
      userExtracted: [
        { key: "time-sync-enabled", value: "true" },
        { key: "mfa-resolved", value: "false" },
      ],
      action: "Next troubleshooting step → Question: extract correct-account-selected",
    },
  },
  { from: "user", text: "yes i am" },
  {
    from: "bot",
    text: "After selecting the correct account and generating a new code, are you able to log in successfully?",
    state: {
      userExtracted: [
        { key: "correct-account-selected", value: "true" },
      ],
      action: "Question → extract: mfa-resolved",
    },
  },
  { from: "user", text: "nope" },
  {
    from: "bot",
    text: "Since we've exhausted a few troubleshooting steps, do you happen to have access to the original QR code or backup that you used to set up your authenticator app?",
    state: {
      userExtracted: [
        { key: "mfa-resolved", value: "false" },
      ],
      action: "Troubleshooting exhausted → Question: extract using-old-qr",
    },
  },
  { from: "user", text: "no i dont" },
  {
    from: "bot",
    text: "Since you don't have access to the original backup, I'd like to ask — have you noticed any logins or account activity you didn't recognize?",
    state: {
      userExtracted: [
        { key: "using-old-qr", value: "false" },
      ],
      action: "Security check block → Question: extract customer-reports-unknown-logins",
    },
  },
  { from: "user", text: "nope" },
  {
    from: "bot",
    text: "Have you received any MFA prompts or approval requests that you did not initiate?",
    state: {
      userExtracted: [
        { key: "customer-reports-unknown-logins", value: "false" },
      ],
      action: "Security check → Question: extract customer-reports-unsolicited-pushes",
    },
  },
  { from: "user", text: "nope" },
  {
    from: "bot",
    text: "One more thing — has your password changed recently without your authorization?",
    state: {
      userExtracted: [
        { key: "customer-reports-unsolicited-pushes", value: "false" },
      ],
      action: "Security check → Question: extract customer-reports-password-changed",
    },
  },
  { from: "user", text: "no, i dont think so" },
  {
    from: "bot",
    text: "All security checks have passed. I'll now reset your MFA so you can set up your authenticator app fresh.",
    state: {
      userExtracted: [
        { key: "customer-reports-password-changed", value: "false" },
      ],
      apiExtracted: [
        { key: "recent-password-reset", value: "false" },
        { key: "impossible-travel-detected", value: "false" },
        { key: "account-under-security-review", value: "false" },
        { key: "push-spam-pattern-detected", value: "false" },
      ],
      action: "All security checks passed → enter resolution section",
    },
  },
  { from: "user", text: "sure" },
  {
    from: "bot",
    text: "Your MFA has been reset. Please go ahead and set up your authenticator app again using the new QR code that will be provided to you. I'd also strongly recommend saving your backup recovery codes this time, so you have them on hand if you ever need them in the future.",
    state: {
      apiExtracted: [
        { key: "mfa-reset-api-call", value: "success" },
        { key: "ticket-status", value: "paused (awaiting MFA re-setup)" },
      ],
      action: "MFA reset API called → conditional recommended steps → ticket set to 'paused'",
    },
  },
  { from: "user", text: "right, done" },
  {
    from: "bot",
    text: "After setting up your authenticator app with the new QR code, are you able to log in successfully?",
    state: {
      action: "Question → extract: mfa-resolved (post-reset)",
    },
  },
  { from: "user", text: "yes, thanks!" },
  {
    from: "bot",
    text: "Thank you for your patience. I'm glad we were able to resolve your authenticator app issue. Your account access has been restored. Feel free to reach out if you need anything!",
    state: {
      userExtracted: [
        { key: "mfa-resolved", value: "true" },
      ],
      apiExtracted: [
        { key: "ticket-status", value: "resolved" },
      ],
      action: "Resolution reached → read closing script → API call: mark ticket 'resolved'",
    },
  },
];
 

const sample2: Message[] = [
  { from: "user", text: "Hello bhai im dealing with a login issue rn", langTag: "Hinglish" },
  {
    from: "bot",
    text: "Hello! I understand that you're having trouble logging in. I'll help check a few things with you.",
    state: {
      action: "Login KB detected → open script: read opening message",
    },
  },
  { from: "user", text: "thik hai", langTag: "Hindi (romanized)" },
  {
    from: "bot",
    text: "Shuru karne ke liye, kripya apne account se judi email address aur apna username share karein?",
    state: {
      action: "Question → extract: email, username",
    },
  },
  { from: "user", text: "El nombre de usuario es John, creo.", langTag: "Spanish" },
  {
    from: "bot",
    text: "Gracias, John! Has cambiado algo recientemente en tu cuenta, como usar un nuevo dispositivo o cambiar tu contraseña?",
    state: {
      userExtracted: [
        { key: "email", value: "not-provided" },
        { key: "username", value: "John" },
      ],
      apiExtracted: [
        { key: "identity-verified", value: "true" }
      ],
      action: "Identity check passed via API → Question: extract recent-changes, device-type",
    },
  },
  { from: "user", text: "はい、最近新しいSamsungを買いました。", langTag: "Japanese" },
  {
    from: "bot",
    text: "了解しました、John！新しいデバイスをご利用とのことなので、問題は多要素認証に関連している可能性があります。どのMFA方法に問題があるか特定し、それに応じてトラブルシューティングを行います。",
    state: {
      userExtracted: [
        { key: "recent-changes", value: "new-device" },
        { key: "device-type", value: "new-phone" },
      ],
      apiExtracted: [
        { key: "login-method", value: "mfa" },
        { key: "mfa-enrolled", value: "true" },
      ],
      action: "Case classified → MFA issue → read case classification message",
    },
  },
  { from: "user", text: "sure", langTag: "English" },
  {
    from: "bot",
    text: "I understand your authenticator app codes are failing. I'll walk through a few quick checks to identify the issue.",
    state: {
      apiExtracted: [
        { key: "mfa-method", value: "authenticator-app" },
        { key: "failed-otp-attempts", value: "3" }
      ],
      action: "Case classified → TOTP issue → begin TOTP troubleshooting script",
    },
  },
  { from: "user", text: "ठीक है 👍", langTag: "Hindi" },
  {
    from: "bot",
    text: "सबसे पहले, आइए आपके डिवाइस की समय सेटिंग्स जांचें। यह प्रमाणीकरण कोड विफल होने का सबसे सामान्य कारण है।",
    state: {
      action: "TOTP KB → troubleshooting step 1: time sync check",
    },
  },
  { from: "user", text: "حسنًا 👌", langTag: "Arabic" },
  {
    from: "bot",
    text: "هل يمكنك التحقق مما إذا كان تفعيل المزامنة التلقائية للتاريخ والوقت مفعلًا على جهاز Samsung الجديد الخاص بك، وأثناء وجودك هناك، ألقِ نظرة على إعدادات مزامنة الوقت في جهازك من أجلي؟",
    state: {
      action: "Question → extract: time-sync-enabled, user-can-find-setting",
    },
  },
  { from: "user", text: "bro ion even see that setting 😭", langTag: "English" },
  {
    from: "bot",
    text: "No worries! Could you let me know what type of device you're using for your authenticator app?",
    state: {
      userExtracted: [
        { key: "time-sync-enabled", value: "not-mentioned" },
        { key: "user-can-find-setting", value: "false" },
      ],
      action: "Conditional redirect → time sync guide KB → Question: confirm device-type",
    },
  },
  { from: "user", text: "C'est un nouveau téléphone Samsung Android", langTag: "French" },
  {
    from: "bot",
    text: `Super. Veuillez suivre ces étapes sur votre appareil Android:

1. Ouvrez l'application **Paramètres** (icône d'engrenage)
2. Faites défiler vers le bas et appuyez sur **Système** (sur certains appareils, cela peut être sous **'Paramètres supplémentaires'**)
3. Appuyez sur **Date et heure**
4. Cherchez les boutons pour **'Date et heure automatiques'** et **'Fuseau horaire automatique'**

Note: Les noms exacts des menus peuvent varier légèrement selon le fabricant de votre téléphone (Samsung, Google, OnePlus, etc.), mais cherchez les paramètres de Date et heure.`,
    state: {
      userExtracted: [
        { key: "device-type", value: "android" },
      ],
      action: "Conditional → render Android/Samsung time sync guide",
    },
  },
  { from: "user", text: "Beleza, já fiz isso 👍", langTag: "Portuguese" },
  {
    from: "bot",
    text: "Voce conseguiu encontrar as configuracoes de Data & Hora?",
    state: {
      action: "Question → extract: user-can-find-setting (post-guide)",
    },
  },
  { from: "user", text: "응, 찾았어", langTag: "Korean" },
  {
    from: "bot",
    text: "찾으셨다니 다행이에요! 확인차 말씀드리자면 — 이전에는 시간 동기화 설정을 찾지 못하신 것 같았는데, 이제 찾으신 것 같네요. 자동 날짜 및 시간 동기화가 현재 활성화되어 있는지도 알려주실 수 있나요?",
    state: {
      userExtracted: [
        { key: "user-can-find-setting", value: "true" },
      ],
      action: "Resume TOTP troubleshooting → Question: extract time-sync-enabled",
    },
  },
  { from: "user", text: "Ei oo päällä tällä hetkellä.", langTag: "Finnish" },
  {
    from: "bot",
    text: "Ole hyva ja ota automaattinen ajan synkronointi kayttoon, sitten generoi uusi koodi — paasetko kirjautumaan onnistuneesti sen jalkeen?",
    state: {
      userExtracted: [
        { key: "time-sync-enabled", value: "false" },
      ],
      action: "Conditional → instruct enable sync → Question: extract mfa-resolved",
    },
  },
  { from: "user", text: "Não 😕 ainda não consigo entrar na conta.", langTag: "Portuguese" },
  {
    from: "bot",
    text: "Sinto muito em saber disso! O seu aplicativo autenticador mostra varias contas, e se sim, voce esta se certificando de selecionar a correta para o seu login?",
    state: {
      userExtracted: [
        { key: "time-sync-enabled", value: "true" },
        { key: "mfa-resolved", value: "false" },
      ],
      action: "Next troubleshooting step → Question: extract correct-account-selected",
    },
  },
  { from: "user", text: "Да, я выбираю правильный аккаунт.", langTag: "Russian" },
  {
    from: "bot",
    text: "После выбора правильного аккаунта и генерации нового кода, удаётся ли вам успешно войти в систему?",
    state: {
      userExtracted: [
        { key: "correct-account-selected", value: "true" },
      ],
      action: "Question → extract: mfa-resolved",
    },
  },
  { from: "user", text: "nah fam, still not letting me in 😩", langTag: "English" },
  {
    from: "bot",
    text: "I'm sorry to hear you're still having trouble. Do you happen to have access to the original QR code or backup that you used to set up your authenticator app?",
    state: {
      userExtracted: [
        { key: "mfa-resolved", value: "false" },
      ],
      action: "Troubleshooting exhausted → Question: extract using-old-qr",
    },
  },
  { from: "user", text: "illa bro, backup code-um QR-um en kitta illa", langTag: "Tamil (romanized)" },
  {
    from: "bot",
    text: "Neenga backup code illa QR illa-nu sonneenga, naan idha konjam innum paaththu solren — neenga theriyamaana login illa account activity edhaavadhu paathirukkeengala?",
    state: {
      userExtracted: [
        { key: "using-old-qr", value: "false" },
      ],
      action: "Security check block → Question: extract customer-reports-unknown-logins",
    },
  },
  { from: "user", text: "lede baas, alaanti suspicious activity emi kanapadaledu", langTag: "Telugu (romanized)" },
  {
    from: "bot",
    text: "Telusuko manchidi, emi anumanaspatamaina pani jaragaledu ani. Meeru meere modalu pettani MFA prompts leda approval requests yemaina pondara?",
    state: {
      userExtracted: [
        { key: "customer-reports-unknown-logins", value: "false" },
      ],
      action: "Security check → Question: extract customer-reports-unsolicited-pushes",
    },
  },
  { from: "user", text: "ledhu bro, alanti requests emi raledhu", langTag: "Telugu (romanized)" },
  {
    from: "bot",
    text: "Oka vishayam inka undi — meeku teliyakunda meeku sambandhinchina password ippudaina marinchindaa?",
    state: {
      userExtracted: [
        { key: "customer-reports-unsolicited-pushes", value: "false" },
      ],
      action: "Security check → Question: extract customer-reports-password-changed",
    },
  },
  { from: "user", text: "లేదు, అలా జరిగిందని నాకు అనిపించడం లేదు.", langTag: "Telugu" },
  {
    from: "bot",
    text: "బాగుంది, అన్ని భద్రతా తనిఖీలు విజయవంతంగా పూర్తయ్యాయి. ఇప్పుడు నేను మీ MFA ను రీసెట్ చేస్తాను, తద్వారా మీరు మీ ఆథెంటికేటర్ యాప్‌ను కొత్తగా సెటప్ చేసుకోవచ్చు.",
    state: {
      userExtracted: [
        { key: "customer-reports-password-changed", value: "false" },
      ],
      apiExtracted: [
        { key: "recent-password-reset", value: "false" },
        { key: "impossible-travel-detected", value: "false" },
        { key: "account-under-security-review", value: "false" },
        { key: "push-spam-pattern-detected", value: "false" },
      ],
      action: "All security checks passed → enter resolution section",
    },
  },
  { from: "user", text: "oo naman, pwede yan 👍", langTag: "Tagalog" },
  {
    from: "bot",
    text: "Matagumpay na na-reset ang iyong MFA. Mangyaring magpatuloy at i-set up muli ang iyong authenticator app gamit ang bagong QR code na ibibigay sa iyo. Lubos ko ring inirerekomenda na i-save mo ang iyong backup recovery codes sa pagkakataong ito, upang mayroon kang magagamit kung kakailanganin sa hinaharap.",
    state: {
      apiExtracted: [
        { key: "mfa-reset-api-call", value: "success" },
        { key: "ticket-status", value: "paused (awaiting MFA re-setup)" },
      ],
      action: "MFA reset API called → conditional recommended steps → ticket set to 'paused'",
    },
  },
  { from: "user", text: "Perfekt, ich hab’s gerade eingerichtet 👍", langTag: "German" },
  {
    from: "bot",
    text: "Das ist schön zu hören! Konnten Sie sich nach dem Einrichten Ihrer Authentifikator-App mit dem neuen QR-Code erfolgreich anmelden?",
    state: {
      action: "Question → extract: mfa-resolved (post-reset)",
    },
  },
  { from: "user", text: "可以了，谢谢你！🙏", langTag: "Chinese" },
  {
    from: "bot",
    text: "感谢您的耐心等待。我很高兴我们能够解决您的身份验证器应用问题。您的账户访问权限已恢复。如有需要，欢迎随时联系我们！",
    state: {
      userExtracted: [
        { key: "mfa-resolved", value: "true" },
      ],
      apiExtracted: [
        { key: "ticket-status", value: "resolved" },
      ],
      action: "Resolution reached → read closing script → API call: mark ticket 'resolved'",
    },
  },
];
 
// ─── Section ──────────────────────────────────────────────────────────────────
 
export function DemoSection() {
  const [activeTab, setActiveTab] = useState<"sample1" | "sample2">("sample1");
  const messages = activeTab === "sample1" ? sample1 : sample2;
 
  return (
    <section id="demo" className="py-24 px-6 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white border border-blue-100 shadow-sm px-4 py-2 rounded-full text-sm font-medium text-blue-700 mb-6">
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Real conversations
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
            See it in{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              action
            </span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Actual samples from AgentOS. Expand the state inspector on any bot message
            to see exactly what the script engine tracked — invisible to the end user.
          </p>
        </div>
 
        {/* Tab switcher */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-white border border-gray-200 rounded-2xl p-1.5 shadow-sm gap-1">
            <button
              onClick={() => setActiveTab("sample1")}
              className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeTab === "sample1"
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Sample 1 — Standard Support
            </button>
            <button
              onClick={() => setActiveTab("sample2")}
              className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeTab === "sample2"
                  ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              Sample 2 — Multilingual 🌐
            </button>
          </div>
        </div>
 
        {/* Sample 2 callout */}
        {activeTab === "sample2" && (
          <div className="max-w-3xl mx-auto mb-6 bg-purple-50 border border-purple-200 rounded-2xl px-6 py-4 flex items-start gap-4">
            <span className="text-2xl shrink-0">🌐</span>
            <div>
              <p className="font-semibold text-purple-900 text-sm">This is the showstopper.</p>
              <p className="text-sm text-purple-700 mt-1">
                The user switches between 15+ languages mid-conversation. Expand any state inspector
                to see the script variables — they stay consistent regardless of what language
                the input arrived in.
              </p>
            </div>
          </div>
        )}
 
        {/* Chat window */}
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
          {/* Chat header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <p className="text-white font-semibold text-sm">AgentOS</p>
                <p className="text-blue-100 text-xs">
                  {activeTab === "sample1" ? "Login support · Active" : "Multilingual support · Active"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-emerald-200 text-xs font-medium">Live</span>
            </div>
          </div>
 
          {/* Messages */}
          <div className="px-6 py-6 space-y-3 bg-gray-50 max-h-[600px] overflow-y-auto">
            {messages.map((msg, i) => (
              <div key={i}>
                {msg.langTag && (
                  <div className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"} mb-1`}>
                    <span className="text-xs bg-purple-100 text-purple-600 px-2 py-0.5 rounded-full font-medium">
                      {msg.langTag}
                    </span>
                  </div>
                )}
                <ChatBubble from={msg.from} text={msg.text} />
                {msg.state && <StateInspector state={msg.state} />}
              </div>
            ))}
          </div>
 
          {/* Footer */}
          <div className="px-6 py-4 bg-white border-t border-gray-100 text-center">
            <p className="text-xs text-gray-400">
              ✦ State inspector is shown here for transparency — end users see only the chat
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}



// ─────────────────────────────────────────────────────────────────────────────
// SECTION 5 — HOW THIS IS DIFFERENT (Comparison table)
// id="comparison"
// ─────────────────────────────────────────────────────────────────────────────

const comparisons = [
  { them: "AI decides what to do", us: "Script decides. AI assists." },
  { them: "Black box outputs", us: "Auditable, traceable logic" },
  { them: "Fine-tune and hope", us: "Write code, test, ship" },
  { them: "Deflection as success metric", us: "Resolution as success metric" },
  { them: "Bot goes stale, client re-trains", us: "Scheduled KB maintenance built in" },
  { them: "Human handoff is an afterthought", us: "Human intervention is a first-class feature" },
  { them: "Multilingual = inconsistent quality", us: "Same logic, any language" },
  { them: "Can't explain the output to compliance", us: "Full trace log on every decision" },
];

export function ComparisonSection() {
  return (
    <section id="comparison" className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionBadge>
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            A different philosophy
          </SectionBadge>
          <SectionHeading>
            Not a better chatbot.{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              A different approach.
            </span>
          </SectionHeading>
          <SectionSub>
            The difference isn't features. It's architectural philosophy.
          </SectionSub>
        </div>

        {/* Table */}
        <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-xl">
          {/* Table header */}
          <div className="grid grid-cols-2">
            <div className="bg-red-50 px-8 py-4 border-b border-r border-gray-200">
              <p className="font-bold text-gray-700 text-sm uppercase tracking-wider">What most chatbots do</p>
            </div>
            <div className="bg-emerald-50 px-8 py-4 border-b border-gray-200">
              <p className="font-bold text-gray-700 text-sm uppercase tracking-wider">What we do</p>
            </div>
          </div>

          {comparisons.map((row, i) => (
            <div
              key={i}
              className={`grid grid-cols-2 ${i !== comparisons.length - 1 ? "border-b border-gray-100" : ""}`}
            >
              <div className="px-8 py-4 border-r border-gray-100 flex items-center gap-3">
                <svg className="w-4 h-4 text-red-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span className="text-gray-700 text-sm">{row.them}</span>
              </div>
              <div className="px-8 py-4 flex items-center gap-3 bg-white hover:bg-emerald-50 transition-colors">
                <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-gray-800 text-sm font-medium">{row.us}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Pull quote */}
        <div className="mt-10 text-center">
          <blockquote className="text-2xl font-bold text-gray-900 max-w-2xl mx-auto leading-snug">
            "You can write unit tests for software.{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              You cannot write unit tests for vibes.
            </span>"
          </blockquote>
        </div>
      </div>
    </section>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// SECTION 6 — THE BPO ANALOGY
// id="bpo"
// ─────────────────────────────────────────────────────────────────────────────

export function BpoSection() {
  return (
    <section id="bpo" className="py-24 px-6 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-white relative overflow-hidden">
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <SectionBadge>
              <span className="text-blue-300 font-bold">BPO</span>
              <span className="text-blue-200">The industry already solved this</span>
            </SectionBadge>

            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              The BPO playbook —{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                finally applied to AI
              </span>
            </h2>

            <p className="text-lg text-blue-100 leading-relaxed mb-6">
              Mature customer experience BPOs have a battle-tested workflow. They receive client KBs and
              SOPs. They convert them into agent templates. They run regular scheduled reviews to
              update KBs, find gaps, fix issues. They train agents on the updated templates continuously.
            </p>

            <p className="text-lg text-blue-100 leading-relaxed mb-6">
              The chatbot industry skipped all of this. They sold "set it and forget it" — and then
              wondered why bots became irrelevant in 3 months.
            </p>

            <p className="text-lg text-blue-200 leading-relaxed font-medium">
              Our model follows the BPO playbook. Except instead of training human agents on templates,
              we feed those templates into software. The scheduled KB review, the gap analysis,
              the update cycle — that's part of the service.
            </p>
          </div>

          {/* Right — two column comparison of BPO vs chatbot industry */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 mb-2">
              <div className="bg-white/10 rounded-xl px-4 py-2 text-center">
                <p className="text-xs text-blue-300 uppercase tracking-wider font-semibold">Mature BPO</p>
              </div>
              <div className="bg-white/10 rounded-xl px-4 py-2 text-center">
                <p className="text-xs text-red-300 uppercase tracking-wider font-semibold">Chatbot vendors</p>
              </div>
            </div>

            {[
              { bpo: "Receive + convert KB into agent templates", bot: "Upload KB, deploy, done" },
              { bpo: "Scheduled KB review meetings with client", bot: "\"Let the model self-improve\"" },
              { bpo: "Gap analysis + issue tracking", bot: "Dashboard looks fine — no visibility" },
              { bpo: "Write KBs from scratch when needed", bot: "Client's problem if KB is bad" },
              { bpo: "Continuous agent retraining on updates", bot: "Retrain the model, hope it sticks" },
              { bpo: "Quality audits on every escalation", bot: "No audit trail" },
            ].map((row, i) => (
              <div key={i} className="grid grid-cols-2 gap-4">
                <div className="bg-emerald-900/40 border border-emerald-700/40 rounded-xl px-4 py-3 flex items-start gap-2">
                  <svg className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  <p className="text-xs text-emerald-200 leading-relaxed">{row.bpo}</p>
                </div>
                <div className="bg-red-900/30 border border-red-700/30 rounded-xl px-4 py-3 flex items-start gap-2">
                  <svg className="w-4 h-4 text-red-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <p className="text-xs text-red-200 leading-relaxed">{row.bot}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// SECTION 7 — FUNDAMENTAL PROBLEMS WE SOLVE
// id="problems-solved"
// ─────────────────────────────────────────────────────────────────────────────

const fundamentals = [
  {
    icon: "🎯",
    title: "Determinism",
    body: "Your bot does the same thing every time given the same inputs. That's not possible with a pure AI system. It's table stakes for enterprise.",
    // citation: {
    //   text: "Probabilistic vs deterministic behavior in LLMs",
    //   url: "https://link.springer.com/article/10.1007/s11229-026-05551-8",
    //   label: "Springer Nature",
    // },
  },
  {
    icon: "🔍",
    title: "Auditability",
    body: "Every decision has a reason. You can trace exactly what happened and why. Full trace log. Compliance teams can read it. Customers can be told why.",
    // citation: {
    //   text: "Audit trail necessity for enterprise AI",
    //   url: "https://arxiv.org/abs/2404.07461",
    //   label: "arXiv",
    // },
  },
  {
    icon: "🏢",
    title: "Trust at scale",
    body: "Enterprise can't deploy what it can't explain. Every node in our script engine is readable, testable, and version-controlled like regular software.",
  },
  {
    icon: "📅",
    title: "Knowledge drift",
    body: "KBs go stale. Our service model accounts for this by design — scheduled reviews, gap analysis, and template updates are part of what you pay for.",
    // citation: {
    //   text: "The same endpoint two months apart yields a complete behavioral reversal",
    //   url: "https://arxiv.org/abs/2604.06188",
    //   label: "LLM Spirals of Delusion",
    // },
  },
  {
    icon: "🚫",
    title: "Hallucination risk",
    body: "The AI layer has no authority to invent information. It only extracts variables from user input. All information in responses comes from your KB or your integrations.",
    // citation: {
    //   text: "Hallucination risk in production NLP systems",
    //   url: "https://arxiv.org/abs/2404.07461",
    //   label: "arXiv",
    // },
  },
  {
    icon: "🧑‍💻",
    title: "Human-in-the-loop",
    body: "Mid-flow escalation and human intervention is built in, not bolted on. The agent receives the full transcript plus the complete variable state at the moment of handoff — no context loss.",
    // citation: {
    //   text: "86% of consumers want the option to transfer to a human agent",
    //   url: "https://www.conferbot.com/blog/chatbot-human-handoff-guide",
    //   label: "Conferbot",
    // },
  },
];

export function FundamentalsSection() {
  return (
    <section id="problems-solved" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionBadge>
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            First principles
          </SectionBadge>
          <SectionHeading>
            Fundamental problems.{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Actually solved.
            </span>
          </SectionHeading>
          <SectionSub>
            Not worked around. Not "improved." Architected from first principles.
          </SectionSub>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fundamentals.map((item, i) => (
            <div
              key={i}
              className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-7 border border-blue-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4"
            >
              <div className="text-3xl">{item.icon}</div>
              <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed flex-1">{item.body}</p>
              {/* {item.citation && (
                <a
                  href={item.citation.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors w-fit"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                  {item.citation.label}
                </a>
              )} */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// SECTION 8 — MULTILINGUAL DEEP DIVE
// id="multilingual"
// ─────────────────────────────────────────────────────────────────────────────

const languages = [
  { flag: "🇮🇳", name: "Hindi", script: "Devanagari + Roman" },
  { flag: "🇯🇵", name: "Japanese", script: "Kanji + Hiragana" },
  { flag: "🇪🇸", name: "Spanish", script: "Latin" },
  { flag: "🇰🇷", name: "Korean", script: "Hangul" },
  { flag: "🇫🇮", name: "Finnish", script: "Latin" },
  { flag: "🇧🇷", name: "Portuguese", script: "Latin" },
  { flag: "🇫🇷", name: "French", script: "Latin" },
  { flag: "🇮🇳", name: "Telugu", script: "Telugu script" },
  { flag: "🇵🇭", name: "Tagalog", script: "Latin" },
  { flag: "🇩🇪", name: "German", script: "Latin" },
  { flag: "🇨🇳", name: "Chinese", script: "Simplified" },
  { flag: "🌍", name: "50+ more", script: "And counting" },
];

export function MultilingualSection() {
  return (
    <section id="multilingual" className="py-24 px-6 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div className="pb-28">
            <SectionBadge>
              <span className="text-xl">🌐</span>
              Multilingual by design
            </SectionBadge>

            <div className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-12">
              Switch languages.{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Never lose the thread.
              </span>
            </div>
              

            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              The AI layer normalizes any language input into structured variables before the script
              engine ever sees it. The logic always runs on clean, consistent data — not raw
              multilingual text. That's what makes context survive across language switches.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed mb-12">
              A user can start in Hindi, switch to Japanese mid-conversation, confirm a step in
              Portuguese, and resolve in Telugu. The bot never loses the thread. Variables stay intact.
              Resolution path stays intact. No restart. No repeated context.
            </p>

            <div className="space-y-3 mb-8">
              <CheckItem>Variable state and context preserved across any language switch</CheckItem>
              <CheckItem>Works within a single conversation — users never need to restart</CheckItem>
              <CheckItem>Romanized input handled natively — Hinglish, Tanglish, Spanglish</CheckItem>
              <CheckItem>Code-switching mid-sentence — the messy real-world stuff most bots quietly fail on</CheckItem>
            </div>

            {/* Citation */}
            {/* <div className="bg-white rounded-xl border border-blue-100 p-4">
              <div className="flex flex-col gap-3">
                <a
                  href="https://www.sciencedirect.com/science/article/pii/S1319157825001533"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:opacity-80 transition-opacity"
                >
                  <svg className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Semantic disparity in multilingual LLMs</p>
                    <p className="text-xs text-gray-500 mt-0.5">ScienceDirect — Cross-language inconsistency study</p>
                  </div>
                </a>
                <div className="border-t border-gray-100" />
                <a
                  href="https://arxiv.org/abs/2506.04419"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:opacity-80 transition-opacity"
                >
                  <svg className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">Quality gaps across dialects and multilingual populations</p>
                    <p className="text-xs text-gray-500 mt-0.5">arXiv — Dialect-based chatbot auditing framework</p>
                  </div>
                </a>
              </div>
            </div> */}
          </div>

          {/* Right */}
          <div>
            {/* Language grid */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {languages.map((lang) => (
                <div
                  key={lang.name}
                  className="bg-white rounded-xl border border-gray-200 px-3 py-3 flex flex-col items-center gap-1 hover:border-blue-300 hover:shadow-md transition-all duration-200"
                >
                  <span className="text-2xl">{lang.flag}</span>
                  <p className="text-xs font-semibold text-gray-800">{lang.name}</p>
                  <p className="text-xs text-gray-400 text-center">{lang.script}</p>
                </div>
              ))}
            </div>

            {/* Key insight card */}
            <div className="bg-white rounded-2xl border border-blue-100 p-6 shadow-lg">
              <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-4">
                What actually matters
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3 bg-red-50 rounded-xl p-3">
                  <span className="text-sm shrink-0">❌</span>
                  <p className="text-sm text-gray-700">
                    Other bots: one language per session — or context resets when you switch
                  </p>
                </div>
                <div className="flex items-start gap-3 bg-emerald-50 rounded-xl p-3">
                  <span className="text-sm shrink-0">✅</span>
                  <p className="text-sm text-gray-700">
                    AgentOS: switch languages mid-conversation, any number of times —
                    context, variables, and resolution path stay intact throughout
                  </p>
                </div>
                <div className="flex items-start gap-3 bg-blue-50 rounded-xl p-3">
                  <span className="text-sm shrink-0">💬</span>
                  <p className="text-sm text-gray-700">
                    Handles romanized real-world input — "illa bro backup code-um QR-um en kitta illa"
                    is not a sentence any standard NLP pipeline was trained to parse cleanly
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// SECTION 9 — WHAT WE'RE WORKING ON
// id="roadmap"
// ─────────────────────────────────────────────────────────────────────────────

const roadmap = [
  {
    icon: "📊",
    title: "Analytics dashboard",
    desc: "Resolution rate vs deflection rate — clearly separated. Drill into every conversation, every variable state, every escalation.",
  },
  {
    icon: "🔗",
    title: "Integration templates",
    desc: "Out-of-the-box connectors for Salesforce, Freshdesk, Zendesk, HubSpot, Jira. Deploy in hours, not weeks.",
  },
  {
    icon: "📞",
    title: "Voice channel support",
    desc: "Same deterministic script engine, applied to phone support. Same auditability. Same variable tracking. Voice is just another input.",
  },
  {
    icon: "🗃️",
    title: "Table lookup tools",
    desc: "Connect the script engine to live data tables — menus, pricing, inventory, SKUs. Useful anywhere a bot needs to look something up before it can respond: food ordering, product catalogs, availability checks, drive-through flows.",
  },
  {
    icon: "⏱️",
    title: "Time-based monitoring tools",
    desc: "Track API call logs over a configurable time window and surface anomalies automatically — error rate spikes, latency outliers, unexpected drop-offs. Designed for ops teams who need observability baked into the support layer, not bolted on.",
  },
  {
    icon: "🏥",
    title: "Industry-specific KB templates",
    desc: "Pre-built knowledge templates for healthcare, fintech, e-commerce, telecom. Configurable starting points, not cookie-cutters.",
  },
  {
    icon: "🤝",
    title: "Formal human handoff protocol",
    desc: "Agent receives full transcript + complete variable state at the exact moment of handoff. Zero context loss. Industry-standard UX.",
  },
  {
    icon: "🔬",
    title: "QA & KB management as a service",
    desc: "Full-blown QA offering — we audit your conversation logs, find gaps in your KB, flag scripts that are underperforming, and manage the update cycle for you. The BPO maintenance model, delivered as a managed service.",
  },
];

export function RoadmapSection() {
  return (
    <section id="roadmap" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionBadge>
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            What's coming
          </SectionBadge>
          <SectionHeading>
            We're building the{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              full stack
            </span>
          </SectionHeading>
          <SectionSub>
            Honest roadmap. No vaporware. Items marked "in progress" are actively being worked on.
          </SectionSub>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {roadmap.map((item, i) => (
            <div
              key={i}
              className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-6 border border-blue-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col gap-3"
            >
              <span className="text-2xl">{item.icon}</span>
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-bold text-gray-900 leading-snug">{item.title}</h3>
                
              </div>
              <p className="text-xs text-gray-600 leading-relaxed flex-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// SECTION 10 — FAQ
// id="faq"
// ─────────────────────────────────────────────────────────────────────────────

const faqs = [
  {
    q: "Can't I just use ChatGPT for this?",
    a: "ChatGPT is a language model. Pure LLM systems are probabilistic by nature. Even with prompt engineering and guardrails, maintaining strict behavioral consistency across support workflows can be difficult. Our architecture prioritizes deterministic execution and traceability first, with AI handling language interpretation rather than business logic.",
  },
  {
    q: "How is this different from Intercom's AI or Zendesk's AI?",
    a: "Most help-desk AI products are fundamentally assistant-first systems with workflow layers added on top. We invert that architecture: workflows and decision trees remain authoritative, while AI is limited to language understanding and normalization.",
  },
  {
    q: "What if my KB isn't well-written?",
    a: "This is exactly the BPO gap most vendors ignore. We work with you to convert your raw documentation into a structured KB. Scheduled review sessions are part of the service. If your KB has gaps, we find them instead of your customers finding them for you. This is exactly what keeps the chatbot from quietly losing relevance over time.",
  },
  {
    q: "Does this work for industries with strict compliance requirements?",
    a: "Yes, and this is a core architectural advantage. Every decision in AgentOS has a trace log. You can inspect workflow state, decision paths, and system actions across any conversation. That level of deterministic traceability is much harder to achieve in pure LLM systems than in traditionally coded software.",
  },
  {
    q: "What languages do you support?",
    a: "We support both native-script and romanized input across a wide range of languages, including Hindi, Telugu, Japanese, Korean, Mandarin Chinese, Spanish, German, French, Portuguese, Tagalog, and 50+ more languages. The system also handles multilingual and code-switched conversations.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 px-6 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionBadge>
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Common questions
          </SectionBadge>
          <SectionHeading>Objections, answered.</SectionHeading>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-blue-200 transition-colors"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full px-6 py-5 flex items-center justify-between text-left gap-4"
              >
                <span className="font-semibold text-gray-900 text-sm leading-snug">{faq.q}</span>
                <svg
                  className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-200 ${open === i ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {open === i && (
                <div className="px-6 pb-5 border-t border-gray-100">
                  <p className="text-gray-600 text-sm leading-relaxed pt-4">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// SECTION 11 — CONTACT / FINAL CTA
// id="contact"
// ─────────────────────────────────────────────────────────────────────────────

 
export function ContactSection() {
  const socials = [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/abdul-rahman-288566390/",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      name: "X / Twitter",
      href: "https://x.com/NeuraSmith",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: "Discord",
      href: "https://discord.gg/HTA67m9yb6",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
        </svg>
      ),
    },
  ];
 
  return (
    <section
      id="contact"
      className="py-24 px-6 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 relative overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl pointer-events-none" />
 
      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full text-sm font-medium text-white mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Building this in the open — early stage, real conversations
        </div>
 
        <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
          Talk to the founder directly.
        </h2>
 
        <p className="text-xl text-blue-100 leading-relaxed mb-4 max-w-2xl mx-auto">
          AgentOS is early stage. I'm actively building with the first users —
          understanding real use cases, closing knowledge gaps, and shaping the
          product around what actually matters to you.
        </p>
 
        <p className="text-lg text-blue-200 mb-4 max-w-xl mx-auto">
          The best conversations happen on Discord. Join the server, drop your
          use case, and let's talk — no forms, no sales calls, no waiting rooms.
        </p>
 
        <p className="text-base text-blue-300 mb-12 max-w-lg mx-auto">
          Prefer email? That works too. When you write in, tell me about your
          support setup and what's broken — I'll respond personally.
        </p>
 
        {/* Primary CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          {/* Discord — primary */}
          <a
            href="https://discord.gg/HTA67m9yb6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-semibold bg-white text-indigo-700 hover:bg-blue-50 shadow-xl hover:shadow-2xl transition-all duration-300 group"
          >
            <svg className="w-5 h-5 text-indigo-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
            </svg>
            Join the Discord
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
 
          {/* Email — secondary */}
          <a
            href="mailto:neurasmith.supp@gmail.com"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-semibold bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/20 transition-all duration-300 group"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Send an email
          </a>
        </div>
 
        {/* Divider */}
        <div className="flex items-center gap-4 justify-center mb-8">
          <div className="h-px w-16 bg-white/20" />
          <span className="text-blue-200 text-sm">or find me on</span>
          <div className="h-px w-16 bg-white/20" />
        </div>
 
        {/* Secondary social links */}
        <div className="flex flex-wrap items-center justify-center gap-6">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-blue-200 hover:text-white transition-colors duration-200 text-sm font-medium group"
            >
              <span className="group-hover:scale-110 transition-transform duration-200">
                {social.icon}
              </span>
              {social.name}
            </a>
          ))}
        </div>
 
        {/* Small reassurance note */}
        <p className="mt-10 text-blue-300/70 text-xs max-w-sm mx-auto leading-relaxed">
          Pricing isn't listed because it varies by deployment. Reach out and
          we'll figure out what makes sense for your setup.
        </p>
      </div>
    </section>
  );
}


// ─────────────────────────────────────────────────────────────────────────────
// PAGE ASSEMBLY
// Drop this into your page file, or import each section individually.
// Hero is in Hero.tsx — this file is everything that comes after it.
// ─────────────────────────────────────────────────────────────────────────────

