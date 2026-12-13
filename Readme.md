# Santa's Workshop

**Three elves. Three opinions. One perfect gift.**

Built for the **AI Sprouts Winter Hackathon 2026** (*Santa's Workshop Gift Finder* challenge), Santa's Workshop is a multi-agent AI web application where three distinct elves evaluate gift ideas, debate each other, and let Santa deliver the final verdict.

---

## How It Works

1. **Recipient Profile:** Enter who you are shopping for (name/nickname, relationship, age group, interests, dislikes, notes, currency, and maximum budget).
2. **Gift Generation:** A Gift Generator agent researches and proposes **5 distinct gift candidates** with estimated prices strictly within budget.
3. **Independent Elf Evaluations:** Three elves—each with an independent prompt and evaluation criteria—score all 5 gifts concurrently:
   - **Pip (Practical Elf):** Focuses on usefulness, durability, and price-to-value ratio.
   - **Mallow (Sentimental Elf):** Focuses on emotional meaning, personal connection, and thoughtfulness.
   - **Tinsel (Chaotic Elf):** Focuses on originality, surprise, and creative fit within budget.
4. **Contextual Rebuttals:** Each elf reviews the other elves' picks and writes a direct rebuttal defending their stance or challenging a rival pick.
5. **Santa's Verdict:** Santa weighs all 5 candidates, the three evaluations, and the rebuttals to select the winning gift, explain why it won, highlight the strongest elf argument, and note why alternatives were passed over.

---

## Multi-Agent Architecture & Validation

Instead of simulating four characters in a single prompt, the server orchestrates **separate Gemini API calls** (`gemini-2.5-flash` by default) in [`src/lib/ai.ts`](src/lib/ai.ts):

- **Strict Schema Validation:** Every request and AI response is validated with **Zod** ([`src/lib/schema.ts`](src/lib/schema.ts)).
- **Budget & Candidate Integrity:** Server-side checks enforce that all generated prices are positive numbers within the user's budget, currencies match the session, candidate IDs are unique (`gift_01`–`gift_05`), and Santa can only select from the validated candidates.
- **Resilience & Security:** API keys stay server-side in [`src/app/api/workshop/route.ts`](src/app/api/workshop/route.ts) with request size limits, per-IP throttling, timeouts, and bounded retries for malformed model output.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **AI:** Google Gemini API (`gemini-2.5-flash`, configurable via `GEMINI_MODEL`)
- **Validation & Testing:** Zod, Vitest
- **Icons & Styling:** Lucide React, CSS animations with `prefers-reduced-motion` support

---

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and add your Google AI Studio key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   GEMINI_MODEL=gemini-2.5-flash
   ```

3. **Run tests and build:**
   ```bash
   npm test
   npm run build
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```text
src/
├── app/
│   ├── api/workshop/route.ts   # Throttled POST endpoint running the workshop pipeline
│   ├── page.tsx                # Landing, form, gift cards, elf debate, and Santa verdict UI
│   ├── santa-sleigh.tsx        # Animated SVG sleigh illustration
│   └── *.css                   # Theme, debate, sleigh, and motion styles
└── lib/
    ├── ai.ts                   # Multi-agent Gemini orchestration (generator, elves, rebuttals, Santa)
    ├── schema.ts               # Zod schemas and budget/candidate validation
    └── schema.test.ts          # Validation unit tests
```
