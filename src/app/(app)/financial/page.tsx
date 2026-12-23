import { redirect } from "next/navigation";

export default function Page() {
  // The financial overview feature is retained for the post-MVP billing release.
  redirect("/financial/estimates");
}
