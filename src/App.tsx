import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  GraduationCap,
  Award,
  Briefcase,
  Sparkles,
} from "lucide-react";

const NAV = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-background/75 border-b border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <a href="#top" className="font-display text-xl tracking-tight">
            Yogeshwari<span className="text-gold">.</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className="hover:text-foreground transition-colors"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href="mailto:yogeshwarisuresh08@gmail.com"
            className="hidden sm:inline-flex items-center gap-2 text-sm bg-primary text-primary-foreground px-4 py-2 rounded-full hover:bg-accent transition-colors"
          >
            Get in touch <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </header>

      <section id="top" className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 pt-20 pb-24 md:pt-32 md:pb-36">
          <div className="grid md:grid-cols-12 gap-10 items-end">
            <div className="md:col-span-8">
              <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground mb-8">
                <span className="w-10 h-px bg-foreground/40" />
                Portfolio · 2026
              </div>
              <h1 className="font-display text-5xl sm:text-7xl md:text-[5.5rem] leading-[0.95] tracking-tight">
                Yogeshwari
                <br />
                <span className="italic text-primary">Sureshkumar</span>
              </h1>
              <p className="mt-8 max-w-xl text-lg text-muted-foreground leading-relaxed">
                A Coimbatore-based B.Com graduate building a careful, dependable
                practice in
                <span className="text-foreground">
                  {" "}
                  accounting, taxation
                </span>{" "}
                and
                <span className="text-foreground">
                  {" "}
                  financial record-keeping
                </span>{" "}
                — guided by Tally Prime, Excel and a love for tidy ledgers.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
                <a
                  href="mailto:yogeshwarisuresh08@gmail.com"
                  className="inline-flex items-center gap-2 hover:text-primary"
                >
                  <Mail className="w-4 h-4" /> yogeshwarisuresh08@gmail.com
                </a>
                <a
                  href="tel:+919043658736"
                  className="inline-flex items-center gap-2 hover:text-primary"
                >
                  <Phone className="w-4 h-4" /> +91 90436 58736
                </a>
                <span className="inline-flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" /> Coimbatore, Tamil Nadu
                </span>
              </div>
            </div>

            <div className="md:col-span-4">
              <div className="relative border border-border bg-card rounded-2xl p-8 overflow-hidden">
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
                  At a glance
                </div>
                <dl className="mt-6 space-y-5">
                  {[
                    ["80%", "B.Com aggregate"],
                    ["90%", "Higher Secondary"],
                    ["3", "Internships completed"],
                    ["3", "Professional certifications"],
                  ].map(([k, v]) => (
                    <div
                      key={v}
                      className="flex items-baseline justify-between border-b border-dashed border-border pb-3 last:border-0"
                    >
                      <dt className="font-display text-3xl text-primary">
                        {k}
                      </dt>
                      <dd className="text-sm text-muted-foreground">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section
        id="about"
        kicker="01 — Profile"
        title="A steady hand for the numbers."
      >
        <div className="grid md:grid-cols-3 gap-10">
          <p className="md:col-span-2 text-xl md:text-2xl font-display leading-snug text-foreground/90">
            I'm looking for a challenging and positive workplace where I can
            keep learning and grow into a confident finance professional —
            <span className="italic text-primary">
              {" "}
              committed to dedication, accuracy and quiet hard work.
            </span>
          </p>
          <div className="space-y-4 text-sm text-muted-foreground">
            <p>
              My foundation is in commerce, but my curiosity sits with how a
              business actually keeps score — ledgers, taxes, reconciliations.
            </p>
            <p>
              I'm at my best when given clean processes and the time to learn
              them well.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="education"
        kicker="02 — Education"
        title="Foundations."
        icon={GraduationCap}
      >
        <div className="space-y-px bg-border rounded-xl overflow-hidden border border-border">
          {[
            {
              years: "2023 — 2026",
              degree: "Bachelor of Commerce (B.Com)",
              place: "Sri Ramakrishna College of Arts and Science for Women",
              score: "80%",
            },
            {
              years: "2022 — 2023",
              degree: "Higher Secondary Certificate",
              place: "S.E.S. Matric. Hr. Sec. School",
              score: "90%",
            },
          ].map((e) => (
            <div
              key={e.degree}
              className="bg-card p-8 grid md:grid-cols-12 gap-6 items-baseline"
            >
              <div className="md:col-span-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">
                {e.years}
              </div>
              <div className="md:col-span-7">
                <h3 className="font-display text-2xl">{e.degree}</h3>
                <p className="text-muted-foreground mt-1 text-sm">{e.place}</p>
              </div>
              <div className="md:col-span-2 md:text-right font-display text-3xl text-primary">
                {e.score}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="experience"
        kicker="03 — Experience"
        title="Internships."
        icon={Briefcase}
      >
        <ol className="relative border-l border-border ml-3 space-y-12">
          {[
            {
              role: "Accounting Intern",
              org: "Erfolg Steel Industries Pvt. Ltd.",
              desc: "Assisted in maintaining financial records and learned the fundamentals of Tally-based accounting standards across daily entries and reconciliations.",
            },
            {
              role: "Accounting Intern",
              org: "Deccan Industries",
              desc: "Gained exposure to end-to-end accounting procedures and how a working office operates around its books.",
            },
            {
              role: "Customer Support Executive",
              org: "ABC Career Guidance Program Pvt. Ltd.",
              desc: "Supported guidance activities and student coordination — handled call follow-ups and maintained accurate student records and call logs.",
            },
          ].map((x, i) => (
            <li key={i} className="pl-8 relative">
              <span className="absolute -left-[7px] top-2 w-3 h-3 rounded-full bg-primary ring-4 ring-background" />
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-gold mb-2">
                Internship 0{i + 1}
              </div>
              <h3 className="font-display text-3xl">{x.role}</h3>
              <p className="text-primary mt-1">{x.org}</p>
              <p className="text-muted-foreground mt-3 max-w-2xl leading-relaxed">
                {x.desc}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="skills"
        kicker="04 — Toolkit"
        title="Skills & certifications."
        icon={Award}
      >
        <div className="grid md:grid-cols-2 gap-8">
          <Card title="Technical">
            <ul className="space-y-3">
              {[
                "MS Office — Word, Excel, PowerPoint",
                "Tally Prime 4.1",
                "GST · TDS · BRS workflows",
                "Bookkeeping & ledgers",
              ].map((s) => (
                <li key={s} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary" />{" "}
                  {s}
                </li>
              ))}
            </ul>
          </Card>
          <Card title="Certifications">
            <ul className="space-y-4">
              {[
                [
                  "Digital Accounting Solutions — Tally Prime 4.1",
                  "GST, TDS & BRS · 2024",
                ],
                ["Excel for Beginners", "Great Learning Academy · 2023"],
                ["Digital Marketing", "Great Learning Academy · 2023"],
              ].map(([t, m]) => (
                <li
                  key={t}
                  className="border-b border-dashed border-border pb-3 last:border-0"
                >
                  <div className="font-medium">{t}</div>
                  <div className="text-xs text-muted-foreground mt-1 font-mono uppercase tracking-wider">
                    {m}
                  </div>
                </li>
              ))}
            </ul>
          </Card>
          <Card title="Soft skills">
            <div className="flex flex-wrap gap-2">
              {[
                "Adaptability",
                "Teamwork",
                "Time management",
                "Attention to detail",
                "Reliability",
              ].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 text-sm border border-border rounded-full bg-background"
                >
                  {t}
                </span>
              ))}
            </div>
          </Card>
          <Card title="Languages">
            <div className="space-y-4">
              {[
                ["English", "Professional"],
                ["Tamil", "Native"],
              ].map(([l, lv]) => (
                <div key={l} className="flex items-baseline justify-between">
                  <span className="font-display text-2xl">{l}</span>
                  <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    {lv}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Section>

      <Section
        id="contact"
        kicker="05 — Contact"
        title="Let's talk."
        icon={Sparkles}
      >
        <div className="rounded-2xl border border-border bg-primary text-primary-foreground p-10 md:p-16 relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-gold/30 blur-3xl" />
          <div className="relative">
            <h3 className="font-display text-4xl md:text-6xl max-w-3xl leading-tight">
              Open to opportunities in{" "}
              <span className="italic text-gold">accounting, finance</span> and
              back-office roles.
            </h3>
            <div className="mt-10 grid sm:grid-cols-3 gap-6 text-sm">
              <a href="mailto:yogeshwarisuresh08@gmail.com" className="group">
                <div className="text-xs uppercase tracking-[0.2em] opacity-60 font-mono mb-2">
                  Email
                </div>
                <div className="text-lg group-hover:text-gold transition-colors break-all">
                  yogeshwarisuresh08@gmail.com
                </div>
              </a>
              <a href="tel:+919043658736" className="group">
                <div className="text-xs uppercase tracking-[0.2em] opacity-60 font-mono mb-2">
                  Phone
                </div>
                <div className="text-lg group-hover:text-gold transition-colors">
                  +91 90436 58736
                </div>
              </a>
              <div>
                <div className="text-xs uppercase tracking-[0.2em] opacity-60 font-mono mb-2">
                  Location
                </div>
                <div className="text-lg">Coimbatore, Tamil Nadu</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <footer className="border-t border-border mt-24">
        <div className="mx-auto max-w-6xl px-6 py-10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
          <span>© 2026 Yogeshwari Sureshkumar</span>
          <span>Crafted with care · Coimbatore</span>
        </div>
      </footer>
    </div>
  );
}

function Section({
  id,
  kicker,
  title,
  icon: Icon,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  icon?: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="mx-auto max-w-6xl px-6 py-20 md:py-28 border-t border-border/60"
    >
      <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
        <div>
          <div className="text-xs font-mono uppercase tracking-[0.25em] text-gold mb-3">
            {kicker}
          </div>
          <h2 className="font-display text-4xl md:text-6xl tracking-tight max-w-3xl">
            {title}
          </h2>
        </div>
        {Icon && <Icon className="w-8 h-8 text-primary/40" />}
      </div>
      {children}
    </section>
  );
}

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border border-border bg-card rounded-2xl p-8">
      <div className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground mb-5">
        {title}
      </div>
      <div className="text-foreground">{children}</div>
    </div>
  );
}
