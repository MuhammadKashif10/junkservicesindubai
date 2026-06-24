import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { AreasPage } from "./areas-page";

export const metadata: Metadata = pageMeta({
  title: `Areas We Serve | Junk Removal Dubai — ${SITE.name}`,
  description:
    "Junk Services Dubai serves all major Dubai areas — Marina, Downtown, Palm Jumeirah, JVC, Business Bay, Al Barsha, Arabian Ranches and more.",
  path: "/areas",
  ogTitle: "Junk Removal Areas in Dubai",
  ogDescription:
    "We serve every major neighbourhood in Dubai with same-day junk removal.",
});

export default function Page() {
  return <AreasPage />;
}
