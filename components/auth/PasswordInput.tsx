"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock, Check, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface PasswordInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  name?: string;
}

export default function PasswordInput({
  value,
  onChange,
  placeholder = "Password",
  name,
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  const checks = {
    length: value.length >= 8,
    uppercase: /[A-Z]/.test(value),
    lowercase: /[a-z]/.test(value),
    number: /\d/.test(value),
    symbol: /[!@#$%^&*(),.?":{}|<>]/.test(value),
  };

  const Rule = ({
    ok,
    text,
  }: {
    ok: boolean;
    text: string;
  }) => (
    <div
      className={`flex items-center gap-2 text-sm ${
        ok ? "text-green-600" : "text-slate-500"
      }`}
    >
      {ok ? (
        <Check className="h-4 w-4" />
      ) : (
        <X className="h-4 w-4" />
      )}
      {text}
    </div>
  );

  return (
    <div className="space-y-3">
      <div className="relative">
        <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

        <Input
          type={showPassword ? "text" : "password"}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="h-12 rounded-xl border-slate-300 pl-12 pr-12"
        />

        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-2 top-1/2 h-8 w-8 -translate-y-1/2"
        >
          {showPassword ? (
            <EyeOff className="h-5 w-5" />
          ) : (
            <Eye className="h-5 w-5" />
          )}
        </Button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="mb-3 text-sm font-semibold text-slate-700">
          Password must contain:
        </p>

        <div className="space-y-2">
          <Rule ok={checks.length} text="At least 8 characters" />
          <Rule ok={checks.uppercase} text="One uppercase letter (A-Z)" />
          <Rule ok={checks.lowercase} text="One lowercase letter (a-z)" />
          <Rule ok={checks.number} text="One number (0-9)" />
          <Rule ok={checks.symbol} text="One special character (!@#$...)" />
        </div>
      </div>
    </div>
  );
}