import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="section-y">
      <div className="container-site max-w-xl text-center">
        <p className="eyebrow">404</p>
        <h1 className="headline mt-4 text-[length:var(--text-3xl)]">
          Page not found
        </h1>
        <p className="lede mt-5">
          That page doesn&apos;t exist — or it hasn&apos;t been published yet.
        </p>
        <div className="mt-8 flex justify-center">
          <ButtonLink href="/">Back to home</ButtonLink>
        </div>
      </div>
    </div>
  );
}
