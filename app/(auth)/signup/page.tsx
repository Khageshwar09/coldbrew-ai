import AuthLayout from "@/components/auth/AuthLayout";
import AuthCard from "@/components/auth/AuthCard";
import SignupForm from "@/components/auth/SignupForm";

export default function SignupPage() {
  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start generating AI-powered outreach in minutes."
    >
      <AuthCard>
        <SignupForm />
      </AuthCard>
    </AuthLayout>
  );
}