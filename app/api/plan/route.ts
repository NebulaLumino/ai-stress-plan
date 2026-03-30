import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.OPENAI_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const { stressLevel, primarySource, copingMethods, sleepQuality, exerciseFrequency, supportSystem, emotionalState, physicalSymptoms, goals, additionalInfo } = await req.json();

    const prompt = `You are a compassionate stress management coach and wellness expert. Based on the following information, create a personalized stress management plan.

**Stress Assessment:**
- Overall Stress Level: ${stressLevel || "Moderate"} (1-10)
- Primary Source of Stress: ${primarySource || "Work / General life demands"}
- Current Coping Methods: ${copingMethods || "Trying to manage on my own"}
- Sleep Quality: ${sleepQuality || "Fair"}
- Exercise Frequency: ${exerciseFrequency || "Occasional"}
- Support System: ${supportSystem || "Some support available"}
- Emotional State: ${emotionalState || "Feeling overwhelmed"}
- Physical Symptoms: ${physicalSymptoms || "Some tension and fatigue"}
- Goals: ${goals || "Reduce stress and improve wellbeing"}
- Additional Info: ${additionalInfo || "None"}

Generate a comprehensive stress management plan:

## 🌊 Stress Assessment Summary
Brief, empathetic summary of their current stress situation and what's likely driving it.

## 🛠️ Immediate Relief Toolkit (Use Today)
3-5 quick techniques they can use RIGHT NOW when stress spikes — breathing exercises, grounding techniques, micro-breaks.

## 📋 7-Day Stress Reduction Plan
One specific action per day for the next week to progressively reduce stress levels.

## 🧘 Mind-Body Practices
Recommended practices (meditation, yoga, breathwork, progressive muscle relaxation) with specific routines and durations.

## 💬 Cognitive Reframing Tools
2-3 cognitive techniques to reframe stressful thoughts (thought records, cognitive diffusion, realistic thinking).

## 🏃 Lifestyle Adjustments
Specific changes to sleep, exercise, diet, or social connection that would most help their stress profile.

## 📞 Professional Support Resources
When and how to seek professional help. Specific types of support (therapist types, stress management programs, crisis lines if relevant).

## ✅ Long-Term Stress Resilience Habits
5 sustainable habits to build over time for lasting stress resilience.

Be warm, practical, and specific. Use evidence-based stress management techniques. Include specific exercises, timings, and resources.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1400,
      temperature: 0.7,
    });

    const plan = completion.choices[0]?.message?.content;
    if (!plan) {
      return NextResponse.json({ error: "Failed to generate stress plan." }, { status: 500 });
    }

    return NextResponse.json({ plan });
  } catch (error: unknown) {
    console.error("Stress plan error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
