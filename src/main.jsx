import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, Check, Copy, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import "./styles.css";

const navLinks = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Community", "#community"],
  ["Contact", "#contact"]
];

const trackedSections = ["about", "skills", "community", "contact"];

function handlePlaceholderLink(event, href) {
  if (href === "#") event.preventDefault();
}

const heroTags = [
  "Public Health Student",
  "Product Management Student",
  "Community Impact",
  "Health Tech",
  "Volunteer"
];

const skills = [
  {
    title: "Public Health",
    items: ["Health Education", "Health Promotion", "Community Wellbeing", "Disease Prevention"]
  },
  {
    title: "Product Management",
    items: ["Product Thinking", "User Research", "Problem Definition", "Feature Planning"]
  },
  {
    title: "Community Impact",
    items: ["Volunteerism", "Community Engagement", "Service", "Social Impact"]
  },
  {
    title: "Communication",
    items: ["Presentation", "Teamwork", "Leadership", "Storytelling"]
  },
  {
    title: "Technology Interest",
    items: ["Health Tech", "Digital Products", "Online Learning", "Practical Solutions"]
  },
  {
    title: "Personal Growth",
    items: ["Learning", "Confidence Building", "Networking", "Career Development"]
  }
];

const community = [
  {
    meta: "Community Service · Leadership · Active",
    title: "Rotaract Club",
    description:
      "A community focused space that supports service, leadership, teamwork, and positive social impact.",
    focus: "Community service, leadership, teamwork, volunteering, and people focused impact.",
    status: "Active"
  },
  {
    meta: "Volunteer Support · Community Impact",
    title: "Happy Smile Project",
    description: "A community initiative connected to service, compassion, support, and positive impact.",
    focus: "Volunteer support, compassion, community engagement, and service.",
    status: "Active"
  },
  {
    meta: "Youth Development · Growth · Network",
    title: "Success Africa Summit",
    description:
      "A growth and leadership platform that connects young people to ideas, learning, and opportunities.",
    focus: "Youth development, leadership, networking, personal growth, and confidence building.",
    status: "Participant"
  }
];

const education = [
  {
    year: "Present",
    title: "Public Health Student",
    institution: "Central University, Ghana",
    description:
      "Studying Public Health with interest in health promotion, community wellbeing, disease prevention, health education, and social impact."
  },
  {
    year: "2026",
    title: "Product Management Student",
    institution: "AC Academy",
    description:
      "Learning Product Management with a focus on product thinking, user research, problem definition, communication, digital products, and practical career growth."
  }
];

function App() {
  const { activeId, progress } = usePageInteraction(trackedSections);

  return (
    <main className="min-h-screen overflow-hidden bg-midnight text-ink">
      <Header activeId={activeId} progress={progress} />
      <Hero />
      <About />
      <Skills />
      <WorkSection id="community" number="03" title="Community experience" items={community} />
      <Education />
      <Contact />
    </main>
  );
}

