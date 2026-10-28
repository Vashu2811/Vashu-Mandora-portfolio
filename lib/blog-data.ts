export interface Tag {
  name: string;
}

export interface Author {
  name: string;
  avatarUrl: string;
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  href: string;
  thumbnailUrl: string;
  publishedAt: string;
  author: Author;
  tags: Tag[];
  readTime?: string;
  content?: string;
}

export interface BlogTab {
  id: string;
  label: string;
}

export interface SortOption {
  id: string;
  label: string;
}

export const tabs: BlogTab[] = [
  {
    id: "all",
    label: "All",
  },
  {
    id: "ai",
    label: "AI & Agents",
  },
  {
    id: "engineering",
    label: "Engineering",
  },
  {
    id: "frontend",
    label: "Frontend & UI",
  },
  {
    id: "backend",
    label: "Backend & Systems",
  },
  {
    id: "mobile",
    label: "Mobile",
  },
];

export const sortByOptions: SortOption[] = [
  {
    id: "latest",
    label: "Latest",
  },
  {
    id: "oldest",
    label: "Oldest",
  },
  {
    id: "popular",
    label: "Most popular",
  },
];

export const featuredArticle: Article = {
  id: "agentic-ai-mcp-revolution",
  title: "The Agentic AI Shift: How Model Context Protocol (MCP) & Autonomous Agents Redefined Engineering",
  summary:
    "Why 2026 marks the definitive move from simple LLM chat completions to autonomous multi-agent systems, standardizing agent tool-calling with Anthropic's Model Context Protocol (MCP), structured reasoning models, and eval-driven execution.",
  href: "/blog/agentic-ai-mcp-revolution",
  thumbnailUrl:
    "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1800&q=85",
  publishedAt: "August 24, 2026",
  readTime: "9 min read",
  author: {
    name: "Vashu Mandora",
    avatarUrl: "/new-photo.jpg",
  },
  tags: [
    { name: "AI & Agents" },
    { name: "MCP" },
    { name: "Engineering" },
    { name: "Architecture" },
  ],
  content: `
The software engineering paradigm has officially entered the **Agentic Era**. Building with AI in 2026 is no longer about slapping a chat interface on top of a single completion endpoint or relying on rudimentary prompt-based autocomplete. The industry has converged around **Autonomous Agentic Systems** capable of multi-step planning, stateful execution, deterministic tool invocation, and continuous self-correction.

## 1. The Death of the Prompt Wrapper & Rise of MCP

In previous years, connecting an AI model to an external database, CLI tool, or third-party API required fragile, bespoke integrations. Every provider implemented custom function-calling schemas, leading to vendor lock-in and high maintenance overhead.

The **Model Context Protocol (MCP)**, open-sourced by Anthropic and adopted across the entire ecosystem, solved this fragmentation by establishing the universal standard for AI tool-calling—effectively becoming the **"USB-C for Artificial Intelligence"**.

\`\`\`typescript
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "production-analytics-mcp",
  version: "1.0.0"
});

// Registering a deterministic, typed tool for autonomous agents
server.tool(
  "query_timeseries_metrics",
  {
    service: z.string().describe("Target microservice name"),
    window: z.enum(["1h", "24h", "7d"]).default("1h"),
    metric: z.enum(["latency_p99", "error_rate", "token_cost"])
  },
  async ({ service, window, metric }) => {
    const data = await telemetryDb.fetchMetrics(service, window, metric);
    return {
      content: [{ type: "text", text: JSON.stringify(data) }]
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
\`\`\`

With MCP servers, any agentic runtime—whether running inside an IDE, an orchestration cluster, or a browser subagent—can dynamically discover capabilities, inspect schemas, and query resources through secure, permissioned boundaries.

## 2. Multi-Agent Orchestration: Orchestrators, Specialists & Evaluators

Single-agent loops frequently degrade on complex tasks due to context window pollution and hallucination cascades. Modern production architectures rely on **Specialized Multi-Agent Swarms**:

- **Orchestrator Agent**: Breaks down high-level business goals into a directed acyclic graph (DAG) of discrete tasks.
- **Worker Agents**: Domain-specific agents (e.g., Code Generator, SQL Specialist, Security Auditor) operating with tightly scoped system prompts and tool subsets.
- **Judge / Verifier Agent**: Executes automated unit tests, lints, and semantic assertion checks before certifying that an action is complete.

## 3. Deterministic Guardrails & Eval-Driven Development

Because foundation models are probabilistic by nature, production systems must enforce deterministic boundaries:

- **JSON Schema Output Enforcement**: Forcing models into valid structured types via constrained grammar decoding.
- **Automated Rollback & Sandbox Isolation**: Executing agent-generated code inside disposable WebAssembly (WASM) sandboxes or ephemeral Docker containers.
- **Eval-Driven Pipelines**: Continuously benchmarking agent performance against golden test suites to catch behavioral regressions before deploying new system prompts or model versions.

The software engineer of 2026 is an **architect of agentic systems**—designing feedback loops, environment context boundaries, and fail-safe protocols that enable autonomous intelligence to operate with industrial-grade reliability.
  `,
};

