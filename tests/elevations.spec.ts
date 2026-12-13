import { readFileSync } from "node:fs";

import { expect, test } from "@playwright/test";

import { routeElevation } from "../apps/web/src/lib/route-elevation.ts";
import { trips } from "../apps/web/src/lib/trips.ts";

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
