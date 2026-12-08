import type { Metadata } from "next";
import UniversityPage from "@/components/UniversityPage";
import { universities } from "@/data/universities";
import { generateSEO } from "@/lib/seo";

const uni = universities[1];

export const metadata: Metadata = generateSEO({
 title: "Open University Degree Classification Guide",
 description: "Understand how the Open University classifies honours degrees using grade points and eligible credits. Find the official guidance for your qualification.",
 path: "/universities/open-university/",
});

export default function Page() {
 return <UniversityPage uni={uni} />;
}
