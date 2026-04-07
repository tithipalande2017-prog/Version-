import dotenv from "dotenv";
import express from "express";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const gpt4AllApiUrl = process.env.GPT4ALL_API_URL || "http://localhost:4891/v1";
const gpt4AllModel = process.env.GPT4ALL_MODEL || "default";
const toneSections = {
  bold: "Hero, problem, solution, proof, pricing, call to action",
  professional: "Hero, services, case studies, trust signals, FAQ, contact",
  friendly: "Hero, story, offerings, testimonials, about, contact",
};
const toneVisuals = {
  bold:
    "A high-contrast landing page with a strong hero, confident typography, punchy accent color, and sharp section breaks.",
  professional:
    "A polished layout with clean spacing, muted colors, tidy cards, and a clear business-focused structure.",
  friendly:
    "A warm, approachable design with softer colors, rounded sections, welcoming copy, and a more human feel.",
};

const fallbackPaletteMap = {
  nature: [
    { name: "Forest Calm", colors: ["#1F4D3A", "#6BAA75", "#EAF4EA"] },
    { name: "Moss Light", colors: ["#355E3B", "#A7C957", "#F5F7ED"] },
    { name: "Evergreen Glow", colors: ["#0F3D2E", "#4CAF6D", "#DFF3E4"] },
  ],
  luxury: [
    { name: "Gold Noir", colors: ["#1D1B1B", "#C7A34B", "#F5E7C1"] },
    { name: "Velvet Brass", colors: ["#2A1F1A", "#B88A44", "#E9D8B4"] },
    { name: "Midnight Satin", colors: ["#141414", "#8E6B3B", "#F1E2C7"] },
  ],
  ocean: [
    { name: "Deep Tide", colors: ["#123B5D", "#3DA5D9", "#E3F4FB"] },
    { name: "Coastline", colors: ["#0E7490", "#7DD3FC", "#F0F9FF"] },
    { name: "Blue Current", colors: ["#1E40AF", "#60A5FA", "#DBEAFE"] },
  ],
  sunset: [
    { name: "Amber Sky", colors: ["#A63A24", "#F59E0B", "#FFF1D6"] },
    { name: "Coral Glow", colors: ["#C2410C", "#FB7185", "#FFE4E6"] },
    { name: "Dusk Bloom", colors: ["#9A3412", "#FDBA74", "#FFF7ED"] },
  ],
  dark: [
    { name: "Graphite Neon", colors: ["#121212", "#22C55E", "#E5E7EB"] },
    { name: "Night Pulse", colors: ["#111827", "#38BDF8", "#F3F4F6"] },
    { name: "Midnight Grid", colors: ["#0F172A", "#A78BFA", "#E2E8F0"] },
  ],
  lavender: [
    { name: "Lavender Mist", colors: ["#7C6ACF", "#C4B5FD", "#F5F3FF"] },
    { name: "Lilac Bloom", colors: ["#8B5CF6", "#DDD6FE", "#FAF5FF"] },
    { name: "Soft Violet", colors: ["#6D5BD0", "#B8A8FF", "#F3EEFF"] },
  ],
  pink: [
    { name: "Rose Glow", colors: ["#BE185D", "#F9A8D4", "#FFF1F2"] },
    { name: "Blush Light", colors: ["#DB2777", "#FDA4AF", "#FFF5F7"] },
    { name: "Cherry Silk", colors: ["#9D174D", "#FBCFE8", "#FFF0F6"] },
  ],
  red: [
    { name: "Crimson Edge", colors: ["#991B1B", "#EF4444", "#FEE2E2"] },
    { name: "Ruby Signal", colors: ["#B91C1C", "#F87171", "#FFF1F2"] },
    { name: "Scarlet Light", colors: ["#7F1D1D", "#FB7185", "#FFE4E6"] },
  ],
  yellow: [
    { name: "Solar Pop", colors: ["#A16207", "#FACC15", "#FEFCE8"] },
    { name: "Honey Bright", colors: ["#B45309", "#FDE047", "#FFF7D6"] },
    { name: "Golden Air", colors: ["#92400E", "#FBBF24", "#FFFBEB"] },
  ],
  teal: [
    { name: "Teal Current", colors: ["#115E59", "#2DD4BF", "#ECFEFF"] },
    { name: "Mint Signal", colors: ["#0F766E", "#5EEAD4", "#F0FDFA"] },
    { name: "Aqua Calm", colors: ["#134E4A", "#99F6E4", "#F0FDFA"] },
  ],
  beige: [
    { name: "Sand Soft", colors: ["#8B7355", "#D6C2A1", "#FAF3E7"] },
    { name: "Warm Linen", colors: ["#9C7C5B", "#E7D7BF", "#FFF8EE"] },
    { name: "Clay Cream", colors: ["#7C6248", "#D8C3A5", "#F8F1E7"] },
  ],
  brown: [
    { name: "Walnut Studio", colors: ["#5C4033", "#A67C52", "#F5EBDD"] },
    { name: "Cocoa Form", colors: ["#4E342E", "#B08968", "#FFF4E6"] },
    { name: "Espresso Light", colors: ["#3E2723", "#8D6E63", "#F3E9DC"] },
  ],
  monochrome: [
    { name: "Soft Mono", colors: ["#1F2937", "#9CA3AF", "#F9FAFB"] },
    { name: "Slate Minimal", colors: ["#111827", "#D1D5DB", "#F3F4F6"] },
    { name: "Graphite Clean", colors: ["#374151", "#E5E7EB", "#FFFFFF"] },
  ],
  "blue-orange": [
    { name: "Harbor Pop", colors: ["#1D4ED8", "#F97316", "#FFF7ED"] },
    { name: "Sky Ember", colors: ["#38BDF8", "#EA580C", "#F8FAFC"] },
    { name: "Navy Citrus", colors: ["#1E3A8A", "#FB923C", "#FFFBEB"] },
  ],
  "pink-yellow": [
    { name: "Candy Bloom", colors: ["#EC4899", "#FACC15", "#FFF7ED"] },
    { name: "Rose Lemon", colors: ["#F472B6", "#FDE047", "#FFFBF5"] },
    { name: "Sun Blush", colors: ["#DB2777", "#FBBF24", "#FFF1F2"] },
  ],
  "teal-gold": [
    { name: "Coastal Gold", colors: ["#0F766E", "#D4A017", "#F8FAFC"] },
    { name: "Mint Brass", colors: ["#14B8A6", "#C8920A", "#FFFBEB"] },
    { name: "Aqua Alloy", colors: ["#115E59", "#EAB308", "#F0FDFA"] },
  ],
  "purple-pink": [
    { name: "Berry Haze", colors: ["#7C3AED", "#EC4899", "#FDF4FF"] },
    { name: "Violet Rose", colors: ["#8B5CF6", "#F472B6", "#FFF1F2"] },
    { name: "Orchid Pop", colors: ["#6D28D9", "#DB2777", "#FAF5FF"] },
  ],
  "green-blue": [
    { name: "Lagoon Leaf", colors: ["#15803D", "#2563EB", "#EFF6FF"] },
    { name: "Fresh Tide", colors: ["#22C55E", "#0EA5E9", "#F0FDF4"] },
    { name: "Ocean Grove", colors: ["#166534", "#1D4ED8", "#ECFEFF"] },
  ],
  "orange-green": [
    { name: "Citrus Grove", colors: ["#EA580C", "#2F855A", "#FFF7ED"] },
    { name: "Tangerine Leaf", colors: ["#FB923C", "#4CAF50", "#F0FDF4"] },
    { name: "Harvest Pop", colors: ["#C2410C", "#65A30D", "#FEFCE8"] },
  ],
};

