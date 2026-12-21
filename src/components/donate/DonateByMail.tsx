import { HeartHandshake, Mail, Smartphone } from "lucide-react";
import { DonateZelleCopy } from "@/components/donate/DonateZelleCopy";
import { ZELLE_RECIPIENT_NAME, ZELLE_TAG } from "@/lib/siteLinks";

export function DonateByMail() {
  return (
    <section id="donate-by-mail" className="section-tone-inverse py-24 md:py-32">
      <div className="mx-auto max-w-screen-xl px-6 sm:px-10 lg:px-12">
        <div className="mb-12 max-w-2xl">
          <span className="mb-6 inline-flex size-12 items-center justify-center rounded-2xl bg-white/10 text-on-surface-inverse">
            <HeartHandshake className="size-6" strokeWidth={1.75} aria-hidden />
          </span>
          <h2 className="mb-5 font-serif text-3xl md:text-4xl">
            Other ways to give
          </h2>
          <p className="text-lg leading-relaxed text-on-surface-inverse-muted">
            We are a 501(c)(3) non-profit organization, and we welcome donations
            to our ministry. All donations are tax deductible and will be used to
            operate our organization and further our mission.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          <div className="rounded-[2rem] bg-surface-container-lowest p-8 shadow-soft md:p-10">
            <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-on-surface-variant">
              <Smartphone
                className="size-4 text-primary"
                strokeWidth={2}
                aria-hidden
              />
              <span>Give with Zelle</span>
            </div>
            <p className="mb-6 text-base leading-relaxed text-on-surface-variant">
              In your banking app, choose Zelle and send to this tag. Confirm the
              recipient appears as{" "}
              <span className="font-semibold text-on-surface">
                {ZELLE_RECIPIENT_NAME}
              </span>
              .
            </p>
            <p className="mb-5 font-serif text-3xl tracking-tight text-on-surface">
              {ZELLE_TAG}
            </p>
            <DonateZelleCopy token={ZELLE_TAG} />
          </div>

          <div className="rounded-[2rem] bg-surface-container-lowest p-8 shadow-soft md:p-10">
            <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-on-surface-variant">
              <Mail className="size-4 text-primary" strokeWidth={2} aria-hidden />
              <span>Give by mail</span>
            </div>
            <p className="mb-6 text-base leading-relaxed text-on-surface-variant">
              Checks should be made payable to{" "}
              <span className="font-semibold text-on-surface">
                Angel Paws Pet Therapy
              </span>{" "}
              and mailed to:
            </p>
            <address className="font-serif text-lg not-italic leading-relaxed text-on-surface">
              Angel Paws Pet Therapy
              <br />
              14090 FM 2920, Suite G-265
              <br />
              Tomball, Texas 77375
            </address>
          </div>
        </div>
      </div>
    </section>
  );
}
