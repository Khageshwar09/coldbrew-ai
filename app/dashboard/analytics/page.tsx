"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import StatsCards from "@/components/analytics/StatsCards";
import WeeklyChart from "@/components/analytics/WeeklyChart";
import RecentActivity from "@/components/analytics/RecentActivity";
import Insights from "@/components/analytics/Insights";

import { auth, db } from "@/lib/firebase/config";
import { collection, getDocs } from "firebase/firestore";

export default function AnalyticsPage() {
  const [totalEmails, setTotalEmails] = useState(0);
  const [todayEmails, setTodayEmails] = useState(0);
  const [weekEmails, setWeekEmails] = useState(0);
  const [topTemplate, setTopTemplate] = useState("N/A");

  useEffect(() => {
    async function loadAnalytics() {
      const user = auth.currentUser;

      if (!user) return;

      try {
        const snapshot = await getDocs(
          collection(db, "users", user.uid, "emails")
        );

        const emails = snapshot.docs.map((doc) => doc.data());

        setTotalEmails(emails.length);

        const today = new Date();
        const weekAgo = new Date();
        weekAgo.setDate(today.getDate() - 7);

        let todayCount = 0;
        let weekCount = 0;

        const templateCounter: Record<string, number> = {};

        emails.forEach((email: any) => {
          if (email.createdAt?.seconds) {
            const date = new Date(email.createdAt.seconds * 1000);

            if (date.toDateString() === today.toDateString()) {
              todayCount++;
            }

            if (date >= weekAgo) {
              weekCount++;
            }
          }

          if (email.template) {
            templateCounter[email.template] =
              (templateCounter[email.template] || 0) + 1;
          }
        });

        setTodayEmails(todayCount);
        setWeekEmails(weekCount);

        let mostUsed = "N/A";
        let max = 0;

        Object.entries(templateCounter).forEach(([template, count]) => {
          if (count > max) {
            max = count;
            mostUsed = template;
          }
        });

        setTopTemplate(mostUsed);
      } catch (error) {
        console.error("Analytics Error:", error);
      }
    }

    loadAnalytics();
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Header */}
        <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-blue-700 p-8 text-white shadow-lg">
          <h1 className="text-4xl font-black">
            Analytics
          </h1>

          <p className="mt-2 text-blue-100">
            Track your ColdBrew AI performance and email generation activity.
          </p>
        </div>

        {/* Stats */}
        <StatsCards
          totalEmails={totalEmails}
          todayEmails={todayEmails}
          weekEmails={weekEmails}
          topTemplate={topTemplate}
        />

        {/* Chart + Insights */}
        <div className="grid gap-8 xl:grid-cols-2">
          <WeeklyChart />
          <Insights />
        </div>

        {/* Recent Activity */}
        <RecentActivity />

      </div>
    </DashboardLayout>
  );
}