function titleCase(value) {
  return value
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

const ideaStopWords = new Set([
  "a",
  "an",
  "and",
  "for",
  "from",
  "in",
  "of",
  "the",
  "to",
  "with",
  "website",
  "site",
  "landing",
  "page",
  "brand",
  "business",
  "online",
  "modern",
  "clean",
  "simple",
]);

const genericHeadlineWords = new Set([
  ...ideaStopWords,
  "help",
  "helps",
  "your",
  "you",
  "people",
  "that",
  "this",
  "make",
  "build",
  "building",
]);

function tokenizeIdea(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word && !ideaStopWords.has(word));
}

function inferCategory(words) {
  const joined = words.join(" ");

  if (/coach|course|learn|education|teach|academy|mentor/.test(joined)) {
    return "education";
  }

  if (/shop|store|product|ecommerce|fashion|jewelry|beauty/.test(joined)) {
    return "store";
  }

  if (/travel|trip|tour|adventure|eco/.test(joined)) {
    return "travel";
  }

  if (/design|studio|creative|portfolio|artist|photography|brand/.test(joined)) {
    return "studio";
  }

  if (/wellness|health|fitness|yoga|therapy|care/.test(joined)) {
    return "wellness";
  }

  if (/startup|saas|software|tech|app|ai|automation/.test(joined)) {
    return "tech";
  }

  if (/food|cafe|restaurant|bakery/.test(joined)) {
    return "food";
  }

  if (/finance|money|invest|legal|consult/.test(joined)) {
    return "professional";
  }

  return "general";
}

