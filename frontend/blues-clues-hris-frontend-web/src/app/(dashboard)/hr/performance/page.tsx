"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart2, Users, AlertTriangle, Target, Settings } from "lucide-react";

export default function HRPerformancePage() {
  const modules = [
    {
      title: "HR Performance Overview",
      description: "Monitor all employee performance across the organization. Filter by department, stage, and outcome.",
      icon: BarChart2,
      href: "/hr/performance/hr-overview",
      color: "text-blue-600",
    },
    {
      title: "Employee Performance",
      description: "View your goals, performance history, and PIP records. Submit goal proposals and track progress.",
      icon: Target,
      href: "/hr/performance/employee",
      color: "text-green-600",
    },
    {
      title: "Manager Performance",
      description: "Manage your team's performance. Set goals, conduct reviews, and recommend promotions.",
      icon: Users,
      href: "/hr/performance/manager",
      color: "text-purple-600",
    },
    {
      title: "HR Violations",
      description: "Log employee violations, track severity levels, and apply suggested disciplinary actions.",
      icon: AlertTriangle,
      href: "/hr/performance/violations",
      color: "text-orange-600",
    },
    {
      title: "Performance Settings",
      description: "Configure performance cycles, rating scales, PIP limits, and violation escalation rules.",
      icon: Settings,
      href: "/hr/performance/settings",
      color: "text-slate-600",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-[26px] border border-slate-200 bg-[linear-gradient(135deg,#0f172a_0%,#172554_52%,#134e4a_100%)] px-6 py-7 text-white shadow-sm md:px-7 md:py-8">
        <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">HR Management</p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">Performance Management</h1>
            <p className="mt-2 max-w-2xl text-sm text-white/75">
              Access performance reviews, goals, employee records, and disciplinary workflows.
            </p>
          </div>
        </div>
      </section>

      {/* Module Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {modules.map((module) => {
          const Icon = module.icon;
          return (
            <Card key={module.href} className="border-border/70 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-base tracking-tight">{module.title}</CardTitle>
                    <CardDescription className="mt-1.5 text-xs">{module.description}</CardDescription>
                  </div>
                  <Icon className={`h-5 w-5 ${module.color} shrink-0`} />
                </div>
              </CardHeader>
              <CardContent>
                <Link href={module.href}>
                  <Button className="w-full" variant="outline">
                    Access Module →
                  </Button>
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
