const demoContent = {
  startup: {
    kicker: "Fast launch plan",
    title: "For startups, Version AI builds a sharp conversion-focused homepage.",
    copy:
      "Expect a confident hero, social proof, product highlights, and a signup CTA designed to get an MVP in front of users quickly.",
  },
  portfolio: {
    kicker: "Personal brand mode",
    title: "For portfolios, it shifts toward storytelling, proof of work, and personality.",
    copy:
      "The layout highlights projects, introduces the creator clearly, and adds a contact flow that feels more human than corporate.",
  },
  store: {
    kicker: "Sales-ready setup",
    title: "For online stores, the AI prioritizes products, trust, and frictionless buying.",
    copy:
      "You get featured collections, review moments, offer banners, and stronger calls to action tuned for purchasing behavior.",
  },
};

const toggles = document.querySelectorAll(".demo-toggle");
const kicker = document.getElementById("demo-kicker");
const title = document.getElementById("demo-title");
const copy = document.getElementById("demo-copy");
const generatorForm = document.getElementById("generator-form");
const generatorKicker = document.getElementById("generator-kicker");
const generatorTitle = document.getElementById("generator-title");
const generatorSummary = document.getElementById("generator-summary");
const generatorVisual = document.getElementById("generator-visual");
const generatorName = document.getElementById("generator-name");
const generatorHeadline = document.getElementById("generator-headline");
const generatorSections = document.getElementById("generator-sections");
const generatorCta = document.getElementById("generator-cta");
const previewSiteName = document.getElementById("preview-site-name");
const previewSiteHeadline = document.getElementById("preview-site-headline");
const previewSiteSummary = document.getElementById("preview-site-summary");
const previewSiteCta = document.getElementById("preview-site-cta");
const previewSectionsGrid = document.getElementById("preview-sections-grid");
const personaBanner = document.getElementById("persona-banner");
const personaSummary = document.getElementById("persona-summary");
const generatorButton = generatorForm.querySelector("button");
const approveDesignButton = document.getElementById("approve-design");
const requestRevisionButton = document.getElementById("request-revision");
const revisionPanel = document.getElementById("revision-panel");
const revisionFeedback = document.getElementById("revision-feedback");
const submitRevisionButton = document.getElementById("submit-revision");
const revisionStatus = document.getElementById("revision-status");
const previewBox = document.getElementById("mini-site-preview");
const fullPreviewBox = document.getElementById("full-site-preview");
const modalPreviewBox = document.getElementById("modal-site-preview");
const previewModal = document.getElementById("preview-modal");
const openPreviewModalButton = document.getElementById("open-preview-modal");
const closePreviewModalButton = document.getElementById("close-preview-modal");
const previewModalBackdrop = document.getElementById("preview-modal-backdrop");
const paletteCards = Array.from(document.querySelectorAll(".palette-card"));
const modalSiteName = document.getElementById("modal-site-name");
const modalSiteHeadline = document.getElementById("modal-site-headline");
const modalSiteSummary = document.getElementById("modal-site-summary");
const modalSiteCta = document.getElementById("modal-site-cta");
const modalSectionsGrid = document.getElementById("modal-sections-grid");
const previewEditName = document.getElementById("preview-edit-name");
const previewEditHeadline = document.getElementById("preview-edit-headline");
const previewEditSummary = document.getElementById("preview-edit-summary");
const previewEditCta = document.getElementById("preview-edit-cta");
const previewEditSections = document.getElementById("preview-edit-sections");
const previewEditImageUrl = document.getElementById("preview-edit-image-url");
const previewEditImageFile = document.getElementById("preview-edit-image-file");
const previewEditBox1 = document.getElementById("preview-edit-box-1");
const previewEditBox2 = document.getElementById("preview-edit-box-2");
const previewEditBox3 = document.getElementById("preview-edit-box-3");
const previewSiteImage = document.getElementById("preview-site-image");
const modalSiteImage = document.getElementById("modal-site-image");
const previewSitePanel = previewSiteImage ? previewSiteImage.parentElement : null;
const modalSitePanel = modalSiteImage ? modalSiteImage.parentElement : null;
const paletteEls = [
  {
    name: document.getElementById("palette-name-1"),
    hex: document.getElementById("palette-1-hex"),
    colors: [
      document.getElementById("palette-1-color-1"),
      document.getElementById("palette-1-color-2"),
      document.getElementById("palette-1-color-3"),
    ],
  },
  {
    name: document.getElementById("palette-name-2"),
    hex: document.getElementById("palette-2-hex"),
    colors: [
      document.getElementById("palette-2-color-1"),
      document.getElementById("palette-2-color-2"),
      document.getElementById("palette-2-color-3"),
    ],
  },
  {
    name: document.getElementById("palette-name-3"),
    hex: document.getElementById("palette-3-hex"),
    colors: [
      document.getElementById("palette-3-color-1"),
      document.getElementById("palette-3-color-2"),
      document.getElementById("palette-3-color-3"),
    ],
  },
];

