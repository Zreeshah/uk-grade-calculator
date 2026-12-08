import type { Metadata } from "next";
import UniversityPage from "@/components/UniversityPage";
import { universities } from "@/data/universities";
import { generateSEO } from "@/lib/seo";

const uni = universities[2];

export const metadata: Metadata = generateSEO({
 title: "St Andrews Degree Classification Guide",
 description: "Understand how St Andrews classifies honours degrees on its 20-point scale using the credit-weighted mean and median. Read the official policy.",
 path: "/universities/st-andrews/",
});

export default function Page() {
 return <UniversityPage uni={uni} />;
}
