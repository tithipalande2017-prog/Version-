const data = JSON.parse(localStorage.getItem("versionGeneratedSite") || "null");

const fallback = {
  name: "Version Spark",
  headline: "A sharp landing page starts with a clearer prompt.",
  summary: "A calm modern layout with strong typography, soft cards, and a hero section that immediately explains the product.",
  cta: "Start your first version",
  sections: "Hero, services, testimonials, contact",
  palette: ["#1F4D3A", "#6BAA75", "#EAF4EA"],
  boxes: [
    "Built from your prompt, tone, and palette",
    "A homepage structure that already feels usable",
    "Designed to feel like your idea is taking shape",
  ],
  heroImage: "",
};

const site = data || fallback;
const palette = Array.isArray(site.palette) && site.palette.length === 3 ? site.palette : fallback.palette;
const storyTitles = {
  hero: "A strong introduction built to create instant clarity.",
  services: "An offer structure that feels clear and confident.",
  testimonials: "A homepage designed to build trust early.",
  contact: "A simple finish that makes taking action easy.",
  about: "A more human story woven into the homepage flow.",
  pricing: "A sales path that reduces friction and uncertainty.",
};

document.documentElement.style.setProperty("--site-primary", palette[0]);
document.documentElement.style.setProperty("--site-secondary", palette[1]);
document.documentElement.style.setProperty("--site-base", palette[2]);

document.getElementById("generated-brand").textContent = site.name || fallback.name;
document.getElementById("generated-headline").textContent = site.headline || fallback.headline;
document.getElementById("generated-summary").textContent = site.summary || fallback.summary;
document.getElementById("generated-cta").textContent = site.cta || fallback.cta;
document.getElementById("generated-palette-1").style.background = palette[0];
document.getElementById("generated-palette-2").style.background = palette[1];
document.getElementById("generated-palette-3").style.background = palette[2];

const boxes = Array.isArray(site.boxes) && site.boxes.length ? site.boxes : fallback.boxes;
document.getElementById("generated-box-1").textContent = boxes[0] || fallback.boxes[0];
document.getElementById("generated-box-2").textContent = boxes[1] || fallback.boxes[1];
document.getElementById("generated-box-3").textContent = boxes[2] || fallback.boxes[2];

const heroImage = typeof site.heroImage === "string" ? site.heroImage.trim() : "";
const heroImageEl = document.getElementById("generated-hero-image");
const heroVisualEl = document.querySelector(".generated-visual");
if (heroImage && heroImageEl && heroVisualEl) {
  heroImageEl.src = heroImage;
  heroVisualEl.classList.add("has-image");
}

const sections = (site.sections || fallback.sections)
  .split(",")
  .map((item) => item.trim())
  .filter(Boolean)
  .slice(0, 6);

const sectionDescriptions = {
  hero: "A strong opening section that quickly explains the idea and sets the tone.",
  proof: "A trust-building block designed to show credibility and reduce hesitation.",
  services: "A focused section that presents the main offer in a clean and confident way.",
  testimonials: "A social proof area that helps visitors feel reassured and ready to act.",
  contact: "A clear ending section that invites people to reach out without friction.",
  pricing: "A simple comparison area that helps visitors understand what comes next.",
  about: "A warm story section that gives the website personality and builds trust.",
  faq: "A helpful area that answers common questions before visitors have to ask.",
};

const leadSection = sections[0]?.toLowerCase() || "hero";
document.getElementById("generated-story-title").textContent =
  storyTitles[leadSection] || "A homepage with momentum and clarity.";
document.getElementById("generated-story-copy").textContent =
  `This version leads with ${sections.slice(0, 3).join(", ").toLowerCase()} so visitors understand the offer quickly and keep moving through the page.`;
document.getElementById("generated-visual-note").textContent =
  `The palette uses ${palette.join(" · ")} to carry the same mood as the approved preview.`;

document.getElementById("generated-sections").innerHTML = sections
  .map((section) => {
    const key = section.toLowerCase();
    const description = sectionDescriptions[key] || "A useful homepage section that supports the story and keeps visitors moving.";
    return `
      <article>
        <h2>${section}</h2>
        <p>${description}</p>
      </article>
    `;
  })
  .join("");
