"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../../utils/supabase/server";
export interface SaveSessionInput {
  preset: "acid_base" | "redox" | "flame";
  ph: number;
  temperature: number;
  quizScore?: number;
}

export async function saveLabSession(input: SaveSessionInput) {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { ok: false, error: "سجّلي الدخول أولًا لحفظ التجربة." };
  }

  const ph = Number.isFinite(input.ph) ? Math.min(14, Math.max(0, input.ph)) : 7;
  const temp = Number.isFinite(input.temperature)
    ? Math.min(1000, Math.max(-50, Math.round(input.temperature)))
    : 25;
  const quizScore = Math.max(0, Math.min(2, Math.round(input.quizScore ?? 0)));

  const { data, error } = await supabase
    .from("lab_sessions")
    .insert({
      user_id: user.id,
      preset: input.preset,
      ph,
      temperature_c: temp,
      quiz_score: quizScore,
    })
    .select("id, created_at")
    .single();

  if (error) {
    return { ok: false, error: "تعذّر حفظ التجربة في قاعدة البيانات." };
  }

  revalidatePath("/dashboard");
  return { ok: true, session: data };
}