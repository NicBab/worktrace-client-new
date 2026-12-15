import { SecurityPanel } from "@/features/account-security/SecurityPanel";
import { GoogleAccountLink } from "@/features/auth/components/GoogleAccountLink";
export default function AccountSecurityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Account Security</h1>
        <p className="text-sm text-muted-foreground">Manage your sign-in methods.</p>
      </div>
      <GoogleAccountLink />
      <SecurityPanel />
    </div>
  );
}
