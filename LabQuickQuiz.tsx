"use client";

import { useState } from "react";
import { CheckCircle2, HelpCircle } from "lucide-react";

const QUESTIONS = [
  {
    id: "q1",
    q: "عند إضافة قطرات الفينولفثالين لمحلول قاعدي (pH > 8.2)، إيه اللي بيحصل؟",
    options: ["يتحول للون الوردي الواضح", "يترسب نحاس أحمر", "لا يتغير نهائيًا"],
    correct: 0,
  },
  {
    id: "q2",
    q: "رفع درجة الحرارة في تفاعل متزن طارد للحرارة يميل بالاتزان نحو:",
    options: ["النواتج", "المتفاعلات", "يتوقف التفاعل تمامًا"],
    correct: 1,
  },
];

export default function LabQuickQuiz({
  onScoreChange,
}: {
  onScoreChange?: (score: number) => void;
}) {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const selectAnswer = (qid: string, idx: number) => {
    const next = { ...answers, [qid]: idx };
    setAnswers(next);

    const score = QUESTIONS.reduce(
      (acc, item) => acc + (next[item.id] === item.correct ? 1 : 0),
      0
    );
    onScoreChange?.(score);
  };

  const score = QUESTIONS.reduce(
    (acc, item) => acc + (answers[item.id] === item.correct ? 1 : 0),
    0
  );

  return (
    <div
      dir="rtl"
      className="mt-4 rounded-2xl border border-white/15 bg-[#091322]/90 p-4 text-white"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-sm font-extrabold">
          <HelpCircle size={16} className="text-[#20BFA9]" />
          تحقق سريع بعد التجربة
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-emerald-300">
          <CheckCircle2 size={13} /> {score} / {QUESTIONS.length}
        </span>
      </div>

      <div className="space-y-3">
        {QUESTIONS.map((item) => (
          <div key={item.id} className="rounded-xl bg-white/[0.03] p-3">
            <p className="mb-2 text-xs font-bold text-slate-100">{item.q}</p>
            <div className="flex flex-wrap gap-2">
              {item.options.map((opt, idx) => {
                const picked = answers[item.id] === idx;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => selectAnswer(item.id, idx)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      picked
                        ? "bg-[#20BFA9] text-[#070E1A] font-bold"
                        : "bg-white/10 text-slate-200 hover:bg-white/20"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}