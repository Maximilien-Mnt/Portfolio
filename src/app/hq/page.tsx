import Image from "next/image";
import { Inter } from "next/font/google";
import { useState, useEffect } from "react";
import { Table } from "@/components/hq/Table";
import { KanbanBoard } from "@/components/hq/KanbanBoard";
import { ApplicationForm } from "@/components/hq/ApplicationForm";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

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

const inter = Inter({ subsets: ["latin"] });

export default function HqPage() {
  const [apps, setApps] = useState<Application[]>([
    { id: "1", university: "Univ. of Oxford", programme: "MCS", region: "UK", deadline: new Date("2025-01-15"), status: "in_review", requirements: ["Transcript", "PS"], notes: "UCAS" },
    { id: "2", university: "MIT", programme: "Physics", region: "US", deadline: new Date("2025-01-01"), status: "pending", requirements: ["GRE"], notes: "Early" },
    { id: "3", university: "Cam. Univ.", programme: "Maths", region: "UK", deadline: new Date("2024-12-01"), status: "accepted", requirements: ["Work"], notes: "Offer" },
  ]);
  const [regionFilter, setRegionFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const countdowns = apps.map((a) => {
    const d = Math.max(0, Math.ceil((a.deadline.getTime() - Date.now()) / 86400000));
    return { ...a, daysUntilDeadline: d };
  });

  return (
    <main className="max-w-7xl mx-auto p-4">
      <h1 className="font-display text-4xl md:text-5xl font-medium tracking-tight mb-6">HQ Applications Tracker</h1>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-5 mb-6">
        <Button variant="outline" onClick={() => setRegionFilter("All")} className={cn("flex-1", regionFilter === "All" ? "signal-ink" : "")}>All</Button>
        <Button variant="outline" onClick={() => setRegionFilter("UK")} className={cn("flex-1", regionFilter === "UK" ? "signal-ink" : "")}>UK</Button>
        <Button variant="outline" onClick={() => setRegionFilter("US")} className={cn("flex-1", regionFilter === "US" ? "signal-ink" : "")}>US</Button>
        <Button variant="outline" onClick={() => setRegionFilter("CA")} className={cn("flex-1", regionFilter === "CA" ? "signal-ink" : "")}>CA</Button>
        <Button variant="outline" onClick={() => setRegionFilter("FR")} className={cn("flex-1", regionFilter === "FR" ? "signal-ink" : "")}>FR</Button>
        <Button variant="outline" onClick={() => setRegionFilter("SG")} className={cn("flex-1", regionFilter === "SG" ? "signal-ink" : "")}>SG</Button>
      </div>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-4 mb-6">
        <Button variant="outline" onClick={() => setStatusFilter("All")} className={cn("flex-1", statusFilter === "All" ? "signal-ink" : "")}>All</Button>
        <Button variant="outline" onClick={() => setStatusFilter("pending")} className={cn("flex-1", statusFilter === "pending" ? "signal-ink" : "")}>pending</Button>
        <Button variant="outline" onClick={() => setStatusFilter("in_review")} className={cn("flex-1", statusFilter === "in_review" ? "signal-ink" : "")}>in_review</Button>
        <Button variant="outline" onClick={() => setStatusFilter("accepted")} className={cn("flex-1", statusFilter === "accepted" ? "signal-ink" : "")}>accepted</Button>
        <Button variant="outline" onClick={() => setStatusFilter("rejected")} className={cn("flex-1", statusFilter === "rejected" ? "signal-ink" : "")}>rejected</Button>
      </div>
      <Table apps={apps} regionFilter={regionFilter} setRegionFilter={setRegionFilter} statusFilter={statusFilter} setStatusFilter={setStatusFilter} />
      <KanbanBoard apps={apps} regionFilter={regionFilter} setRegionFilter={setRegionFilter} statusFilter={statusFilter} setStatusFilter={setStatusFilter} />
      <ApplicationForm onSubmit={(d) => setApps((p) => [...p, { ...d, id: Date.now().toString() }]) } />
    </main>
  );
}