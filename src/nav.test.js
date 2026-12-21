import { fireEvent, render, screen, within } from "@testing-library/react";
import fs from "fs";
import path from "path";
import App from "./App";

const ROOT = path.join(__dirname, "..");

function read(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), "utf8");
}

const STATIC_PAGES = fs
  .readdirSync(path.join(ROOT, "public"), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => `public/${entry.name}/index.html`)
  .filter((file) => fs.existsSync(path.join(ROOT, file)))
  .sort();

const DROPDOWNS = [
  {
    summary: "The problem",
    links: [
      ["The problem with dealership software", "/the-problem-with-dealership-software"],
      ["Cut dealership software costs", "/cut-dealership-software-costs"],
      ["Best AI for car dealerships", "/best-ai-for-car-dealerships"],
      ["Dealership AI chatbot", "/dealership-ai-chatbot"],
    ],
  },
  {
    summary: "What we do",
    links: [
      ["AI consulting for car dealerships", "/ai-consulting-for-car-dealerships"],
      ["AI for car dealerships", "/ai-for-car-dealerships"],
      ["AI agent for car dealerships", "/ai-agent-for-car-dealerships"],
      ["AI receptionist and voice AI", "/ai-receptionist-for-car-dealerships"],
      ["AI for car sales", "/ai-for-car-sales"],
    ],
  },
  {
    summary: "How it works",
    links: [
      ["How dealership AI setup works", "/how-dealership-ai-setup-works"],
      ["Grok Bot for car dealerships", "/grok-bot-for-car-dealerships"],
      ["Grok Bot prompts for car dealerships", "/grok-bot-prompts-for-car-dealerships"],
      ["Examples", "#examples"],
    ],
  },
  {
    summary: "Who we help",
    links: [
      ["All dealership roles", "/ai-for-dealership-staff"],
      ["Salespeople", "/ai-for-car-salespeople"],
      ["Sales managers", "/ai-for-sales-managers"],
      ["General managers", "/ai-for-general-managers"],
      ["Service directors", "/ai-for-service-directors"],
      ["Service advisors", "/ai-for-service-advisors"],
      ["F&I managers", "/ai-for-f-and-i-managers"],
      ["BDC follow-up", "/ai-for-bdc-follow-up"],
      ["Receptionists", "/ai-for-dealership-receptionists"],
      ["Controllers", "/ai-for-dealership-controllers"],
    ],
  },
];

function navFrom(html) {
  const match = html.match(/<nav class="nav" aria-label="Primary">[\s\S]*?<\/nav>/);
  return match ? match[0] : "";
}

function stripCurrent(nav) {
  return nav
    .replaceAll(' aria-current="page"', "")
    .replaceAll(" nav-current", "");
}

test("homepage header uses five matching dropdowns and a book button", () => {
  render(<App />);
  const primary = screen.getByRole("navigation", { name: /primary/i });
  const menus = primary.querySelectorAll("details.nav-menu");
  expect(menus).toHaveLength(5);
  expect([...menus].map((menu) => menu.querySelector("summary").textContent)).toEqual([
    "The problem",
    "What we do",
    "How it works",
    "Who we help",
    "Guides",
  ]);

  DROPDOWNS.forEach(({ summary, links }) => {
    const menu = [...menus].find((item) => item.querySelector("summary").textContent === summary);
    links.forEach(([label, href]) => {
      expect(within(menu).getByRole("link", { name: label })).toHaveAttribute("href", href);
    });
  });

  const guides = primary.querySelector("details.guides-menu");
  expect(within(guides).getByRole("link", { name: "All guides" })).toHaveAttribute("href", "/guides");
  expect(within(guides).getByText("By role")).toBeInTheDocument();
  expect(within(guides).getByText("By topic")).toBeInTheDocument();
  expect(within(guides).getAllByRole("link").length).toBe(19);
  expect(within(primary).getByRole("link", { name: "Guides" })).toHaveAttribute("href", "/guides");
  expect(within(primary).getByRole("link", { name: /^book a call$/i })).toHaveAttribute(
    "href",
    "#book"
  );

  const headerCta = document.querySelector("a.header-cta");
  expect(headerCta).toHaveAttribute("href", "#book");
  expect(headerCta).toHaveTextContent("Book a call");
});

test("homepage mobile header book button closes the open menu", () => {
  render(<App />);
  const menu = screen.getByRole("button", { name: /menu/i });
  fireEvent.click(menu);
  expect(menu).toHaveAttribute("aria-expanded", "true");

  fireEvent.click(document.querySelector("a.header-cta"));
  expect(menu).toHaveAttribute("aria-expanded", "false");
});

test("opening one homepage dropdown closes the others", () => {
  render(<App />);
  const menus = [...document.querySelectorAll("nav.nav details.nav-menu")];
  fireEvent.click(menus[0].querySelector("summary"));
  expect(menus[0].open).toBe(true);

  fireEvent.click(menus[2].querySelector("summary"));
  expect(menus[2].open).toBe(true);
  expect(menus[0].open).toBe(false);
  expect(menus.filter((menu) => menu.open)).toHaveLength(1);
});

