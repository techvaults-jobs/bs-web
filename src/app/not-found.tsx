import { ButtonLink, Eyebrow } from "@/components/kit";

export default function NotFound() {
  return (
    <section className="container-page section-y">
      <Eyebrow className="mb-6">Page not found</Eyebrow>
      <h1 className="max-w-3xl text-h1">We couldn’t find the page you were looking for.</h1>
      <p className="mt-6 max-w-xl text-lead text-muted">It may have moved, or the link may be incorrect.</p>
      <ButtonLink href="/" className="mt-10">
        Return home
      </ButtonLink>
    </section>
  );
}
