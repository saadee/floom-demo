import {
  Zap,
  Shield,
  GitBranch,
  Image,
  Volume2,
  MessageSquare,
  Code,
  ArrowRight,
  Star,
  Package,
} from "lucide-react";
import Header from "@/components/Header";
import PipelineRunner from "@/components/PipelineRunner";
import SetupBanner from "@/components/SetupBanner";
import FeatureCard from "@/components/FeatureCard";

/* ─────────────────────────────────────────────
   Code snippet component
───────────────────────────────────────────── */
function CodeSnippet({ code }: { code: string }) {
  return (
    <pre className="overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm leading-relaxed text-slate-100 font-mono">
      <code>{code}</code>
    </pre>
  );
}

/* ─────────────────────────────────────────────
   Stat
───────────────────────────────────────────── */
function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <p className="text-3xl font-bold text-indigo-600">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{label}</p>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Page
───────────────────────────────────────────── */
export default function Home() {
  const installCode = `# Run Floom locally with Docker
docker run -d -p 4050:4050 \\
  -e FLOOM_API_KEY=your_key \\
  floomai/floom:latest

# Or deploy to Kubernetes — see docs.floom.app`;

  const sdkCode = `// Node.js / TypeScript
const res = await fetch(\`\${FLOOM_URL}/api/v1/Floom/Run\`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-api-key": process.env.FLOOM_API_KEY,
  },
  body: JSON.stringify({
    pipelineId: "my-chat-pipeline",
    prompt: "Explain AI orchestration",
  }),
});

const { success, values } = await res.json();
console.log(values[0].value); // AI response`;

  const pipelineYaml = `# floom-pipeline.yaml
Id: my-chat-pipeline
FloomVersion: "1"
Compatibility: [ Chat ]
Steps:
  - Name: Conversation
    Type: FloomStep
    Input:
      Type: Prompt
    Action:
      Type: ModelAction
      ModelConfiguration:
        Provider: OpenAI
        Model: GPT4
    Output:
      Type: Prompt`;

  return (
    <div className="min-h-screen">
      <Header />

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 py-20 sm:py-28">
        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(99,102,241,0.4) 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-300">
            <Star className="h-3.5 w-3.5 fill-current" />
            Open-source AI Orchestration Platform
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            The{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              K8s for AI
            </span>
            <br />
            Pipelines
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300 leading-relaxed">
            Floom is an open-source platform for orchestrating and executing
            generative AI pipelines — text, images, speech, and RAG — with a
            unified API and declarative YAML configuration.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#demo"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-500 hover:scale-105"
            >
              Try the Demo
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/floomhq/floom"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-800/50 px-6 py-3 font-semibold text-slate-200 transition-all hover:border-slate-400 hover:bg-slate-700/50"
            >
              <svg
                className="h-4 w-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  clipRule="evenodd"
                />
              </svg>
              View on GitHub
            </a>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-3 gap-6 max-w-sm mx-auto sm:max-w-md">
            <Stat value="6+" label="SDK Languages" />
            <Stat value="MIT" label="License" />
            <Stat value="REST" label="Unified API" />
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">
              Everything you need for AI pipelines
            </h2>
            <p className="mt-3 text-slate-500 max-w-xl mx-auto">
              Floom provides a production-ready platform for building and running
              generative AI workflows — from prototype to scale.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={MessageSquare}
              title="Text & Chat Pipelines"
              description="Build conversational AI with context awareness, streaming, and multi-turn dialogue support."
              gradient="from-indigo-500 to-purple-600"
            />
            <FeatureCard
              icon={Image}
              title="Image Generation"
              description="Generate images from text prompts using Stable Diffusion, DALL-E, and other providers."
              gradient="from-pink-500 to-rose-600"
            />
            <FeatureCard
              icon={Volume2}
              title="Text-to-Speech"
              description="Convert text to natural audio with multiple voice and language options."
              gradient="from-emerald-500 to-teal-600"
            />
            <FeatureCard
              icon={GitBranch}
              title="YAML Pipeline Config"
              description="Define pipelines as declarative YAML files — version control your AI workflows like code."
              gradient="from-blue-500 to-cyan-600"
            />
            <FeatureCard
              icon={Shield}
              title="Built-in Security"
              description="DLP, prompt injection detection, and API abuse prevention out of the box."
              gradient="from-amber-500 to-orange-600"
            />
            <FeatureCard
              icon={Zap}
              title="Cost & Cache Control"
              description="Token budgeting, response caching, and per-user cost protection at every level."
              gradient="from-violet-500 to-purple-600"
            />
          </div>
        </div>
      </section>

      {/* ── Interactive Demo ── */}
      <section id="demo" className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900">
              Interactive Pipeline Demo
            </h2>
            <p className="mt-3 text-slate-500 max-w-xl mx-auto">
              Select a pipeline type and send a prompt to see Floom in action.
              Switch between text, chat, image, and speech pipelines.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-5">
            <SetupBanner />
            <PipelineRunner />
          </div>
        </div>
      </section>

      {/* ── Code Examples ── */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">
              Simple API. Powerful pipelines.
            </h2>
            <p className="mt-3 text-slate-500 max-w-xl mx-auto">
              One REST endpoint to run any AI pipeline. Define your workflows in
              YAML, call them by ID from any language.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-purple-600">
                  <Code className="h-3.5 w-3.5 text-white" />
                </div>
                <h3 className="font-semibold text-slate-800">
                  Call from Next.js / TypeScript
                </h3>
              </div>
              <CodeSnippet code={sdkCode} />
            </div>

            <div className="space-y-6">
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-blue-500 to-cyan-600">
                    <Package className="h-3.5 w-3.5 text-white" />
                  </div>
                  <h3 className="font-semibold text-slate-800">
                    Declare pipelines in YAML
                  </h3>
                </div>
                <CodeSnippet code={pipelineYaml} />
              </div>

              <div>
                <div className="mb-3 flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-slate-700 to-slate-900">
                    <Zap className="h-3.5 w-3.5 text-white" />
                  </div>
                  <h3 className="font-semibold text-slate-800">
                    Deploy with Docker
                  </h3>
                </div>
                <CodeSnippet code={installCode} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-indigo-600 to-purple-700">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold text-white">
            Start building with Floom today
          </h2>
          <p className="mt-4 text-lg text-indigo-200">
            Self-host in minutes with Docker, or contribute to the open-source
            project on GitHub.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://github.com/FloomAI/Floom"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-indigo-700 shadow-md transition-all hover:bg-indigo-50 hover:scale-105"
            >
              <svg
                className="h-4 w-4"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  clipRule="evenodd"
                />
              </svg>
              Star on GitHub
            </a>
            <a
              href="https://docs.floom.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/50 bg-indigo-700/50 px-6 py-3 font-semibold text-white transition-all hover:bg-indigo-700"
            >
              Read the Docs
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-purple-600">
              <Zap className="h-3 w-3 text-white" />
            </div>
            <span>
              Floom Demo — built with Next.js 14 &amp; TypeScript
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/floomhq/floom"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-800 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://docs.floom.app"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-800 transition-colors"
            >
              Docs
            </a>
            <span>MIT License</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
