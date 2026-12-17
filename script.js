/* ==========================================================================
   Its Data ML — Shared Configuration & Interactive Script
   ==========================================================================
   BEGINNER GUIDE:
   To update prices, counters, testimonials, founder info, contact links,
   or your Google Form URL, ONLY edit the SITE_CONFIG object below.
   Save this file and refresh your browser to see changes across all pages.
   ========================================================================== */

const SITE_CONFIG = {
  // 1. BRAND & TEXT LOGO
  brand: {
    prefix: "Its",       // First part of the text logo
    accent: "Data ML",   // Accent-coloured second part of the text logo
    tagline: "Practical AI automation, data analytics consulting, web systems, digital marketing, and design built for growing businesses."
  },

  // 2. FOUNDER DETAILS (Shown on Home page and every Service page)
  founder: {
    name: "Chaitanya",
    role: "Founder, Its Data ML",
    photo: "founder.jpg", // Place your founder.jpg image in the same folder as index.html
    bio: "Chaitanya founded Its Data ML with a simple focus: helping small and mid-sized businesses save time, look credible online, and grow without agency bloat. Every workflow, website, campaign, and visual system is crafted for real-world clarity and measurable results.",
    note: "Direct founder involvement on every project"
  },

  // 3. CONTACT DETAILS & SOCIAL LINKS (Used on Contact page & Footer)
  contact: {
    phoneDisplay: "+91 70658 65560",
    phoneHref: "tel:+917065865560",
    email: "itdataml.agency@gmail.com",
    location: "India (Serving Clients Worldwide)",
    instagramUrl: "https://instagram.com/your-handle",
    facebookUrl: "https://facebook.com/your-page",
    // Replace with your real Google Form embed URL (Send > Embed <> > copy src URL)
    googleFormUrl: "https://docs.google.com/forms/d/e/YOUR_GOOGLE_FORM_ID/viewform?embedded=true"
  },

  // 4. BACKGROUND MUSIC SETTINGS
  // Leave audioSrc empty ("") to use the built-in gentle ambient synth pad.
  // Or set audioSrc: "ambient.mp3" if you place an MP3 file in this folder.
  music: {
    enabled: true,
    volume: 0.14,
    audioSrc: ""
  },

  // 5. SERVICE PAGE COUNTERS (Replace 0 / placeholder numbers anytime)
  counters: {
    "ai-automation": {
      clientsServed: 18,
      clientsSuffix: "+",
      projectsInProgress: 4,
      projectsSuffix: ""
    },
    "digital-marketing": {
      clientsServed: 24,
      clientsSuffix: "+",
      projectsInProgress: 6,
      projectsSuffix: ""
    },
    "web-development": {
      clientsServed: 30,
      clientsSuffix: "+",
      projectsInProgress: 5,
      projectsSuffix: ""
    },
    "graphic-design": {
      clientsServed: 35,
      clientsSuffix: "+",
      projectsInProgress: 7,
      projectsSuffix: ""
    },
    "data-analytics": {
      clientsServed: 15,
      clientsSuffix: "+",
      projectsInProgress: 3,
      projectsSuffix: ""
    }
  },

  // 6. PRICING PACKS (India, INR — middle pack is marked "Most popular")
  pricing: {
    "ai-automation": {
      label: "AI Automation",
      plans: [
        {
          name: "Starter",
          pricePrefix: "from",
          price: "Rs 4,999",
          period: "",
          popular: false,
          description: "Ideal for automating your first repetitive daily task.",
          features: [
            "One simple automation (auto-replies, lead capture sheet, or auto-report)",
            "Complete setup & testing",
            "Short handover guide"
          ]
        },
        {
          name: "Growth",
          pricePrefix: "from",
          price: "Rs 12,999",
          period: "",
          popular: true,
          description: "Connect your forms, sheets, and customer alerts seamlessly.",
          features: [
            "Up to 3 connected automations (forms, spreadsheet, email or WhatsApp alerts)",
            "Basic live tracking dashboard",
            "15 days of post-launch support"
          ]
        },
        {
          name: "Pro",
          pricePrefix: "from",
          price: "Rs 29,999",
          period: "",
          popular: false,
          description: "Tailored AI systems and data pipelines built around your operations.",
          features: [
            "Custom AI workflow (chatbot, document processing, or data pipeline)",
            "Dedicated operations dashboard",
            "Team training session",
            "30 days of priority support"
          ]
        }
      ]
    },

    "digital-marketing": {
      label: "Digital Marketing",
      plans: [
        {
          name: "Starter",
          pricePrefix: "",
          price: "Rs 4,999",
          period: "/ month",
          popular: false,
          description: "Consistent, clean social presence to build local trust.",
          features: [
            "8 social media posts per month",
            "Profile setup or cleanup on Instagram and Facebook",
            "Basic hashtag and caption plan"
          ]
        },
        {
          name: "Growth",
          pricePrefix: "",
          price: "Rs 9,999",
          period: "/ month",
          popular: true,
          description: "Balanced posts and short-form reels for steady reach and engagement.",
          features: [
            "16 posts per month",
            "4 short-form reels",
            "Structured content calendar",
            "Monthly performance report"
          ]
        },
        {
          name: "Pro",
          pricePrefix: "",
          price: "Rs 19,999",
          period: "/ month",
          popular: false,
          description: "Full social management paired with targeted paid campaigns.",
          features: [
            "24 posts & 8 reels per month",
            "Active community replies",
            "1 small ad campaign managed (ad spend extra)",
            "Detailed analytics report"
          ]
        }
      ]
    },

    "web-development": {
      label: "Web Development",
      plans: [
        {
          name: "Starter",
          pricePrefix: "from",
          price: "Rs 7,999",
          period: "",
          popular: false,
          description: "A fast, credible online presence to launch quickly.",
          features: [
            "Clean one-page website",
            "Mobile-friendly responsive layout",
            "Working contact form",
            "Basic SEO setup & 1 round of revisions"
          ]
        },
        {
          name: "Business",
          pricePrefix: "from",
          price: "Rs 19,999",
          period: "",
          popular: true,
          description: "Built for growing brands that need depth, speed, and enquiries.",
          features: [
            "Up to 5 custom-structured pages",
            "Premium design & clean typography",
            "Contact & WhatsApp integration",
            "SEO setup & 2 rounds of revisions"
          ]
        },
        {
          name: "Pro",
          pricePrefix: "from",
          price: "Rs 39,999",
          period: "",
          popular: false,
          description: "Complete custom web platform with content and speed optimisation.",
          features: [
            "Up to 10 pages with custom design",
            "Blog or curated project gallery",
            "Speed optimisation & analytics setup",
            "30 days of post-launch support"
          ]
        }
      ]
    },

    "graphic-design": {
      label: "Graphic Design",
      plans: [
        {
          name: "Starter",
          pricePrefix: "",
          price: "Rs 1,999",
          period: "",
          popular: false,
          description: "Quick, cohesive visuals for campaigns and announcements.",
          features: [
            "5 social media posts or 1 high-res poster",
            "Editable source file included",
            "Print & web-ready exports"
          ]
        },
        {
          name: "Growth",
          pricePrefix: "",
          price: "Rs 4,999",
          period: "",
          popular: true,
          description: "Establish a sharp visual identity with ready-to-use creatives.",
          features: [
            "15 custom designs",
            "Clean text logo concept",
            "Brand colour palette & font pairing",
            "2 rounds of revisions"
          ]
        },
        {
          name: "Pro",
          pricePrefix: "",
          price: "Rs 9,999",
          period: "",
          popular: false,
          description: "A complete visual system to make every touchpoint consistent.",
          features: [
            "Full brand kit (logo, colours, fonts, templates)",
            "30 branded designs",
            "Business card & social/web banner",
            "All source & export files"
          ]
        }
      ]
    },

    "data-analytics": {
      label: "Data Analytics Consulting",
      plans: [
        {
          name: "Starter",
          pricePrefix: "from",
          price: "Rs 6,999",
          period: "",
          popular: false,
          description: "Turn messy spreadsheets into one clear, decision-ready business dashboard.",
          features: [
            "Data audit & cleanup (Excel / Google Sheets / CSV)",
            "1 interactive KPI dashboard (Looker Studio or Power BI)",
            "Core sales, expense, or lead metrics",
            "1 walkthrough & handover call"
          ]
        },
        {
          name: "Growth",
          pricePrefix: "from",
          price: "Rs 16,999",
          period: "",
          popular: true,
          description: "Connect multiple data sources into automated weekly reporting and insights.",
          features: [
            "Up to 3 connected data sources (CRM, sheets, ads, or billing)",
            "Multi-view executive & operations dashboard",
            "Customer cohort & retention analysis",
            "15 days of post-delivery support"
          ]
        },
        {
          name: "Pro",
          pricePrefix: "from",
          price: "Rs 34,999",
          period: "",
          popular: false,
          description: "End-to-end analytics consulting, forecasting models, and team enablement.",
          features: [
            "Custom data pipeline & warehouse setup",
            "Demand, revenue, or churn forecasting model",
            "Executive KPI framework & SOP documentation",
            "Team training + 30 days of advisory support"
          ]
        }
      ]
    }
  },

  // 7. TESTIMONIALS (Home, Work, and per Service Page)
  testimonials: {
    general: [
      {
        quote: "Its Data ML automated our daily enquiry sheet and WhatsApp alerts in four days. What took our staff two hours every evening now happens instantly.",
        author: "Rohan Kulkarni",
        role: "Founder, Kulkarni Logistics"
      },
      {
        quote: "Clean design, clear communication, and zero unnecessary jargon. Our new five-page website loads fast and brings steady leads.",
        author: "Meera Nair",
        role: "Director, Studio Aarav"
      },
      {
        quote: "Chaitanya and the team restructured our Instagram calendar and reels. Within two months our inbound DMs felt organized and consistent.",
        author: "Siddharth Verma",
        role: "Owner, BrewCraft Roasters"
      }
    ],
    "ai-automation": [
      {
        quote: "Our invoice extraction and lead alerts used to live across messy spreadsheets. Now every form submission routes cleanly into one dashboard.",
        author: "Ananya Deshmukh",
        role: "Operations Lead, FinEdge Advisory"
      },
      {
        quote: "They built a straightforward FAQ assistant for our customer support team that cut repetitive email replies by more than half.",
        author: "Vikram Joshi",
        role: "Co-Founder, QuickServe Care"
      }
    ],
    "digital-marketing": [
      {
        quote: "Our Instagram and Facebook pages finally look cohesive. The monthly calendar kept us consistent without having to chase anyone.",
        author: "Priya Menon",
        role: "Founder, Aura Wellness"
      },
      {
        quote: "Clear reporting and thoughtful reels. We knew exactly what worked each month and where our ad budget went.",
        author: "Karan Malhotra",
        role: "Managing Partner, UrbanNest Interiors"
      }
    ],
    "web-development": [
      {
        quote: "From wireframe to launch, everything felt calm and structured. Our site looks crisp on mobile and WhatsApp enquiries started day one.",
        author: "Neha Kapoor",
        role: "Principal Architect, NK Spaces"
      },
      {
        quote: "Fast loading pages and clean SEO fundamentals helped our clinic rank locally within weeks of launching.",
        author: "Dr. Arjun Rao",
        role: "Director, CareFirst Dental"
      }
    ],
    "graphic-design": [
      {
        quote: "The brand kit gave us fonts, colours, and Canva-ready templates our whole team can actually use every week.",
        author: "Tanvi Shah",
        role: "Founder, CraftLoop Studio"
      },
      {
        quote: "Minimal, premium packaging and launch posters that stood out immediately without looking cluttered.",
        author: "Devansh Patel",
        role: "Co-Founder, PureRoot Foods"
      }
    ],
    "data-analytics": [
      {
        quote: "We had sales and ad spend scattered across five spreadsheets. Its Data ML built one clean weekly dashboard that our whole leadership team checks every morning.",
        author: "Rajeshwari Iyer",
        role: "COO, MetroSupply Distributors"
      },
      {
        quote: "Their customer churn and margin analysis spotted two underperforming product lines in the first week—more than paying for the engagement.",
        author: "Aditya Kulkarni",
        role: "Founder, FreshBasket Direct"
      }
    ]
  },

  // 8. SAMPLE WORK / PORTFOLIO PROJECTS (Used on Work page & Service pages)
  projects: [
    {
      title: "Automated Lead Capture & WhatsApp Routing",
      category: "ai-automation",
      categoryLabel: "AI Automation",
      description: "Connected website enquiry forms to Google Sheets, CRM tagging, and instant WhatsApp sales alerts with zero manual entry.",
      accent: "#06b6d4",
      bg: "#082f49"
    },
    {
      title: "Document Parsing & Weekly KPI Digest",
      category: "ai-automation",
      categoryLabel: "AI Automation",
      description: "AI pipeline that extracts key figures from PDF vendor invoices and delivers a clean summary report every Monday morning.",
      accent: "#22d3ee",
      bg: "#0c4a6e"
    },
    {
      title: "D2C Skincare Reels & Content Calendar",
      category: "digital-marketing",
      categoryLabel: "Digital Marketing",
      description: "90-day Instagram & Facebook growth sprint combining 16 monthly posts, 4 educational reels, and targeted local reach.",
      accent: "#fb923c",
      bg: "#3b0764"
    },
    {
      title: "Hospitality Launch & Local Ad Funnel",
      category: "digital-marketing",
      categoryLabel: "Digital Marketing",
      description: "Profile cleanup, cohesive highlight covers, community replies, and a lean Meta ad campaign driving weekend bookings.",
      accent: "#f97316",
      bg: "#4c1d95"
    },
    {
      title: "B2B Advisory 5-Page Business Website",
      category: "web-development",
      categoryLabel: "Web Development",
      description: "Mobile-first multi-page site with structured service breakdowns, WhatsApp quick-chat, and clean technical SEO.",
      accent: "#34d399",
      bg: "#0f172a"
    },
    {
      title: "Clinic Appointment & Resource Portal",
      category: "web-development",
      categoryLabel: "Web Development",
      description: "Fast-loading custom website with treatment guides, embedded booking form, and Google Analytics tracking.",
      accent: "#10b981",
      bg: "#1e293b"
    },
    {
      title: "Complete Brand Kit & Social Templates",
      category: "graphic-design",
      categoryLabel: "Graphic Design",
      description: "Modern wordmark, typography pairing, colour system, business cards, and 30 reusable social media templates.",
      accent: "#fb7185",
      bg: "#18181b"
    },
    {
      title: "Product Launch Poster & Deck Series",
      category: "graphic-design",
      categoryLabel: "Graphic Design",
      description: "Minimalist campaign posters, event banners, and crisp social carousels designed for high readability.",
      accent: "#f43f5e",
      bg: "#27272a"
    },
    {
      title: "Multi-Branch Sales & Margin Executive Dashboard",
      category: "data-analytics",
      categoryLabel: "Data Analytics Consulting",
      description: "Unified billing, inventory, and regional sales sheets into a live Power BI dashboard tracking daily margins and stock alerts.",
      accent: "#fbbf24",
      bg: "#17153b"
    },
    {
      title: "Customer Retention & Cohort Forecasting Model",
      category: "data-analytics",
      categoryLabel: "Data Analytics Consulting",
      description: "Cleaned 18 months of order history to identify repeat-buyer drivers, seasonal demand peaks, and marketing ROI by channel.",
      accent: "#f59e0b",
      bg: "#2e236c"
    }
  ]
};


