export interface IsolatedLtrTokenSegment {
  text: string;
  isolateLtr: boolean;
}

const isolatedLtrTokenPattern =
  /\b(?:Frontier Treks & Expedition Pvt\. Ltd\.|Pvt\. Ltd\.|USD[ \u00A0\u202F]+\d+(?:[.,]\d+|[ \u00A0\u202F]\d{3}(?!\d))*(?:[ \u00A0\u202F]*[–-][ \u00A0\u202F]*\d+(?:[.,]\d+|[ \u00A0\u202F]\d{3}(?!\d))*)?\+?)/gu;

export const splitIsolatedLtrTokens = (
  text: string
): readonly IsolatedLtrTokenSegment[] => {
  if (text === "") {
    return [];
  }

  const segments: IsolatedLtrTokenSegment[] = [];
  let cursor = 0;

  for (const match of text.matchAll(isolatedLtrTokenPattern)) {
    const matchIndex = match.index;
    const [token] = match;

    if (matchIndex > cursor) {
      segments.push({
        text: text.slice(cursor, matchIndex),
        isolateLtr: false,
      });
    }

    segments.push({ text: token, isolateLtr: true });
    cursor = matchIndex + token.length;
  }

  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor), isolateLtr: false });
  }

  return segments;
};
