const arabicIndicOffset = 0x06_60;
const extendedArabicIndicOffset = 0x06_f0;

const replaceArabicDigits = (value: string): string =>
  value
    .replaceAll(/[\u0660-\u0669]/gu, (digit) =>
      String((digit.codePointAt(0) ?? arabicIndicOffset) - arabicIndicOffset)
    )
    .replaceAll(/[\u06F0-\u06F9]/gu, (digit) =>
      String(
        (digit.codePointAt(0) ?? extendedArabicIndicOffset) -
          extendedArabicIndicOffset
      )
    );

const latinSpecialFold = (value: string): string =>
  value
    .replaceAll("ß", "ss")
    .replaceAll("æ", "ae")
    .replaceAll("ø", "o")
    .replaceAll("œ", "oe")
    .replaceAll("đ", "d")
    .replaceAll("ł", "l")
    .replaceAll("þ", "th");

const isArabicMarkOrTatweel = (codePoint: number): boolean =>
  codePoint === 0x06_40 ||
  (codePoint >= 0x06_4b && codePoint <= 0x06_5f) ||
  codePoint === 0x06_70;

const stripArabicMarks = (value: string): string => {
  let result = "";

  for (const char of value) {
    const codePoint = char.codePointAt(0);

    if (codePoint !== undefined && !isArabicMarkOrTatweel(codePoint)) {
      result += char;
    }
  }

  return result;
};

const arabicFold = (value: string): string =>
  stripArabicMarks(value)
    .replaceAll(/[أإآٱ]/gu, "ا")
    .replaceAll("ة", "ه")
    .replaceAll("ى", "ي")
    .replaceAll("ؤ", "و")
    .replaceAll("ئ", "ي");

const cyrillicFold = (value: string): string => value.replaceAll("ё", "е");

const hanScriptPattern = /\p{Script=Han}/u;
const ebcWordPattern = /\bebc\b/gu;
const abcWordPattern = /\babc\b/gu;

export const normalizeSearchText = (value: string): string => {
  const lowered = value.normalize("NFKC").toLowerCase();

  const folded = cyrillicFold(
    arabicFold(latinSpecialFold(replaceArabicDigits(lowered)))
  );

  return folded
    .normalize("NFD")
    .replaceAll(/[\u0300-\u036F]/gu, "")
    .normalize("NFC")
    .replaceAll(/\s+/gu, " ")
    .trim();
};

export const expandSearchAliases = (normalizedQuery: string): string[] => {
  const variants = new Set<string>([normalizedQuery]);

  if (ebcWordPattern.test(normalizedQuery)) {
    variants.add(
      normalizedQuery.replaceAll(ebcWordPattern, "everest base camp")
    );
  }

  ebcWordPattern.lastIndex = 0;

  if (abcWordPattern.test(normalizedQuery)) {
    variants.add(
      normalizedQuery.replaceAll(abcWordPattern, "annapurna base camp")
    );
  }

  abcWordPattern.lastIndex = 0;

  return [...variants];
};

const matchesVariant = (
  haystack: string,
  compactHaystack: string,
  variant: string
): boolean => {
  if (haystack.includes(variant)) {
    return true;
  }

  if (hanScriptPattern.test(variant)) {
    const compactVariant = variant.replaceAll(" ", "");

    if (compactVariant !== "" && compactHaystack.includes(compactVariant)) {
      return true;
    }
  }

  const tokens = variant.split(" ").filter(Boolean);

  if (tokens.length > 1) {
    return tokens.every((token) => haystack.includes(token));
  }

  return false;
};

export const matchSearchText = (
  query: string,
  haystacks: readonly string[]
): boolean => {
  const normalizedQuery = normalizeSearchText(query);

  if (normalizedQuery === "") {
    return true;
  }

  const combined = normalizeSearchText(haystacks.join(" "));

  if (combined === "") {
    return false;
  }

  const compactCombined = combined.replaceAll(" ", "");
  const variants = expandSearchAliases(normalizedQuery);

  return variants.some((variant) =>
    matchesVariant(combined, compactCombined, variant)
  );
};

export const matchSearchItem = (
  query: string,
  label: string,
  keywords?: readonly string[]
): boolean => matchSearchText(query, [label, ...(keywords ?? [])]);
