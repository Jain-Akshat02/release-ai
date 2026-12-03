"use client";

import { useState } from "react";

export default function Home() {
  const [contentType, setContentType] = useState<"song" | "film">("song");
  const [topic, setTopic] = useState("");
  const [genre, setGenre] = useState("");
  const [mood, setMood] = useState("");

  const handleGenerate = () => {
    console.log({
      contentType,
      topic,
      genre,
      mood,
    });
  };

  return (
    <main className="min-h-screen bg-[#09090f] text-white">
      <nav className="flex items-center justify-between border-b border-white/10 px-8 py-5">
        <h1 className="text-2xl font-bold tracking-tight">
          Idea<span className="text-purple-500">Machine</span>
        </h1>

        <span className="text-sm text-gray-400">
          AI-powered content generator
        </span>
      </nav>

      <section className="mx-auto max-w-3xl px-6 py-20">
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
            disabled={!topic.trim()}
            className="w-full rounded-xl bg-purple-600 py-4 font-semibold transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ✨ Generate Ideas
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-gray-600">
          Powered by AI · Built for creators
        </p>
      </section>
    </main>
  );
}