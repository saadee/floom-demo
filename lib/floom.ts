/**
 * Floom AI Pipeline Client
 * Wraps the Floom REST API for text, image, and speech pipelines.
 * Docs: https://docs.floom.app
 */

export type PipelineType = "text" | "image" | "speech" | "chat";

export interface FloomRunRequest {
  pipelineId: string;
  prompt: string;
}

export interface FloomValue {
  type: string;
  value: string;
}

export interface FloomError {
  detail: string;
}

export interface FloomRunResponse {
  success: boolean;
  values: FloomValue[];
  error?: FloomError;
}

export interface Pipeline {
  id: string;
  name: string;
  description: string;
  type: PipelineType;
  placeholder: string;
  example: string;
  icon: string;
  color: string;
}

export const DEMO_PIPELINES: Pipeline[] = [
  {
    id: "text-pipeline",
    name: "Text Generation",
    description:
      "Generate rich text responses from natural language prompts using Floom's text completion pipeline.",
    type: "text",
    placeholder: "Ask anything — explain quantum computing, write a haiku…",
    example: "Explain how Floom orchestrates AI pipelines in 3 sentences.",
    icon: "MessageSquare",
    color: "from-indigo-500 to-purple-600",
  },
  {
    id: "chat-pipeline",
    name: "Chat Pipeline",
    description:
      "Multi-turn conversational AI powered by Floom's chat pipeline with context awareness.",
    type: "chat",
    placeholder: "Start a conversation…",
    example: "Tell me a fun fact about space.",
    icon: "MessagesSquare",
    color: "from-blue-500 to-cyan-600",
  },
  {
    id: "image-pipeline",
    name: "Image Generation",
    description:
      "Turn text descriptions into images using Floom's text-to-image pipeline (returns base64 PNG).",
    type: "image",
    placeholder: "Describe an image — a sunset over mountains…",
    example: "A futuristic city skyline at dusk, neon lights, photorealistic.",
    icon: "ImageIcon",
    color: "from-pink-500 to-rose-600",
  },
  {
    id: "tts-pipeline",
    name: "Text to Speech",
    description:
      "Convert any text to natural-sounding audio using Floom's speech synthesis pipeline.",
    type: "speech",
    placeholder: "Enter text to speak…",
    example: "Welcome to Floom, the open-source AI orchestration platform.",
    icon: "Volume2",
    color: "from-emerald-500 to-teal-600",
  },
];

export function getFloomClient() {
  const url = process.env.FLOOM_API_URL;
  const apiKey = process.env.FLOOM_API_KEY;

  if (!url || !apiKey) {
    throw new Error(
      "Missing FLOOM_API_URL or FLOOM_API_KEY environment variables."
    );
  }

  return { url, apiKey };
}

export async function runFloomPipeline(
  pipelineId: string,
  prompt: string
): Promise<FloomRunResponse> {
  const { url, apiKey } = getFloomClient();

  const endpoint = `${url}/api/v1/Floom/Run`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
    },
    body: JSON.stringify({
      pipelineId,
      prompt,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    return {
      success: false,
      values: [],
      error: {
        detail: `HTTP ${response.status}: ${text || response.statusText}`,
      },
    };
  }

  const data = (await response.json()) as FloomRunResponse;
  return data;
}
