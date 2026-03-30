"use client";

import { useState } from "react";

const STRESS_OPTIONS = ["1 - Very Low", "2", "3", "4", "5 - Moderate", "6", "7", "8", "9", "10 - Very High"];
const SOURCE_OPTIONS = ["Work / Job Pressure", "Financial Stress", "Relationship Issues", "Health Concerns", "Family Responsibilities", "Academic Pressure", "General Life Demands", "Multiple Sources"];
const COPING_OPTIONS = ["Trying to manage on my own", "Some healthy coping (exercise, talk)", "Unhealthy coping (avoidance, etc.)", "Mix of healthy and unhealthy", "Have a therapist/support person"];
const SLEEP_OPTIONS = ["Poor", "Fair", "Good", "Excellent"];
const EXERCISE_OPTIONS = ["Rarely/Never", "Occasional (1-2x/week)", "Regular (3-4x/week)", "Daily"];
const SUPPORT_OPTIONS = ["Very limited support", "Some support available", "Good support network", "Strong support system"];
const EMOTIONAL_OPTIONS = ["Feeling overwhelmed", "Anxious but managing", "Low and fatigued", "Irritable and on edge", "Numb / disconnected", "Mixed emotions"];
const PHYSICAL_OPTIONS = ["None", "Muscle tension", "Headaches", "Fatigue", "Sleep disturbances", "Digestive issues", "Multiple symptoms"];

export default function Home() {
  const [form, setForm] = useState({
    stressLevel: "5 - Moderate",
    primarySource: "Work / Job Pressure",
    copingMethods: "Trying to manage on my own",
    sleepQuality: "Fair",
    exerciseFrequency: "Occasional (1-2x/week)",
    supportSystem: "Some support available",
    emotionalState: "Feeling overwhelmed",
    physicalSymptoms: "Muscle tension",
    goals: "Reduce stress and improve wellbeing",
    additionalInfo: "",
  });
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const generate = async () => {
    setLoading(true);
    setError("");
    setPlan("");
    try {
      const res = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Something went wrong."); return; }
      setPlan(data.plan);
    } catch { setError("Failed to connect to the stress management service."); }
    finally { setLoading(false); }
  };

  const copyPlan = () => {
    navigator.clipboard.writeText(plan);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <header className="border-b border-lime-900/50 sticky top-0 z-10 bg-gray-900/80 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-3">
          <span className="text-2xl">🧠</span>
          <div>
            <h1 className="text-lg font-bold text-white">AI Stress Management Plan</h1>
            <p className="text-xs text-gray-400">Coping toolkit & stress relief · Powered by DeepSeek</p>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-10 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-4xl font-extrabold text-white">You've got this — here's your toolkit 🌿</h2>
          <p className="text-gray-400 text-sm max-w-lg mx-auto">
            Complete your stress assessment and receive a personalized stress management plan with coping strategies and daily actions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-800/60 rounded-2xl border border-lime-900/40 p-6 space-y-5">
            <h3 className="font-bold text-lime-400 text-sm uppercase tracking-wide">Stress Assessment</h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">Stress Level (1-10)</label>
                <select name="stressLevel" value={form.stressLevel} onChange={handleChange}
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-lime-500 transition-all">
                  {STRESS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">Primary Stress Source</label>
                <select name="primarySource" value={form.primarySource} onChange={handleChange}
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-lime-500 transition-all">
                  {SOURCE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Emotional State</label>
              <select name="emotionalState" value={form.emotionalState} onChange={handleChange}
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-lime-500 transition-all">
                {EMOTIONAL_OPTIONS.map((e) => <option key={e} value={e}>{e}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">Current Coping</label>
                <select name="copingMethods" value={form.copingMethods} onChange={handleChange}
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-lime-500 transition-all">
                  {COPING_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">Support System</label>
                <select name="supportSystem" value={form.supportSystem} onChange={handleChange}
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-lime-500 transition-all">
                  {SUPPORT_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">Sleep Quality</label>
                <select name="sleepQuality" value={form.sleepQuality} onChange={handleChange}
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-lime-500 transition-all">
                  {SLEEP_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">Exercise Frequency</label>
                <select name="exerciseFrequency" value={form.exerciseFrequency} onChange={handleChange}
                  className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-lime-500 transition-all">
                  {EXERCISE_OPTIONS.map((e) => <option key={e} value={e}>{e}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Physical Symptoms</label>
              <select name="physicalSymptoms" value={form.physicalSymptoms} onChange={handleChange}
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-lime-500 transition-all">
                {PHYSICAL_OPTIONS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Goals</label>
              <input type="text" name="goals" value={form.goals} onChange={handleChange}
                placeholder="e.g. Reduce anxiety, sleep better, feel more in control..."
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-lime-500 transition-all" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Anything else? (optional)</label>
              <textarea name="additionalInfo" value={form.additionalInfo} onChange={handleChange} rows={2}
                placeholder="Anything else that might be relevant..."
                className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-lime-500 resize-none transition-all" />
            </div>

            <button onClick={generate} disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-lime-500 to-green-500 hover:from-lime-600 hover:to-green-600 text-gray-900 font-bold text-sm shadow-md hover:shadow-lg transition-all disabled:opacity-60 flex items-center justify-center gap-2">
              {loading ? <span>⚙️ Building your stress plan...</span> : <span>🌿 Generate Stress Plan</span>}
            </button>

            {error && <div className="bg-red-900/30 border border-red-800 rounded-xl px-4 py-3 text-sm text-red-400">{error}</div>}
          </div>

          <div>
            {plan ? (
              <div className="bg-gray-800/60 rounded-2xl border border-lime-900/40 overflow-hidden h-full">
                <div className="bg-gradient-to-r from-lime-600 to-green-600 px-6 py-4 flex items-center justify-between">
                  <h3 className="text-white font-bold text-sm">🌿 Your Stress Management Plan</h3>
                  <button onClick={copyPlan} className="text-xs text-white/90 hover:text-white bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-all">
                    {copied ? "✅ Copied!" : "📋 Copy"}
                  </button>
                </div>
                <div className="px-6 py-5 overflow-y-auto max-h-[65vh]">
                  <pre className="text-gray-300 text-sm whitespace-pre-wrap" style={{ fontSize: "0.88rem", lineHeight: "1.85" }}>{plan}</pre>
                </div>
              </div>
            ) : (
              <div className="bg-gray-800/60 rounded-2xl border border-lime-900/40 p-8 text-center h-full flex flex-col justify-center items-center">
                <span className="text-5xl mb-4">🌿</span>
                <p className="text-base font-medium text-gray-400">No plan yet</p>
                <p className="text-xs text-gray-500 mt-1">Complete the assessment and click Generate</p>
              </div>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-gray-600 mt-6 pb-4">
          AI Stress Management Plan · {new Date().getFullYear()} · Not a substitute for professional mental health care
        </p>
      </div>
    </main>
  );
}
