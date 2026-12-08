import { ButtonLink } from "@/components/kit";
import { PageHero } from "@/components/sections";

export default function NotFound() {
  return (
    <>
      <PageHero eyebrow="Page not found" title="We Couldn’t Find" accent="That Page" lead="It may have moved, or the link may be incorrect." />
      <section className="container-page pb-24 pt-16">
        <ButtonLink href="/">Return home</ButtonLink>
      </section>
    </>
  );
}
