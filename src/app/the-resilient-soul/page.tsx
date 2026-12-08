import type { Metadata } from "next";
import { DivisionPage } from "@/components/division-page";
import { divisions } from "@/lib/site";

const division = divisions[0];

export const metadata: Metadata = {
  title: division.name,
  description: "The Resilient Soul — behavioural health and psychological wellness services for individuals and couples.",
};

export default function Page() {
  return <DivisionPage division={division} />;
}
