"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Tag } from "@/components/ui/Tag";

interface Application {
  id: string;
  university: string;
  programme: string;
  region: "UK" | "US" | "CA" | "FR" | "SG";
  deadline: Date;
  status: "pending" | "in_review" | "accepted" | "rejected";
  requirements: string[];
  notes?: string;
}

interface TableProps {
  applications: Application[];
  onStatusChange?: (id: string, status: string) => void;
  regionFilter?: string;
  setRegionFilter?: (v: string) => void;
  statusFilter?: string;
  setStatusFilter?: (v: string) => void;
}

export function Table({ applications, regionFilter, setRegionFilter, statusFilter, setStatusFilter }: TableProps) {
  const [localStatusFilter, setLocalStatusFilter] = useState(statusFilter || "All");
  const [localRegionFilter, setLocalRegionFilter] = useState(regionFilter || "All");

  useEffect(() => {
    setLocalStatusFilter(statusFilter || "All");
    setLocalRegionFilter(regionFilter || "All");
  }, [statusFilter, regionFilter]);

  const filtered = applications.filter((app) => {
    const regionMatch = localRegionFilter === "All" || app.region === localRegionFilter;
    const statusMatch = localStatusFilter === "All" || app.status === localStatusFilter;
    return regionMatch && statusMatch;
  });

  const countdowns = filtered.map((app) => {
    const diff = app.deadline.getTime() - Date.now();
    const days = Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
    return { ...app, daysUntilDeadline: days };
  });

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b line">
            <th className="font-mono text-xs text-fg-2 uppercase tracking-wider p-4">University</th>
            <th className="font-mono text-xs text-fg-2 uppercase tracking-wider p-4">Programme</th>
            <th className="font-mono text-xs text-fg-2 uppercase tracking-wider p-4">Region</th>
            <th className="font-mono text-xs text-fg-2 uppercase tracking-wider p-4">Deadline</th>
            <th className="font-mono text-xs text-fg-2 uppercase tracking-wider p-4">Status</th>
            <th className="font-mono text-xs text-fg-2 uppercase tracking-wider p-4">Requirements</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((app) => (
            <tr
              key={app.id}
              className="hover:bg-[var(--bg-2)] transition-colors"
            >
              <td className="font-mono text-fg p-4">{app.university}</td>
              <td className="font-mono text-fg p-4">{app.programme}</td>
              <td className="font-mono text-fg p-4">
                <Tag
                  variant="outline"
                  className={`px-2 py-1 text-xs ${app.region === "UK" ? "azure" : app.region === "US" ? "gold" : app.region === "CA" ? "moss" : "signal"}`}
                >
                  {app.region}
                </Tag>
              </td>
              <td className="font-mono text-signal p-4">
                {countdowns.find((a) => a.id === app.id)?.daysUntilDeadline} days
              </td>
              <td className="font-mono text-fg p-4">{app.status}</td>
              <td className="font-mono text-fg-2 p-4">
                {app.requirements.map((r: string, i: number) => (
                  <span key={i} className="mx-1">
                    <input
                      type="checkbox"
                      className="signal-ink cursor-pointer"
                      defaultChecked
                    />{r}
                  </span>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}