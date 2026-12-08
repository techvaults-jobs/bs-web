import type { Metadata } from "next";
import { DivisionPage } from "@/components/division-page";
import { divisions } from "@/lib/site";

const division = divisions[1];

export const metadata: Metadata = {
  title: division.name,
  description: "Southbridge Consulting — executive consulting and strategic advisory for executives, entrepreneurs and organisations.",
};

export default function Page() {
  return <DivisionPage division={division} />;
}