function pickFrom(list, seed) {
  if (!list.length) {
    return "";
  }

  return list[seed % list.length];
}

function hashWords(words) {
  return words.join("|").split("").reduce((total, char) => total + char.charCodeAt(0), 0);
}

function buildWebsiteName(idea) {
  const words = tokenizeIdea(idea);
  const seed = hashWords(words);
  const category = inferCategory(words);
  const prefixMap = {
    education: ["Bright", "Open", "North", "Kind"],
    store: ["Velvet", "Golden", "North", "Olive"],
    travel: ["Wild", "Open", "Sun", "Ever"],
    studio: ["Story", "North", "Form", "Luma"],
    wellness: ["Kind", "Calm", "Pure", "Bloom"],
    tech: ["Pulse", "North", "Signal", "Prime"],
    food: ["Olive", "Golden", "Ember", "Field"],
    professional: ["North", "Summit", "Clarity", "True"],
    general: ["North", "Bright", "Ever", "Story"],
  };
  const suffixMap = {
    education: ["Path", "Academy", "House", "Studio"],
    store: ["Market", "House", "Collective", "Co"],
    travel: ["Atlas", "Roam", "Journey", "Trails"],
    studio: ["Studio", "Works", "Collective", "House"],
    wellness: ["Well", "Bloom", "Care", "Studio"],
    tech: ["Forge", "Flow", "Lab", "Works"],
    food: ["Table", "Kitchen", "House", "Co"],
    professional: ["Partners", "Advisory", "Group", "Studio"],
    general: ["Studio", "Works", "House", "Collective"],
  };

  if (words.length === 0) {
    return "Version Spark";
  }

  return `${pickFrom(prefixMap[category], seed)} ${pickFrom(suffixMap[category], seed + 3)}`;
}

function overlapRatio(baseWords, candidateWords) {
  if (!candidateWords.length) {
    return 1;
  }

  const baseSet = new Set(baseWords);
  const overlap = candidateWords.filter((word) => baseSet.has(word)).length;

  return overlap / candidateWords.length;
}

function buildHeadline(idea, tone) {
  const words = tokenizeIdea(idea);
  const category = inferCategory(words);
  const subjectMap = {
    education: "teaching easier to trust online",
    store: "turning browsing into buying",
    travel: "turning curiosity into bookings",
    studio: "showing creative work with confidence",
    wellness: "feeling calm, clear, and credible",
    tech: "explaining the product fast",
    food: "making the offer look impossible to ignore",
    professional: "helping visitors trust you quickly",
    general: "turning first visits into real interest",
  };
  const tonePrefix = {
    bold: "A sharp homepage focused on",
    professional: "A polished website built for",
    friendly: "A welcoming website centered on",
  };

  return `${tonePrefix[tone] || tonePrefix.professional} ${subjectMap[category]}.`;
}

function buildTitle(idea, tone) {
  const words = tokenizeIdea(idea);
  const category = inferCategory(words);
  const subjectMap = {
    education: "A clear learning brand direction",
    store: "A conversion-ready ecommerce direction",
    travel: "A travel brand homepage direction",
    studio: "A standout creative brand direction",
    wellness: "A calm and credible wellness direction",
    tech: "A focused product launch direction",
    food: "A warm food brand direction",
    professional: "A trustworthy service website direction",
    general: "A clear first website direction",
  };
  const toneEnding = {
    bold: "with stronger momentum",
    professional: "with a polished structure",
    friendly: "with a warmer feel",
  };

  return `${subjectMap[category]} ${toneEnding[tone] || toneEnding.professional}`;
}

