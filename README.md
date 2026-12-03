# ✨ IdeaMachine

**Turn creative ideas into YouTube-ready content with AI.**

IdeaMachine is an AI-powered content generation tool designed for musicians, filmmakers, and independent creators. It helps creators generate engaging YouTube titles, SEO-friendly descriptions, relevant hashtags, and keywords for their releases.

Whether you're releasing a new song or a short film, IdeaMachine helps you prepare your YouTube metadata in seconds.

## 🚀 Features

- **Multiple Content Types:** Generate content for songs and short films.
- **AI-Powered Titles:** Generate five catchy YouTube title suggestions.
- **SEO-Friendly Descriptions:** Create optimized video descriptions tailored to your content.
- **Hashtag Generation:** Generate relevant hashtags to improve content discoverability.
- **SEO Keywords:** Get keywords relevant to your release.
- **One-Click Copy:** Easily copy generated titles, descriptions, hashtags, and keywords.
- **Responsive Interface:** Clean, dark-themed interface built for creators.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Full-stack React framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Google Gemini API | AI-powered content generation |
| Zod | Input validation and response validation |
| Google GenAI SDK | Gemini API integration |

## 🏗️ Architecture

IdeaMachine uses Next.js API routes to handle AI requests securely.

```text
User
 |
 v
Next.js Frontend
 |
 | POST /api/generate
 v
API Route
 |
 v
Zod Input Validation
 |
 v
Gemini Service
 |
 v
Google Gemini API
 |
 v
JSON Response
 |
 v
Zod Response Validation
 |
 v
Frontend Results
```

The Gemini API key is stored as a server-side environment variable and is never exposed to the browser.

## 📁 Project Structure

```text
release-ai/
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── generate/
│   │   │       └── route.ts
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   │
│   ├── lib/
│   │   └── gemini.ts
│   │
│   └── types/
│       └── index.ts
│
├── public/
├── .env.example
├── package.json
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

- Node.js
- npm
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/Jain-Akshat02/release-ai.git

cd release-ai
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root.

```env
GEMINI_API_KEY=your_gemini_api_key
```

Get your API key from [Google AI Studio](https://aistudio.google.com/).

**Important:** Never commit your `.env` file or expose your API key publicly.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for production

```bash
npm run build
```

## 🔌 API Reference

### Generate Content

`POST /api/generate`

Generates YouTube metadata based on the user's creative input.

**Request Body:**

```json
{
  "contentType": "song",
  "topic": "An emotional indie song about heartbreak and moving on",
  "genre": "Indie",
  "mood": "Emotional"
}
```

**Successful Response:**

```json
{
  "success": true,
  "data": {
    "titles": [
      "Learning How to Let Go",
      "When Love Becomes a Memory"
    ],
    "description": "An emotional indie song about heartbreak...",
    "hashtags": [
      "#indiesong",
      "#heartbreakmusic"
    ],
    "keywords": [
      "emotional indie song",
      "heartbreak music"
    ]
  }
}
```

## 🔮 Future Improvements

As the application scales, the following improvements can be considered:

- **User Authentication:** Allow creators to maintain personalized accounts.
- **Generation History:** Store previous generations using a database.
- **Rate Limiting:** Prevent API abuse and control excessive AI usage.
- **Multiple AI Providers:** Support additional providers such as OpenAI and Anthropic.
- **Streaming Responses:** Display generated content progressively.
- **Export Functionality:** Export generated metadata as TXT or PDF.
- **Advanced SEO:** Improve keyword suggestions and metadata optimization.
- **Analytics Dashboard:** Provide insights into generation patterns and popular content categories.

## 🤝 Contributing

Contributions, suggestions, and feedback are welcome!

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

## 📄 License

This project is open-source. A license can be added when the repository's distribution terms are finalized.

---

**Built with ❤️ for independent creators.**
