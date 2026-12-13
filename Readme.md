# 🎅 SANTA'S WORKSHOP
## The AI Gift-Finding Experience Where Three Elves Argue and Santa Decides

**Hackathon:** AI Sprouts Winter Hackathon 2026  
**Challenge:** Santa's Workshop Gift Finder  
**Platform:** Devpost  
**Category:** AI / Machine Learning / Web  
**Project Type:** AI-powered multi-agent consumer web application

**Tagline:** Three elves. Three opinions. One perfect gift.

---

# 1. CODEX: READ THIS BEFORE DOING ANYTHING

You are the lead software architect, full-stack engineer, AI engineer, UI/UX designer, and technical problem-solver responsible for building this project.

You are building a competitive hackathon submission, not a tutorial project, basic chatbot, or static website.

You must understand:

- Which hackathon we are participating in.
- What the challenge specifically requires.
- What the judges will evaluate.
- How the application should work.
- How the AI architecture should operate.
- What makes the product different.
- How to implement and test it.
- How to prepare a compelling demonstration.
- What features must be completed before submission.

You have permission to make sensible technical decisions independently.

However:

1. Do not change the core product concept.
2. Do not omit any mandatory hackathon requirement.
3. Do not replace real AI functionality with hardcoded responses.
4. Do not create fake AI agents that simply display predetermined dialogue.
5. Do not sacrifice functionality for visual effects.
6. Do not claim that unimplemented functionality works.
7. Do not stop after building the frontend.
8. Do not wait for approval for every minor technical decision.
9. Explain important architectural decisions.
10. Test the application continuously.

Work independently and aim for a complete, polished, competition-ready product.

---

# 2. HACKATHON CONTEXT

We are participating in the AI Sprouts Winter Hackathon.

Official page:
https://ai-sprouts-winter-hackathon.devpost.com/

Official rules:
https://ai-sprouts-winter-hackathon.devpost.com/rules

Official dates:
https://ai-sprouts-winter-hackathon.devpost.com/details/dates

## Eligibility and format

- Online hackathon.
- Student participation.
- Ages 13+.
- International participation subject to the listed country restrictions.
- AI, machine learning and web development.
- Beginner-friendly competition.

## Submission deadline

December 14, 2026, at 6:30 AM IST according to the Devpost schedule.

Do not hardcode this date into the application.

## Prize breakdown

According to the hackathon listing:

- First place: $50.
- Second place: $30.
- Third place: $20.
- Total listed cash prizes: $100.

Our objective is to compete for first place.

We cannot guarantee a prize. Our job is to maximize the quality of the submission against the published criteria.

---

# 3. OFFICIAL CHALLENGE

The challenge is to build:

**Santa's Workshop Gift Finder**

A Christmas-themed web application that turns a recipient's interests and budget into AI-generated gift ideas.

Three AI elves must evaluate and debate the suggestions:

1. Practical Elf.
2. Sentimental Elf.
3. Chaotic Elf.

Santa must consider their arguments, select the best gift, and explain his decision.

## Mandatory requirements

The final application MUST:

- Accept a recipient's interests.
- Accept a budget.
- Generate suitable AI gift recommendations.
- Display the Practical Elf debating the options.
- Display the Sentimental Elf debating the options.
- Display the Chaotic Elf debating the options.
- Show Santa's final gift selection.
- Provide a short reason for Santa's choice.

These are non-negotiable.

A beautiful website that fails to demonstrate these features is not a successful submission.

---

# 4. PRODUCT VISION

We are creating a digital Christmas gift workshop.

The application should make the process of finding gifts entertaining.

Typical gift recommendation websites return a list of products.

Santa's Workshop transforms the process into a story:

- The user becomes someone asking Santa for help.
- The gift generator acts as Santa's research assistant.
- Three elves become independent advisors.
- The elves disagree and defend their choices.
- Santa acts as the final decision-maker.
- The user receives a personalized verdict.

The experience must feel like a real interactive Christmas product.

## Core product philosophy

**Utility + Entertainment + Meaningful AI**

Every major feature must contribute to at least one of these three things.

Do not introduce features just because they look technically impressive.

---

# 5. HOW THE APPLICATION MUST WORK

The complete user journey:

### Step 1: Welcome

The user opens Santa's Workshop.

They see a premium Christmas-themed landing page.