const palettePresets = {
  nature: [
    { name: "Forest Calm", colors: ["#1F4D3A", "#6BAA75", "#EAF4EA"] },
    { name: "Moss Light", colors: ["#355E3B", "#A7C957", "#F5F7ED"] },
    { name: "Evergreen Glow", colors: ["#0F3D2E", "#4CAF6D", "#DFF3E4"] },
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

const defaultPalettes = palettePresets.nature;
let currentPalettes = defaultPalettes;
let currentPlan = {
  name: generatorName.value,
  title: generatorTitle.textContent,
  summary: generatorSummary.value,
  visualIdea: generatorVisual.value,
  headline: generatorHeadline.value,
  sections: generatorSections.value,
  cta: generatorCta.value,
  palettes: defaultPalettes,
};
let selectedHeroImage = "";

function readPersona() {
  try {
    return JSON.parse(localStorage.getItem("versionPersona") || "null");
  } catch {
    return null;
  }
}

const persona = readPersona();

if (!persona) {
  window.location.href = "page-one.html";
}

function paletteThemeKey(theme = "") {
  const lower = theme.toLowerCase();
  const hasBlue = lower.includes("blue") || lower.includes("ocean") || lower.includes("sea");
  const hasOrange = lower.includes("orange") || lower.includes("amber") || lower.includes("tangerine");
  const hasPink = lower.includes("pink") || lower.includes("rose") || lower.includes("blush");
  const hasYellow = lower.includes("yellow") || lower.includes("golden") || lower.includes("mustard");
  const hasTeal = lower.includes("teal") || lower.includes("mint") || lower.includes("cyan");
  const hasGold = lower.includes("gold") || lower.includes("golden") || lower.includes("brass");
  const hasPurple = lower.includes("lavender") || lower.includes("lilac") || lower.includes("violet") || lower.includes("purple");
  const hasGreen = lower.includes("green") || lower.includes("nature") || lower.includes("organic");
  const hasBeige = lower.includes("beige") || lower.includes("cream") || lower.includes("sand") || lower.includes("linen");
  const hasBrown = lower.includes("brown") || lower.includes("cocoa") || lower.includes("coffee") || lower.includes("walnut");

  if (hasOrange && hasGreen) return "orange-green";
  if (hasBlue && hasOrange) return "blue-orange";
  if (hasPink && hasYellow) return "pink-yellow";
  if (hasTeal && hasGold) return "teal-gold";
  if (hasPurple && hasPink) return "purple-pink";
  if (hasGreen && hasBlue) return "green-blue";

  if (lower.includes("lavender") || lower.includes("lilac") || lower.includes("violet") || lower.includes("purple")) return "lavender";
  if (lower.includes("pink") || lower.includes("rose") || lower.includes("blush")) return "pink";
  if (lower.includes("red") || lower.includes("crimson") || lower.includes("ruby")) return "red";
  if (lower.includes("yellow") || lower.includes("golden") || lower.includes("mustard")) return "yellow";
  if (lower.includes("teal") || lower.includes("mint") || lower.includes("cyan")) return "teal";
  if (hasBeige) return "beige";
  if (hasBrown) return "brown";
  if (lower.includes("ocean") || lower.includes("blue") || lower.includes("sea")) return "ocean";
  if (lower.includes("sunset") || lower.includes("orange") || lower.includes("warm")) return "sunset";
  if (lower.includes("dark") || lower.includes("tech") || lower.includes("black")) return "dark";
  if (lower.includes("mono") || lower.includes("gray") || lower.includes("grey") || lower.includes("black and white")) return "monochrome";

  return "nature";
}

function renderPalettes(palettes = defaultPalettes) {
  currentPalettes = palettes.slice(0, 3);

  currentPalettes.forEach((palette, index) => {
    const target = paletteEls[index];
    if (!target) {
      return;
    }

    target.name.textContent = palette.name;
    target.hex.textContent = palette.colors.join(" · ");
    palette.colors.slice(0, 3).forEach((color, colorIndex) => {
      target.colors[colorIndex].style.background = color;
    });
  });

  setActivePalette(0);
}

function applyPreviewPalette(palette) {
  if (!palette || !previewBox || !fullPreviewBox || !modalPreviewBox) {
    return;
  }

  previewBox.style.setProperty("--preview-primary", palette.colors[0]);
  previewBox.style.setProperty("--preview-secondary", palette.colors[1]);
  previewBox.style.setProperty("--preview-base", palette.colors[2]);
  fullPreviewBox.style.setProperty("--preview-primary", palette.colors[0]);
  fullPreviewBox.style.setProperty("--preview-secondary", palette.colors[1]);
  fullPreviewBox.style.setProperty("--preview-base", palette.colors[2]);
  modalPreviewBox.style.setProperty("--preview-primary", palette.colors[0]);
  modalPreviewBox.style.setProperty("--preview-secondary", palette.colors[1]);
  modalPreviewBox.style.setProperty("--preview-base", palette.colors[2]);
}

function syncExpandedPreview() {
  previewEditName.value = generatorName.value;
  previewEditHeadline.value = generatorHeadline.value;
  previewEditSummary.value = generatorVisual.value;
  previewEditCta.value = generatorCta.value;
  previewEditSections.value = generatorSections.value;
  applyPreviewEdits();
}

function updateCurrentPlan(data) {
  currentPlan = {
    ...currentPlan,
    ...data,
  };
}

function applyPlanToUi(data) {
  generatorName.value = data.name;
  generatorTitle.textContent = data.title;
  generatorSummary.value = data.summary;
  generatorVisual.value = data.visualIdea;
  generatorHeadline.value = data.headline;
  generatorSections.value = data.sections;
  generatorCta.value = data.cta;
  renderPalettes(data.palettes);
  updateCurrentPlan(data);
  syncExpandedPreview();
}

function syncPlanEditors() {
  updateCurrentPlan({
    name: generatorName.value.trim() || "Version Spark",
    title: generatorTitle.textContent,
    summary: generatorSummary.value.trim(),
    visualIdea: generatorVisual.value.trim(),
    headline: generatorHeadline.value.trim(),
    sections: generatorSections.value.trim(),
    cta: generatorCta.value.trim(),
    palettes: currentPalettes,
  });
  syncExpandedPreview();
}

function parseSectionList(value) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 6);
}