function isWeakName(name, idea) {
  const cleaned = cleanText(name);
  const candidateWords = tokenizeIdea(cleaned);
  const ideaWords = tokenizeIdea(idea);

  if (!cleaned || cleaned.length < 5) {
    return true;
  }

  if (cleaned.length > 34 || cleaned.split(/\s+/).length > 4) {
    return true;
  }

  if (cleaned.toLowerCase() === idea.toLowerCase()) {
    return true;
  }

  if (overlapRatio(ideaWords, candidateWords) >= 0.9) {
    return true;
  }

  return false;
}

function isWeakHeadline(headline, idea) {
  const cleaned = cleanText(headline);
  const candidateWords = cleaned
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word && !genericHeadlineWords.has(word));
  const ideaWords = tokenizeIdea(idea);

  if (!cleaned || cleaned.length < 18) {
    return true;
  }

  if (cleaned.toLowerCase().includes(idea.toLowerCase())) {
    return true;
  }

  if (overlapRatio(ideaWords, candidateWords) >= 0.7) {
    return true;
  }

  return false;
}

function isWeakTitle(title, idea) {
  const cleaned = cleanText(title);

  if (!cleaned || cleaned.length < 16) {
    return true;
  }

  if (cleaned.toLowerCase() === `launch a website for ${idea.toLowerCase()}.`) {
    return true;
  }

  return cleaned.toLowerCase().includes(idea.toLowerCase());
}

