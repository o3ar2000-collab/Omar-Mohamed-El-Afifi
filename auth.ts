import { redirect } from "next/navigation";
import { createClient } from "../utils/supabase/server";

export type UserRole = "student" | "teacher";

export interface UserProfile {
  id: string;
  full_name: string;
  role: UserRole;
  track_slug: string | null;
}

export async function getCurrentUserWithProfile() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return { user: null, profile: null as UserProfile | null };
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, full_name, role, track_slug")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError || !profile) {
    return { user, profile: null as UserProfile | null };
  }

  return {
    user,
    profile: profile as UserProfile,
  };
}

export async function requireRole(expectedRole: UserRole) {
  const { user, profile } = await getCurrentUserWithProfile();

  if (!user || !profile) {
    redirect("/login");
  }

  if (profile.role !== expectedRole) {
    redirect(profile.role === "teacher" ? "/teacher" : "/student");
  }

  return { user, profile };
}