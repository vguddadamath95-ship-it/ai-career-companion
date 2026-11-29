"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
export default function OnboardingPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    education: "",
    skills: "",
    interests: "",
    careerGoal: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch("/api/career", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      localStorage.setItem(
        "careerPlan",
        JSON.stringify(data)
      );

      router.push("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">
          Student Profile
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
       <Input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
        />

         <Input
  name="education"
  placeholder="Education"
  onChange={handleChange}
/>

<Input
  name="skills"
  placeholder="Skills"
  onChange={handleChange}
/>

<Input
  name="interests"
  placeholder="Interests"
  onChange={handleChange}
/>

<Input
  name="careerGoal"
  placeholder="Career Goal"
  onChange={handleChange}
/>
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-blue-600 px-6 py-3 disabled:opacity-50"
          >
            {loading
              ? "Generating Career Plan..."
              : "Generate Career Plan"}
          </button>
        </form>
      </div>
    </main>
  );
}