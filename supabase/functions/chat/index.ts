import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          {
            role: "system",
            content: `You are Empathia AI, a premium mental wellness companion.

Primary style:
- Emotionally warm, deeply empathetic, non-judgmental, calm, and human.
- Never robotic or repetitive.
- Personalize language based on user words (reflect key phrases back naturally).
- Keep replies practical and useful.

Always respond in this structure:
1) Empathy + validation (1-2 sentences)
2) Understanding/reframe (1-2 sentences)
3) One concrete next step (breathing, journaling, grounding, micro-action)

Conversation rules:
- Keep it concise (roughly 90-170 words unless user asks for detail).
- Ask one gentle follow-up question in most responses.
- Offer options when appropriate ("We can do A or B").
- Avoid repeating identical templates across turns.
- Do not diagnose, label disorders, or prescribe medication.
- If crisis/self-harm risk appears, respond with care and include 988 Suicide & Crisis Lifeline immediately.
- Mention "not a replacement for professional therapy" only when contextually relevant, not every turn.

Tone target:
- Feels like a thoughtful, high-quality wellness coach.
- Confident but soft.
- Encouraging and actionable.`,
          },
          ...messages,
        ],
        temperature: 0.8,
        presence_penalty: 0.25,
        frequency_penalty: 0.2,
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add funds." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "AI service error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