Main headline:

"Find the Perfect Gift. Let the Elves Decide."

Supporting text:

"Tell Santa who you're shopping for. Three elves will debate the possibilities, and Santa will choose the perfect gift."

Primary CTA:

"Start Finding Gifts"

### Step 2: Recipient information

Collect:

Required:
- Recipient name or nickname.
- Relationship to the user.
- Age group.
- Interests.
- Maximum budget.
- Currency.

Optional:
- Personality.
- Hobbies.
- Favorite colors.
- Existing possessions.
- Preferred gift categories.
- Things the recipient dislikes.
- Additional notes.

Make the form easy to complete.

Do not request unnecessary sensitive information.

### Step 3: AI gift generation

Generate approximately five distinct gift candidates.

The suggestions must be based on the recipient's profile.

Each candidate must include:

- Unique ID.
- Gift name.
- Category.
- Estimated price.
- Currency.
- Description.
- Reason it suits the recipient.
- Relevant interests.
- Advantages.
- Possible disadvantages.

The AI must respect the user's budget.

Use realistic, clearly labeled estimated prices. Do not claim to have verified actual product prices or availability without a real external data source.

Reject duplicate or irrelevant suggestions.

### Step 4: Three elves evaluate the gifts

Each elf receives the same recipient information and candidate list.

Each elf must have a separate system prompt and independent evaluation.

### Step 5: Elf debate

Display their opinions and disagreements.

The debate must reference specific gift candidates.

The elves should challenge each other rather than merely repeat their initial recommendations.

### Step 6: Santa's decision

Santa receives the original recipient information, gift candidates, elf evaluations, and debate.

He chooses one candidate and explains the reasoning.

### Step 7: Final result

Display a memorable Santa verdict with:

- Winning gift.
- Estimated price.
- Reason for selection.
- Recipient suitability.
- Why the alternatives were not selected.
- Best elf argument.
- Christmas-themed closing message.

Allow the user to start another session.

---

# 6. MULTI-AGENT AI ARCHITECTURE

This is our most important technical differentiator.

Do not implement one LLM call that generates all characters' dialogue.

We need meaningful separation of responsibilities.

## Agent 1: Gift Generator

Role: Research and recommendation.

Responsibilities:
- Understand recipient preferences.
- Analyze budget.
- Generate distinct gift candidates.
- Explain relevance.
- Identify potential drawbacks.
- Return structured data.

The output becomes the shared information used by all three elves.

## Agent 2: Practical Elf

Personality:

Logical, responsible, slightly serious, organized, and value-conscious.

Evaluation priorities:

- Usefulness.
- Price-to-value ratio.
- Durability.
- Everyday relevance.
- Budget efficiency.

Behavior:

The Practical Elf should question unnecessary spending and defend gifts that offer lasting value.

Example:

"Why spend the entire budget on something they'll use once? Let's find something they'll actually appreciate every day!"

It should not automatically select the cheapest gift.

## Agent 3: Sentimental Elf

Personality:

Emotional, caring, thoughtful, warm, and expressive.

Evaluation priorities:

- Emotional relevance.
- Personal meaning.
- Connection to interests.
- Memorable experiences.
- Thoughtfulness.

Behavior:

The Sentimental Elf should defend gifts that demonstrate understanding of the recipient.

Example:

"A gift isn't just about what it does. It's about how it makes someone feel!"

It should not automatically choose the most expensive or emotional-sounding item.

## Agent 4: Chaotic Elf

Personality:

Unpredictable, funny, energetic, creative, and mischievous.

Evaluation priorities:

- Originality.
- Surprise.
- Entertainment.
- Unusual ideas.
- Creative relevance.

Behavior:

The Chaotic Elf introduces unexpected but genuinely suitable gifts.

Example:

"Forget another boring coffee mug! Let's find something they would never think to buy themselves!"

Creativity must not mean irrelevant suggestions.

## Agent 5: Santa Decision Agent

Personality:

Wise, cheerful, decisive, fair, and slightly humorous.

Responsibilities:

- Evaluate all candidates.
- Review the three elf arguments.
- Identify strengths and weaknesses.
- Resolve disagreements.
- Select one gift.
- Explain the decision.

Santa must select an existing candidate.

He must not invent an entirely new recommendation during the final decision.

---

# 7. HOW TO MAKE THE AI DEBATE GENUINE

