export const illustrations = [
  { label: "Boudha stupa", value: "boudha" },
  { label: "Langtang Valley", value: "langtang" },
  { label: "Gokyo lakes", value: "gokyo" },
  { label: "Upper Mustang", value: "mustang" },
];

export const illustrationPath = (key?: string | null) => {
  const image = illustrations.find(({ value }) => value === key);

  return image ? `/images/${image.value}.webp` : null;
};

export const hasAltText = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;
