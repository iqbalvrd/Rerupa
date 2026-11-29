import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { HOME_ACTIONS, HOME_ARTWORKS, HOME_HERO_SLUG, HOME_STEPS, HOME_STORY, HOME_TEAM } from "./home";

const CONTENT = join(__dirname, "../../content/artworks");
const PUBLIC = join(__dirname, "../public");
const meta = (slug: string) => JSON.parse(readFileSync(join(CONTENT, slug, "meta.json"), "utf8"));

describe("home actions", () => {
  it("sends the main action to the museum walk-in", () => {
    expect(HOME_ACTIONS.primary).toEqual({ label: "Mulai melukis", href: "/museum" });
  });

  it("offers one action only, so the hero has a single, larger button", () => {
    expect(Object.keys(HOME_ACTIONS)).toEqual(["primary"]);
  });
});

describe("home collection", () => {
  it("lists the five published artworks with the title and artist from their meta.json", () => {
    expect(HOME_ARTWORKS).toHaveLength(5);
    for (const a of HOME_ARTWORKS) {
      const m = meta(a.slug);
      expect(a.title).toBe(m.title);
      expect(a.artist).toBe(m.artist ?? m.tradition);
    }
  });

  it("includes the hero artwork", () => {
    expect(HOME_ARTWORKS.map((a) => a.slug)).toContain(HOME_HERO_SLUG);
  });

  it("points every picture at a file that exists in public/", () => {
    const images = [
      ...HOME_ARTWORKS.flatMap((a) => [a.image, a.imageLarge]),
      ...HOME_STEPS.map((s) => s.image),
      ...HOME_STORY.panels.map((p) => p.image),
    ];
    for (const src of images) expect(existsSync(join(PUBLIC, src)), src).toBe(true);
  });
});

describe("home story", () => {
  it("only states facts that link to a source of the artwork's meta.json", () => {
    const urls = meta(HOME_STORY.slug).sources.map((s: { url: string }) => s.url);
    for (const p of HOME_STORY.panels) {
      expect(p.claim.type).toBe("fakta");
      expect(urls).toContain(p.claim.sourceUrl);
    }
  });

  it("labels every panel as a crop of the original", () => {
    for (const p of HOME_STORY.panels) expect(p.label).toBe("Potongan karya asli");
  });
});

describe("home team", () => {
  it("names the three makers with a role each", () => {
    expect(HOME_TEAM.map((p) => p.name)).toEqual(["Xavier", "Iqbal", "Sheva"]);
    for (const p of HOME_TEAM) expect(p.role.length).toBeGreaterThan(0);
  });
});

describe("home module", () => {
  const source = readFileSync(join(__dirname, "home.ts"), "utf8");

  it("never calls the API, so the page stands when the API is down", () => {
    expect(source).not.toMatch(/from "@\/lib\/api"/);
  });

  it("has no em dash in its copy", () => {
    expect(source).not.toContain("—");
  });
});