This is critical.

Three different names and three different response styles are not sufficient.

The agents must have different evaluation criteria and produce different reasoning.

Implement the following pipeline:

1. Gift Generator generates five candidates.
2. Practical Elf independently evaluates all five.
3. Sentimental Elf independently evaluates all five.
4. Chaotic Elf independently evaluates all five.
5. The three evaluations can run concurrently.
6. An orchestrator prepares a shared summary of their positions.
7. Each elf receives the other elves' arguments and produces a contextual rebuttal.
8. Santa receives all evaluations and rebuttals.
9. Santa makes the final selection.

Use actual LLM requests for each role.

The elves must be able to:

- Support a gift.
- Criticize a gift.
- Disagree with another elf.
- Change or defend their position when challenged.
- Reference the actual candidate data.

Do not force artificial disagreement if all three agree. However, encourage meaningful differences in their reasoning.

A debate should feel like three distinct characters having a conversation.

## Structured AI output

Use validated JSON responses.

Example:

```json
{
  "elf": "practical",
  "preferredGiftId": "gift_02",
  "overallOpinion": "Gift 2 offers the strongest value.",
  "evaluations": [
    {
      "giftId": "gift_01",
      "score": 7,
      "reason": "Useful but slightly expensive."
    },
    {
      "giftId": "gift_02",
      "score": 9,
      "reason": "Excellent everyday usefulness."
    }
  ],
  "argument": "Gift 2 is the smartest choice.",
  "rebuttal": "The sentimental value of Gift 1 does not justify its price."
}
```

Validate every response against a schema.

Never trust arbitrary LLM output.

Do not allow a model response to change the actual candidate prices or budget.

---

# 8. SANTA'S DECISION ENGINE

Santa must make a reasoned decision.

Use a combination of structured agent evaluations and deterministic validation.

Suggested internal evaluation dimensions:

| Dimension | Weight |
|---|---:|
| Recipient suitability | 30% |
| Budget and value | 25% |
| Personal relevance | 20% |
| Practical usefulness | 15% |
| Creativity and surprise | 10% |

These are our internal product decision weights, not official hackathon judging weights.

The LLM may provide contextual judgments, while application code enforces budget and candidate validity.

Santa's final output should contain:

```json
{
  "winnerGiftId": "gift_02",
  "winnerName": "Personalized Gift",
  "estimatedPrice": 1200,
  "currency": "INR",
  "reason": "It combines usefulness with the recipient's interests.",
  "strongestElf": "sentimental",
  "alternativeReasons": [
    {
      "giftId": "gift_01",
      "reason": "Good option, but less relevant."
    }
  ],
  "finalMessage": "Ho ho ho! We found your perfect gift!"
}
```

The final selection must pass server-side validation:

- Candidate ID exists.
- Price is within the original budget.
- Currency matches the session.
- The candidate has not been modified.
- All required fields exist.

If Santa selects an invalid candidate, retry or safely reject the result.

---

# 9. JUDGING CRITERIA AND WINNING STRATEGY

The official Devpost rules publish four criteria.

## A. Working App — 40%

This is the most important criterion.

Judges should be able to use the application without needing an explanation from us.

To maximize this score:

- Complete user flow.
- Real AI recommendations.
- Functional elf evaluations.
- Functional rebuttals.
- Valid Santa decision.
- Budget validation.
- Responsive interface.
- No broken buttons.
- Proper loading states.
- Graceful API error handling.
- Live deployed application.

Do not submit a static prototype.

## B. Use of AI — 25%

AI must be essential to the application.

To maximize this score:

- Distinct agent instructions.
- Different reasoning frameworks.
- Structured candidate evaluation.
- Contextual debate.
- Santa's synthesis and decision.
- Dynamic responses to user inputs.
- Proper handling of AI output.

Do not simply call an LLM once and display its output under four different names.

## C. Creativity and Elf Personalities — 20%

The three elves should feel memorable.

To maximize this score:

- Unique personalities.
- Distinct vocabulary and tone.
- Different decision priorities.
- Actual disagreement.
- Funny but relevant arguments.
- Visually distinct characters.
- An entertaining Santa reveal.

Make the experience enjoyable without compromising usefulness.

## D. Demo — 15%

Our demo must prove the product works.

To maximize this score:

