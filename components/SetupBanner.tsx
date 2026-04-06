"use client";

import { Info, ExternalLink } from "lucide-react";

export default function SetupBanner() {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3.5">
      <div className="flex gap-3">
        <Info className="h-5 w-5 shrink-0 text-amber-500 mt-0.5" />
        <div className="text-sm">
          <p className="font-semibold text-amber-800">Connect your Floom instance</p>
          <p className="mt-1 text-amber-700">
            To run live pipelines, add these environment variables to your Vercel project (or{" "}
            <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-xs">.env.local</code>{" "}
            for local development):
          </p>
          <pre className="mt-2 rounded-lg bg-amber-100 p-3 text-xs font-mono text-amber-900 overflow-x-auto">
{`FLOOM_API_URL=https://your-floom-server.example.com
FLOOM_API_KEY=your_api_key_here`}
          </pre>
          <div className="mt-2 flex flex-wrap gap-3">
            <a
              href="https://github.com/FloomAI/Floom"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-amber-700 hover:text-amber-900 font-medium hover:underline"
            >
              Self-host Floom <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href="https://docs.floom.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-amber-700 hover:text-amber-900 font-medium hover:underline"
            >
              Read the docs <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
