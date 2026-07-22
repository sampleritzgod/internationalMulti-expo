import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-foreground">Admin sign in</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Restricted access for Expo Ghazipur organisers only. Public registration is
            disabled.
          </p>
        </div>
        <SignIn
          routing="path"
          path="/sign-in"
          fallbackRedirectUrl="/admin"
          forceRedirectUrl="/admin"
          appearance={{
            elements: {
              // Hide “Don’t have an account? Sign up” — no public registration.
              footerAction: { display: "none" },
            },
          }}
        />
      </div>
    </div>
  );
}