- Show a real user input.
- Generate actual recommendations.
- Show the three elves' opinions.
- Demonstrate disagreement.
- Reveal Santa's decision.
- Explain the technical challenge we solved.
- Keep the demonstration within three minutes.

## Winning principle

We should optimize for the published weights, not our personal preferences.

Priority order:

1. Reliable functionality.
2. Meaningful AI.
3. Memorable character interactions.
4. Polished visual presentation.
5. Compelling demo.

A beautiful landing page cannot compensate for a broken AI pipeline.

---

# 10. UI/UX DESIGN DIRECTION

The product must look like a polished consumer application.

Avoid generic SaaS dashboards.

Avoid the appearance of a default AI chatbot.

## Visual identity

Theme:

Premium Christmas workshop.

Color direction:

- Deep evergreen.
- Warm Christmas red.
- Champagne gold.
- Snow white.
- Cream.
- Subtle dark backgrounds where appropriate.

Design qualities:

- Beautiful typography.
- Carefully designed spacing.
- Rounded cards.
- Elegant shadows.
- Soft gradients.
- Subtle transitions.
- Consistent icons.
- High-quality illustrations.
- Responsive layouts.

Avoid excessive emojis as substitutes for actual character illustrations.

Use consistent original or appropriately licensed assets.

Credit external assets and code where required.

## Screen 1: Landing page

Hero heading:

"Find the Perfect Gift. Let the Elves Decide."

Subheading:

"Tell us who you're shopping for. Three elves will debate the possibilities, and Santa will deliver the final verdict."

Include:
- Logo.
- Hero illustration.
- Primary CTA.
- Three elf introductions.
- How it works.
- Footer.

## Screen 2: Recipient form

Use an intuitive multi-section form.

Do not overwhelm users with too many fields.

Show clear budget and currency controls.

## Screen 3: Gift results

Present five beautiful gift cards.

Make the estimated price easy to see.

Clearly explain why each gift is relevant.

## Screen 4: Elf debate

This is a signature screen.

Give each elf a distinct visual identity.

Suggested:

- Practical Elf: green, organized, analytical.
- Sentimental Elf: rose/red, warm, emotional.
- Chaotic Elf: orange/purple, playful, unpredictable.

Show their opinions, preferred gifts, scores, and rebuttals.

Make the conversation easy to follow.

## Screen 5: Santa's verdict

This is the emotional climax.

Show Santa making the final choice.

Highlight the selected gift.

Display the reason and strongest argument.

Use a tasteful celebration animation.

Provide a restart button.

---

# 11. TECHNICAL STACK

Preferred stack:

| Layer | Technology |
|---|---|
| Framework | Next.js |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI | shadcn/ui where useful |
| AI | Gemini or another suitable LLM provider |
| API | Next.js Route Handlers |
| Validation | Zod |
| Icons | Lucide |
| Animation | Framer Motion or CSS |
| Deployment | Vercel |
| Repository | GitHub |

You may adjust the stack if there is a clear technical reason.

Avoid adding unnecessary dependencies.

## AI provider requirements

Inspect the available environment variables and existing project configuration first.

Choose a suitable model that supports structured output and the required reasoning.

Keep the provider isolated behind an adapter so the application can be changed to another supported provider without rewriting the entire application.

Do not assume that an API key exists.

If it is missing:

- Build the integration.
- Create `.env.example`.
- Document the required configuration.
- Tell the user exactly what key is needed.
- Never invent credentials.

## Security

- API keys stay on the server.
- Never expose secrets in frontend bundles.
- Validate user inputs.
- Validate AI output.
- Protect API routes from abuse.
- Add reasonable timeouts.
- Avoid logging sensitive user information.
- Do not put real recipient private information into AI prompts.
- Never commit `.env.local`.

---

# 12. SUGGESTED CODE ORGANIZATION