function renderPreviewSections(target, sections) {
  target.innerHTML = sections
    .map(
      (section) => `
        <article>
          <p>${section}</p>
        </article>
      `
    )
    .join("");
}

function applyPreviewEdits() {
  const name = previewEditName.value.trim() || "Northstar Studio";
  const headline = previewEditHeadline.value.trim() || "A sharp landing page starts with a clearer prompt.";
  const summary =
    previewEditSummary.value.trim() ||
    "A calm modern layout with strong typography, soft cards, and a hero section that immediately explains the product.";
  const cta = previewEditCta.value.trim() || "Start your first version";
  const box1 = previewEditBox1.value.trim() || "Fast launch from your own style";
  const box2 = previewEditBox2.value.trim() || "Make the offer clear in seconds";
  const box3 = previewEditBox3.value.trim() || "Give visitors one strong next step";
  const heroImage = selectedHeroImage || previewEditImageUrl.value.trim();

  previewSiteName.textContent = name;
  previewSiteHeadline.textContent = headline;
  previewSiteSummary.textContent = summary;
  previewSiteCta.textContent = cta;
  renderPreviewSections(previewSectionsGrid, [box1, box2, box3]);
  applyPreviewImage(previewSiteImage, previewSitePanel, heroImage);

  modalSiteName.textContent = name;
  modalSiteHeadline.textContent = headline;
  modalSiteSummary.textContent = summary;
  modalSiteCta.textContent = cta;
  renderPreviewSections(modalSectionsGrid, [box1, box2, box3]);
  applyPreviewImage(modalSiteImage, modalSitePanel, heroImage);
}

function applyPreviewImage(imageElement, panelElement, imageSource) {
  if (!imageElement || !panelElement) {
    return;
  }

  if (imageSource) {
    imageElement.src = imageSource;
    panelElement.classList.add("has-image");
    return;
  }

  imageElement.removeAttribute("src");
  panelElement.classList.remove("has-image");
}

