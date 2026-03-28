import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Blocks,
  Building2,
  ChevronRight,
  ClipboardCheck,
  HardHat,
  Leaf,
  Mail,
  MapPinned,
  ShieldCheck,
  SunMedium,
} from "lucide-react";

export const metadata: Metadata = {
  title: "MASOTECH GROUP | Ingénierie, Construction & Performance",
  description:
    "MASOTECH GROUP est une entreprise d’ingénierie, construction, gestion de projets, énergies renouvelables et QHSE. L’ingénierie maîtrisée, la performance assurée.",
  keywords: [
    "MASOTECH GROUP",
    "ingénierie",
    "construction",
    "gestion de projets",
    "énergies renouvelables",
    "QHSE",
    "Sénégal",
    "entreprise de construction",
  ],
  openGraph: {
    title: "MASOTECH GROUP",
    description: "L’ingénierie maîtrisée, la performance assurée.",
    url: "https://www.masotechgroup.com",
    siteName: "MASOTECH GROUP",
    type: "website",
  },
};

const services = [
  {
    title: "Ingénierie & études techniques",
    description:
      "Conception, études, dimensionnement et assistance technique pour des projets exigeants.",
    icon: Building2,
  },
  {
    title: "Construction & exécution",
    description:
      "Pilotage et réalisation d’ouvrages avec une exigence élevée en qualité, coût et délais.",
    icon: HardHat,
  },
  {
    title: "Gestion de projets",
    description:
      "Structuration, coordination et management opérationnel de projets complexes publics et privés.",
    icon: ClipboardCheck,
  },
  {
    title: "Suivi et contrôle de chantier",
    description:
      "Supervision terrain, coordination des intervenants et contrôle de conformité des travaux.",
    icon: BadgeCheck,
  },
  {
    title: "Énergies renouvelables",
    description:
      "Solutions durables et performantes pour accompagner la transition énergétique des projets.",
    icon: SunMedium,
  },
  {
    title: "QHSE",
    description:
      "Mise en œuvre d’une culture Qualité, Hygiène, Sécurité et Environnement au service de la performance.",
    icon: ShieldCheck,
  },
];

const projects = [
  {
    title: "Programme hospitalier à haute exigence technique",
    category: "Santé / Bâtiment",
    description:
      "Coordination technique, supervision et maîtrise des exigences de qualité sur un projet complexe à forte valeur stratégique.",
    image: "/project1.jpg",
  },
  {
    title: "Infrastructure publique structurante",
    category: "Infrastructures",
    description:
      "Pilotage d’exécution, contrôle de chantier et suivi méthodique des performances opérationnelles.",
    image: "/project2.jpg",
  },
  {
    title: "Système énergétique à vocation durable",
    category: "Énergie",
    description:
      "Déploiement d’une approche orientée efficacité, fiabilité technique et intégration de solutions durables.",
    image: "/project3.jpg",
  },
];

const sectors = [
  "Bâtiments",
  "Infrastructures",
  "Énergie",
  "Projets publics et privés",
];

const strengths = [
  {
    title: "Expertise technique",
    description:
      "Une maîtrise rigoureuse des enjeux d’ingénierie, de construction et d’exécution.",
  },
  {
    title: "Approche QHSE",
    description:
      "Des standards élevés pour sécuriser les opérations et renforcer la durabilité des projets.",
  },
  {
    title: "Fiabilité opérationnelle",
    description:
      "Des méthodes structurées, un pilotage clair et un engagement fort sur les résultats.",
  },
  {
    title: "Culture de la performance",
    description:
      "Une vision orientée impact, qualité d’exécution et durabilité des investissements.",
  },
];

const stats = [
  { value: "5+", label: "Pôles d’expertise stratégiques" },
  { value: "100%", label: "Approche orientée qualité et conformité" },
  { value: "QHSE", label: "Intégré au pilotage des opérations" },
  { value: "360°", label: "Vision globale du projet" },
];

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto mb-16 max-w-3xl text-center">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-amber-400/80">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-white/60 md:text-lg">
        {description}
      </p>
    </div>
  );
}

function ServiceCard({
  title,
  description,
  icon: Icon,
}: {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 hover:border-amber-400/30 hover:bg-white/[0.06] hover:shadow-[0_0_50px_rgba(251,191,36,0.08)]">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-400/8 via-transparent to-cyan-400/8 opacity-0 transition duration-300 group-hover:opacity-100" />
      <div className="relative">
        <div className="mb-5 inline-flex rounded-2xl border border-white/10 bg-black/30 p-3.5 text-amber-300">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <p className="mt-3 leading-7 text-white/62">{description}</p>
      </div>
    </div>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
      <div className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
        {value}
      </div>
      <p className="mt-2 text-sm leading-6 text-white/55">{label}</p>
    </div>
  );
}