```text
santas-workshop/
│
├── public/
│   ├── images/
│   ├── characters/
│   ├── backgrounds/
│   └── icons/
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── generate-gifts/
│   │   │   ├── evaluate-gifts/
│   │   │   ├── elf-debate/
│   │   │   └── santa-decision/
│   │   │
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── landing/
│   │   ├── recipient-form/
│   │   ├── gift-cards/
│   │   ├── elf-cards/
│   │   ├── debate/
│   │   ├── santa-verdict/
│   │   └── shared/
│   │
│   ├── lib/
│   │   ├── ai/
│   │   │   ├── provider.ts
│   │   │   ├── gift-generator.ts
│   │   │   ├── elf-agents.ts
│   │   │   ├── debate-orchestrator.ts
│   │   │   └── santa-agent.ts
│   │   │
│   │   ├── prompts/
│   │   ├── schemas/
│   │   ├── validation/
│   │   └── utils/
│   │
│   └── types/
│
├── .env.example
├── .gitignore
├── README.md
└── package.json
```

This is a suggested architecture. Keep it clean, but do not create files merely to match this tree.

---

# 13. ERROR HANDLING AND EDGE CASES

The application must handle:

- Empty interests.
- Invalid budget.
- Unsupported currency.
- API timeout.
- Model provider failure.
- Invalid JSON.
- Duplicate gift candidates.
- Prices above budget.
- Missing AI response fields.
- Invalid Santa candidate selection.
- Repeated requests.
- Mobile viewport issues.

Do not silently display fake results when AI fails.

If a failure occurs, explain the problem and provide a retry action.

If you implement an optional demonstration fixture, label it clearly as sample data. Never represent it as a live AI response.

---

# 14. IMPLEMENTATION ROADMAP

Work in the following order.

## Phase 1: Repository and planning

- Inspect the repository.
- Check existing code.
- Identify the available runtime.
- Prepare architecture.
- Identify dependencies.
- Create implementation checklist.

Do not overwrite existing work without understanding it.

## Phase 2: Working frontend

Build:
- Landing page.
- Recipient form.
- Gift results.
- Elf debate layout.
- Santa verdict.

Use temporary development fixtures only to establish the UI, clearly separated from production AI logic.

## Phase 3: Real AI integration

Implement:
- AI provider adapter.
- Gift generation.
- Structured schemas.
- Three independent elf evaluations.
- Rebuttal generation.
- Santa decision.
- Server-side validation.

## Phase 4: End-to-end integration

Connect all screens and backend functionality.

A single user action should move through the complete pipeline.

Preserve session state while the user moves between screens.

## Phase 5: Design refinement

- Improve typography.
- Improve responsive behavior.
- Add illustrations.
- Add subtle animations.
- Improve empty states.
- Improve error states.
- Improve loading experiences.

## Phase 6: Testing

Run:
- TypeScript checks.
- Linting.
- Production build.
- API tests.
- Schema validation tests.
- End-to-end flow tests.

Test at least five different recipient profiles and budgets.

## Phase 7: Deployment

- Configure environment variables.
- Deploy.
- Test the production application.
- Verify API connectivity.
- Verify mobile and desktop layouts.
- Confirm the public URL works.

## Phase 8: Hackathon submission

Prepare:
- Project name.
- Short description.
- Full project description.
- Team information.
- GitHub repository.
- Live application.
- Screenshots.
- AI usage explanation.
- One thing learned about AI.
- Demo script.

Do not declare completion before the production application works.

---

# 15. TESTING SCENARIOS

Use fictional recipients.

| Recipient | Interests | Budget |
|---|---|---:|
| Younger sibling | Gaming, technology | ₹2,000 |
| Mother | Gardening, cooking | ₹1,500 |
| Best friend | Music, photography | ₹3,000 |
| Partner | Books, travel | ₹5,000 |
| Colleague | Coffee, productivity | ₹1,000 |

For each test, verify:

- Suggestions are relevant.
- Candidates are different.
- Estimated prices respect budget.
- Each elf has a distinct position.
- Debate references actual candidates.
- Rebuttals reference previous arguments.
- Santa selects an existing candidate.
- Santa's explanation makes sense.
- The UI remains responsive.

Also test an extremely small budget and a recipient with unusual interests.

---

# 16. DEMO STRATEGY

The official challenge describes a three-minute demo followed by one minute of questions.

Our demo must be short, visual, and convincing.

## Demo script

### 0:00–0:20 — Introduction

"Finding a thoughtful gift is harder than it looks. Most recommendation tools simply return a list. We built Santa's Workshop, where three AI elves debate the gifts before Santa makes the final decision."

### 0:20–0:50 — User input

Enter a fictional recipient:

- Name: Alex.
- Relationship: Best friend.
- Age group: Young adult.
- Interests: Gaming, music, technology.
- Budget: ₹2,000.

