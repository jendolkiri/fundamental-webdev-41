import { useState } from "react";

type PortfolioCategory = "All" | "Web App" | "Branding" | "UI Design";

const PORTFOLIO_ITEMS: Array<{
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  summary: string;
  accent: string;
}> = [
  {
    title: "Personal Portfolio Landing",
    category: "UI Design",
    summary: "Editorial black-and-yellow responsive portfolio layout built with React.",
    accent: "linear-gradient(135deg, #f7cf46 0%, #f3b724 100%)",
  },
  {
    title: "SaaS Analytics Dashboard",
    category: "Web App",
    summary: "Interactive metrics workspace with modular TypeScript components.",
    accent: "linear-gradient(135deg, #e9ecef 0%, #cfd8dc 100%)",
  },
  {
    title: "Creative Studio Identity",
    category: "Branding",
    summary: "Visual identity kit, color tokens, and typography guideline system.",
    accent: "linear-gradient(135deg, #ffd54f 0%, #ffecb3 100%)",
  },
  {
    title: "E-Commerce Storefront",
    category: "Web App",
    summary: "Fullstack product catalog, cart state, and checkout flow.",
    accent: "linear-gradient(135deg, #d7ccc8 0%, #f5f5f5 100%)",
  },
  {
    title: "Design System Components",
    category: "UI Design",
    summary: "Accessible buttons, forms, navigation drawers, and responsive grids.",
    accent: "linear-gradient(135deg, #f7cf46 0%, #ffffff 100%)",
  },
  {
    title: "Product Launch Microsite",
    category: "Branding",
    summary: "High-contrast promotional site focused on storytelling and conversion.",
    accent: "linear-gradient(135deg, #cfd8dc 0%, #eceff1 100%)",
  },
];

const CATEGORIES: PortfolioCategory[] = ["All", "Web App", "Branding", "UI Design"];

export default function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>("All");

  const visibleItems =
    selectedCategory === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-heading">PORTFOLIO</h2>
          <p className="section-subtitle">
            Selected web development, branding, and UI interface concepts.
          </p>
        </div>

        <div className="portfolio-filters" role="tablist" aria-label="Filter projects">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`filter-btn ${selectedCategory === category ? "active" : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {visibleItems.map((item) => (
            <article key={item.title} className="portfolio-card">
              <div
                className="portfolio-preview"
                style={{ background: item.accent }}
              >
                <span className="portfolio-tag">{item.category}</span>
                <div className="portfolio-mockup-bar">{item.title}</div>
              </div>
              <div className="portfolio-body">
                <h3 className="portfolio-title">{item.title}</h3>
                <p className="portfolio-desc">{item.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
