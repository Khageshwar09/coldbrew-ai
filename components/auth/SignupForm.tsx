"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";

import { auth } from "@/lib/firebase/config";

import { User, Mail, AlertCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import GoogleButton from "./GoogleButton";
import PasswordInput from "./PasswordInput";

export default function SignupForm() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  async function handleSignup(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setError("");

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      await updateProfile(userCredential.user, {
        displayName: fullName,
      });

      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
    return (
    <form onSubmit={handleSignup} className="space-y-6">

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          <AlertCircle className="h-5 w-5" />
          {error}
        </div>
      )}

      {/* Full Name */}

      <div className="space-y-2">

        <label className="text-sm font-semibold text-slate-700">
          Full Name
        </label>

        <div className="relative">

          <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

          <Input
            placeholder="John Doe"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="h-12 rounded-xl pl-12"
          />

        </div>

      </div>

      {/* Email */}

      <div className="space-y-2">

        <label className="text-sm font-semibold text-slate-700">
          Email Address
        </label>

        <div className="relative">

          <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

          <Input
            type="email"
            placeholder="john@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 rounded-xl pl-12"
          />

        </div>

      </div>

      {/* Password */}

      <div className="space-y-2">

        <label className="text-sm font-semibold text-slate-700">
          Password
        </label>

        <PasswordInput
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

      </div>

      {/* Confirm Password */}

      <div className="space-y-2">

        <label className="text-sm font-semibold text-slate-700">
          Confirm Password
        </label>

        <PasswordInput
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Confirm Password"
        />

      </div>

      <Button
        type="submit"
        disabled={loading}
        className="h-12 w-full rounded-xl bg-blue-700 hover:bg-blue-800"
      >
        {loading ? "Creating Account..." : "Create Account"}
      </Button>

      <div className="relative py-2">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-200" />
        </div>

        <div className="relative flex justify-center">
          <span className="bg-white px-4 text-sm text-slate-500">
            OR
          </span>
        </div>
      </div>

      <GoogleButton />

      <p className="text-center text-sm text-slate-600">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-blue-700 hover:underline"
        >
          Sign In
        </Link>
      </p>
          </form>
  );
}