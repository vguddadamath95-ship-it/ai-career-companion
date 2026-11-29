"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function DashboardPage() {
  const [result, setResult] = useState("");

  useEffect(() => {
    const data = localStorage.getItem("careerPlan");

    if (data) {
      const parsed = JSON.parse(data);
      setResult(parsed.result);
    }
  }, []);

  return (
    <div className="flex">
      <Sidebar />

      <main className="flex-1 min-h-screen bg-slate-950 text-white p-8">
        <h1 className="text-4xl font-bold mb-8">
          Career Dashboard
        </h1>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>
                Career Recommendations
              </CardTitle>
            </CardHeader>

            <CardContent>
              <p>AI Engineer</p>
              <p>ML Engineer</p>
              <p>Data Scientist</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                Skill Gap Analysis
              </CardTitle>
            </CardHeader>

            <CardContent>
              <p>Machine Learning</p>
              <p>Deep Learning</p>
              <p>MLOps</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                Learning Roadmap
              </CardTitle>
            </CardHeader>

            <CardContent>
              <p>Month 1: Python</p>
              <p>Month 2: Machine Learning</p>
              <p>Month 3: Projects</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                Recommended Projects
              </CardTitle>
            </CardHeader>

            <CardContent>
              <p>Resume Analyzer</p>
              <p>Career Coach Chatbot</p>
              <p>Portfolio Website</p>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>
              Raw AI Response
            </CardTitle>
          </CardHeader>

          <CardContent>
            <pre className="whitespace-pre-wrap">
              {result}
            </pre>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}