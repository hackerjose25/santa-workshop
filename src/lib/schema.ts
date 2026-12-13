import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().trim().min(1).max(60), relationship: z.string().trim().min(1).max(60),
  ageGroup: z.enum(["child", "teen", "young adult", "adult", "senior"]),
  interests: z.string().trim().min(3).max(500), budget: z.number().finite().positive().max(1000000),
  currency: z.enum(["INR", "USD", "EUR", "GBP"]),
  personality: z.string().trim().max(180).optional(), dislikes: z.string().trim().max(180).optional(), notes: z.string().trim().max(300).optional(),
});
export type Profile = z.infer<typeof profileSchema>;
export const giftSchema = z.object({ id: z.string().min(1), name: z.string().min(3), category: z.string().min(2), estimatedPrice: z.number().finite().positive(), currency: z.enum(["INR", "USD", "EUR", "GBP"]), description: z.string().min(10), reason: z.string().min(10), interests: z.array(z.string()).min(1), advantages: z.array(z.string()).min(1), disadvantages: z.array(z.string()).min(1) });
export const giftsSchema = z.object({ gifts: z.array(giftSchema).length(5) });
export type Gift = z.infer<typeof giftSchema>;
export const elfNames = ["practical", "sentimental", "chaotic"] as const;
export const evaluationSchema = z.object({ elf: z.enum(elfNames), preferredGiftId: z.string(), overallOpinion: z.string().min(10), evaluations: z.array(z.object({ giftId: z.string(), score: z.number().int().min(1).max(10), reason: z.string().min(5) })).length(5), argument: z.string().min(15) });
export type Evaluation = z.infer<typeof evaluationSchema>;
export const rebuttalSchema = z.object({ elf: z.enum(elfNames), responseTo: z.enum(elfNames), giftId: z.string(), message: z.string().min(20), changedMind: z.boolean() });
export type Rebuttal = z.infer<typeof rebuttalSchema>;
export const verdictSchema = z.object({ winnerGiftId: z.string(), reason: z.string().min(20), suitability: z.string().min(15), strongestElf: z.enum(elfNames), alternativeReasons: z.array(z.object({ giftId: z.string(), reason: z.string().min(8) })).length(4), finalMessage: z.string().min(8) });
export type Verdict = z.infer<typeof verdictSchema>;
export type WorkshopResult = { gifts: Gift[]; evaluations: Evaluation[]; rebuttals: Rebuttal[]; verdict: Verdict };

export function validateGifts(gifts: Gift[], profile: Profile) {
  const ids = new Set(gifts.map(g => g.id));
  const names = new Set(gifts.map(g => g.name.trim().toLowerCase()));
  if (ids.size !== 5 || names.size !== 5) throw new Error("AI returned duplicate gifts. Please retry.");
  if (gifts.some(g => g.currency !== profile.currency || g.estimatedPrice > profile.budget)) throw new Error("AI returned a gift outside your budget. Please retry.");
}
export function validateEvaluation(e: Evaluation, gifts: Gift[], elf: typeof elfNames[number]) {
  const ids = new Set(gifts.map(g => g.id));
  if (e.elf !== elf || !ids.has(e.preferredGiftId) || new Set(e.evaluations.map(x => x.giftId)).size !== 5 || e.evaluations.some(x => !ids.has(x.giftId))) throw new Error("AI returned an invalid elf evaluation. Please retry.");
}
export function validateVerdict(v: Verdict, gifts: Gift[], profile: Profile) {
  const winner = gifts.find(g => g.id === v.winnerGiftId);
  if (!winner || winner.estimatedPrice > profile.budget || winner.currency !== profile.currency) throw new Error("Santa selected an invalid gift. Please retry.");
  const alternatives = gifts.filter(g => g.id !== winner.id).map(g => g.id);
  if (new Set(v.alternativeReasons.map(x => x.giftId)).size !== 4 || v.alternativeReasons.some(x => !alternatives.includes(x.giftId))) throw new Error("Santa returned invalid alternatives. Please retry.");
}
