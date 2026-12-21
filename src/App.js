import { useEffect, useRef, useState } from "react";
import "./App.css";

// Destination for every "Book a call" control.
// Leave this empty until a real booking link is provided.
// An empty value scrolls those controls to the closing section.
export const BOOKING_URL = "";

const CLOSING_ID = "book";

export function bookingHref(url = BOOKING_URL) {
  const value = typeof url === "string" ? url.trim() : "";
  return value || `#${CLOSING_ID}`;
}

const NAV = [
  { href: "/the-problem-with-dealership-software", label: "The problem" },
  { href: "/ai-consulting-for-car-dealerships", label: "What we do" },
  { href: "/how-dealership-ai-setup-works", label: "How it works" },
  { href: "/ai-for-dealership-staff", label: "Who we help" },
];

const FOOTER_NAV = [
  ...NAV,
  { href: "#different", label: "How it's different" },
  { href: "#examples", label: "Examples" },
];

const PROBLEM_LINKS = [
  {
    href: "/the-problem-with-dealership-software",
    label: "The problem with dealership software",
    featured: true,
  },
  { href: "/cut-dealership-software-costs", label: "Cut dealership software costs" },
  { href: "/best-ai-for-car-dealerships", label: "Best AI for car dealerships" },
  { href: "/dealership-ai-chatbot", label: "Dealership AI chatbot" },
];

const WHAT_LINKS = [
  {
    href: "/ai-consulting-for-car-dealerships",
    label: "AI consulting for car dealerships",
    featured: true,
  },
  { href: "/ai-for-car-dealerships", label: "AI for car dealerships" },
  { href: "/ai-agent-for-car-dealerships", label: "AI agent for car dealerships" },
  { href: "/ai-receptionist-for-car-dealerships", label: "AI receptionist and voice AI" },
  { href: "/ai-for-car-sales", label: "AI for car sales" },
];

const HOW_LINKS = [
  {
    href: "/how-dealership-ai-setup-works",
    label: "How dealership AI setup works",
    featured: true,
  },
  { href: "/grok-bot-for-car-dealerships", label: "Grok Bot for car dealerships" },
  { href: "/grok-bot-prompts-for-car-dealerships", label: "Grok Bot prompts for car dealerships" },
  { href: "#examples", label: "Examples" },
];

const WHO_LINKS = [
  { href: "/ai-for-dealership-staff", label: "All dealership roles", featured: true },
  { href: "/ai-for-car-salespeople", label: "Salespeople" },
  { href: "/ai-for-sales-managers", label: "Sales managers" },
  { href: "/ai-for-general-managers", label: "General managers" },
  { href: "/ai-for-service-directors", label: "Service directors" },
  { href: "/ai-for-service-advisors", label: "Service advisors" },
  { href: "/ai-for-f-and-i-managers", label: "F&I managers" },
  { href: "/ai-for-bdc-follow-up", label: "BDC follow-up" },
  { href: "/ai-for-dealership-receptionists", label: "Receptionists" },
  { href: "/ai-for-dealership-controllers", label: "Controllers" },
];

function keepPanelInView(menu) {
  const panel = menu.querySelector(".nav-panel");
  if (!panel) {
    return;
  }
  panel.style.marginLeft = "";
  const compact =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(max-width: 1040px)").matches;
  if (!menu.open || compact) {
    return;
  }
  const pad = 16;
  const rect = panel.getBoundingClientRect();
  let shift = 0;
  if (rect.right > window.innerWidth - pad) {
    shift -= rect.right - (window.innerWidth - pad);
  }
  if (rect.left + shift < pad) {
    shift += pad - (rect.left + shift);
  }
  if (shift) {
    panel.style.marginLeft = `${shift}px`;
  }
}

function closeNavMenus(nav, except) {
  nav?.querySelectorAll("details.nav-menu").forEach((menu) => {
    if (menu !== except) {
      menu.open = false;
    }
  });
}

function NavLinks({ items, onClick }) {
  return items.map((item) => (
    <a
      key={item.href}
      className={item.featured ? "nav-featured" : undefined}
      href={item.href}
      onClick={onClick}
    >
      {item.label}
    </a>
  ));
}