function handlePreviewImageUpload(event) {
  const file = event.target.files?.[0];
  if (!file) {
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    selectedHeroImage = typeof reader.result === "string" ? reader.result : "";
    previewEditImageUrl.value = "";
    applyPreviewEdits();
  };
  reader.readAsDataURL(file);
}

function openPreviewModal() {
  previewModal.hidden = false;
  document.body.classList.add("modal-open");
}

function closePreviewModal() {
  previewModal.hidden = true;
  document.body.classList.remove("modal-open");
}

function setActivePalette(index) {
  const palette = currentPalettes[index];
  if (!palette) {
    return;
  }

  paletteCards.forEach((card, cardIndex) => {
    card.classList.toggle("is-active", cardIndex === index);
  });

  applyPreviewPalette(palette);
}

function applyPersona(personaData) {
  if (!personaData) {
    return;
  }

  personaBanner.hidden = false;
  personaSummary.textContent =
    personaData.compiledSummary ||
    `Goal: ${personaData.goal}. Colors: ${personaData.colors}. Niche: ${personaData.niche}.`;

  document.getElementById("theme").value = personaData.colors || "";
  document.getElementById("tone").value =
    personaData.tone === "luxury" ? "professional" : personaData.tone || "friendly";

  const ideaField = document.getElementById("idea");
  ideaField.placeholder =
    `Example: A ${personaData.niche} website because ${personaData.goal.toLowerCase()}.`;

  if (!ideaField.value && personaData.brief) {
    ideaField.value = personaData.brief;
  }
}

const toneMap = {
  bold: {
    kicker: "Bold launch direction",
    prefix: "Launch faster with",
    sections: "Hero, problem, solution, results, pricing, call to action",
    cta: "Build this bold version",
  },
  professional: {
    kicker: "Professional structure",
    prefix: "Present your business with",
    sections: "Hero, services, case studies, trust signals, FAQs, contact",
    cta: "Generate a polished version",
  },
  friendly: {
    kicker: "Friendly brand flow",
    prefix: "Welcome visitors with",
    sections: "Hero, story, offerings, testimonials, about, contact",
    cta: "Create a warm first version",
  },
};

toggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const content = demoContent[toggle.dataset.demo];

    toggles.forEach((button) => button.classList.remove("is-active"));
    toggle.classList.add("is-active");

    kicker.textContent = content.kicker;
    title.textContent = content.title;
    copy.textContent = content.copy;
  });
});

generatorForm.addEventListener("submit", (event) => {
  event.preventDefault();

  runGenerator();
});

async function runGenerator() {
  const formData = new FormData(generatorForm);
  const rawIdea = formData.get("idea").toString().trim();
  const tone = formData.get("tone").toString();
  const theme = formData.get("theme").toString().trim();
  const selectedTone = toneMap[tone];
  const idea = rawIdea || "a modern online business";
  const themePalettes = palettePresets[paletteThemeKey(theme)] || defaultPalettes;

  generatorButton.disabled = true;
  generatorButton.textContent = "Generating...";
  generatorKicker.textContent = selectedTone.kicker;
  generatorTitle.textContent = "Creating your AI website plan...";
  generatorSummary.textContent =
    "Version AI is writing a name, headline, sections, and CTA for your site.";
  generatorVisual.value =
    "Thinking through layout, color direction, section rhythm, and overall style.";
  renderPalettes(themePalettes);
  updateCurrentPlan({
    name: generatorName.value,
    title: generatorTitle.textContent,
    summary: generatorSummary.value,
    visualIdea: generatorVisual.value,
    headline: generatorHeadline.value,
    sections: generatorSections.value,
    cta: generatorCta.value,
    palettes: themePalettes,
  });
  syncExpandedPreview();
  revisionStatus.textContent = "";
  revisionPanel.hidden = true;

  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ idea, tone, theme }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Generation failed.");
    }

    applyPlanToUi(data);
  } catch (error) {
    generatorTitle.textContent = "The generator could not finish this request.";
    generatorSummary.value =
      error.message ||
      "Check your OpenAI key, quota, and local server.";
    generatorVisual.value =
      "Try a stronger local model for richer visual direction suggestions.";
    generatorName.value = "Version Spark";
    generatorHeadline.value = `${idea} made clear, credible, and ready to launch.`;
    generatorSections.value = selectedTone.sections;
    generatorCta.value = selectedTone.cta;
    renderPalettes(themePalettes);
    updateCurrentPlan({
      name: generatorName.value,
      title: generatorTitle.textContent,
      summary: generatorSummary.value,
      visualIdea: generatorVisual.value,
      headline: generatorHeadline.value,
      sections: generatorSections.value,
      cta: generatorCta.value,
      palettes: themePalettes,
    });
    syncExpandedPreview();
  } finally {
    generatorButton.disabled = false;
    generatorButton.textContent = "Generate Website Plan";
  }
}

