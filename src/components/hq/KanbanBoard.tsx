"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface Application {
  id: string;
  university: string;
  programme: string;
  region: "UK" | "US" | "CA" | "FR" | "SG";
  deadline: Date;
  status: "pending" | "in_review" | "accepted" | "rejected";
  requirements: string[];
  daysUntilDeadline?: number;
}

interface KanbanBoardProps {
  applications: Application[];
  regionFilter?: string;
  setRegionFilter?: (v: string) => void;
  statusFilter?: string;
  setStatusFilter?: (v: string) => void;
}

export function KanbanBoard({
  applications,
  regionFilter,
  setRegionFilter,
  statusFilter,
  setStatusFilter,
}: KanbanBoardProps) {
  const [localStatusFilter, setLocalStatusFilter] = useState(statusFilter);
  const [localRegionFilter, setLocalRegionFilter] = useState(regionFilter);

  useEffect(() => {
    setLocalStatusFilter(statusFilter);
    setLocalRegionFilter(regionFilter);
  }, [statusFilter, regionFilter]);

  const filtered = applications.filter((app) => {
    const regionMatch = localRegionFilter === "All" || app.region === localRegionFilter;
    const statusMatch = localStatusFilter === "All" || app.status === localStatusFilter;
    return regionMatch && statusMatch;
  });

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
      {[ "pending", "in_review", "accepted", "rejected" ].map((status) => (
        <div
          key={status}
          className="plate p-6"
        >
          <h3 className="font-mono text-sm text-fg-2 uppercase tracking-wider mb-4">
            {status}
          </h3>
          <div>
            {filtered
              .filter((app) => app.status === status)
              .map((app) => (
                <div
                  key={app.id}
                  className="mb-3 p-3 rounded"
                >
                  <div className="font-mono text-signal text-sm">
                    {app.university} — {app.daysUntilDeadline} days
                  </div>
                  <p className="text-xs mt-1">{app.programme}</p>
                </div>
              ))}
            {filtered.filter((app) => app.status === status).length === 0 && (
              <p className="text-fg-3 text-sm">No applications</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

// Helper to add daysUntilDeadline to applications
function addCountdowns(apps: any[]) {
  return apps.map((app) => {
    const diff = app.deadline.getTime() - Date.now();
    const days = Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
    return { ...app, daysUntilDeadline: days };
  });
}