const GUIDE_GROUPS = [
  {
    label: "By role",
    guides: [
      { href: "/ai-for-car-salespeople", label: "AI for car salespeople" },
      { href: "/ai-for-sales-managers", label: "AI for sales managers" },
      { href: "/ai-for-general-managers", label: "AI for general managers" },
      { href: "/ai-for-service-directors", label: "AI for service directors" },
      { href: "/ai-for-service-advisors", label: "AI for service advisors" },
      { href: "/ai-for-f-and-i-managers", label: "AI for F&I managers" },
      { href: "/ai-for-bdc-follow-up", label: "AI for BDC follow-up" },
      { href: "/ai-for-dealership-receptionists", label: "AI for dealership receptionists" },
      { href: "/ai-for-dealership-controllers", label: "AI for dealership controllers" },
    ],
  },
  {
    label: "By topic",
    guides: [
      { href: "/ai-for-car-dealerships", label: "AI for car dealerships" },
      { href: "/ai-for-car-sales", label: "AI for car sales" },
      { href: "/best-ai-for-car-dealerships", label: "Best AI for car dealerships" },
      { href: "/dealership-ai-chatbot", label: "Dealership AI chatbot" },
      { href: "/ai-receptionist-for-car-dealerships", label: "AI receptionist for car dealerships" },
      { href: "/ai-agent-for-car-dealerships", label: "AI agent for car dealerships" },
      { href: "/cut-dealership-software-costs", label: "Cut dealership software costs" },
      { href: "/grok-bot-for-car-dealerships", label: "Grok Bot for car dealerships" },
      { href: "/grok-bot-prompts-for-car-dealerships", label: "Grok Bot prompts for car dealerships" },
    ],
  },
];

function GuideLinks({ onClick }) {
  return GUIDE_GROUPS.map((group) => (
    <div key={group.label} className="guides-group">
      <p className="guides-label">{group.label}</p>
      {group.guides.map((guide) => (
        <a key={guide.href} href={guide.href} onClick={onClick}>
          {guide.label}
        </a>
      ))}
    </div>
  ));
}

const DIFFERENCES = [
  {
    label: "One-time fee.",
    text: "You pay once for the setup, not every month.",
  },
  {
    label: "You own it.",
    text: "The agents and workflows live in your own accounts, not ours.",
  },
  {
    label: "Nothing to rip out.",
    text: "Your DMS and CRM stay right where they are.",
  },
  {
    label: "Less dependence on big software companies.",
    text: "You stop renting tools for work your own AI can do.",
  },
];

const STEPS = [
  {
    label: "Book a call.",
    text: "Tell us your role and what's eating your day.",
  },
  {
    label: "We map it out.",
    text: "We look at the reports, the inbox, the follow-ups, and the repetitive work, then pick what AI should handle first.",
  },
  {
    label: "We build it with you.",
    text: "We write the prompts and set up the agents and workflows in your own AI tools.",
  },
  {
    label: "You run it.",
    text: "We show you how it works so your team can use it and adjust it on their own.",
  },
];

const ROLES = [
  {
    label: "Salespeople",
    href: "/ai-for-car-salespeople",
    text: "Stay on top of follow-ups, draft texts and emails faster, prep before a customer walks in, and keep your pipeline organized.",
  },
  {
    label: "Sales managers",
    href: "/ai-for-sales-managers",
    text: "See how each person is pacing against goal and get the numbers you need without building the report yourself.",
  },
  {
    label: "General managers",
    href: "/ai-for-general-managers",
    text: "Start each morning with a brief on units, pace against manufacturer objectives and selling days, salesperson performance, the service drive, and anything that needs your attention.",
  },
  {
    label: "Service directors",
    href: "/ai-for-service-directors",
    text: "Keep an eye on reviews and customer complaints, catch problems on the drive sooner, and cut down on daily reporting and email.",
  },
  {
    label: "Service advisors",
    href: "/ai-for-service-advisors",
    text: "Service advisors spend a big part of the day writing updates and explanations. An AI agent can draft them. The advisor reviews and sends.",
  },
  {
    label: "F&I managers",
    href: "/ai-for-f-and-i-managers",
    text: "Speed up the prep, paperwork, and follow-up that keep you from your next customer.",
  },
  {
    label: "BDC",
    href: "/ai-for-bdc-follow-up",
    text: "Your BDC already knows what a good follow-up looks like. The problem is volume.",
  },
  {
    label: "Receptionists",
    href: "/ai-for-dealership-receptionists",
    text: "Help sort calls and messages to the right department, draft call-back notes, and keep track of who still needs a return call.",
  },
  {
    label: "Controllers",
    href: "/ai-for-dealership-controllers",
    text: "Compare reports, summarize schedules, and draft month-end checklists, while the controller reviews and signs off.",
  },
];

