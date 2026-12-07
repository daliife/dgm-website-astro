import { describe, it, expect } from "vitest";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import WorkCard from "../../components/sections/WorkCard.astro";
import type { WorkEntry } from "../../types/ui";
import { TIMELINE_ICONS, isTimelineIcon } from "../../utils/icons";
import { education, work } from "@cv";

const baseJob: WorkEntry = {
  company: "Acme Corp",
  position: "Frontend Developer",
  url: "https://acme.com",
  startDate: "2022-01-01",
  endDate: "2024-06-01",
  summary: "Built and maintained the main web platform.",
  highlights: ["Reduced bundle size by 40%", "Led design system migration"],
};

describe("WorkCard", () => {
  it("renders position and company", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(WorkCard, {
      props: { job: baseJob },
    });

    expect(html).toContain("Frontend Developer");
    expect(html).toContain("Acme Corp");
  });

  it("renders company as a link", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(WorkCard, {
      props: { job: baseJob },
    });

    expect(html).toContain('href="https://acme.com"');
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
  });

  it("renders formatted dates in Catalan by default", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(WorkCard, {
      props: { job: baseJob, jobIndex: 0 },
    });

    expect(html).toContain("gen. del 2022");
    expect(html).toContain("juny del 2024");
  });

  it("shows Actualitat when endDate is not provided", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(WorkCard, {
      props: { job: { ...baseJob, endDate: undefined }, jobIndex: 0 },
    });

    expect(html).toContain("Actualitat");
  });

  it("renders summary when provided", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(WorkCard, {
      props: { job: baseJob },
    });

    expect(html).toContain("Built and maintained the main web platform.");
  });

  it("does not render summary section when not provided", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(WorkCard, {
      props: { job: { ...baseJob, summary: undefined } },
    });

    expect(html).not.toContain("Built and maintained");
  });

  it("renders highlights list", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(WorkCard, {
      props: { job: baseJob },
    });

    expect(html).toContain("Reduced bundle size by 40%");
    expect(html).toContain("Led design system migration");
  });

  it("starts with the notes collapsed", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(WorkCard, {
      props: { job: baseJob, jobIndex: 2 },
    });

    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('aria-controls="work-details-2"');
    expect(html).toContain('id="work-details-2"');
    expect(html).toContain("hidden");
    expect(html).toContain('data-i18n="ui.experience.expand"');
    expect(html).toContain("Mostrar els detalls");
    expect(html).toContain("Amagar els detalls");
  });

  it("renders list with summary only when highlights are empty", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(WorkCard, {
      props: { job: { ...baseJob, highlights: [] }, jobIndex: 0 },
    });

    expect(html).toContain("<ul");
    expect(html).toContain("Built and maintained the main web platform.");
  });

  it("renders a timeline marker with company initials when no logo is set", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(WorkCard, {
      props: { job: baseJob, jobIndex: 0 },
    });

    expect(html).toContain("timeline-rail");
    expect(html).toMatch(/>\s*AC\s*</);
    expect(html).not.toContain("bg-status-positive");
  });

  it("renders the role icon instead of initials when set", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(WorkCard, {
      props: { job: { ...baseJob, icon: "code" }, jobIndex: 0 },
    });

    expect(html).toContain(`d="${TIMELINE_ICONS.code}"`);
    expect(html).not.toMatch(/>\s*AC\s*</);
  });

  it("every cv.json work/education icon is a known timeline icon", () => {
    const icons = [...work, ...education]
      .map((entry) => (entry as { icon?: string }).icon)
      .filter((icon) => icon !== undefined);
    expect(icons.filter((icon) => !isTimelineIcon(icon))).toEqual([]);
  });

  it("uses the logo and marks the current role", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(WorkCard, {
      props: {
        job: { ...baseJob, endDate: undefined, logo: "/logos/acme.svg" },
        jobIndex: 0,
      },
    });

    expect(html).toContain('src="/logos/acme.svg"');
    expect(html).toContain("bg-status-positive");
  });

  it("does not render list when there is no summary or highlights", async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(WorkCard, {
      props: {
        job: { ...baseJob, summary: undefined, highlights: [] },
        jobIndex: 0,
      },
    });

    expect(html).not.toContain("<ul");
  });
});