function cleanText(value) {
  if (!value || typeof value !== "string") {
    return "";
  }

  return value
    .replace(/```json|```/gi, "")
    .replace(/[{}[\]"]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function pickSections(value, tone) {
  const cleaned = cleanText(value);

  if (!cleaned || cleaned.length < 12) {
    return toneSections[tone] || toneSections.professional;
  }

  return cleaned;
}

function normalizeHex(value) {
  if (typeof value !== "string") {
    return "";
  }

  const match = value.trim().match(/^#([0-9a-fA-F]{6})$/);
  return match ? `#${match[1].toUpperCase()}` : "";
}

function themeKey(theme) {
  const lower = (theme || "").toLowerCase();
  const hasBlue = lower.includes("blue") || lower.includes("ocean") || lower.includes("sea");
  const hasOrange = lower.includes("orange") || lower.includes("amber") || lower.includes("tangerine");
  const hasPink = lower.includes("pink") || lower.includes("rose") || lower.includes("blush");
  const hasYellow = lower.includes("yellow") || lower.includes("golden") || lower.includes("mustard");
  const hasTeal = lower.includes("teal") || lower.includes("mint") || lower.includes("cyan");
  const hasGold = lower.includes("gold") || lower.includes("golden") || lower.includes("brass");
  const hasPurple =
    lower.includes("lavender") ||
    lower.includes("lilac") ||
    lower.includes("violet") ||
    lower.includes("purple");
  const hasGreen = lower.includes("green") || lower.includes("nature") || lower.includes("organic");
  const hasBeige = lower.includes("beige") || lower.includes("cream") || lower.includes("sand") || lower.includes("linen");
  const hasBrown = lower.includes("brown") || lower.includes("cocoa") || lower.includes("coffee") || lower.includes("walnut");

  if (hasOrange && hasGreen) {
    return "orange-green";
  }

  if (hasBlue && hasOrange) {
    return "blue-orange";
  }

  if (hasPink && hasYellow) {
    return "pink-yellow";
  }

  if (hasTeal && hasGold) {
    return "teal-gold";
  }

  if (hasPurple && hasPink) {
    return "purple-pink";
  }

  if (hasGreen && hasBlue) {
    return "green-blue";
  }

  if (
    lower.includes("lavender") ||
    lower.includes("lilac") ||
    lower.includes("violet") ||
    lower.includes("purple")
  ) {
    return "lavender";
  }

  if (lower.includes("pink") || lower.includes("rose") || lower.includes("blush")) {
    return "pink";
  }

  if (lower.includes("red") || lower.includes("crimson") || lower.includes("ruby")) {
    return "red";
  }

  if (
    lower.includes("yellow") ||
    lower.includes("golden") ||
    lower.includes("sunshine") ||
    lower.includes("mustard")
  ) {
    return "yellow";
  }

  if (lower.includes("teal") || lower.includes("mint") || lower.includes("cyan")) {
    return "teal";
  }

  if (hasBeige) {
    return "beige";
  }

  if (hasBrown) {
    return "brown";
  }

  if (
    lower.includes("mono") ||
    lower.includes("black and white") ||
    lower.includes("grayscale") ||
    lower.includes("grey") ||
    lower.includes("gray")
  ) {
    return "monochrome";
  }

  if (lower.includes("nature") || lower.includes("green") || lower.includes("organic")) {
    return "nature";
  }

  if (lower.includes("luxury") || lower.includes("gold") || lower.includes("premium")) {
    return "luxury";
  }

  if (lower.includes("ocean") || lower.includes("blue") || lower.includes("sea")) {
    return "ocean";
  }

  if (lower.includes("sunset") || lower.includes("orange") || lower.includes("warm")) {
    return "sunset";
  }

  if (lower.includes("dark") || lower.includes("tech") || lower.includes("black")) {
    return "dark";
  }

  return "nature";
}

function fallbackPalettes(theme) {
  return fallbackPaletteMap[themeKey(theme)] || fallbackPaletteMap.nature;
}

function cleanPalettes(value, theme) {
  if (!Array.isArray(value) || value.length === 0) {
    return fallbackPalettes(theme);
  }

  const parsed = value
    .slice(0, 3)
    .map((palette) => {
      const colors = Array.isArray(palette?.colors)
        ? palette.colors.map(normalizeHex).filter(Boolean).slice(0, 3)
        : [];

      if (colors.length !== 3) {
        return null;
      }

      return {
        name: cleanText(palette?.name) || "Color Variant",
        colors,
      };
    })
    .filter(Boolean);

  return parsed.length === 3 ? parsed : fallbackPalettes(theme);
}

function extractJsonObject(text) {
  const firstBrace = text.indexOf("{");
  const lastBrace = text.lastIndexOf("}");

  if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
    throw new Error("No JSON object found in GPT4All response.");
  }

  return text.slice(firstBrace, lastBrace + 1);
}

function fallbackPlan(idea, tone, theme, rawContent) {
  const compact = rawContent.replace(/\s+/g, " ").trim();
  const fallbackName = buildWebsiteName(idea);

  return {
    name: fallbackName,
    title: buildTitle(idea, tone),
    summary:
      compact ||
      `A clear first version for ${idea} with messaging shaped around a ${tone} tone.`,
    visualIdea: toneVisuals[tone] || toneVisuals.professional,
    palettes: fallbackPalettes(theme),
    headline: buildHeadline(idea, tone),
    sections: toneSections[tone] || toneSections.professional,
    cta: "Start your first version",
  };
}

async function requestGpt4All(messages) {
  const apiResponse = await fetch(`${gpt4AllApiUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: gpt4AllModel,
      temperature: 0.7,
      messages,
    }),
  });

  if (!apiResponse.ok) {
    throw new Error(`GPT4All request failed with status ${apiResponse.status}.`);
  }

  const response = await apiResponse.json();
  const content = response?.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("GPT4All returned an empty response.");
  }

  return content.replace(/^```json\s*|\s*```$/g, "").trim();
}

function normalizePlanOutput(output, idea, tone, theme) {
  return {
    name: isWeakName(output.name, idea) ? buildWebsiteName(idea) : cleanText(output.name),
    title: isWeakTitle(output.title, idea) ? buildTitle(idea, tone) : cleanText(output.title),
    summary:
      cleanText(output.summary) ||
      `A clear first version for ${idea} with messaging shaped around a ${tone} tone.`,
    visualIdea:
      cleanText(output.visualIdea) ||
      toneVisuals[tone] ||
      toneVisuals.professional,
    palettes: cleanPalettes(output.palettes, theme),
    headline: isWeakHeadline(output.headline, idea)
      ? buildHeadline(idea, tone)
      : cleanText(output.headline),
    sections: pickSections(output.sections, tone),
    cta: cleanText(output.cta) || "Start your first version",
  };
}

app.use(express.json());
app.use(express.static("."));

app.post("/api/generate", async (req, res) => {
  const { idea, tone, theme } = req.body ?? {};

  if (!idea || !tone) {
    return res.status(400).json({
      error: "Both idea and tone are required.",
    });
  }

  try {
    const cleaned = await requestGpt4All([
      {
        role: "system",
        content:
          "You create clean website launch plans for startup landing pages. Respond with valid JSON only. " +
          'Use this exact shape: {"name":"","title":"","summary":"","visualIdea":"","headline":"","sections":"","cta":"","palettes":[]}. ' +
          "Rules: keep every value short, plain, and complete. " +
          "The name should be a realistic brand name with 1 to 3 words. " +
          "Do not copy the user's prompt words directly for the name. " +
          "The title should sound like a product direction, not a sentence fragment. " +
          "Do not repeat the prompt in the title. " +
          "The summary should be one sentence. " +
          "The visualIdea should describe how the website could look in 1 or 2 sentences. " +
          'The palettes field must be an array of exactly 3 objects with shape {"name":"","colors":["#HEX","#HEX","#HEX"]}. ' +
          "The headline should be website-ready marketing copy. " +
          "Do not echo the user's prompt in the headline. " +
          "The sections value must be a comma-separated list only. " +
          "The cta should be 2 to 6 words. No markdown. No code fences. No explanations.",
      },
      {
        role: "user",
        content:
          `Idea: ${idea}\nTone: ${tone}\nTheme: ${theme || "auto"}\n` +
          "Generate a brand name, a simple website plan, and 3 color palette variants that match the theme.",
      },
    ]);
    let output;

    try {
      output = JSON.parse(cleaned);
    } catch {
      try {
        output = JSON.parse(extractJsonObject(cleaned));
      } catch {
        output = fallbackPlan(idea, tone, theme, cleaned);
      }
    }

    return res.json(normalizePlanOutput(output, idea, tone, theme));
  } catch (error) {
    const message =
      error?.cause?.code === "ECONNREFUSED"
        ? "GPT4All is not running. Open GPT4All and enable its Local API Server in settings."
        : error?.message || "GPT4All request failed.";

    return res.status(500).json({
      error: message,
    });
  }
});

app.post("/api/revise-preview", async (req, res) => {
  const { idea, tone, theme, feedback, currentPlan } = req.body ?? {};

  if (!idea || !tone || !feedback || !currentPlan) {
    return res.status(400).json({
      error: "Idea, tone, feedback, and currentPlan are required.",
    });
  }

  try {
    const cleaned = await requestGpt4All([
      {
        role: "system",
        content:
          "You revise website plans based on user feedback. Respond with valid JSON only. " +
          'Use this exact shape: {"name":"","title":"","summary":"","visualIdea":"","headline":"","sections":"","cta":"","palettes":[]}. ' +
          "Keep the same overall business idea, but improve the design direction based on the feedback. " +
          "Return concise, clean values. " +
          'The palettes field must be an array of exactly 3 objects with shape {"name":"","colors":["#HEX","#HEX","#HEX"]}. ' +
          "Sections must stay comma-separated. No markdown. No code fences. No explanations.",
      },
      {
        role: "user",
        content:
          `Idea: ${idea}\nTone: ${tone}\nTheme: ${theme || "auto"}\n` +
          `Current plan: ${JSON.stringify(currentPlan)}\n` +
          `User feedback: ${feedback}\n` +
          "Revise the plan and improve the website direction.",
      },
    ]);

    let output;

    try {
      output = JSON.parse(cleaned);
    } catch {
      try {
        output = JSON.parse(extractJsonObject(cleaned));
      } catch {
        output = {
          ...currentPlan,
          summary: cleanText(feedback),
          visualIdea: `${currentPlan.visualIdea} Updated to reflect: ${cleanText(feedback)}.`,
        };
      }
    }

    return res.json(normalizePlanOutput(output, idea, tone, theme));
  } catch (error) {
    const message =
      error?.cause?.code === "ECONNREFUSED"
        ? "GPT4All is not running. Open GPT4All and enable its Local API Server in settings."
        : error?.message || "GPT4All request failed.";

    return res.status(500).json({
      error: message,
    });
  }
});

app.listen(port, () => {
  console.log(`Version AI running on http://localhost:${port}`);
  console.log(`Using GPT4All API at ${gpt4AllApiUrl}`);
});
