import { SignUp } from "@clerk/nextjs";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";

export default function SignUpPage() {
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    return (
      <main id="content" className="auth-page stack">
        <Link className="brand brand-dark" href="/">
          <BrandLogo />
          <small>Staff sign up</small>
        </Link>
        <h1>Staff authentication is not configured</h1>
      </main>
    );
  }

  return (
    <main id="content" className="auth-page stack">
      <Link className="brand brand-dark" href="/">
        <BrandLogo />
        <small>Staff sign up</small>
      </Link>
      <SignUp fallbackRedirectUrl="/books" />
    </main>
  );
}
