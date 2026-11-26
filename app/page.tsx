import { redirect } from "next/navigation";

// The product opens on the intelligence overview. The sales CRM is its own
// product now (the CRM repo).
export default function Root() {
  redirect("/database");
}
