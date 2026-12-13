# Deploy Santa's Workshop

1. Create a Gemini API key in Google AI Studio and put `GEMINI_API_KEY=...` in `.env.local` for local development.
2. Run `npm install`, `npm test`, and `npm run build`, then `npm run dev`.
3. Push this folder to a GitHub repository and import it into Vercel as a Next.js project.
4. Add `GEMINI_API_KEY` in Vercel project environment variables. `GEMINI_MODEL` is optional and defaults to `gemini-2.5-flash`.
5. Deploy and use a fictional recipient to verify five gifts, three independent evaluations, three rebuttals, and Santa's verdict on desktop and mobile.

No AI response is simulated. If the key is absent or the provider fails, the app presents an error and a retry path.

## Three minute demo

- 0:00–0:20: Introduce the gift finding challenge and the three elves.
- 0:20–0:50: Enter Alex, best friend, young adult, gaming/music/technology, INR 2,000.
- 0:50–1:20: Show five personalized suggestions and estimated prices.
- 1:20–2:10: Compare Pip, Mallow, and Tinsel's scores and contextual rebuttals.
- 2:10–2:45: Reveal Santa's choice, reasons, and rejected alternatives.
- 2:45–3:00: Explain the separate AI calls and server validation.

Submission still needs team names, public repository and deployment links, screenshot, and a recorded demo.
