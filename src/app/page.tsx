"use client";

import { useState } from "react";

interface GeneratedContent {
  titles: string[];
  description: string;
  hashtags: string[];
  keywords: string[];
}

export default function Home() {
  const [contentType, setContentType] = useState<"song" | "film">("song");
  const [topic, setTopic] = useState("");
  const [genre, setGenre] = useState("");
  const [mood, setMood] = useState("");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GeneratedContent | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  const handleGenerate = async () => {
    try {
      setLoading(true);
      setError("");
      setResult(null);

      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contentType,
          topic,
          genre,
          mood,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setResult(data.data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to generate content",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (text: string, section: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(section);

      setTimeout(() => {
        setCopied("");
      }, 2000);
    } catch {
      setError("Unable to copy content to clipboard.");
    }
  };

  return (
    <main className="min-h-screen bg-[#09090f] text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between border-b border-white/10 px-8 py-5">
        <h1 className="text-2xl font-bold tracking-tight">
          Idea<span className="text-purple-500">Machine</span>
        </h1>

        <span className="text-sm text-gray-400">
          AI-powered content generator
        </span>
      </nav>

      <section className="mx-auto max-w-3xl px-6 py-20">
        {/* Hero */}
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-purple-400">
            Create something amazing
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Turn your ideas into
            <br />
            <span className="text-purple-400">releases.</span>
          </h2>

          <p className="mt-5 text-gray-400">
            Generate catchy YouTube titles, descriptions and hashtags
            for your next creative project.
          </p>
        </div>

        {/* Input Form */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl md:p-8">
          <label className="mb-3 block text-sm font-medium text-gray-300">
            What are you creating?
          </label>

          <div className="mb-7 grid grid-cols-2 gap-3">
            <button
              onClick={() => setContentType("song")}
              className={`rounded-xl border p-4 transition ${
                contentType === "song"
                  ? "border-purple-500 bg-purple-500/10 text-purple-300"
                  : "border-white/10 text-gray-400 hover:bg-white/5"
              }`}
            >
              🎵 Song
            </button>

            <button
              onClick={() => setContentType("film")}
              className={`rounded-xl border p-4 transition ${
                contentType === "film"
                  ? "border-purple-500 bg-purple-500/10 text-purple-300"
                  : "border-white/10 text-gray-400 hover:bg-white/5"
              }`}
            >
              🎬 Short Film
            </button>
          </div>

          <div className="mb-6">
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Describe your {contentType}
            </label>

            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder={
                contentType === "song"
                  ? "A romantic indie song about two people falling in love..."
                  : "A psychological thriller about a person trapped in a time loop..."
              }
              rows={4}
              className="w-full resize-none rounded-xl border border-white/10 bg-black/30 p-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-500"
            />
          </div>

          <div className="mb-8 grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Genre
              </label>

              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#15151f] p-3 text-sm text-white outline-none focus:border-purple-500"
              >
                <option value="">Select genre</option>
                <option value="Pop">Pop</option>
                <option value="Indie">Indie</option>
                <option value="Hip Hop">Hip Hop</option>
                <option value="Romance">Romance</option>
                <option value="Thriller">Thriller</option>
                <option value="Comedy">Comedy</option>
                <option value="Horror">Horror</option>
                <option value="Drama">Drama</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Mood
              </label>

              <select
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#15151f] p-3 text-sm text-white outline-none focus:border-purple-500"
              >
                <option value="">Select mood</option>
                <option value="Emotional">Emotional</option>
                <option value="Energetic">Energetic</option>
                <option value="Romantic">Romantic</option>
                <option value="Dark">Dark</option>
                <option value="Mysterious">Mysterious</option>
                <option value="Funny">Funny</option>
                <option value="Inspirational">Inspirational</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={!topic.trim() || loading}
            className="w-full rounded-xl bg-purple-600 py-4 font-semibold transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? "Generating..." : "✨ Generate Ideas"}
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        {/* Generated Results */}
        {result && (
          <div className="mt-10 space-y-6">
            <div className="mb-6">
              <p className="text-sm font-medium uppercase tracking-widest text-purple-400">
                Your AI-generated content
              </p>

              <h3 className="mt-2 text-2xl font-bold">
                Ready for release.
              </h3>
            </div>

            {/* Titles */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-xl font-semibold">
                  YouTube Titles
                </h3>

                <button
                  onClick={() =>
                    handleCopy(result.titles.join("\n"), "titles")
                  }
                  className="text-sm text-purple-400 hover:text-purple-300"
                >
                  {copied === "titles" ? "Copied!" : "Copy all"}
                </button>
              </div>

              <div className="space-y-3">
                {result.titles.map((title, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-3 rounded-lg bg-white/5 p-4"
                  >
                    <span className="text-sm text-gray-300">
                      <span className="mr-3 text-purple-400">
                        {index + 1}.
                      </span>
                      {title}
                    </span>

                    <button
                      onClick={() => handleCopy(title, `title-${index}`)}
                      className="shrink-0 text-xs text-gray-500 hover:text-white"
                    >
                      {copied === `title-${index}` ? "Copied!" : "Copy"}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-semibold">
                  Description
                </h3>

                <button
                  onClick={() =>
                    handleCopy(result.description, "description")
                  }
                  className="text-sm text-purple-400 hover:text-purple-300"
                >
                  {copied === "description" ? "Copied!" : "Copy"}
                </button>
              </div>

              <p className="whitespace-pre-line text-sm leading-7 text-gray-400">
                {result.description}
              </p>
            </div>

            {/* Hashtags */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-semibold">
                  Hashtags
                </h3>

                <button
                  onClick={() =>
                    handleCopy(result.hashtags.join(" "), "hashtags")
                  }
                  className="text-sm text-purple-400 hover:text-purple-300"
                >
                  {copied === "hashtags" ? "Copied!" : "Copy all"}
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {result.hashtags.map((tag, index) => (
                  <span
                    key={index}
                    className="rounded-lg bg-purple-500/10 px-3 py-2 text-sm text-purple-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Keywords */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-semibold">
                  SEO Keywords
                </h3>

                <button
                  onClick={() =>
                    handleCopy(result.keywords.join(", "), "keywords")
                  }
                  className="text-sm text-purple-400 hover:text-purple-300"
                >
                  {copied === "keywords" ? "Copied!" : "Copy all"}
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {result.keywords.map((keyword, index) => (
                  <span
                    key={index}
                    className="rounded-lg bg-white/5 px-3 py-2 text-sm text-gray-300"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        <p className="mt-8 text-center text-xs text-gray-600">
          Powered by AI · Built for creators
        </p>
      </section>
    </main>
  );
}