function ProjectCard({
  title,
  category,
  description,
  image,
}: {
  title: string;
  category: string;
  description: string;
  image: string;
}) {
  return (
    <div className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 hover:border-amber-400/30 hover:bg-white/[0.06]">
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
        <div className="absolute left-5 top-5 inline-flex rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-300 backdrop-blur-md">
          {category}
        </div>
      </div>

      <div className="p-7">
        <h3 className="text-2xl font-semibold leading-tight text-white">
          {title}
        </h3>
        <p className="mt-4 leading-7 text-white/62">{description}</p>

        <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white/70 transition group-hover:text-white">
          Projet structuré
          <ArrowRight className="h-4 w-4" />
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#05070b] text-white">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-1/2 top-[-120px] h-[440px] w-[440px] -translate-x-1/2 rounded-full bg-amber-400/12 blur-3xl" />
        <div className="absolute right-[6%] top-[18%] h-[340px] w-[340px] rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-[10%] left-[8%] h-[280px] w-[280px] rounded-full bg-white/5 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.07),transparent_28%),linear-gradient(to_bottom,rgba(255,255,255,0.03),transparent)]" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/35 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-24 w-[280px]">
              <img
                src="/logo-masotech2.png"
                alt="MASOTECH GROUP"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.25em] text-white">
                MASOTECH GROUP
              </p>
              <p className="text-xs text-white/45">
                L’ingénierie maîtrisée, la performance assurée
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <a href="#services" className="text-sm text-white/65 transition hover:text-white">
              Services
            </a>
            <a href="#apropos" className="text-sm text-white/65 transition hover:text-white">
              À propos
            </a>
            <a href="#domaines" className="text-sm text-white/65 transition hover:text-white">
              Domaines
            </a>
            <a href="#contact" className="text-sm text-white/65 transition hover:text-white">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-5 py-2.5 text-sm font-medium text-amber-300 transition hover:bg-amber-400/20"
          >
            Demander un devis
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="/background1.jpg"
            alt="background"
            className="h-full w-full object-cover scale-105 opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 pb-16 pt-24 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:pb-24 lg:pt-32">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-white/68 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              Groupe d’ingénierie • Construction • QHSE
            </div>

            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight text-white md:text-7xl">
              Bâtir avec rigueur.
              <br />
              Exécuter avec maîtrise.
            </h1>

            <p className="mt-6 max-w-2xl text-xl font-medium text-amber-300 md:text-2xl">
              MASOTECH GROUP
            </p>

            <p className="mt-4 max-w-2xl text-lg leading-8 text-white/62">
              L’ingénierie maîtrisée, la performance assurée. Nous accompagnons
              les projets ambitieux avec une approche structurée, crédible et
              orientée résultats, de l’étude à l’exécution.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3.5 text-sm font-semibold text-black transition hover:scale-[1.02] hover:bg-amber-300"
              >
                Demander un devis
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/[0.08]"
              >
                Découvrir nos services
                <ChevronRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-12 grid max-w-2xl grid-cols-2 gap-4 md:grid-cols-4">
              {stats.map((item) => (
                <StatCard key={item.label} value={item.value} label={item.label} />
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-[36px] bg-gradient-to-br from-amber-400/10 via-transparent to-cyan-400/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.03] p-6 shadow-2xl backdrop-blur-2xl">
              <div className="rounded-[28px] border border-white/10 bg-[#0b0f15] p-8">
                <div className="flex items-start justify-between gap-6 border-b border-white/10 pb-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-white/40">
                      Vision institutionnelle
                    </p>
                    <h3 className="mt-3 text-3xl font-semibold leading-tight text-white">
                      Un partenaire fiable pour les projets à haute exigence
                    </h3>
                  </div>
                  <div className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-3 text-amber-300">
                    <Blocks className="h-7 w-7" />
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  {[
                    "Pilotage rigoureux des coûts, délais et standards de qualité",
                    "Encadrement QHSE intégré au cœur des opérations",
                    "Intervention sur projets publics, privés et techniques",
                    "Positionnement premium, crédible et orienté performance",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm leading-6 text-white/68"
                    >
                      {item}
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                      Positionnement
                    </p>
                    <p className="mt-2 text-lg font-semibold text-white">
                      Premium & institutionnel
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                      Signature
                    </p>
                    <p className="mt-2 text-lg font-semibold text-white">
                      Méthode • Qualité • Exécution
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-8 lg:grid-cols-4 lg:px-8">
          {[
            "Ingénierie de précision",
            "Gestion rigoureuse des projets",
            "Culture QHSE intégrée",
            "Vision durable et performante",
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm text-white/70 backdrop-blur-xl"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
        <SectionTitle
          eyebrow="Nos services"
          title="Des expertises structurées pour des projets complexes"
          description="Une offre complète pour concevoir, exécuter, superviser et sécuriser les projets avec un niveau d’exigence conforme aux attentes des acteurs institutionnels et des investisseurs."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </section>

      <section id="projets" className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
          <SectionTitle
            eyebrow="Projets"
            title="Des références qui traduisent notre capacité d’exécution"
            description="Nos interventions s’inscrivent dans une logique de rigueur, de coordination et de performance, sur des projets techniques, institutionnels et opérationnels."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </div>
      </section>



      <section id="galerie" className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
  <SectionTitle
    eyebrow="Galerie"
    title="Un aperçu visuel de nos réalisations"
    description="Quelques images illustrant nos interventions, notre rigueur d’exécution et la diversité de nos projets."
  />

  <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
    
    {/* IMAGE 1 */}
    <div className="group relative overflow-hidden rounded-[24px] border border-white/10">
      <img
        src="/project4.webp"
        className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-end p-5">
        <p className="text-white font-semibold">Projet hospitalier</p>
      </div>
    </div>

    {/* IMAGE 2 */}
    <div className="group relative overflow-hidden rounded-[24px] border border-white/10">
      <img
        src="/project5.webp"
        className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-end p-5">
        <p className="text-white font-semibold">Infrastructure</p>
      </div>
    </div>

    {/* IMAGE 3 */}
    <div className="group relative overflow-hidden rounded-[24px] border border-white/10">
      <img
        src="/project6.webp"
        className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-end p-5">
        <p className="text-white font-semibold">Énergie</p>
      </div>
    </div>

    {/* IMAGE 4 */}
    <div className="group relative overflow-hidden rounded-[24px] border border-white/10">
      <img
        src="/project7.jpg"
        className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-end p-5">
        <p className="text-white font-semibold">Chantier</p>
      </div>
    </div>

    {/* IMAGE 5 */}
    <div className="group relative overflow-hidden rounded-[24px] border border-white/10">
      <img
        src="/project8.jpg"
        className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-end p-5">
        <p className="text-white font-semibold">Ouvrage technique</p>
      </div>
    </div>

    {/* IMAGE 6 */}
    <div className="group relative overflow-hidden rounded-[24px] border border-white/10">
      <img
        src="/project9.jpg"
        className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-end p-5">
        <p className="text-white font-semibold">Projet public</p>
      </div>
    </div>

  </div>
</section>


      <section id="apropos" className="border-y border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-28 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-400/80">
              À propos
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Une approche sérieuse, technique et orientée résultat
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-white/62">
            <p>
              MASOTECH GROUP se positionne comme une entreprise de référence dans
              les domaines de l’ingénierie, de la construction, de la gestion de
              projets, des énergies renouvelables et du QHSE.
            </p>
            <p>
              Notre approche repose sur la discipline opérationnelle, la
              précision technique, la maîtrise des risques et la recherche de
              performance durable à chaque phase du projet.
            </p>
            <p>
              Nous construisons une relation de confiance avec nos partenaires en
              privilégiant la rigueur, la lisibilité des processus et la qualité
              d’exécution.
            </p>
          </div>
        </div>
      </section>

      <section id="domaines" className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
        <SectionTitle
          eyebrow="Domaines d’intervention"
          title="Des capacités adaptées à plusieurs environnements de projet"
          description="Nous intervenons sur des programmes techniques, institutionnels et opérationnels avec une logique de solidité, de conformité et d’efficacité."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {sectors.map((sector) => (
            <div
              key={sector}
              className="rounded-[28px] border border-white/10 bg-white/[0.04] p-8 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.06]"
            >
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-black/30 text-cyan-300">
                <Leaf className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-white">{sector}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
          <SectionTitle
            eyebrow="Pourquoi nous choisir"
            title="Une promesse de maîtrise à chaque étape du cycle projet"
            description="Notre valeur repose sur la combinaison entre compétence métier, cadre QHSE, exigence d’exécution et culture de la responsabilité."
          />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {strengths.map((item) => (
              <div
                key={item.title}
                className="rounded-[28px] border border-white/10 bg-black/25 p-7 backdrop-blur-xl transition hover:border-amber-400/30 hover:bg-white/[0.04]"
              >
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 leading-7 text-white/60">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-28 lg:px-8">
        <SectionTitle
          eyebrow="Contact"
          title="Parlons de votre prochain projet"
          description="Échangeons sur vos besoins en ingénierie, exécution, supervision, énergie et performance QHSE."
        />

        <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-2xl">
            <form className="grid gap-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-white/70">Nom</label>
                  <input
                    type="text"
                    placeholder="Votre nom"
                    className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-amber-400/40"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm text-white/70">Email</label>
                  <input
                    type="email"
                    placeholder="Votre email"
                    className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-amber-400/40"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm text-white/70">Entreprise</label>
                <input
                  type="text"
                  placeholder="Nom de l’entreprise"
                  className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-amber-400/40"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-white/70">Message</label>
                <textarea
                  rows={6}
                  placeholder="Décrivez votre besoin ou votre projet"
                  className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-amber-400/40"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-amber-400 px-6 py-3.5 text-sm font-semibold text-black transition hover:scale-[1.02] hover:bg-amber-300"
              >
                Envoyer la demande
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-2xl">
              <h3 className="text-2xl font-semibold text-white">
                Informations de contact
              </h3>

              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl border border-white/10 bg-black/30 p-3 text-amber-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/45">Email</p>
                    <a
                      href="mailto:contact@masotechgroup.com"
                      className="text-white/85 transition hover:text-amber-300"
                    >
                      contact@masotechgroup.com 
                    </a>
                  </div>
                </div>


                <div className="flex items-start gap-4">
  <div className="rounded-2xl border border-white/10 bg-black/30 p-3 text-green-400">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 5h2l3.6 7.59-1.35 2.44A1 1 0 008 17h9v-2H8.42a.25.25 0 01-.22-.37L9.1 13h5.45a1 1 0 00.92-.63l3.24-7.24A1 1 0 0018.84 4H5.21l-.94-2H1v2h2zm0 0l3 6"
      />
    </svg>
  </div>

  <div>
    <p className="text-sm text-white/45">Téléphone</p>
    <a
      href="tel:+221778643434"
      className="text-white/85 transition hover:text-green-400"
    >
      77-864-34-34
    </a>
  </div>
</div>

<div className="flex items-start gap-4">
  <div className="rounded-2xl border border-white/10 bg-black/30 p-3 text-cyan-300">
    <MapPinned className="h-5 w-5" />
  </div>
  <div>
    <p className="text-sm text-white/45">Adresse</p>
    <p className="text-white/85">
      Villa 327, Rue SC-05<br />
      Sacré-Cœur 2, Dakar, Sénégal
    </p>
  </div>
</div>

                <div className="flex items-start gap-4">
                  <div className="rounded-2xl border border-white/10 bg-black/30 p-3 text-cyan-300">
                    <MapPinned className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/45">Site web</p>
                    <a
                      href="https://www.masotechgroup.com"
                      target="_blank"
                      rel="noreferrer"
                      className="text-white/85 transition hover:text-cyan-300"
                    >
                      www.masotechgroup.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[32px] border border-amber-400/20 bg-gradient-to-br from-amber-400/10 to-transparent p-8 backdrop-blur-2xl">
              <p className="text-xs uppercase tracking-[0.28em] text-amber-300/80">
                Engagement
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-white">
                Une exécution maîtrisée au service d’objectifs ambitieux
              </h3>
              <p className="mt-4 leading-7 text-white/62">
                MASOTECH GROUP accompagne les organisations qui recherchent un
                partenaire sérieux, structuré et visuellement crédible, capable
                de porter des projets de grande valeur avec discipline.
              </p>
            </div>
          </div>
        </div>
      </section>

<div className="text-center py-12">
  <h2 className="text-3xl font-semibold">Notre localisation</h2>
</div>


      <section className="w-full">
  <div className="w-full h-[500px] md:h-[600px]">
    <iframe
      src="https://maps.google.com/maps?q=Sacré-Cœur%202,%20Dakar,%20Sénégal&t=&z=15&ie=UTF8&iwloc=&output=embed"
      className="w-full h-full border-0"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    ></iframe>
  </div>
</section>

      <footer className="border-t border-white/10 bg-black/35">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="text-lg font-semibold tracking-[0.18em] text-white">
              MASOTECH GROUP
            </p>
            <p className="mt-2 text-sm text-white/45">
              L’ingénierie maîtrisée, la performance assurée
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-white/50">
            <a href="#services" className="transition hover:text-white">
              Services
            </a>
            <a href="#apropos" className="transition hover:text-white">
              À propos
            </a>
            <a href="#domaines" className="transition hover:text-white">
              Domaines
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}