export const articles: Article[] = [
  {
    id: "nextjs-16-react-compiler",
    title: "Mastering Next.js & React 19: The Compiler, Server Actions, and Partial Prerendering (PPR)",
    summary:
      "How the React 19 Compiler eliminates manual memoization (`useMemo`/`useCallback`), and how Partial Prerendering (PPR) delivers instant static shells with streamed dynamic AI components.",
    href: "/blog/nextjs-16-react-compiler",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "August 20, 2026",
    readTime: "7 min read",
    author: {
      name: "Vashu Mandora",
      avatarUrl: "/new-photo.jpg",
    },
    tags: [
      { name: "Next.js" },
      { name: "React" },
      { name: "Frontend" },
      { name: "Performance" },
    ],
    content: `
React 19 and Next.js have permanently reshaped modern frontend architecture. The combination of the **React Compiler (v1.0+)**, **Partial Prerendering (PPR)**, and **Server Actions** provides the fastest developer experience and end-user performance in web history.

## 1. Say Goodbye to \`useMemo\` and \`useCallback\`

For over a decade, React developers spent countless hours debugging referential equality, broken re-renders, and bloated hook dependency arrays. The **React Compiler** handles memoization automatically at the AST level.

\`\`\`tsx
// Before (Manual memoization acrobatics)
const filteredProjects = useMemo(() => {
  return rawProjects.filter(p => p.category === selectedCategory);
}, [rawProjects, selectedCategory]);

const handleSelect = useCallback((id: string) => {
  setActiveId(id);
}, []);

// In 2026 with React 19 Compiler: Pure, idiomatic JavaScript
const filteredProjects = rawProjects.filter(p => p.category === selectedCategory);
const handleSelect = (id: string) => setActiveId(id);
\`\`\`

The compiler understands JavaScript semantics and intelligently memoizes computations and JSX branches only when inputs change, resulting in cleaner code with zero runtime overhead.

## 2. Partial Prerendering (PPR): The Ultimate Hybrid Rendering Model

Traditional choices forced teams into binary tradeoffs: Static Site Generation (SSG) for instant TTFB, or Server-Side Rendering (SSR) for dynamic user data.

**Partial Prerendering (PPR)** combines both into a single HTTP response:
1. The static visual shell (Navbar, Layout, Hero skeleton) is pre-rendered at build time and served immediately from the global edge CDN.
2. Dynamic components wrapped in React \`<Suspense>\` stream down the exact same connection as asynchronous server queries resolve.

\`\`\`tsx
export const experimental_ppr = true;

export default function DashboardPage() {
  return (
    <div className="grid grid-cols-12 gap-6">
      {/* Static Shell: Served immediately (0ms TTFB) */}
      <aside className="col-span-3">
        <SidebarNavigation />
      </aside>

      {/* Dynamic Streamed Boundary: Server query streamed on-demand */}
      <main className="col-span-9">
        <Suspense fallback={<LiveMetricSkeleton />}>
          <DynamicRealtimeAnalytics />
        </Suspense>
      </main>
    </div>
  );
}
\`\`\`

## 3. Server Actions & Progressive Enhancement

Server Actions allow direct async server mutations directly from UI components without setting up boilerplate API routes, handling form validation with Zod and \`useActionState\` natively.

Next.js in 2026 sets the standard for high-speed, resilient, and maintainable web applications.
    `,
  },
  {
    id: "local-first-architecture-crdts",
    title: "Local-First Software: Zero-Latency, Offline-Ready Web Apps with CRDTs & Embedded SQLite",
    summary:
      "The architectural paradigm shift away from traditional request/response client-server models toward local state as the source of truth, synchronized seamlessly via CRDTs and WebAssembly SQLite.",
    href: "/blog/local-first-architecture-crdts",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "August 16, 2026",
    readTime: "8 min read",
    author: {
      name: "Vashu Mandora",
      avatarUrl: "/new-photo.jpg",
    },
    tags: [
      { name: "Architecture" },
      { name: "Engineering" },
      { name: "Frontend" },
      { name: "Backend" },
    ],
    content: `
The dominant web paradigm of the last fifteen years—where every user keystroke and click required a round-trip network request to a remote cloud database—has hit its fundamental usability limit. Users on modern devices expect instantaneous response times regardless of whether they are on Gigabit fiber or an unstable subway cellular connection.

Enter **Local-First Architecture**.

## 1. What Makes an Application Local-First?

In a local-first system:
- **Local Storage is the Primary Source of Truth**: All reads and writes occur against a local database (such as SQLite compiled to WebAssembly with Origin Private File System / OPFS storage) directly inside the browser or client device.
- **Zero Latency (0ms UI Updates)**: The user interface updates instantaneously because there is no network await on the main interaction path.
- **Offline By Default**: The app remains 100% functional without an internet connection.
- **Background Multi-Master Sync**: Data changes are queued as cryptographic change deltas and synchronized with cloud peers in the background.

\`\`\`typescript
// Example: Instantaneous local write with automatic sync delta emission
async function createDocument(title: string, content: string) {
  const docId = crypto.randomUUID();
  const timestamp = Date.now();

  // 1. Instant local write to in-browser SQLite via OPFS
  await localDb.execute(
    "INSERT INTO documents (id, title, content, updated_at) VALUES (?, ?, ?, ?)",
    [docId, title, content, timestamp]
  );

  // 2. Dispatch CRDT operation to background sync worker
  syncEngine.enqueueDelta({
    type: "DOC_CREATE",
    entityId: docId,
    clock: vectorClock.increment(),
    payload: { title, content, timestamp }
  });

  return docId;
}
\`\`\`

## 2. Solving Conflicts with CRDTs (Conflict-Free Replicated Data Types)

When multiple users edit shared documents simultaneously offline, traditional locking models fail. Local-first architectures leverage **CRDTs** (e.g., Automerge, Yjs) to achieve eventual consistency automatically.

- **State-based vs. Operation-based CRDTs**: Exchanging compact change logs rather than whole-document snapshots.
- **LWW (Last-Write-Wins) Registers vs. Text Sequences**: Preserving character-by-character intent during concurrent collaborative typing.

Local-first is transforming applications from fragile cloud-dependent portals into robust, ownership-driven digital instruments.
    `,
  },
  {
    id: "in-browser-ai-webgpu-transformers",
    title: "Zero-Cost, Privacy-First AI: Running Models in the Browser with WebGPU & Transformers.js",
    summary:
      "Harnessing client hardware acceleration with WebGPU and ONNX Runtime Web to execute multimodal models, whisper transcription, and vector embeddings directly on-device with zero API fees.",
    href: "/blog/in-browser-ai-webgpu-transformers",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "August 11, 2026",
    readTime: "7 min read",
    author: {
      name: "Vashu Mandora",
      avatarUrl: "/new-photo.jpg",
    },
    tags: [
      { name: "AI & ML" },
      { name: "WebGPU" },
      { name: "Frontend" },
      { name: "Performance" },
    ],
    content: `
Until recently, deploying artificial intelligence features in web applications required sending user data to centralized cloud API endpoints—introducing recurring token costs, privacy concerns, and latency.

With **WebGPU** reaching universal browser support and **Transformers.js (v3+)** integrating quantized ONNX neural runtimes, developers can now run machine learning models directly on the client's graphics hardware.

## 1. The Power of In-Browser Inference

- **$0 Compute Cost**: Your server doesn't pay for GPU compute or API tokens. The user's GPU executes the inference shaders locally.
- **Absolute Privacy by Design**: Sensitive user documents, audio recordings, and personal images never leave the browser.
- **Zero Network Latency**: Eliminate HTTP round-trip delays, making real-time vector search and live audio transcription silky smooth.

\`\`\`typescript
import { pipeline, env } from "@huggingface/transformers";

// Configure hardware acceleration to use native WebGPU
env.backends.onnx.wasm.numThreads = 4;

export async function createLocalEmbedder() {
  const extractor = await pipeline(
    "feature-extraction",
    "Xenova/all-MiniLM-L6-v2",
    { device: "webgpu", dtype: "fp16" }
  );

  return async function generateEmbedding(text: string): Promise<Float32Array> {
    const output = await extractor(text, { pooling: "mean", normalize: true });
    return output.data as Float32Array;
  };
}
\`\`\`

## 2. Quantization: Running Models in Megabytes, Not Gigabytes

By utilizing **INT4 and INT8 weight quantization**, high-accuracy models that once required multiple gigabytes of VRAM now download in under 30MB through standard HTTP caching:

- **Whisper Small/Tiny**: Real-time voice-to-text transcription running entirely in a background Web Worker.
- **DistilBERT / MiniLM**: Generating semantic text embeddings for instant on-device vector search over tens of thousands of personal notes.
- **Vision Transformers (ViT)**: Real-time client-side object segmentation and OCR without transmitting user camera feeds to a cloud server.

In-browser AI represents the ultimate convergence of privacy, cost efficiency, and performance.
    `,
  },
  {
    id: "production-rag-vector-search-2026",
    title: "Beyond Basic RAG: Hybrid Search, GraphRAG, and Agentic Routing in Production",
    summary:
      "Why naive semantic vector search fails in production, and how modern enterprise systems combine pgvector HNSW indexing, BM25 sparse keyword matching, rerankers, and GraphRAG knowledge graphs.",
    href: "/blog/production-rag-vector-search-2026",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "August 6, 2026",
    readTime: "8 min read",
    author: {
      name: "Vashu Mandora",
      avatarUrl: "/new-photo.jpg",
    },
    tags: [
      { name: "AI/ML" },
      { name: "Vector Search" },
      { name: "Backend" },
      { name: "Engineering" },
    ],
    content: `
Simple Retrieval-Augmented Generation (RAG) demos—which split text into 500-token chunks, compute cosine similarity in a vector store, and stuff the top 3 matches into a prompt—inevitably fail in production environments.

In 2026, building a reliable enterprise retrieval engine requires **Multi-Stage Hybrid Search and Graph-Augmented Retrieval (GraphRAG)**.

## 1. The Failure Modes of Naive Vector Search

- **Keyword Blindness**: Cosine similarity frequently ignores specific domain keywords, part numbers, exact product codes, and proper nouns.
- **Context Fragmentation**: Chunking without awareness of document hierarchy breaks table structures and cross-paragraph reasoning.
- **Outdated Temporal Data**: Dense vector spaces struggle to differentiate between yesterday's policy update and a 2021 historical document without metadata filters.

## 2. The Multi-Stage Hybrid Retrieval Pipeline

Production search engines combine dense semantic vectors with sparse lexical indexing:

\`\`\`sql
-- Example: Hybrid Search combining pgvector HNSW with PostgreSQL Full-Text Search (BM25)
WITH semantic_search AS (
  SELECT id, 1 - (embedding <=> $1) AS cosine_score
  FROM document_chunks
  ORDER BY embedding <=> $1
  LIMIT 50
),
keyword_search AS (
  SELECT id, ts_rank_cd(text_search_vector, plainto_tsquery('english', $2)) AS bm25_score
  FROM document_chunks
  WHERE text_search_vector @@ plainto_tsquery('english', $2)
  LIMIT 50
)
-- Reciprocal Rank Fusion (RRF) to merge and normalize scores
SELECT
  COALESCE(s.id, k.id) AS chunk_id,
  (COALESCE(1.0 / (60 + ROW_NUMBER() OVER (ORDER BY s.cosine_score DESC)), 0.0) +
   COALESCE(1.0 / (60 + ROW_NUMBER() OVER (ORDER BY k.bm25_score DESC)), 0.0)) AS combined_rrf_score
FROM semantic_search s
FULL OUTER JOIN keyword_search k ON s.id = k.id
ORDER BY combined_rrf_score DESC
LIMIT 10;
\`\`\`

## 3. Cross-Encoder Rerankers & GraphRAG

After fetching candidate chunks via Hybrid Search:
- **Cross-Encoder Reranking (Cohere / BGE-Reranker)**: Re-scores top 30 chunks through a specialized attention matrix, boosting context precision by up to 35%.
- **GraphRAG**: Maps entity relationships (e.g., "Person A is Director of Project B which uses Tech C") into a knowledge graph, enabling LLMs to answer complex multi-hop queries that span disjointed documents.
    `,
  },
  {
    id: "fastapi-python-uv-modern-backend",
    title: "High-Throughput AI Microservices with FastAPI, Pydantic v2, and the uv Toolchain",
    summary:
      "Engineering ultra-fast Python backends for streaming generative models, async background task queues, sub-millisecond serialization with Pydantic Rust core, and instantaneous dependency resolution with `uv`.",
    href: "/blog/fastapi-python-uv-modern-backend",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "July 31, 2026",
    readTime: "7 min read",
    author: {
      name: "Vashu Mandora",
      avatarUrl: "/new-photo.jpg",
    },
    tags: [
      { name: "FastAPI" },
      { name: "Python" },
      { name: "Backend" },
      { name: "Engineering" },
    ],
    content: `
Python has undergone a high-performance renaissance. The introduction of Astral's **\`uv\`** package manager (written in Rust), **Pydantic v2**, and **FastAPI async streaming** has eliminated the historical pain points of slow environments, dependency hell, and sluggish serialization.

## 1. Lightning Fast Environments with \`uv\`

\`uv\` has replaced \`pip\`, \`poetry\`, \`pyenv\`, and \`virtualenv\` with a single binary that installs dependencies **10x to 100x faster**:

\`\`\`bash
# Create reproducible environment and lockfile in sub-second time
uv venv --python 3.12
uv add "fastapi[standard]" "pydantic>=2.7" "asyncpg" "redis"
uv run fastapi dev main.py
\`\`\`

## 2. Streaming Responses with Server-Sent Events (SSE)

When serving LLM completions, Time to First Token (TTFT) dictates user-perceived speed. FastAPI's native async generator streaming pipes token chunks directly to client frontends without buffer latency:

\`\`\`python
from fastapi import FastAPI
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
import asyncio

app = FastAPI(title="AI Inference Service")

class CompletionRequest(BaseModel):
    prompt: str
    temperature: float = 0.7

async def stream_generator(prompt: str):
    async for chunk in ai_inference_engine.stream_tokens(prompt):
        yield f"data: {chunk.json()}\\n\\n"
    yield "data: [DONE]\\n\\n"

@app.post("/v1/chat/completions/stream")
async def stream_completion(req: CompletionRequest):
    return StreamingResponse(
        stream_generator(req.prompt),
        media_type="text/event-stream"
    )
\`\`\`

## 3. Pydantic v2 Rust Core Serialization

Pydantic v2 moved validation logic to compiled Rust (\`pydantic-core\`), achieving up to 20x faster JSON parsing and serialization when handling large batch embedding inputs and structured AI responses.
    `,
  },
  {
    id: "advanced-gsap-smooth-ui-motion",
    title: "Building 60FPS Editorial Web Experiences with GSAP, ScrollTrigger & View Transitions",
    summary:
      "Techniques for crafting visceral micro-interactions, pinned spatial storytelling, GPU-accelerated transforms, and layout animations without layout thrashing or Frame Budget violations.",
    href: "/blog/advanced-gsap-smooth-ui-motion",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "July 25, 2026",
    readTime: "6 min read",
    author: {
      name: "Vashu Mandora",
      avatarUrl: "/new-photo.jpg",
    },
    tags: [
      { name: "Frontend" },
      { name: "Performance" },
      { name: "UI/UX" },
      { name: "Animation" },
    ],
    content: `
Motion in web design is no longer just decorative—it is a functional communication layer that guides visual hierarchy, confirms user intent, and creates an emotionally resonant product experience.

Achieving award-winning editorial motion that sustains **60 FPS** requires adhering to strict compositor rendering rules and utilizing **GSAP 3.12+** alongside the native **View Transitions API**.

## 1. The 16ms Frame Budget: Compositor-Only Properties

Browsers render changes in three steps: Layout -> Paint -> Composite. Animating properties like \`top\`, \`left\`, \`width\`, or \`margin\` triggers expensive CPU Layout recalculations that cause stuttering (jank).

**Rule**: Animate ONLY hardware-accelerated compositor properties:
- \`transform\` (\`translate3d\`, \`scale\`, \`rotate\`)
- \`opacity\`
- \`filter\` (with care and explicit dimensions)

\`\`\`typescript
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function usePinnedHeroAnimation(containerRef: React.RefObject<HTMLDivElement>) {
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=150%",
        scrub: 1,
        pin: true,
        anticipatePin: 1,
      }
    });

    tl.to(".hero-media-card", {
      scale: 1.2,
      borderRadius: "32px",
      ease: "power2.out",
    })
    .to(".hero-overlay-text", {
      opacity: 1,
      y: 0,
      stagger: 0.1,
    }, "-=0.5");
  }, { scope: containerRef });
}
\`\`\`

## 2. View Transitions API: Seamless Page Morphing

The native **View Transitions API** enables single-page app smoothness during multi-page navigations without heavy client-side router orchestration:

\`\`\`css
::view-transition-old(root),
::view-transition-new(root) {
  animation-duration: 0.35s;
  animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
}
\`\`\`

Combined with smooth scroll engines like Lenis, modern web applications feel as fluid and tactile as native desktop software.
    `,
  },
  {
    id: "supabase-postgres-edge-scale",
    title: "Postgres at the Edge: Row Level Security, pgvector, and Realtime Sync with Supabase",
    summary:
      "How modern full-stack developers leverage Supabase as an enterprise backend platform: declarative RLS policies, automated migrations, edge functions, and zero-latency real-time subscriptions.",
    href: "/blog/supabase-postgres-edge-scale",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "July 18, 2026",
    readTime: "7 min read",
    author: {
      name: "Vashu Mandora",
      avatarUrl: "/new-photo.jpg",
    },
    tags: [
      { name: "Supabase" },
      { name: "Backend" },
      { name: "Architecture" },
      { name: "Database" },
    ],
    content: `
PostgreSQL has emerged as the unchallenged database foundation of the modern web. Platforms like **Supabase** transform Postgres into an all-in-one backend offering authentication, vector embeddings, instant real-time synchronization, and Edge Functions.

## 1. Security at the Database Layer: Row Level Security (RLS)

In traditional web architectures, authorization checks were scattered across dozens of API controller endpoints, making authorization bypass vulnerabilities common.

With **Row Level Security (RLS)**, authorization logic is defined declaratively directly in the database engine:

\`\`\`sql
-- Enable RLS on the table
ALTER TABLE user_workspaces ENABLE ROW LEVEL SECURITY;

-- Declarative policy: Users can only read workspaces they belong to
CREATE POLICY "Users can access their own workspace"
ON user_workspaces
FOR ALL
USING (
  auth.uid() = owner_id OR
  EXISTS (
    SELECT 1 FROM workspace_members
    WHERE workspace_members.workspace_id = user_workspaces.id
    AND workspace_members.user_id = auth.uid()
  )
);
\`\`\`

Even if an API route forgets to validate session ownership, Postgres rejects unauthorized read/write queries at the lowest possible layer.

## 2. Integrated pgvector for Next-Gen AI Applications

Rather than managing separate vector database clusters, Supabase allows storing high-dimensional embeddings directly adjacent to relational metadata:

\`\`\`sql
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE document_embeddings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  document_id UUID REFERENCES documents(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  embedding vector(1536) -- OpenAI text-embedding-3 or Gemini embeddings
);

-- Create HNSW index for sub-millisecond approximate nearest neighbor lookup
CREATE INDEX ON document_embeddings 
USING hnsw (embedding vector_cosine_ops)
WITH (m = 16, ef_construction = 64);
\`\`\`

Unifying relational queries, user permissions, and vector similarity into a single Postgres instance simplifies system architecture dramatically.
    `,
  },
  {
    id: "react-native-new-architecture-expo",
    title: "React Native in 2026: Fabric Renderer, TurboModules, and Expo Router v4 at Scale",
    summary:
      "An in-depth breakdown of React Native's New Architecture running by default: synchronous C++ JSI bridges, zero-bridge native module bindings, and file-based universal routing across iOS and Android.",
    href: "/blog/react-native-new-architecture-expo",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "July 12, 2026",
    readTime: "8 min read",
    author: {
      name: "Vashu Mandora",
      avatarUrl: "/new-photo.jpg",
    },
    tags: [
      { name: "React Native" },
      { name: "Mobile" },
      { name: "Engineering" },
      { name: "Architecture" },
    ],
    content: `
React Native has entered a new era with the complete stabilization of its **New Architecture** (Fabric & TurboModules) enabled by default across all new Expo and bare React Native projects.

## 1. The Death of the Async JSON Bridge

In the legacy React Native architecture, all communications between JavaScript and native platform code (UIKit on iOS, Android Views on Android) passed through an asynchronous JSON bridge. Under rapid scrolling or high-frequency touch events, serialization bottlenecks caused dropped frames and visual white flashes.

The New Architecture replaces this with the **JavaScript Interface (JSI)**:
- **Direct C++ Memory Invocation**: JavaScript can directly hold references to C++ native host objects and invoke native methods synchronously.
- **Fabric UI Renderer**: Implements concurrent rendering, thread-safe layout computation via Yoga in C++, and instantaneous layout measurement without asynchronous round-trips.
- **TurboModules**: Loads native modules lazily on first access rather than initializing every native module on app launch, reducing cold startup times by up to 60%.

## 2. Universal Navigation with Expo Router v4

Expo Router brings file-based routing and universal deep linking to native mobile development:

\`\`\`tsx
// app/experience/[id].tsx
import { useLocalSearchParams, Stack } from "expo-router";
import { View, Text } from "react-native";

export default function ExperienceScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View className="flex-1 bg-neutral-950 p-6">
      <Stack.Screen 
        options={{
          title: "Experience Details",
          headerBackTitle: "Back",
          headerBlurEffect: "dark",
        }} 
      />
      <Text className="text-white text-2xl font-bold font-sans">
        Viewing Experience: {id}
      </Text>
    </View>
  );
}
\`\`\`

With native compile-time optimizations and universal components, writing cross-platform mobile apps feels as seamless as modern web development.
    `,
  },
  {
    id: "typescript-5-type-system-mastery",
    title: "Advanced TypeScript Patterns for Production-Grade Systems",
    summary:
      "Leveling up your TypeScript with template literal types, const type parameters, discriminated unions, branded types for domain modeling, and building type-safe API contracts end-to-end.",
    href: "/blog/typescript-5-type-system-mastery",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "July 5, 2026",
    readTime: "7 min read",
    author: {
      name: "Vashu Mandora",
      avatarUrl: "/new-photo.jpg",
    },
    tags: [
      { name: "TypeScript" },
      { name: "Frontend" },
      { name: "Engineering" },
      { name: "Architecture" },
    ],
    content: `
TypeScript is more than just adding types to JavaScript variables—when utilized effectively, its type system acts as an executable specification that mathematically prevents whole categories of runtime errors.

## 1. Branded Types (Nominal Typing in a Structural Type System)

TypeScript uses structural typing, meaning any two types with identical fields are assignable to each other. This creates subtle bugs where a \`UserId\` can be accidentally passed to a function expecting an \`OrderId\`.

**Branded types** enforce nominal distinction at compile time with zero runtime cost:

\`\`\`typescript
declare const __brand: unique symbol;
type Brand<T, TBrand extends string> = T & { readonly [__brand]: TBrand };

export type UserId = Brand<string, "UserId">;
export type OrderId = Brand<string, "OrderId">;

function cancelOrder(userId: UserId, orderId: OrderId) {
  // Safe: Types cannot be mixed up by accident
}

const rawUserId = "user_123" as UserId;
const rawOrderId = "order_999" as OrderId;

// cancelOrder(rawOrderId, rawUserId); 
// ❌ Error: Argument of type 'OrderId' is not assignable to parameter of type 'UserId'.
\`\`\`

## 2. Exhaustive Pattern Matching with Discriminated Unions

Using the \`never\` type guarantees that every possible state transition is handled when working with complex business logic:

\`\`\`typescript
type AsyncState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: Error };

function renderUI<T>(state: AsyncState<T>): string {
  switch (state.status) {
    case "idle": return "Ready";
    case "loading": return "Loading...";
    case "success": return \`Loaded: \${JSON.stringify(state.data)}\`;
    case "error": return \`Error: \${state.error.message}\`;
    default: {
      // Compile-time exhaustiveness check
      const _exhaustive: never = state;
      throw new Error(\`Unhandled state: \${_exhaustive}\`);
    }
  }
}
\`\`\`

Mastering these patterns ensures codebases remain robust, self-documenting, and effortless to refactor as systems scale.
    `,
  },
  {
    id: "realtime-voice-ai-webrtc",
    title: "Building Ultra-Low-Latency Voice AI with WebRTC & Multimodal Audio Models",
    summary:
      "Breaking down the transition from slow text-to-speech cascading pipelines (STT -> LLM -> TTS) to native audio-to-audio streaming with WebSockets, WebRTC, and sub-300ms conversational turn-taking.",
    href: "/blog/realtime-voice-ai-webrtc",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "June 28, 2026",
    readTime: "8 min read",
    author: {
      name: "Vashu Mandora",
      avatarUrl: "/new-photo.jpg",
    },
    tags: [
      { name: "AI & ML" },
      { name: "WebRTC" },
      { name: "Backend" },
      { name: "Engineering" },
    ],
    content: `
Natural human conversation occurs with average turn-taking gaps between **200ms and 350ms**. 

Legacy voice AI applications chained three separate models together:
1. **Speech-to-Text (STT)** (~400ms)
2. **Text Completion via LLM** (~600ms)
3. **Text-to-Speech (TTS)** (~500ms)

This cascading pipeline resulted in cumulative latencies exceeding 1.5 seconds—creating an awkward, robotic walkie-talkie experience.

## 1. Native Audio-to-Audio Multimodal Models

Modern models (e.g., Gemini 2.0 Flash Realtime, OpenAI Realtime API) process audio tokens directly in and directly out without intermediate transcription steps:

- **Inflection & Emotion Preservation**: The model hears pauses, breathing, laughter, and tone pitch, and responds with emotional nuance.
- **Full Duplex Streaming**: Bidirectional audio streaming over **WebSockets** or low-latency **WebRTC data channels**.
- **Instant Interruption Handling**: If the user begins speaking while the model is responding, client-side Voice Activity Detection (VAD) immediately cancels downstream audio synthesis and updates conversational state.

\`\`\`typescript
// Establishing real-time bidirectional WebRTC connection with voice agent
const peerConnection = new RTCPeerConnection({
  iceServers: [{ urls: "stun:stun.l.google.com:19302" }]
});

// Capture local microphone stream
const localStream = await navigator.mediaDevices.getUserMedia({ audio: true });
localStream.getTracks().forEach(track => peerConnection.addTrack(track, localStream));

// Handle incoming realtime synthetic voice stream
peerConnection.ontrack = (event) => {
  const remoteAudio = document.getElementById("agent-audio-sink") as HTMLAudioElement;
  remoteAudio.srcObject = event.streams[0];
  remoteAudio.play();
};
\`\`\`

Ultra-low-latency voice interfaces are transforming customer support, language tutoring, hands-free field operations, and human-computer collaboration.
    `,
  },
  {
    id: "llm-observability-evals-production",
    title: "LLM Observability & Eval-Driven Development: How to Test Non-Deterministic Systems",
    summary:
      "Moving beyond vibe checks: setting up automated regression test suites for prompts, semantic assertion testing, tracking token economics, and continuous tracing in production.",
    href: "/blog/llm-observability-evals-production",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "June 20, 2026",
    readTime: "7 min read",
    author: {
      name: "Vashu Mandora",
      avatarUrl: "/new-photo.jpg",
    },
    tags: [
      { name: "AI/ML" },
      { name: "Engineering" },
      { name: "Architecture" },
    ],
    content: `
One of the most dangerous anti-patterns in AI development is the **"Vibe Check"**—testing a new system prompt with three sample queries, concluding that it looks good, and pushing it straight to production.

In non-deterministic systems, a prompt adjustment that fixes one edge case frequently causes silent catastrophic regressions across 20% of other queries.

## 1. The Core Pillars of Eval-Driven Development (EDD)

1. **Golden Dataset Curation**: Maintain a versioned test suite of hundreds of representative user queries paired with expected constraints, facts, and forbidden failure modes.
2. **Deterministic Assertions**: Check output formats (valid JSON schema), length limits, regex compliance, and latency budgets.
3. **LLM-as-a-Judge Semantic Scoring**: Use a high-reasoning model (e.g., Claude 3.7 Sonnet / GPT-4o) with explicit scoring rubrics to grade faithfulness, helpfulness, and safety.

\`\`\`typescript
// Example: Semantic Assertion Evaluation Step
interface EvalResult {
  score: number; // 0.0 to 1.0
  passed: boolean;
  reasoning: string;
}

async function evaluateFaithfulness(context: string, response: string): Promise<EvalResult> {
  const judgePrompt = \`
    Evaluate whether the following Response is strictly supported by the provided Context.
    Context: \${context}
    Response: \${response}

    Return JSON: { "score": float, "passed": boolean, "reasoning": string }
  \`;

  return await judgeModel.generateStructured(judgePrompt, EvalSchema);
}
\`\`\`

## 2. Distributed Tracing with OpenTelemetry

Instrumenting LLM microservices with OpenTelemetry and tools like Langfuse or Arize enables tracking token consumption, generation latency (TTFT), model version drift, and user feedback in real time.
    `,
  },
  {
    id: "modern-css-anchor-positioning-container-queries",
    title: "Next-Gen CSS in 2026: Container Queries, Native Popover, and Anchor Positioning",
    summary:
      "Replacing fragile JavaScript positioning calculations and viewport-only media queries with CSS Container Queries, the native Popover API, CSS Anchor Positioning, and `@starting-style`.",
    href: "/blog/modern-css-anchor-positioning-container-queries",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "June 14, 2026",
    readTime: "6 min read",
    author: {
      name: "Vashu Mandora",
      avatarUrl: "/new-photo.jpg",
    },
    tags: [
      { name: "Frontend" },
      { name: "UI/UX" },
      { name: "Performance" },
    ],
    content: `
Web styling has evolved dramatically. Features that once required hundreds of kilobytes of JavaScript positioning libraries (like Popper.js or Floating UI) and complex resize observers are now native browser primitives.

## 1. CSS Anchor Positioning: Zero-JS Tooltips and Dropdowns

Anchor Positioning allows tethering any floating element directly to an anchor button on the page purely in CSS:

\`\`\`css
/* Define the anchor trigger */
.menu-trigger-btn {
  anchor-name: --nav-menu-btn;
}

/* Position the popover directly relative to the anchor */
.floating-dropdown-menu {
  position: absolute;
  position-anchor: --nav-menu-btn;
  top: anchor(bottom);
  right: anchor(right);
  margin-top: 8px;
}
\`\`\`

The browser automatically handles viewport collision detection, flip positioning, and scroll tracking with zero CPU JavaScript execution.

## 2. CSS Container Queries: True Component Modularization

Viewport media queries (\`@media (min-width: 768px)\`) tie component responsiveness to screen size rather than the space available in their parent layout container.

**Container Queries** make components genuinely modular:

\`\`\`css
/* Define container context */
.card-wrapper {
  container-type: inline-size;
}

/* Card adapts layout based on its own width */
@container (min-width: 480px) {
  .project-card {
    display: grid;
    grid-template-columns: 200px 1fr;
    gap: 1.5rem;
  }
}
\`\`\`

## 3. Native Smooth Dialog Animations with \`@starting-style\`

Animating elements as they open and close on the Top Layer (modals and popovers) is now seamless with \`@starting-style\` and \`transition-behavior: allow-discrete\`, eliminating the need for hacky JavaScript transition timeouts.
    `,
  },
];
