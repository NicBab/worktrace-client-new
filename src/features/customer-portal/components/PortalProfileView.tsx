import type { PortalProfile } from "../portal.types";
export function PortalProfileView({ profile: p }: { profile: PortalProfile }) {
  const groups = [
    {
      title: "Company Information",
      fields: [
        ["Company name", p.name],
        ["Legal name", p.legalName],
        ["Customer number", p.customerNumber],
        ["Website", p.website],
      ],
    },
    {
      title: "Contact Information",
      fields: [
        ["Email", p.email],
        ["Phone", p.phone],
      ],
    },
    {
      title: "Address",
      fields: [
        ["Address", p.addressLine1],
        ["Address line 2", p.addressLine2],
        ["City", p.city],
        ["State / Region", p.stateRegion],
        ["Postal code", p.postalCode],
        ["Country", p.country],
      ],
    },
  ];
  return (
    <div className="max-w-5xl space-y-4">
      <h1 className="text-2xl font-semibold">Profile</h1>
      {groups.map((g) => (
        <section
          key={g.title}
          className="rounded-lg border border-border bg-card p-4"
        >
          <h2 className="mb-4 text-sm font-semibold">{g.title}</h2>
          <dl className="grid gap-4 sm:grid-cols-2">
            {g.fields.map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="mt-1 text-sm">{value || "—"}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
