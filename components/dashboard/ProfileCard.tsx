"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Crown,
  Mail,
  CreditCard,
  Settings,
} from "lucide-react";

export default function ProfileCard() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

      <div className="flex flex-col items-center">

        <Avatar className="h-24 w-24">
          <AvatarFallback className="bg-blue-700 text-3xl font-bold text-white">
            KB
          </AvatarFallback>
        </Avatar>

        <h2 className="mt-5 text-2xl font-bold text-slate-900">
          Khageshwar
        </h2>

        <p className="text-slate-500">
          Founder • ColdBrew AI
        </p>

        <Badge className="mt-4 rounded-full bg-blue-700 px-4 py-1">
          <Crown className="mr-2 h-4 w-4" />
          Pro Plan
        </Badge>

      </div>

      <div className="mt-8 rounded-2xl bg-slate-50 p-5">

        <div className="flex justify-between">
          <span className="text-slate-500">
            AI Credits
          </span>

          <span className="font-bold">
            18,450
          </span>
        </div>

        <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200">

          <div className="h-full w-3/4 rounded-full bg-blue-700"></div>

        </div>

        <p className="mt-3 text-sm text-slate-500">
          18,450 / 25,000 Remaining
        </p>

      </div>

      <div className="mt-8 space-y-3">

        <Button
          variant="outline"
          className="w-full justify-start rounded-xl"
        >
          <Mail className="mr-3 h-4 w-4" />
          Manage Account
        </Button>

        <Button
          variant="outline"
          className="w-full justify-start rounded-xl"
        >
          <CreditCard className="mr-3 h-4 w-4" />
          Billing
        </Button>

        <Button
          variant="outline"
          className="w-full justify-start rounded-xl"
        >
          <Settings className="mr-3 h-4 w-4" />
          Settings
        </Button>

      </div>

    </div>
  );
}