/* ==========================================================================
   CORE APPLICATION LOGIC (No need to edit below unless customising layout)
   ========================================================================== */
(function () {
  "use strict";

  // Helper: Safe SVG fallback if founder.jpg is not yet placed in the folder
  const FOUNDER_FALLBACK_SVG =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect width="400" height="400" fill="#f1f5f9"/>
        <circle cx="200" cy="150" r="64" fill="#cbd5e1"/>
        <path d="M90 360c0-62 49-108 110-108s110 46 110 108" fill="#94a3b8"/>
        <text x="200" y="382" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#64748b">Replace founder.jpg</text>
      </svg>`
    );

  // Helper: Generate crisp inline SVG illustration for sample work cards
  function createProjectIllustration(project) {
    const label = project.categoryLabel;
    return `
      <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(project.title)} preview">
        <defs>
          <linearGradient id="g-${slugify(project.title)}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${project.bg}"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </linearGradient>
        </defs>
        <rect width="400" height="250" fill="url(#g-${slugify(project.title)})"/>
        <circle cx="330" cy="45" r="90" fill="${project.accent}" fill-opacity="0.16"/>
        <circle cx="65" cy="215" r="70" fill="${project.accent}" fill-opacity="0.12"/>
        <rect x="34" y="42" width="332" height="166" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.14)"/>
        <circle cx="58" cy="64" r="5" fill="${project.accent}"/>
        <circle cx="74" cy="64" r="5" fill="rgba(255,255,255,0.28)"/>
        <circle cx="90" cy="64" r="5" fill="rgba(255,255,255,0.28)"/>
        <rect x="54" y="92" width="150" height="12" rx="6" fill="rgba(255,255,255,0.85)"/>
        <rect x="54" y="114" width="220" height="8" rx="4" fill="rgba(255,255,255,0.35)"/>
        <rect x="54" y="130" width="185" height="8" rx="4" fill="rgba(255,255,255,0.25)"/>
        <rect x="54" y="158" width="108" height="28" rx="14" fill="${project.accent}" fill-opacity="0.9"/>
        <text x="108" y="176" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="700" fill="#0f172a">${escapeHtml(label)}</text>
      </svg>
    `;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function slugify(str) {
    return String(str).toLowerCase().replace(/[^a-z0-9]+/g, "-");
  }

  // 1. Hydrate Brand Logo & Tagline
  function hydrateBrand() {
    document.querySelectorAll(".brand-logo").forEach((el) => {
      el.innerHTML = `${escapeHtml(SITE_CONFIG.brand.prefix)} <span class="brand-accent">${escapeHtml(SITE_CONFIG.brand.accent)}</span>`;
    });
    document.querySelectorAll("[data-brand-tagline]").forEach((el) => {
      el.textContent = SITE_CONFIG.brand.tagline;
    });
  }

  // 2. Hydrate Founder Sections
  function hydrateFounder() {
    document.querySelectorAll("[data-founder-block]").forEach((block) => {
      const img = block.querySelector(".founder-photo");
      const name = block.querySelector("[data-founder-name]");
      const role = block.querySelector("[data-founder-role]");
      const bio = block.querySelector("[data-founder-bio]");
      const note = block.querySelector("[data-founder-note]");

      if (img) {
        img.src = SITE_CONFIG.founder.photo;
        img.alt = `${SITE_CONFIG.founder.name} — ${SITE_CONFIG.founder.role}`;
        img.onerror = function () {
          this.onerror = null;
          this.src = FOUNDER_FALLBACK_SVG;
        };
      }
      if (name) name.textContent = SITE_CONFIG.founder.name;
      if (role) role.textContent = SITE_CONFIG.founder.role;
      if (bio) bio.textContent = SITE_CONFIG.founder.bio;
      if (note) note.textContent = SITE_CONFIG.founder.note;
    });
  }

  // 3. Hydrate Contact Links & Google Form Iframe
  function hydrateContact() {
    document.querySelectorAll("[data-contact-phone]").forEach((el) => {
      el.textContent = SITE_CONFIG.contact.phoneDisplay;
      if (el.tagName === "A") el.href = SITE_CONFIG.contact.phoneHref;
    });

    document.querySelectorAll("[data-contact-email]").forEach((el) => {
      el.textContent = SITE_CONFIG.contact.email;
      if (el.tagName === "A") el.href = `mailto:${SITE_CONFIG.contact.email}`;
    });

    document.querySelectorAll("[data-contact-location]").forEach((el) => {
      el.textContent = SITE_CONFIG.contact.location;
    });

    document.querySelectorAll("[data-social-instagram]").forEach((el) => {
      el.href = SITE_CONFIG.contact.instagramUrl;
    });

    document.querySelectorAll("[data-social-facebook]").forEach((el) => {
      el.href = SITE_CONFIG.contact.facebookUrl;
    });

    const formFrame = document.getElementById("google-form-iframe");
    if (formFrame) {
      formFrame.src = SITE_CONFIG.contact.googleFormUrl;
      const notice = document.getElementById("form-placeholder-notice");
      if (notice && !SITE_CONFIG.contact.googleFormUrl.includes("YOUR_GOOGLE_FORM_ID")) {
        notice.style.display = "none";
      }
    }
  }

  // 4. Render Pricing Cards (both on single Service pages & on pricing.html)
  function createPricingCardHtml(plan) {
    const popularClass = plan.popular ? " popular" : "";
    const popularBadge = plan.popular ? `<span class="popular-badge">Most popular</span>` : "";
    const prefix = plan.pricePrefix ? `<span class="plan-period">${escapeHtml(plan.pricePrefix)} </span>` : "";
    const period = plan.period ? `<span class="plan-period"> ${escapeHtml(plan.period)}</span>` : "";
    const featuresHtml = plan.features
      .map(
        (feat) => `
          <li>
            <svg class="plan-check" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 10.5l3.5 3.5L15 7"/>
            </svg>
            <span>${escapeHtml(feat)}</span>
          </li>`
      )
      .join("");

    return `
      <article class="pricing-card${popularClass}" data-animate>
        ${popularBadge}
        <h3 class="plan-name">${escapeHtml(plan.name)}</h3>
        <div class="plan-price">${prefix}${escapeHtml(plan.price)}${period}</div>
        <p class="plan-desc">${escapeHtml(plan.description)}</p>
        <ul class="plan-features">${featuresHtml}</ul>
        <a href="contact.html" class="btn ${plan.popular ? "btn-primary" : "btn-secondary"}">Get Started</a>
      </article>
    `;
  }

  function hydratePricing() {
    // Single service page pricing container
    document.querySelectorAll("[data-pricing-service]").forEach((container) => {
      const key = container.getAttribute("data-pricing-service");
      const serviceData = SITE_CONFIG.pricing[key];
      if (!serviceData) return;
      container.innerHTML = serviceData.plans.map(createPricingCardHtml).join("");
    });

    // Multi-tab Pricing page
    const tabBtns = document.querySelectorAll(".pricing-tab-btn");
    const panels = document.querySelectorAll(".pricing-panel");
    if (tabBtns.length && panels.length) {
      function activateTab(serviceKey) {
        tabBtns.forEach((b) => {
          const isMatch = b.getAttribute("data-tab") === serviceKey;
          b.classList.toggle("active", isMatch);
          b.setAttribute("aria-selected", isMatch ? "true" : "false");
        });
        panels.forEach((p) => {
          const isMatch = p.getAttribute("data-panel") === serviceKey;
          p.classList.toggle("active", isMatch);
        });
      }

      tabBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.getAttribute("data-tab");
          activateTab(key);
          history.replaceState(null, "", `#${key}`);
        });
      });

      const hashKey = window.location.hash.replace("#", "");
      if (SITE_CONFIG.pricing[hashKey]) {
        activateTab(hashKey);
      }
    }
  }

  // 5. Render Testimonials
  function hydrateTestimonials() {
    document.querySelectorAll("[data-testimonials]").forEach((container) => {
      const key = container.getAttribute("data-testimonials") || "general";
      const list = SITE_CONFIG.testimonials[key] || SITE_CONFIG.testimonials.general;
      container.innerHTML = list
        .map(
          (item) => `
          <article class="testimonial-card" data-animate>
            <div>
              <div class="quote-mark" aria-hidden="true">&ldquo;</div>
              <p class="testimonial-quote">${escapeHtml(item.quote)}</p>
            </div>
            <div>
              <div class="testimonial-author">${escapeHtml(item.author)}</div>
              <div class="testimonial-role">${escapeHtml(item.role)}</div>
            </div>
          </article>`
        )
        .join("");
    });
  }

  // 6. Render Projects (Service Sample Work & Work Page Filter)
  function hydrateProjects() {
    document.querySelectorAll("[data-projects]").forEach((container) => {
      const filter = container.getAttribute("data-projects");
      const items =
        filter === "all"
          ? SITE_CONFIG.projects
          : SITE_CONFIG.projects.filter((p) => p.category === filter);

      container.innerHTML = items
        .map(
          (project) => `
          <article class="work-card" data-category="${escapeHtml(project.category)}" data-animate>
            <div class="work-thumb">${createProjectIllustration(project)}</div>
            <div class="work-body">
              <span class="work-tag">${escapeHtml(project.categoryLabel)}</span>
              <h3>${escapeHtml(project.title)}</h3>
              <p>${escapeHtml(project.description)}</p>
            </div>
          </article>`
        )
        .join("");
    });

    // Work page category filters
    const filterButtons = document.querySelectorAll(".filter-btn");
    const workGrid = document.querySelector('[data-projects="all"]');
    if (filterButtons.length && workGrid) {
      filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const selected = btn.getAttribute("data-filter");
          filterButtons.forEach((b) => b.classList.toggle("active", b === btn));

          workGrid.querySelectorAll(".work-card").forEach((card) => {
            const cat = card.getAttribute("data-category");
            const show = selected === "all" || cat === selected;
            card.classList.toggle("is-hidden", !show);
          });
        });
      });
    }
  }

  // 7. Service Page Animated Counters
  function hydrateCounters() {
    const pageService = document.body.getAttribute("data-theme");
    if (!pageService || !SITE_CONFIG.counters[pageService]) return;

    const counts = SITE_CONFIG.counters[pageService];
    const clientsEl = document.getElementById("counter-clients");
    const projectsEl = document.getElementById("counter-projects");

    if (clientsEl) {
      animateCounter(clientsEl, counts.clientsServed, counts.clientsSuffix);
    }
    if (projectsEl) {
      animateCounter(projectsEl, counts.projectsInProgress, counts.projectsSuffix);
    }
  }

  function animateCounter(el, target, suffix) {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || target === 0) {
      el.textContent = `${target}${suffix || ""}`;
      return;
    }

    const duration = 900;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = `${current}${suffix || ""}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  // 8. Sticky Header, Mobile Menu & Services Dropdown
  function initNavigation() {
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector(".nav-toggle");
    const menu = document.querySelector(".nav-menu");
    const dropdown = document.querySelector(".nav-dropdown");
    const dropdownBtn = document.querySelector(".nav-dropdown-trigger");

    window.addEventListener("scroll", () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 10);
    }, { passive: true });

    if (toggle && menu) {
      toggle.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("open");
        toggle.classList.toggle("active", isOpen);
        toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    }

    if (dropdown && dropdownBtn) {
      dropdownBtn.addEventListener("click", (e) => {
        e.preventDefault();
        const isOpen = dropdown.classList.toggle("open");
        dropdownBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });

      document.addEventListener("click", (e) => {
        if (!dropdown.contains(e.target)) {
          dropdown.classList.remove("open");
          dropdownBtn.setAttribute("aria-expanded", "false");
        }
      });
    }
  }

  // 9. Subtle Scroll Reveal Observer
  function initScrollReveal() {
    const items = document.querySelectorAll("[data-animate]");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  // 10. Subtle Ambient Background Music Player (Web Audio Pad + Optional MP3)
  function initAmbientMusic() {
    if (!SITE_CONFIG.music.enabled) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "music-toggle-btn";
    btn.setAttribute("aria-label", "Toggle ambient background music");
    btn.setAttribute("aria-pressed", "false");
    btn.innerHTML = `
      <span class="music-bars" aria-hidden="true"><span></span><span></span><span></span></span>
      <span class="music-label">Ambient Sound: Off</span>
    `;
    document.body.appendChild(btn);

    const labelEl = btn.querySelector(".music-label");
    let isPlaying = false;
    let audioEl = null;
    let audioCtx = null;
    let masterGain = null;
    let chordTimer = null;

    function updateUi(playing) {
      isPlaying = playing;
      btn.classList.toggle("is-playing", playing);
      btn.setAttribute("aria-pressed", playing ? "true" : "false");
      labelEl.textContent = playing ? "Ambient Sound: On" : "Ambient Sound: Off";
      try {
        sessionStorage.setItem("itsdataml_music", playing ? "on" : "off");
      } catch (_) {}
    }

    function triggerChord(notes) {
      if (!isPlaying || !audioCtx) return;
      const now = audioCtx.currentTime;
      notes.forEach((freq) => {
        const osc = audioCtx.createOscillator();
        const noteGain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);

        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.linearRampToValueAtTime(0.08, now + 1.6);
        noteGain.gain.linearRampToValueAtTime(0.0001, now + 5.8);

        osc.connect(noteGain);
        noteGain.connect(masterGain);
        osc.start(now);
        osc.stop(now + 6.0);
      });
    }

    const chords = [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 329.63]
    ];
    let chordStep = 0;

    function startSynthPad() {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return false;

      if (!audioCtx) {
        audioCtx = new AudioContext();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.0001;

        const filter = audioCtx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 720;

        masterGain.connect(filter);
        filter.connect(audioCtx.destination);
      }

      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }
      masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
      masterGain.gain.linearRampToValueAtTime(SITE_CONFIG.music.volume, audioCtx.currentTime + 0.8);

      if (!chordTimer) {
        triggerChord(chords[chordStep % chords.length]);
        chordStep++;
        chordTimer = setInterval(() => {
          triggerChord(chords[chordStep % chords.length]);
          chordStep++;
        }, 5200);
      }
      return true;
    }

    function stopSynthPad() {
      if (chordTimer) {
        clearInterval(chordTimer);
        chordTimer = null;
      }
      if (audioCtx && masterGain) {
        masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.5);
      }
    }

    function startMusic() {
      if (SITE_CONFIG.music.audioSrc) {
        if (!audioEl) {
          audioEl = new Audio(SITE_CONFIG.music.audioSrc);
          audioEl.loop = true;
          audioEl.volume = SITE_CONFIG.music.volume;
        }
        audioEl.play().then(() => updateUi(true)).catch(() => {});
      } else {
        updateUi(true);
        startSynthPad();
      }
    }

    function stopMusic() {
      if (audioEl) {
        audioEl.pause();
      }
      stopSynthPad();
      updateUi(false);
    }

    btn.addEventListener("click", () => {
      if (isPlaying) {
        stopMusic();
      } else {
        startMusic();
      }
    });

    // If user turned music on in a previous page of this session, resume gently on first interaction
    try {
      if (sessionStorage.getItem("itsdataml_music") === "on") {
        const resumeOnce = () => {
          if (!isPlaying) startMusic();
          document.removeEventListener("pointerdown", resumeOnce);
        };
        document.addEventListener("pointerdown", resumeOnce, { once: true });
      }
    } catch (_) {}
  }

  // 11. Footer Year
  function hydrateYear() {
    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  }

  // Initialize Everything on DOM Ready
  document.addEventListener("DOMContentLoaded", () => {
    hydrateBrand();
    hydrateFounder();
    hydrateContact();
    hydratePricing();
    hydrateTestimonials();
    hydrateProjects();
    hydrateCounters();
    hydrateYear();
    initNavigation();
    initScrollReveal();
    initAmbientMusic();
  });
})();
