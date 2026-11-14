"use client";

import { useState } from "react";
import { z } from "zod";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const applicationSchema = z.object({
  university: z.string().min(2),
  programme: z.string().min(2),
  region: z.enum(["UK", "US", "CA", "FR", "SG"]),
  deadline: z.string().refine((val) => !isNaN(new Date(val)), "Invalid date"),
  status: z.enum(["pending", "in_review", "accepted", "rejected"]).default("pending"),
  requirements: z.array(z.string()).default(["Transcript", "Personal statement"]),
  notes: z.string().optional(),
});

export function ApplicationForm({
  initial,
  onSubmit,
}: {
  initial?: Partial<Application>;
  onSubmit: (data: Application) => void;
}) {
  const [form, setForm] = useState<Application>({
    university: initial?.university ?? "",
    programme: initial?.programme ?? "",
    region: initial?.region ?? "UK",
    deadline: initial?.deadline ?? new Date().toISOString().split("T")[0],
    status: initial?.status ?? "pending",
    requirements: initial?.requirements ?? ["Transcript", "Personal statement"],
    notes: initial?.notes ?? "",
  });

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
    setForm({ ...form, [name]: value as any });
  };

  const onSubmitHandler = (e: React.FormEvent) => {
    e.preventDefault();
    const result = applicationSchema.safeParse(form);
    if (!result.success) return;
    onSubmit(result.data);
  };

  return (
    <form onSubmit={onSubmitHandler} className="max-w-2xl space-y-6">
      <div>
        <label className="font-mono text-xs text-fg-2 uppercase tracking-wider block mb-1">
          University
        </label>
        <input
          type="text"
          name="university"
          value={form.university}
          onChange={onChange}
          className="w-full px-3 py-2 border line rounded-md focus outline none focus-visible:ring-2 focus-visible:ring-signal"
        />
      </div>

      <div>
        <label className="font-mono text-xs text-fg-2 uppercase tracking-wider block mb-1">
          Programme
        </label>
        <input
          type="text"
          name="programme"
          value={form.programme}
          onChange={onChange}
          className="w-full px-3 py-2 border line rounded-md focus outline none focus-visible:ring-2 focus-visible:ring-signal"
        />
      </div>

      <div>
        <label className="font-mono text-xs text-fg-2 uppercase tracking-wider block mb-1">
          Region
        </label>
        <div className="grid grid-cols-5 gap-2">
          ["UK", "US", "CA", "FR", "SG"].map((region) => (
            <Button
              key={region}
              variant="outline"
              size="sm"
              className={`px-3 py-1 text-xs ${form.region === region ? "signal-ink" : ""}`}
              onClick={() => setForm({ ...form, region })}
            >
              {region}
            </Button>
          ))
        </div>
      </div>

      <div>
        <label className="font-mono text-xs text-fg-2 uppercase tracking-wider block mb-1">
          Deadline
        </label>
        <input
          type="date"
          name="deadline"
          value={form.deadline}
          onChange={onChange}
          className="w-full px-3 py-2 border line rounded-md focus outline none focus-visible:ring-2 focus-visible:ring-signal"
        />
      </div>

      <div>
        <label className="font-mono text-xs text-fg-2 uppercase tracking-wider block mb-1">
          Status
        </label>
        <select
          name="status"
          value={form.status}
          onChange={onChange}
          className="w-full px-3 py-2 border line rounded-md focus outline none focus-visible:ring-2 focus-visible:ring-signal"
        >
          <option value="pending">pending</option>
          <option value="in_review">in_review</option>
          <option value="accepted">accepted</option>
          <option value="rejected">rejected</option>
        </select>
      </div>

      <div>
        <label className="font-mono text-xs text-fg-2 uppercase tracking-wider block mb-1">
          Requirements (comma-separated)
        </label>
        <input
          type="text"
          name="requirements"
          value={
            form.requirements.join(", ")
          }
          onChange={(e) =>
            setForm({
              ...form,
              requirements: e.target
                .value.split(",")
                .map((s: string) => s.trim())
                .filter((s: string) => s.length > 0),
            })
          }
          className="w-full px-3 py-2 border line rounded-md focus outline none focus-visible:ring-2 focus-visible:ring-signal"
        />
      </div>

      <div>
        <label className="font-mono text-xs text-fg-2 uppercase tracking-wider block mb-1">
          Notes
        </label>
        <textarea
          name="notes"
          value={form.notes || ""}
          onChange={onChange}
          rows={3}
          className="w-full px-3 py-2 border line rounded-md focus outline none focus-visible:ring-2 focus-visible:ring-signal"
        />
      </div>

      <Button type="submit" className="signal-ink">
        Save Application
      </Button>
    </form>
  );
}

interface Application {
  id: string;
  university: string;
  programme: string;
  region: "UK" | "US" | "CA" | "FR" | "SG";
  deadline: string;
  status: "pending" | "in_review" | "accepted" | "rejected";
  requirements: string[];
  notes?: string;
}