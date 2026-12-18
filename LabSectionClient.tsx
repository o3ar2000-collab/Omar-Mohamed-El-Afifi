"use client";

import { useState, useTransition } from "react";
import LabControlBar, { type LabParams } from "./LabControlBar";
import LabQuickQuiz from "./LabQuickQuiz";
import LiveReactionCanvas from "./LiveReactionCanvas";
import { ChemistryLoader } from "./ChemistryLoader";
import { saveLabSession } from "../actions/labSessions";

export default function LabSectionClient() {
  const [params, setParams] = useState<LabParams>({
    ph: 8.6,
    temperature: 25,
    running: true,
    preset: "acid_base",
  });
  const [quizScore, setQuizScore] = useState(0);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSave = (current: LabParams) => {
    setStatus(null);
    startTransition(async () => {
      const res = await saveLabSession({
        preset: current.preset,
        ph: current.ph,
        temperature: current.temperature,
        quizScore,
      });

      setStatus({
        ok: Boolean(res.ok),
        text: res.ok
          ? "تم حفظ التجربة ودرجة الكويز بنجاح."
          : res.error ?? "تعذّر الحفظ.",
      });
    });
  };

  return (
    <div dir="rtl" className="space-y-3">
      <LabControlBar onChange={setParams} onSaveAttempt={handleSave} />

      <LiveReactionCanvas params={params} />

      {isPending && (
        <ChemistryLoader size="sm" label="جاري حفظ التجربة..." />
      )}

      {!isPending && status && (
        <p
          className={`text-right text-xs font-bold ${
            status.ok ? "text-emerald-300" : "text-rose-400"
          }`}
        >
          {status.text}
        </p>
      )}

      <LabQuickQuiz onScoreChange={setQuizScore} />
    </div>
  );
}