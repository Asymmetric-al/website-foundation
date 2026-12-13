import { readFileSync } from "node:fs";

import { expect, test } from "@playwright/test";

import { routeElevation } from "../apps/web/src/lib/route-elevation.ts";
import { findTrip, trips } from "../apps/web/src/lib/trips.ts";

test("elevation distinguishes the feature, an estimate and a scenic flight profile", () => {
  const cases = [
    ["everest-expedition", "Summit", "Everest · 8,849 m"],
    ["everest-base-camp", "Viewpoint", "Kala Patthar · 5,545 m"],
    ["makalu-base-camp", "Base camp", "Makalu Base Camp · about 4,870 m"],
    ["manaslu-circuit", "Pass", "Larkya La · 5,160 m"],
    ["dolpo", "Pass", "Kang La (Ngadra La) · 5,350 m"],
    ["upper-mustang", "Pass", "Chogo La (Marang La) · about 4,280 m"],
    ["lower-mustang", "Temple stop", "Muktinath · about 3,800 m"],
    [
      "everest-helicopter",
      "Scenic overflight",
      "EBC & Kala Patthar · about 5,400 m",
    ],
    ["broad-peak", "Summit", "Broad Peak · 8,051 m"],
    ["nuptse", "Summit", "Nuptse I · 7,861 m"],
  ];

  for (const [slug, label, value] of cases) {
    const trip = findTrip(slug);

    if (!trip) {
      throw new Error(`Missing trip ${slug}`);
    }

    expect(routeElevation(trip)).toEqual({ label, value });
  }

  expect(trips.every((trip) => trip.elevation.metres > 0)).toBe(true);
});

test("Poon Hill has the same viewpoint elevation in the catalogue and on the detail page", async ({
  page,
}) => {
  const height = "Poon Hill · 3,210 m";
  await page.goto("/trips?region=Annapurna");
  const trip = page.getByRole("link", { name: /Poon Hill .*3,210 m/u });
  await expect(trip).toBeVisible();
  await trip.click();

  await expect(page).toHaveURL(/\/trips\/poon-hill(?:\?|$)/u);
  await expect(
    page.getByRole("main").getByText(height, { exact: true }).first()
  ).toBeVisible();
});

test("the reviewed elevation register covers every trip and matches the directory", async ({
  page,
}) => {
  const register = readFileSync("docs/elevations.md", "utf-8");
  const rows = register.split("\n").filter((row) => row.startsWith("| `"));
  expect(rows).toHaveLength(trips.length);
  await page.goto("/trips?view=list");

  const directory = await page
    .locator(".directory-list article a")
    .evaluateAll((links) =>
      links.map((link) => [
        link.getAttribute("href"),
        link.querySelector(".route-facts > div:nth-child(2)")?.textContent,
      ])
    );

  expect(directory).toHaveLength(trips.length);

  const listSections = await page.locator(".directory-list").allTextContents();
  const listCopy = listSections.join("\n");

  expect(listCopy).not.toContain("Ask for route height");
  expect(listCopy).not.toContain("Ask for flight profile");

  for (const trip of trips) {
    const { label, value } = routeElevation(trip);

    const listed = rows
      .find((row) => row.split("|")[1].trim() === `\`${trip.slug}\``)
      ?.split("|")[3]
      .trim();

    expect(listed, trip.slug).toBe(`${label} — ${value.replace(" · ", ", ")}`);
    expect(directory).toContainEqual([`/trips/${trip.slug}`, label + value]);
  }
});
