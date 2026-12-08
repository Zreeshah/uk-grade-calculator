import type { Metadata } from "next";
import UniversityPage from "@/components/UniversityPage";
import { universities } from "@/data/universities";
import { generateSEO, generateToolSchema } from "@/lib/seo";

const uni = universities[4];

export const metadata: Metadata = generateSEO({
 title: "Leeds Grade Calculator - Free Tool",
 description: "Free University of Leeds grade calculator. Estimate a Leeds honours classification with exact 1:2 year weighting and the 0.5 borderline rule for eligible students.",
 path: "/universities/leeds/",
});

export default function Page() {
 const toolSchema = generateToolSchema(uni.name + " Grade Calculator", uni.description, "https://unigradecalculator.co.uk/universities/leeds/");
  return (
 <>
 <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }} />
 <UniversityPage uni={uni} />
 </>
 );
}
