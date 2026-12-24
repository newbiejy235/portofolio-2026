"use client";

import api from "@/lib/api";
import React, { useEffect, useMemo, useState } from "react";

interface ContributionDay {
  date: string;
  contributionCount: number;
  contributionLevel: string;
}

interface ContributionCalendar {
  totalContributions: number;
  weeks: {
    contributionDays: ContributionDay[];
  }[];
}

type Period = "6m" | "1y";

const Github = () => {
  const [calendar, setCalendar] = useState<ContributionCalendar | null>(null);
  const [period, setPeriod] = useState<Period>("1y");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getCalendar = async () => {
      try {
        const response = await api.get("/api/github/contributions");
        setCalendar(response.data.data);
      } catch (error) {
        console.error("Failed to fetch contributions:", error);
      } finally {
        setLoading(false);
      }
    };

    getCalendar();
  }, []);

  const weeks = useMemo(() => {
    if (!calendar) return [];

    const allWeeks = calendar.weeks;

    return period === "6m" ? allWeeks.slice(-26) : allWeeks;
  }, [calendar, period]);

  const totalContributions = weeks
    .flatMap((week) => week.contributionDays)
    .reduce((total, day) => total + day.contributionCount, 0);

  const colors: Record<string, string> = {
    NONE: "var(--gh-none)",
    FIRST_QUARTILE: "#c6f6d5",
    SECOND_QUARTILE: "#86efac",
    THIRD_QUARTILE: "#4ade80",
    FOURTH_QUARTILE: "#16a34a",
  };

  return (
    <section className="w-full px-5 py-12 text-neutral-900 dark:text-[#ededed] sm:px-8">
      <div className="mx-auto max-w-[1000px] space-y-6">
        {/* HEADER */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              GitHub Contributions
            </h2>

            <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
              {loading
                ? "Loading contributions..."
                : `${totalContributions.toLocaleString()} contributions`}
            </p>
          </div>

          {/* PERIOD SELECTOR */}
          <div className="flex items-center gap-1 rounded-lg bg-neutral-100 dark:bg-white/10 p-1">
            {[
              { label: "6 Months", value: "6m" },
              { label: "1 Year", value: "1y" },
            ].map((item) => (
              <button
                key={item.value}
                onClick={() => setPeriod(item.value as Period)}
                className={`rounded-md px-3 py-1.5 text-xs transition-colors ${
                  period === item.value
                    ? "bg-white text-neutral-900 shadow-sm dark:bg-[#2a2a2a] dark:text-[#ededed]"
                    : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-[#ededed]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* CONTRIBUTION CALENDAR */}
        <div className="w-full overflow-x-auto pb-2">
          {loading ? (
            <div className="flex h-28 items-center justify-center text-sm text-neutral-400">
              Loading calendar...
            </div>
          ) : calendar ? (
            <div className="flex min-w-max gap-[4px]">
              {weeks.map((week, index) => (
                <div key={index} className="flex flex-col gap-[4px]">
                  {week.contributionDays.map((day) => (
                    <div
                      key={day.date}
                      title={`${day.contributionCount} contributions on ${day.date}`}
                      className="h-[11px] w-[11px] rounded-[2px] transition-opacity hover:opacity-70"
                      style={{
                        backgroundColor:
                          colors[day.contributionLevel] ?? "var(--gh-none)",
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center text-sm text-neutral-400">
              Unable to load contributions.
            </div>
          )}
        </div>

        {/* LEGEND */}
        <div className="flex items-center justify-end gap-1.5 text-[11px] text-neutral-400">
          Less
          {Object.values(colors).map((color) => (
            <div
              key={color}
              className="h-[11px] w-[11px] rounded-[2px]"
              style={{ backgroundColor: color }}
            />
          ))}
          More
        </div>
      </div>
    </section>
  );
};

export default Github;
