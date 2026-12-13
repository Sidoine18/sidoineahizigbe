import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { CONTACT_INFO } from "@/data/media";
import { SOCIAL_LINKS } from "@/data/navigation";
import { submitToWeb3Forms } from "@/lib/web3forms";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Collaborations — Sidoine Ahizigbe" },
      {
        name: "description",
        content:
          "Contactez Sidoine Ahizigbe depuis Abomey (Bénin) pour un projet KONFORTECH BÉNIN, une collaboration média, une conférence ou un partenariat.",
      },
      { property: "og:title", content: "Contact — Sidoine Ahizigbe" },
      {
        property: "og:description",
        content: "Écrire à Sidoine Ahizigbe pour un projet technique, une intervention ou une collaboration.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [topic, setTopic] = useState("Collaboration / Partenariat");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Veuillez renseigner votre nom, votre email et votre message.");
      return;
    }
    setSubmitting(true);
    try {
      await submitToWeb3Forms({
        subject: `[AHIZIGBE MEDIA] ${topic} — ${name.trim()}`,
        from_name: name.trim(),
        email: email.trim(),
        organisation: organization.trim() || "Non précisée",
        sujet: topic,
        message: message.trim(),
        botcheck,
      });
      setSent(true);
      setName("");
      setEmail("");
      setOrganization("");
      setMessage("");
      toast.success("Votre message a bien été envoyé.");
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "L'envoi a échoué. Vous pouvez écrire directement par email.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-midnight text-studio-white">
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-12">
        {/* Left editorial desk */}
        <div className="border-b border-border px-4 py-14 sm:px-6 lg:col-span-5 lg:border-r lg:border-b-0 lg:py-20 xl:px-10">
          <p className="font-mono text-[11px] tracking-[0.24em] text-broadcast-red uppercase">
            RUBRIQUE 08 · BUREAU DE COLLABORATION
          </p>
          <h1 className="mt-3 font-display text-5xl font-bold tracking-[0.03em] uppercase sm:text-6xl">
            Parlons de votre projet.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Une collaboration, une demande presse, une intervention ou un projet technique avec
            KONFORTECH BÉNIN ? Écrivez directement, je réponds rapidement depuis Abomey.
          </p>

          <div className="mt-10 space-y-5 border-t border-border pt-8 text-sm">
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 text-editorial-gold" />
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                  Email direct
                </p>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-studio-white hover:text-editorial-gold"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 text-editorial-gold" />
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                  Téléphone &amp; WhatsApp
                </p>
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="text-studio-white hover:text-editorial-gold"
                >
                  {CONTACT_INFO.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-editorial-gold" />
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                  Localisation
                </p>
                <p className="text-studio-white">{CONTACT_INFO.location}</p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-2.5 border-t border-border pt-8">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 border border-border px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase hover:border-editorial-gold hover:text-studio-white"
              >
                <span>{s.label}</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>

        {/* Right form */}
        <div className="px-4 py-14 sm:px-6 lg:col-span-7 lg:py-20 xl:px-12">
          {sent ? (
            <div className="border border-editorial-gold bg-midnight-elevated p-8">
              <p className="font-mono text-xs tracking-[0.22em] text-editorial-gold uppercase">
                TRANSMISSION CONFIRMÉE
              </p>
              <h2 className="mt-3 font-editorial text-4xl text-studio-white">
                Merci pour votre message.
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Votre demande a bien été transmise à Sidoine Ahizigbe. Vous recevrez une réponse par
                email dans les meilleurs délais.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-6 border border-border px-5 py-2.5 font-mono text-xs tracking-[0.18em] text-studio-white uppercase hover:border-broadcast-red hover:bg-broadcast-red"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="text"
                name="botcheck"
                value={botcheck}
                onChange={(e) => setBotcheck(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] tracking-[0.18em] text-editorial-gold uppercase"
                  >
                    Nom complet *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Votre nom"
                    className="mt-2 w-full border border-border bg-midnight-elevated px-4 py-3 text-sm text-studio-white placeholder:text-muted-foreground focus:border-editorial-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] tracking-[0.18em] text-editorial-gold uppercase"
                  >
                    Adresse email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vous@organisation.com"
                    className="mt-2 w-full border border-border bg-midnight-elevated px-4 py-3 text-sm text-studio-white placeholder:text-muted-foreground focus:border-editorial-gold focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-org"
                    className="block font-mono text-[11px] tracking-[0.18em] text-editorial-gold uppercase"
                  >
                    Organisation / Média
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Entreprise, média ou institution"
                    className="mt-2 w-full border border-border bg-midnight-elevated px-4 py-3 text-sm text-studio-white placeholder:text-muted-foreground focus:border-editorial-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block font-mono text-[11px] tracking-[0.18em] text-editorial-gold uppercase"
                  >
                    Objet
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-2 w-full border border-border bg-midnight-elevated px-4 py-3 text-sm text-studio-white focus:border-editorial-gold focus:outline-none"
                  >
                    <option value="Collaboration / Partenariat">Collaboration / Partenariat</option>
                    <option value="Projet KONFORTECH BÉNIN">Projet KONFORTECH BÉNIN</option>
                    <option value="Demande presse / Interview">Demande presse / Interview</option>
                    <option value="Conférence / Intervention">Conférence / Intervention</option>
                    <option value="Autre demande">Autre demande</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] tracking-[0.18em] text-editorial-gold uppercase"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Décrivez votre projet, votre proposition ou votre demande..."
                  className="mt-2 w-full border border-border bg-midnight-elevated px-4 py-3 text-sm text-studio-white placeholder:text-muted-foreground focus:border-editorial-gold focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2.5 bg-broadcast-red px-7 py-4 font-mono text-xs font-medium tracking-[0.18em] text-studio-white uppercase transition-colors hover:bg-broadcast-red/90 disabled:opacity-60"
                >
                  <span>{submitting ? "Envoi en cours..." : "Envoyer le message"}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <span className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                  Aucune base de données · Transmission directe
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}