function Header({ activeId, progress }) {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-line/90 bg-midnight/86 backdrop-blur-2xl">
      <div
        className="absolute bottom-0 left-0 h-px origin-left bg-accent/80 transition-transform duration-150"
        style={{ transform: `scaleX(${progress / 100})`, width: "100%" }}
      />
      <div className="mx-auto flex h-[4.75rem] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#top"
          className="grid h-11 w-11 place-items-center rounded-full border border-line bg-panel text-sm font-semibold tracking-[0.2em] text-ink shadow-card transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
        >
          GG
        </a>
        <nav className="hidden items-center gap-9 rounded-full border border-line bg-panel/70 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted shadow-card md:flex">
          {navLinks.map(([label, href]) => (
            <a
              key={label}
              href={href}
              aria-current={activeId === href.slice(1) ? "page" : undefined}
              className={`group relative transition ${activeId === href.slice(1) ? "text-accent" : "hover:text-accent"}`}
            >
              {label}
              <span className={`absolute -bottom-1 left-0 h-px bg-accent transition-all duration-300 ${activeId === href.slice(1) ? "w-full" : "w-0 group-hover:w-full"}`} />
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="rounded-full border border-ink bg-ink px-5 py-2.5 text-sm font-bold uppercase tracking-[0.14em] text-midnight shadow-card transition duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent"
        >
          Connect
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-14 px-5 pb-24 pt-36 sm:px-8 sm:pt-40 lg:grid-cols-[1.08fr_0.72fr] lg:px-10 lg:pt-32"
    >
      <div className="pointer-events-none absolute inset-x-5 top-24 -z-10 h-[34rem] rounded-[3rem] border border-line/50 bg-[radial-gradient(circle_at_18%_24%,rgba(134,191,248,0.10),transparent_28%),linear-gradient(135deg,rgba(16,24,39,0.96),rgba(11,18,32,0.2)_58%,rgba(24,34,54,0.62))] shadow-premium sm:inset-x-8 lg:inset-x-10" />
      <div className="pointer-events-none absolute left-5 right-5 top-32 -z-10 h-px opacity-80 soft-line sm:left-8 sm:right-8 lg:left-10 lg:right-10" />
      <div className="relative reveal">
        <p className="eyebrow mb-8 inline-flex items-center gap-3 rounded-full border border-line bg-panel/80 px-4 py-2 shadow-card">
          <span className="h-px w-9 bg-muted" />
          Portfolio — Accra, Ghana
        </p>
        <h1 className="max-w-4xl text-[4rem] font-black leading-[0.88] tracking-normal text-ink sm:text-[6.4rem] lg:text-[8.3rem]">
          Gemira
          <span className="block translate-x-1 font-display text-[0.92em] font-normal italic text-muted sm:translate-x-4">
            Governor
          </span>
        </h1>
        <div className="mt-10 flex max-w-3xl flex-wrap gap-3">
          {heroTags.map((tag) => (
            <span key={tag} className="rounded-md border border-line bg-panel/70 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-charcoal shadow-card">
              {tag}
            </span>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-base leading-8 text-charcoal sm:text-lg">
          I am a Public Health student at Central University, Ghana, currently studying Product Management at AC Academy.
          I am passionate about health, technology, community impact, education, and building meaningful solutions that
          help people grow.
        </p>
        <div className="mt-11 flex flex-wrap gap-4">
          <a href="#community" className="rounded-md border border-ink bg-ink px-7 py-3.5 text-sm font-bold uppercase tracking-[0.14em] text-midnight shadow-card transition duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent">
            View Work
          </a>
          <a href="#contact" className="rounded-md border border-line bg-panel/40 px-7 py-3.5 text-sm font-bold uppercase tracking-[0.14em] text-ink shadow-card transition duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent">
            Get in Touch
          </a>
        </div>
      </div>
      <aside className="relative rounded-md border border-line bg-panel/95 p-0 shadow-premium lg:mt-20 reveal">
        <div className="absolute -right-8 -top-8 -z-10 h-32 w-32 rounded-full bg-accent/10 blur-3xl" />
        <div className="flex items-center justify-between border-b border-line pb-5">
          <p className="eyebrow px-6 pt-6 sm:px-8 sm:pt-8">Profile</p>
          <span className="mr-6 mt-6 rounded-full border border-line bg-mist px-3 py-1 text-xs text-muted sm:mr-8 sm:mt-8">Accra</span>
        </div>
        <Info label="Status" value="Open to opportunities" status />
        <Info label="Current Focus" value="Public Health Student | Product Management Student" />
        <Info label="Location" value="Accra, Ghana" />
        <Info label="Email" value="governorgemira@gmail.com" href="mailto:governorgemira@gmail.com" />
        <Info label="WhatsApp" value="+233 53 777 1827" href="https://wa.me/233537771827" />
        <Info label="LinkedIn" value="View Profile" href="#" last />
      </aside>
    </section>
  );
}

function SectionHeader({ number, title }) {
  return (
    <div className="mb-12 grid gap-5 md:grid-cols-[96px_1fr] md:items-end">
      <div className="flex items-center gap-4 md:block">
        <span className="font-display text-3xl italic text-muted/70">{number}</span>
        <span className="h-px flex-1 bg-line md:mt-5 md:block md:w-12" />
      </div>
      <div>
        <p className="eyebrow mb-3">Section {number}</p>
        <h2 className="max-w-3xl text-3xl font-semibold tracking-normal text-ink sm:text-4xl lg:text-5xl">{title}</h2>
      </div>
    </div>
  );
}

function About() {
  const facts = [
    ["Based In", "Accra, Ghana"],
    ["Studying", "Public Health"],
    ["Learning", "Product Management"],
    ["Availability", "Open to Opportunities"]
  ];

  return (
    <section id="about" className="section reveal">
      <SectionHeader number="01" title="About me" />
      <div className="grid gap-8 lg:grid-cols-[1fr_0.72fr]">
        <div className="rounded-md border border-line bg-panel p-6 shadow-card sm:p-8 lg:p-10">
          <div className="max-w-3xl space-y-5 text-base leading-8 text-charcoal">
          <p className="text-xl leading-9 text-ink sm:text-2xl">
            I believe meaningful impact begins with understanding people and the problems they face.
          </p>
          <p>
            I am a Public Health student at Central University, Ghana, currently studying Product Management at AC Academy.
            My interests sit at the intersection of public health, technology, education, community development, and digital
            solutions.
          </p>
          <p>
            Through my involvement in spaces such as Rotaract Club, Happy Smile Project, and Success Africa Summit, I continue
            to build my interest in service, leadership, education, and positive social impact.
          </p>
          <p>
            I am currently learning how product thinking can help solve real problems and create better experiences for people
            and communities.
          </p>
          </div>
        </div>
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-3">
            {facts.map(([label, value]) => (
              <div key={label} className="premium-card p-5 reveal">
                <p className="eyebrow">{label}</p>
                <p className="mt-3 font-medium text-ink">{value}</p>
              </div>
            ))}
          </div>
          <div className="rounded-md border border-line bg-mist/60 p-7 font-display text-2xl italic leading-9 text-ink shadow-card">
            “Meaningful impact starts with understanding people.”
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Stat value="3+" text="Community spaces and growth platforms" />
            <Stat value="∞" text="Commitment to health, learning and community impact" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section reveal">
      <SectionHeader number="02" title="Skills & interests" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => (
          <article key={skill.title} className="premium-card p-6 sm:p-7 reveal">
            <p className="eyebrow mb-5">Interest area</p>
            <h3 className="text-xl font-semibold text-ink">{skill.title}</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {skill.items.map((item) => (
                <span key={item} className="rounded-md border border-line bg-mist/55 px-3 py-1.5 text-sm text-charcoal">
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function WorkSection({ id, number, title, items }) {
  return (
    <section id={id} className="section reveal">
      <SectionHeader number={number} title={title} />
      <div className="space-y-5">
        {items.map((item, index) => (
          <article key={item.title} className="premium-card grid gap-6 p-6 md:grid-cols-[78px_1fr_auto] md:p-8 lg:p-9 reveal">
            <span className="font-display text-4xl italic text-muted/60">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <p className="eyebrow">{item.meta}</p>
              <h3 className="mt-5 text-2xl font-semibold tracking-normal text-ink sm:text-3xl">{item.title}</h3>
              <p className="mt-4 max-w-3xl text-base leading-7 text-charcoal">{item.description}</p>
              <p className="mt-5 max-w-3xl border-t border-line pt-5 text-sm leading-6 text-muted">
                <span className="text-charcoal">Portfolio focus:</span> {item.focus}
              </p>
            </div>
            <div className="self-start rounded-md border border-line bg-mist px-4 py-2 text-sm text-charcoal shadow-card">
              {item.status}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section reveal">
      <SectionHeader number="04" title="Education" />
      <div className="space-y-5">
        {education.map((item) => (
          <article key={item.title} className="premium-card grid gap-5 p-6 md:grid-cols-[140px_1fr] md:p-8 lg:p-9 reveal">
            <p className="eyebrow">{item.year}</p>
            <div>
              <h3 className="text-2xl font-semibold text-ink sm:text-3xl">{item.title}</h3>
              <p className="mt-3 text-charcoal">{item.institution}</p>
              <p className="mt-4 max-w-3xl leading-7 text-muted">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
    window.setTimeout(() => setSent(false), 2800);
  }

  return (
    <section id="contact" className="section pb-10 reveal">
      <SectionHeader number="05" title="Get in touch" />
      <div className="grid gap-8 lg:grid-cols-[0.86fr_1fr]">
        <div className="rounded-md border border-line bg-panel p-6 shadow-card sm:p-8">
          <p className="max-w-2xl text-base leading-8 text-charcoal sm:text-lg">
            I am open to connecting with people in public health, product management, technology, education, community
            development, and social impact.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            <ContactCard icon={<Mail size={18} />} label="Email" value="governorgemira@gmail.com" href="mailto:governorgemira@gmail.com" copyValue="governorgemira@gmail.com" />
            <ContactCard icon={<Phone size={18} />} label="Phone" value="+233 53 777 1827" href="https://wa.me/233537771827" copyValue="+233 53 777 1827" />
            <ContactCard icon={<MapPin size={18} />} label="Location" value="Accra, Ghana" />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="https://wa.me/233537771827" icon={<MessageCircle size={16} />}>WhatsApp +233 53 777 1827</LinkButton>
            <LinkButton href="#" icon={<ArrowUpRight size={16} />}>LinkedIn Gemira Governor</LinkButton>
            <LinkButton href="mailto:governorgemira@gmail.com" icon={<Mail size={16} />}>Email Me</LinkButton>
          </div>
        </div>
        <form className="rounded-md border border-line bg-panel p-6 shadow-premium sm:p-8" onSubmit={handleSubmit}>
          <p className="eyebrow mb-3">Start a conversation</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Name" />
            <Input label="Email" type="email" />
          </div>
          <Input label="Subject" />
          <label className="mt-4 block">
            <span className="eyebrow">Message</span>
            <textarea className="mt-2 min-h-36 w-full resize-none rounded-md border border-line bg-midnight/55 px-4 py-3 text-ink outline-none transition placeholder:text-muted focus:border-accent focus:shadow-card" />
          </label>
          <button type="submit" className="mt-6 inline-flex items-center gap-2 rounded-md border border-ink bg-ink px-7 py-3.5 text-sm font-bold uppercase tracking-[0.14em] text-midnight shadow-card transition duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent">
            {sent ? "Message Ready" : "Send Message"} {sent ? <Check size={15} /> : <Send size={15} />}
          </button>
          {sent && <p className="mt-4 text-sm text-charcoal">Thanks. Use Email Me or WhatsApp for the fastest reply.</p>}
        </form>
      </div>
      <footer className="mt-20 flex flex-col gap-4 border-t border-line py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Gemira Governor · Accra, Ghana</p>
        <div className="flex gap-5">
          <a href="#" onClick={(event) => handlePlaceholderLink(event, "#")} className="hover:text-accent">LinkedIn</a>
          <a href="https://wa.me/233537771827" className="hover:text-accent">WhatsApp</a>
          <a href="mailto:governorgemira@gmail.com" className="hover:text-accent">Email</a>
        </div>
      </footer>
    </section>
  );
}

function Info({ label, value, href, last, status }) {
  const content = href ? (
    <a
      href={href}
      onClick={(event) => handlePlaceholderLink(event, href)}
      className="group inline-flex items-center gap-1 text-ink transition hover:translate-x-1 hover:text-accent"
    >
      {value} {label === "LinkedIn" && <ArrowUpRight size={14} />}
    </a>
  ) : (
    <span className="inline-flex items-center gap-2">
      {status && <span className="h-2 w-2 rounded-full bg-[#2f8f52] shadow-[0_0_0_5px_rgba(47,143,82,0.10)]" />}
      {value}
    </span>
  );

  return (
    <div className={last ? "px-6 py-6 sm:px-8" : "border-b border-line px-6 py-6 sm:px-8"}>
      <p className="eyebrow">{label}</p>
      <p className="mt-3 text-[0.95rem] font-medium leading-7 text-ink">{content}</p>
    </div>
  );
}

function Stat({ value, text }) {
  return (
    <div className="premium-card p-5">
      <p className="font-display text-4xl italic text-ink">{value}</p>
      <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
    </div>
  );
}

function ContactCard({ icon, label, value, href, copyValue }) {
  const [copied, setCopied] = useState(false);

  async function copyContact(event) {
    event.preventDefault();
    event.stopPropagation();
    if (!copyValue) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(copyValue);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = copyValue;
        textArea.setAttribute("readonly", "");
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  const details = (
    <>
      <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-md border border-line bg-panel text-accent">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="eyebrow">{label}</p>
        <p className="mt-1 break-words font-medium text-ink">{value}</p>
      </div>
    </>
  );

  return (
    <div className="group flex items-start gap-4 rounded-md border border-line bg-mist/45 p-5 shadow-card transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-mist hover:shadow-premium">
      {href ? <a href={href} className="flex min-w-0 flex-1 items-start gap-4">{details}</a> : details}
      {copyValue && (
        <button
          type="button"
          onClick={copyContact}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-line bg-panel text-muted transition hover:border-accent hover:text-accent"
          aria-label={`Copy ${label}`}
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
        </button>
      )}
    </div>
  );
}

function LinkButton({ href, icon, children }) {
  return (
    <a
      href={href}
      onClick={(event) => handlePlaceholderLink(event, href)}
      className="inline-flex items-center gap-2 rounded-md border border-line bg-mist/45 px-5 py-3 text-sm font-semibold text-ink shadow-card transition duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
    >
      {icon}
      {children}
    </a>
  );
}

function Input({ label, type = "text" }) {
  return (
    <label className="mt-4 block">
      <span className="eyebrow">{label}</span>
      <input type={type} className="mt-2 h-12 w-full rounded-md border border-line bg-midnight/55 px-4 text-ink outline-none transition placeholder:text-muted focus:border-accent focus:shadow-card" />
    </label>
  );
}

function usePageInteraction(sectionIds) {
  const [activeId, setActiveId] = useState("top");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const current = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      setProgress(Math.min(100, Math.max(0, current)));
    };

    if (!("IntersectionObserver" in window)) {
      window.addEventListener("scroll", updateProgress, { passive: true });
      updateProgress();

      return () => {
        window.removeEventListener("scroll", updateProgress);
      };
    }

    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-38% 0px -48% 0px", threshold: [0.15, 0.35, 0.55] }
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) navObserver.observe(section);
    });

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    return () => {
      navObserver.disconnect();
      window.removeEventListener("scroll", updateProgress);
    };
  }, [sectionIds]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((node) => node.classList.add("is-visible"));
      return undefined;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );

    document.querySelectorAll(".reveal").forEach((node) => revealObserver.observe(node));

    return () => revealObserver.disconnect();
  }, []);

  return { activeId, progress };
}

createRoot(document.getElementById("root")).render(<App />);