test("escape and outside click close every open homepage dropdown", () => {
  render(<App />);
  const menus = [...document.querySelectorAll("nav.nav details.nav-menu")];
  menus[1].open = true;
  menus[4].open = true;

  fireEvent.keyDown(document, { key: "Escape" });
  menus.forEach((menu) => expect(menu.open).toBe(false));

  menus[3].open = true;
  fireEvent.pointerDown(document.body);
  expect(menus[3].open).toBe(false);

  menus[3].open = true;
  fireEvent.pointerDown(menus[3].querySelector("summary"));
  expect(menus[3].open).toBe(true);
});

test("static page header book button closes the open mobile menu", () => {
  document.body.innerHTML = `
    <a class="button header-cta" href="#book">Book a call</a>
    <input class="nav-toggle" id="nav-toggle" type="checkbox" checked />
  `;
  const script = read("public/book-form.js");
  // Evaluate the shared static-page header behavior without submitting any form.
  // eslint-disable-next-line no-new-func
  new Function(script)();

  const toggle = document.getElementById("nav-toggle");
  expect(toggle.checked).toBe(true);
  fireEvent.click(document.querySelector("a.header-cta"));
  expect(toggle.checked).toBe(false);
});

test("static page script keeps one dropdown open and closes on escape or outside click", () => {
  document.body.innerHTML = navFrom(read("public/guides/index.html"));
  const script = read("public/book-form.js");
  // Evaluate the shared static-page menu behavior without submitting any form.
  // eslint-disable-next-line no-new-func
  new Function(script)();

  const nav = document.querySelector("nav.nav");
  const menus = [...nav.querySelectorAll("details.nav-menu")];
  fireEvent.click(menus[0].querySelector("summary"));
  expect(menus[0].open).toBe(true);

  fireEvent.click(menus[4].querySelector("summary"));
  expect(menus[4].open).toBe(true);
  expect(menus[0].open).toBe(false);

  fireEvent.keyDown(document, { key: "Escape" });
  menus.forEach((menu) => expect(menu.open).toBe(false));

  menus[1].open = true;
  fireEvent.pointerDown(document.body);
  expect(menus[1].open).toBe(false);
});

test("static pages share one nav structure with page-aware current states", () => {
  expect(STATIC_PAGES).toHaveLength(23);
  const book = read("public/book-form.js");
  const css = read("public/guide.css");
  const appCss = read("src/App.css");

  expect(book).toContain("details.nav-menu");
  expect(book).toContain("closeMenus");
  expect(book).toContain("Escape");
  expect(book).toContain("pointerdown");
  expect(css).toContain(".nav-menu summary::after");
  expect(css).toContain(".nav-menu.nav-current > summary");
  expect(css).toContain(".nav-menu.guides-menu");
  expect(css).toContain(".guides-mobile");
  expect(css).toContain(".header-cta");
  expect(css).toContain("white-space: nowrap");
  expect(appCss).toContain(".header-cta");
  expect(appCss).toContain("white-space: nowrap");
  expect(appCss).toContain(".nav-menu summary::after");
  expect(appCss).toContain("min-height: 2.75rem");
  expect(appCss).toContain("font-size: 1rem");
  expect(appCss).toContain("min-height: 3.6rem");
  expect(appCss).toContain("font-size: 1.2rem");
  expect(appCss).toContain("max-height: calc(100dvh - 5.75rem)");
  expect(css).toContain("max-height: calc(100dvh - 5.75rem)");

  const stripped = STATIC_PAGES.map((file) => stripCurrent(navFrom(read(file))));
  stripped.forEach((nav) => {
    expect(nav).toBe(stripped[0]);
    expect(nav).toContain("<summary>The problem</summary>");
    expect(nav).toContain("<summary>What we do</summary>");
    expect(nav).toContain("<summary>How it works</summary>");
    expect(nav).toContain("<summary>Who we help</summary>");
    expect(nav).toContain("<summary>Guides</summary>");
    expect(nav).toContain('href="/#examples">Examples</a>');
    expect(nav).toContain('class="guides-mobile" href="/guides"');
    expect(nav).toContain('<a class="button" href="#book">Book a call</a>');
    expect(nav.match(/<details class="nav-menu/g)).toHaveLength(5);
  });

  STATIC_PAGES.forEach((file) => {
    const html = read(file);
    const nav = navFrom(html);
    const pagePath = `/${path.basename(path.dirname(file))}`;
    const currentLinks = [...nav.matchAll(/<a\b[^>]*aria-current="page"[^>]*>/g)];
    expect(html).toContain('src="/book-form.js"');
    expect(html).toContain('id="book"');
    expect(html).toContain('<a class="button header-cta" href="#book">Book a call</a>');
    expect(nav).toContain('href="#book">Book a call</a>');
    expect(html).not.toMatch(/\bNick\b|Nicholas|Nick Jason/);

    if (pagePath === "/guides") {
      expect(nav).toContain('class="guides-mobile" href="/guides" aria-current="page"');
      expect(nav).toContain('href="/guides" aria-current="page">All guides</a>');
      expect(nav).toContain('class="nav-menu guides-menu nav-menu-wide nav-current"');
      return;
    }

    expect(nav).toContain(`href="${pagePath}" aria-current="page"`);
    currentLinks.forEach((match) => {
      expect(match[0]).toContain(`href="${pagePath}"`);
    });
    expect(nav).toMatch(/<details class="nav-menu[^"]*nav-current"/);
  });
});