async function revisePreview() {
  const feedback = revisionFeedback.value.trim();
  const idea = document.getElementById("idea").value.trim() || "a modern online business";
  const tone = document.getElementById("tone").value;
  const theme = document.getElementById("theme").value.trim();

  if (!feedback) {
    revisionStatus.textContent = "Tell Version AI what feels off first.";
    return;
  }

  submitRevisionButton.disabled = true;
  submitRevisionButton.textContent = "Fixing preview...";
  revisionStatus.textContent = "Version AI is revising the design direction.";

  try {
    const response = await fetch("/api/revise-preview", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        idea,
        tone,
        theme,
        feedback,
        currentPlan,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Preview revision failed.");
    }

    applyPlanToUi(data);
    revisionStatus.textContent = "Updated preview ready. See if this feels closer.";
  } catch (error) {
    revisionStatus.textContent =
      error.message || "Version AI could not revise the preview right now.";
  } finally {
    submitRevisionButton.disabled = false;
    submitRevisionButton.textContent = "Fix this preview";
  }
}

function launchGeneratedWebsite() {
  const activePalette = currentPalettes[0]?.colors || defaultPalettes[0].colors;

  const box1 = previewEditBox1.value.trim() || "Fast launch from your own style";
  const box2 = previewEditBox2.value.trim() || "Make the offer clear in seconds";
  const box3 = previewEditBox3.value.trim() || "Give visitors one strong next step";
  const heroImage = selectedHeroImage || previewEditImageUrl.value.trim();

  localStorage.setItem(
    "versionGeneratedSite",
    JSON.stringify({
      name: previewEditName.value.trim() || generatorName.value || currentPlan.name,
      headline: previewEditHeadline.value.trim() || generatorHeadline.value || currentPlan.headline,
      summary: previewEditSummary.value.trim() || generatorVisual.value || currentPlan.visualIdea,
      cta: previewEditCta.value.trim() || generatorCta.value || currentPlan.cta,
      sections: previewEditSections.value.trim() || generatorSections.value || currentPlan.sections,
      palette: activePalette,
      heroImage,
      boxes: [box1, box2, box3],
    })
  );

  window.location.href = "generated-site.html";
}

document.querySelector(".signup-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const button = event.currentTarget.querySelector("button");
  button.textContent = "You're on the list";
  button.disabled = true;
});

renderPalettes(defaultPalettes);
applyPersona(persona);
syncExpandedPreview();

paletteCards.forEach((card) => {
  card.addEventListener("click", () => {
    setActivePalette(Number(card.dataset.paletteIndex));
  });
});

openPreviewModalButton.addEventListener("click", openPreviewModal);
closePreviewModalButton.addEventListener("click", closePreviewModal);
previewModalBackdrop.addEventListener("click", closePreviewModal);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !previewModal.hidden) {
    closePreviewModal();
  }
});

[
  generatorName,
  generatorHeadline,
  generatorSummary,
  generatorSections,
  generatorCta,
].forEach((field) => {
  field.addEventListener("input", syncPlanEditors);
});

[
  previewEditName,
  previewEditHeadline,
  previewEditSummary,
  previewEditCta,
  previewEditSections,
  previewEditImageUrl,
  previewEditBox1,
  previewEditBox2,
  previewEditBox3,
].forEach((field) => {
  field.addEventListener("input", applyPreviewEdits);
});
previewEditImageFile.addEventListener("change", handlePreviewImageUpload);

approveDesignButton.addEventListener("click", launchGeneratedWebsite);
requestRevisionButton.addEventListener("click", () => {
  revisionPanel.hidden = false;
  revisionFeedback.focus();
  revisionStatus.textContent = "Tell Version AI what to improve and it will revise the preview.";
});
submitRevisionButton.addEventListener("click", revisePreview);
