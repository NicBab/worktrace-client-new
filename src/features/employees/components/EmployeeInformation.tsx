import { HardHat, Mail, Phone } from "lucide-react";
import { Panel } from "@/components/ui/ReportEditorUI";
export function EmployeeInformation({
  name,
  role,
  email,
  phone,
}: {
  name: string;
  role: string;
  email: string;
  phone?: string;
}) {
  return (
    <Panel title="Employee Information">
      <div className="space-y-4 p-4">
        <dl className="grid min-w-0 grid-cols-1 gap-x-5 gap-y-3 text-sm sm:grid-cols-2">
          <div className="min-w-0">
            <dt className="text-xs text-muted-foreground">Name</dt>
            <dd className="break-words font-medium">{name || "—"}</dd>
          </div>
          <div className="min-w-0">
            <dt className="text-xs text-muted-foreground">Role</dt>
            <dd className="flex items-center gap-1.5">
              <HardHat className="size-3.5 shrink-0 text-muted-foreground" />
              {role}
            </dd>
          </div>
          <div className="min-w-0">
            <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Mail className="size-3" />
              Email
            </dt>
            <dd className="break-words">{email || "—"}</dd>
          </div>
          <div className="min-w-0">
            <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Phone className="size-3" />
              Phone
            </dt>
            <dd>{phone || "—"}</dd>
          </div>
        </dl>
        <p className="text-xs text-muted-foreground">
          Contact your administrator to correct your name, role or contact
          details.
        </p>
      </div>
    </Panel>
  );
}