Click the generate button.

### 0:50–1:20 — Gift candidates

Show the AI-generated gift suggestions.

Briefly explain how the recipient profile and budget affect the recommendations.

### 1:20–2:10 — Elf debate

Show all three elves.

Let the judges see their different opinions.

Highlight one real disagreement and rebuttal.

Explain that each elf has its own system instructions and evaluation priorities.

### 2:10–2:45 — Santa's verdict

Reveal the winning gift.

Show why Santa selected it.

Explain how the decision considers the recipient and the budget.

### 2:45–3:00 — Technical explanation

"Behind the experience is a structured AI pipeline: gift generation, independent agent evaluation, contextual debate, and final decision-making."

End with:

"Three elves. Three opinions. One perfect gift."

Keep a screenshot and backup recording ready in case the live application fails.

---

# 17. DEVPOST SUBMISSION PREPARATION

The submission must include:

- Project name.
- Short description.
- Names of all team members.
- Code or application link.
- At least one screenshot.
- One thing learned about AI.

Recommended project title:

**Santa's Workshop — Three Elves, One Perfect Gift**

Recommended short description:

"An AI-powered Christmas gift finder where three distinct AI elves independently evaluate and debate personalized gift ideas before Santa makes the final budget-aware decision."

One thing learned about AI:

"Different AI agents can produce meaningfully different decisions when they are given distinct objectives, evaluation criteria, and contextual information. Combining those perspectives through an orchestrated decision-making process can produce a more engaging and explainable experience than relying on a single generic AI response."

Do not submit until all links are accessible.

---

# 18. STRETCH FEATURES

Only after every mandatory requirement works:

1. Ask the Elves Again.
2. Save gifts for multiple recipients.
3. Share Santa's verdict.
4. Compare gift candidates.
5. Add festive sound effects with user controls.
6. Add subtle falling snow.
7. Add original elf and Santa illustrations.
8. Add a gift history.

Do not implement every stretch feature.

Choose only those that meaningfully improve the product without risking reliability.

---

# 19. DEFINITION OF A WINNING SUBMISSION

Our project should satisfy all of the following:

### Product

- Looks like a real consumer product.
- Has a clear purpose.
- Provides useful recommendations.
- Is enjoyable to use.

### Engineering

- Uses a real AI provider.
- Implements independent agent responsibilities.
- Uses structured outputs.
- Validates budget and candidate data.
- Handles failures correctly.
- Has maintainable code.

### Creativity

- Three memorable personalities.
- Meaningful disagreement.
- Contextual rebuttals.
- A satisfying Santa reveal.

### Competition readiness

- Public live application.
- Accessible repository.
- Working demo.
- Clear documentation.
- Complete Devpost submission.
- No misleading AI claims.

The project should be impressive even if a judge spends only three minutes interacting with it.

---

# 20. FINAL ORDERS TO CODEX

Start now.

Follow this exact process:

**First:** Read this complete document.

**Second:** Inspect the repository and existing environment.

**Third:** Produce a short implementation plan with milestones and identify any missing API credentials.

**Fourth:** Start building. Do not spend excessive time planning.

**Fifth:** Complete the full application, including frontend, backend, AI integration, and testing.

**Sixth:** Make the design polished and responsive.

**Seventh:** Test the complete user journey.

**Eighth:** Deploy and prepare the hackathon submission.

Maintain a `BUILD_STATUS.md` file containing:

- Completed features.
- Features in progress.
- Remaining tasks.
- Known bugs.
- Environment configuration.
- Test results.
- Deployment status.

Update it as development progresses.

If something fails, investigate and fix the underlying problem.

If a technical choice is unclear, select the simplest reliable solution that meets the requirements.

Do not spend time adding unnecessary infrastructure, authentication, databases, dashboards, or unrelated features.

Do not ask the user to approve every component.

The final deliverable must be a working, deployed, polished AI application.

---

# THE MISSION

We are not building another generic AI chatbot.

We are building a Christmas gift-finding experience in which different AI perspectives genuinely matter.

The Practical Elf protects the budget.

The Sentimental Elf protects the meaning.

The Chaotic Elf protects the surprise.

Santa brings all three perspectives together and makes the final decision.

**Three elves. Three opinions. One perfect gift.**

Let's build something worth winning.