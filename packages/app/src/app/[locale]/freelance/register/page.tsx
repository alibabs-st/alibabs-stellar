"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Plus, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { getCategories, registerFreelancer } from "@/lib/api";
import type { Category } from "@/types";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  bio: z.string().min(20, "Tell us a bit more about yourself (min 20 chars)").max(500),
  categoryId: z.string().min(1, "Pick a category"),
  timezone: z.string().optional(),
  hourlyRate: z.coerce.number().positive().optional().or(z.literal("")),
});

type FormData = z.infer<typeof schema>;

const REMOTE_CATEGORY_NAMES = [
  "Software Development", "Design & Creative", "Writing & Content",
  "Digital Marketing", "Data & Analytics", "Video & Animation", "Translation & Localization",
];

export default function FreelancerRegisterPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [languages, setLanguages] = useState<string[]>(["en"]);
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    getCategories().then(r => {
      setCategories(r.data.filter(c => REMOTE_CATEGORY_NAMES.includes(c.name)));
    }).catch(() => {});
  }, []);

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Please <a href="/auth/login" className="text-gold underline">sign in</a> to register as a freelancer.</p>
      </div>
    );
  }

  const addSkill = () => {
    const s = skillInput.trim().toLowerCase();
    if (s && !skills.includes(s) && skills.length < 20) {
      setSkills(prev => [...prev, s]);
      setSkillInput("");
    }
  };

  const removeSkill = (s: string) => setSkills(prev => prev.filter(x => x !== s));

  const onSubmit = async (data: FormData) => {
    setError(null);
    try {
      await registerFreelancer({
        ...data,
        hourlyRate: data.hourlyRate ? Number(data.hourlyRate) : undefined,
        skills,
        spokenLanguages: languages,
      });
      router.push("/dashboard/freelance");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-12">
      <h1 className="text-2xl font-bold text-gray-900">Become a Freelancer</h1>
      <p className="mt-1 text-sm text-gray-500">Create your global freelancer profile and get hired from anywhere.</p>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Display name</label>
          <input {...register("name")} className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold" />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
          <select {...register("categoryId")} className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold">
            <option value="">Select a category</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
          </select>
          {errors.categoryId && <p className="mt-1 text-xs text-red-500">{errors.categoryId.message}</p>}
        </div>

        {/* Bio */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">About you</label>
          <textarea {...register("bio")} rows={4} className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold resize-none" placeholder="Describe your expertise and experience…" />
          {errors.bio && <p className="mt-1 text-xs text-red-500">{errors.bio.message}</p>}
        </div>

        {/* Skills */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Skills (max 20)</label>
          <div className="flex gap-2">
            <input
              value={skillInput}
              onChange={e => setSkillInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); addSkill(); } }}
              placeholder="e.g. React, Python, Figma"
              className="flex-1 rounded-lg border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"
            />
            <button type="button" onClick={addSkill} className="rounded-lg bg-gold px-3 py-2.5 text-surface-base hover:bg-gold-dark">
              <Plus size={16} />
            </button>
          </div>
          {skills.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {skills.map(s => (
                <span key={s} className="flex items-center gap-1 rounded-full bg-gold-muted px-3 py-1 text-xs text-gold">
                  {s}
                  <button type="button" onClick={() => removeSkill(s)}><X size={11} /></button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Hourly rate */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Hourly rate (XLM, optional)</label>
          <input type="number" step="0.01" min="0" {...register("hourlyRate")} className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold" placeholder="e.g. 25" />
        </div>

        {/* Timezone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Timezone (optional)</label>
          <input {...register("timezone")} placeholder="e.g. America/New_York" className="w-full rounded-lg border px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold" />
        </div>

        {error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-gold py-3 text-sm font-semibold text-surface-base hover:bg-gold-dark disabled:opacity-60 transition-colors"
        >
          {isSubmitting && <Loader2 size={16} className="animate-spin" />}
          Create Freelancer Profile
        </button>
      </form>
    </div>
  );
}