const EXAMPLES = [
  "Build a GM's morning brief from existing reports, CSVs, and forwarded emails.",
  "Watch the store's reviews on Google, Yelp, and other sites, and alert the right person when a really good or really bad one comes in.",
  "Monitor an inbox for customer complaints and flag them before they grow.",
  "Answer questions on demand about pace, people, and performance.",
];

const CALL_FORM_ENDPOINT = "https://formspree.io/f/mpqbobry";

function CallForm() {
  const gotchaRef = useRef(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const missingName = !trimmedName;
    const missingContact = !trimmedPhone && !trimmedEmail;
    const emailInput = event.currentTarget.elements.email;

    if (missingName || missingContact) {
      if (missingName && missingContact) {
        setError("Add your name, and a phone or email.");
      } else if (missingName) {
        setError("Add your name.");
      } else {
        setError("Add a phone or email.");
      }
      setStatus("error");
      return;
    }

    if (
      trimmedEmail &&
      emailInput &&
      typeof emailInput.checkValidity === "function" &&
      !emailInput.checkValidity()
    ) {
      setError("Enter a valid email.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setError("");
    try {
      const response = await fetch(CALL_FORM_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          ...(trimmedPhone ? { phone: trimmedPhone } : {}),
          ...(trimmedEmail ? { email: trimmedEmail } : {}),
          notes: notes.trim(),
          _subject: "New Lidonick call request",
          _gotcha: gotchaRef.current ? gotchaRef.current.value : "",
        }),
      });
      if (!response.ok) {
        setError("Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setError("Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <p className="call-status" role="status">
        Thanks, we'll be in touch soon.
      </p>
    );
  }

  return (
    <form className="call-form" onSubmit={onSubmit} noValidate>
      {status === "error" ? (
        <p className="call-error" role="alert">
          {error}
        </p>
      ) : null}
      <p className="call-hint">Enter your name and either a phone number or email.</p>
      <label htmlFor="call-name">
        Name
        <input
          id="call-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </label>
      <label htmlFor="call-phone">
        Phone
        <input
          id="call-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          aria-invalid={status === "error" && !phone.trim() && !email.trim()}
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
        />
      </label>
      <label htmlFor="call-email">
        Email
        <input
          id="call-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          aria-invalid={status === "error" && !phone.trim() && !email.trim()}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>
      <label htmlFor="call-notes">
        Notes
        <textarea
          id="call-notes"
          name="notes"
          rows="4"
          placeholder="Your role and what takes the most time each week"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
        />
      </label>
      <input
        ref={gotchaRef}
        className="call-gotcha"
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <button className="button" type="submit" disabled={status === "sending"}>
        Book a call
      </button>
    </form>
  );
}

function ReadMore({ href, about }) {
  return (
    <a className="more" href={href}>
      Read more
      <span className="visually-hidden"> {about}</span>
      <span className="button-arrow" aria-hidden="true">
        →
      </span>
    </a>
  );
}

function BookCall({ className, onClick }) {
  const href = bookingHref();
  const external = /^https?:\/\//i.test(href);

  return (
    <a
      className={className}
      href={href}
      onClick={onClick}
      {...(external ? { rel: "noopener noreferrer", target: "_blank" } : {})}
    >
      Book a call
    </a>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.slice(1);
      if (!id) {
        return;
      }
      document.getElementById(id)?.scrollIntoView();
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) {
      return undefined;
    }

    const menus = [...nav.querySelectorAll("details.nav-menu")];

    const onSummaryClick = (event) => {
      event.preventDefault();
      const menu = event.currentTarget.parentElement;
      const willOpen = !menu.open;
      if (willOpen) {
        closeNavMenus(nav, menu);
      }
      menu.open = willOpen;
      keepPanelInView(menu);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        closeNavMenus(nav);
      }
    };
    const onPointerDown = (event) => {
      if (!nav.contains(event.target)) {
        closeNavMenus(nav);
      }
    };
    const onResize = () => {
      menus.forEach((menu) => keepPanelInView(menu));
    };

    menus.forEach((menu) => {
      menu.querySelector("summary")?.addEventListener("click", onSummaryClick);
    });
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      menus.forEach((menu) => {
        menu.querySelector("summary")?.removeEventListener("click", onSummaryClick);
      });
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site" id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="header">
        <div className="header-inner">
          <a className="logo" href="#top" onClick={closeMenu}>
            <img src={`${process.env.PUBLIC_URL}/favicon.svg`} alt="" width="28" height="28" />
            Lidonick
          </a>
          <BookCall className="button header-cta" onClick={closeMenu} />
          <button
            type="button"
            className="menu-btn"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
          <nav
            id="site-nav"
            ref={navRef}
            className={menuOpen ? "nav open" : "nav"}
            aria-label="Primary"
          >
            <details className="nav-menu">
              <summary>The problem</summary>
              <div className="nav-panel">
                <NavLinks items={PROBLEM_LINKS} onClick={closeMenu} />
              </div>
            </details>
            <details className="nav-menu">
              <summary>What we do</summary>
              <div className="nav-panel">
                <NavLinks items={WHAT_LINKS} onClick={closeMenu} />
              </div>
            </details>
            <details className="nav-menu">
              <summary>How it works</summary>
              <div className="nav-panel">
                <NavLinks items={HOW_LINKS} onClick={closeMenu} />
              </div>
            </details>
            <details className="nav-menu nav-menu-wide">
              <summary>Who we help</summary>
              <div className="nav-panel nav-panel-wide">
                <NavLinks items={WHO_LINKS} onClick={closeMenu} />
              </div>
            </details>
            <a className="guides-mobile" href="/guides" onClick={closeMenu}>
              Guides
            </a>
            <details className="nav-menu guides-menu nav-menu-wide">
              <summary>Guides</summary>
              <div className="nav-panel guides-panel nav-panel-wide">
                <a className="guides-all nav-featured" href="/guides" onClick={closeMenu}>
                  All guides
                </a>
                <GuideLinks onClick={closeMenu} />
              </div>
            </details>
            <BookCall className="button nav-cta" onClick={closeMenu} />
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero-wrap" aria-labelledby="hero-title">
          <div className="wrap hero">
            <div className="hero-copy">
              <h1 id="hero-title">You're only as good as your prompt.</h1>
              <p className="lead">
                Lidonick helps dealership teams set up their own AI agents and workflows, the
                right way, one time. We don't sell software. We bring the dealer knowledge and
                the prompt expertise so the AI you already have access to actually works for your
                store.
              </p>
              <div className="actions">
                <BookCall className="button" />
                <a className="button-secondary" href="#how">
                  How it works
                  <span className="button-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </div>
            </div>

            <figure className="brief">
              <figcaption className="brief-top">
                <span>What a well-prompted agent can do.</span>
              </figcaption>
              <ul className="preview-list">
                {EXAMPLES.map((example) => (
                  <li key={example}>{example}</li>
                ))}
              </ul>
            </figure>
          </div>
        </section>

        <section id="problem" className="section" aria-labelledby="problem-title">
          <div className="wrap split">
            <div>
              <p className="kicker">The problem</p>
              <h2 id="problem-title">Dealers are paying for software they could build themselves.</h2>
            </div>
            <div>
              <p>
                Every year brings another subscription, another long-term contract, and another
                tool that only does part of the job. Meanwhile, today's AI assistants can already
                handle much of that work, as long as they're set up with the right instructions.
                Most stores just don't have the time or the know-how to do it.
              </p>
              <ReadMore
                href="/the-problem-with-dealership-software"
                about="about the problem"
              />
            </div>
          </div>
        </section>

        <section id="what" className="section tone-band" aria-labelledby="what-title">
          <div className="wrap split">
            <div>
              <p className="kicker">What we do</p>
              <h2 id="what-title">Dealer experience plus prompt expertise.</h2>
            </div>
            <div>
              <p>
                We know how a dealership runs, and we know how to talk to AI. We sit down with your
                people, learn where their time goes, and build agents and agentic workflows in your
                own AI tools to take that work off their plate. When we're done, everything belongs
                to you.
              </p>
              <ReadMore
                href="/ai-consulting-for-car-dealerships"
                about="about what we do"
              />
            </div>
          </div>
        </section>

        <section id="different" className="section" aria-labelledby="different-title">
          <div className="wrap">
            <div className="section-head">
              <p className="kicker">How it's different</p>
              <h2 id="different-title">No subscriptions. No contracts. No SaaS.</h2>
            </div>
            <div className="cards">
              {DIFFERENCES.map((item, index) => (
                <article key={item.label} className="card">
                  <span className="card-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{item.label}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="section tone-band" aria-labelledby="how-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="how-title">How it works</h2>
            </div>
            <ol className="steps">
              {STEPS.map((step, index) => (
                <li key={step.label}>
                  <span className="step-num">{index + 1}</span>
                  <div>
                    <h3>{step.label}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <ReadMore href="/how-dealership-ai-setup-works" about="about how it works" />
          </div>
        </section>

        <section id="who" className="section" aria-labelledby="who-title">
          <div className="wrap">
            <div className="section-head">
              <p className="kicker">Who we help</p>
              <h2 id="who-title">Help for every seat in the store.</h2>
              <ReadMore href="/ai-for-dealership-staff" about="about who we help" />
            </div>
            <div className="role-sheet">
              {ROLES.map((role) => (
                <article key={role.label} className="role">
                  <h3>
                    <a href={role.href}>{role.label}</a>
                  </h3>
                  <p>{role.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="examples" className="section tone-band" aria-labelledby="examples-title">
          <div className="wrap">
            <div className="section-head">
              <p className="kicker">Examples</p>
              <h2 id="examples-title">What a well-prompted agent can do.</h2>
            </div>
            <ul className="statements">
              {EXAMPLES.map((example) => (
                <li key={example}>{example}</li>
              ))}
            </ul>
          </div>
        </section>

        <div className="mid-cta">
          <div className="wrap">
            <BookCall className="button" />
          </div>
        </div>

        <section className="section guides-home" aria-labelledby="guides-title">
          <div className="wrap">
            <h2 id="guides-title">Guides</h2>
            <div className="guide-index">
              {GUIDE_GROUPS.map((group) => (
                <div key={group.label}>
                  <h3>{group.label}</h3>
                  <ul>
                    {group.guides.map((guide) => (
                      <li key={guide.href}>
                        <a href={guide.href}>{guide.label}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id={CLOSING_ID} className="section tone-demo" aria-labelledby="closing-title">
          <div className="wrap closing">
            <div>
              <h2 id="closing-title">Find out what your AI can take off your plate.</h2>
              <p>
                Book a call. Tell us about your role, and we'll show you what's possible with
                tools you already have.
              </p>
            </div>
            <CallForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <div className="footer-brand">
            <p className="footer-line">
              Lidonick · Dealer and prompt expertise. One-time setup, no subscriptions.
            </p>
          </div>
          <nav className="footer-col" aria-label="Footer">
            {FOOTER_NAV.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <a href="/guides">All guides</a>
            <BookCall />
          </nav>
          {GUIDE_GROUPS.map((group) => (
            <nav key={group.label} className="footer-col" aria-label={group.label}>
              <p className="guides-label">{group.label}</p>
              {group.guides.map((guide) => (
                <a key={guide.href} href={guide.href}>
                  {guide.label}
                </a>
              ))}
            </nav>
          ))}
        </div>
      </footer>
    </div>
  );
}
