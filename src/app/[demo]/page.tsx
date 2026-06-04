import { notFound } from "next/navigation";
import { DemoPageTemplate } from "@/components/pages/DemoPageTemplate";
import { demoPages } from "@/data/demos";

const demoSlugs = Object.keys(demoPages);

export function generateStaticParams() {
  return demoSlugs.map((demo) => ({ demo }));
}

export default async function DemoRoutePage({
  params,
}: {
  params: Promise<{ demo: string }>;
}) {
  const { demo } = await params;
  const page = demoPages[demo];
  if (!page) notFound();
  return <DemoPageTemplate demo={page} />;
}
