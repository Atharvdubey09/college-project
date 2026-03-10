document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Menu Toggle
  const mobileBtn = document.querySelector(".mobile-menu-btn");
  const navLinks = document.querySelector(".nav-links");

  if (mobileBtn && navLinks) {
    const mobileIcon = mobileBtn.querySelector("i");
    mobileBtn.addEventListener("click", () => {
      navLinks.classList.toggle("mobile-active");
      if (navLinks.classList.contains("mobile-active")) {
        mobileIcon.classList.remove("ph-list");
        mobileIcon.classList.add("ph-x");
      } else {
        mobileIcon.classList.remove("ph-x");
        mobileIcon.classList.add("ph-list");
      }
    });
  }

  // 2. Category Filtering Logic
  const filterBtns = document.querySelectorAll(
    ".nav-links a:not(.nav-external)",
  );
  const getArticles = () => document.querySelectorAll(".news-card");

  if (filterBtns.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();

        // Remove active class from all buttons
        filterBtns.forEach((b) => b.classList.remove("active"));
        // Add active class to clicked button
        btn.classList.add("active");

        // On mobile, close menu after selection
        if (window.innerWidth <= 768 && navLinks) {
          navLinks.classList.remove("mobile-active");
          const mobileIcon = document.querySelector(".mobile-menu-btn i");
          if (mobileIcon) {
            mobileIcon.classList.remove("ph-x");
            mobileIcon.classList.add("ph-list");
          }
        }

        const category = btn.getAttribute("data-filter");
        const articles = getArticles();

        articles.forEach((article) => {
          article.style.opacity = "0";
          article.style.transform = "scale(0.95)";

          setTimeout(() => {
            if (
              category === "all" ||
              article.getAttribute("data-category") === category
            ) {
              article.style.display = "flex";
              void article.offsetWidth;
              article.style.opacity = "1";
              article.style.transform = "scale(1) translateY(0)";
            } else {
              article.style.display = "none";
            }
          }, 300);
        });
      });
    });
  }

  // 3. Grid / List View Toggle
  const gridBtn = document.querySelector(".view-toggle button:first-child");
  const listBtn = document.querySelector(".view-toggle button:last-child");
  const articlesContainer = document.getElementById("articles-container");

  if (gridBtn && listBtn && articlesContainer) {
    gridBtn.addEventListener("click", () => {
      gridBtn.classList.add("active");
      listBtn.classList.remove("active");
      articlesContainer.classList.remove("list-view");
    });

    listBtn.addEventListener("click", () => {
      listBtn.classList.add("active");
      gridBtn.classList.remove("active");
      articlesContainer.classList.add("list-view");
    });
  }

  // 4. Subscribe Button Smooth Scroll
  const headerSubscribeBtn = document.getElementById("header-subscribe-btn");
  const newsletterSection = document.getElementById("newsletter-form");

  if (headerSubscribeBtn && newsletterSection) {
    headerSubscribeBtn.addEventListener("click", () => {
      const yOffset = -100;
      const elementPosition = newsletterSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset + yOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      newsletterSection.closest(".widget").style.transform = "scale(1.02)";
      setTimeout(() => {
        newsletterSection.closest(".widget").style.transform = "none";
      }, 300);
    });
  }

  // 5. Load More News Button
  const loadMoreBtn = document.getElementById("load-more-btn");
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
      loadMoreBtn.innerHTML =
        '<i class="ph ph-spinner ph-spin"></i> Loading...';

      setTimeout(() => {
        // Appending fresh mock "live" articles when user clicks load more
        const moreArticles = [
          {
            id: "mumbai-load-" + Date.now() + "1",
            title: "Versova Beach Receives Massive Weekend Clean-up",
            description:
              "Over 2000 volunteers gathered to remove accumulated plastic waste from the Versova beach shoreline after the recent high tide.",
            content:
              "In continuation of the world's largest beach cleanup project, volunteers returned to Versova over the weekend. They managed to extract and safely dispose of large nets, embedded microplastics, and daily garbage. Local authorities promise to provide better waste collection infrastructure to prevent future buildup.",
            image:
              "https://images.unsplash.com/photo-1618477461853-cf6ed80fbfc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            publishedAt: new Date(Date.now() - 400000000).toISOString(),
            source: { name: "EcoMumbai Press" },
            category: "wildlife",
          },
          {
            id: "mumbai-load-" + Date.now() + "2",
            title: "New Electric Car Chargers Installed Across BKC",
            description:
              "Corporate hub Bandra Kurla Complex (BKC) has installed 50 new fast-charging points for electric vehicles to encourage green commuting.",
            content:
              "To support the growing adoption of electric vehicles among corporate commuters, 50 new fast-charging stations have been inaugurated in BKC. This move is part of the larger 'Green Mumbai' corporate initiative and is expected to serve over 300 EVs daily. The authorities plan to expand this infrastructure to Lower Parel next month.",
            image:
              "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            publishedAt: new Date(Date.now() - 500000000).toISOString(),
            source: { name: "Green Tech Journal" },
            category: "technology",
          },
          {
            id: "mumbai-load-" + Date.now() + "3",
            title: "Policy Shift: Single-Use Plastic Fines Increased",
            description:
              "The BMC has announced a strict hike in fines for commercial establishments found distributing single-use plastic bags.",
            content:
              "Following recent environmental reviews, the BMC has decided to crack down heavily on the use of single-use plastics. Commercial establishments, including local vendors and large retailers, will now face fines up to ₹25,000 for repeat offenses. Enforcement squads will be deployed starting next week to ensure strict compliance.",
            image:
              "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            publishedAt: new Date(Date.now() - 600000000).toISOString(),
            source: { name: "Mumbai Civic Tracker" },
            category: "policy",
          },
        ];

        // Retrieve current news, insert new ones, write back to local storage
        let storedNews = JSON.parse(localStorage.getItem("mumbaiNews") || "[]");

        const newLocalArticles = moreArticles.map((art) => ({
          ...art,
          url: `article.html?id=${art.id}&source=mumbaiNews`,
        }));

        storedNews = [...storedNews, ...newLocalArticles];
        localStorage.setItem("mumbaiNews", JSON.stringify(storedNews));

        // Append to current Grid Display
        const articlesContainer = document.getElementById("articles-container");
        if (articlesContainer) {
          newLocalArticles.forEach((article) => {
            const randomCategory = article.category || "climate";
            const dateStr = new Date(article.publishedAt).toLocaleDateString(
              "en-US",
              { month: "short", day: "numeric" },
            );

            const card = document.createElement("article");
            card.className = "news-card fade-in";
            card.setAttribute("data-category", randomCategory);

            const fallbackImg =
              "https://images.unsplash.com/photo-1566552881560-0be862a7c445?ixlib=rb-4.0.3&w=800";
            const articleImg = article.image || fallbackImg;

            card.innerHTML = `
                    <div class="card-img-wrapper">
                        <img src="${articleImg}" alt="News Image" onerror="this.onerror=null;this.src='${fallbackImg}';">
                        <span class="badge category-badge ${randomCategory === "technology" ? "tech" : randomCategory}">${randomCategory}</span>
                    </div>
                    <div class="card-body">
                        <h3 class="card-title"><a href="${article.url}">${article.title}</a></h3>
                        <p class="card-text">${article.description ? article.description.substring(0, 100) + "..." : ""}</p>
                        <div class="card-meta">
                            <span><i class="ph ph-map-pin"></i> Mumbai Area</span>
                            <span><i class="ph ph-calendar-blank"></i> ${dateStr}</span>
                        </div>
                    </div>
                `;
            articlesContainer.appendChild(card);
          });

          // Re-apply filter so newly added items hide/show correctly
          const activeFilterElement = document.querySelector(
            ".nav-links a.active",
          );
          if (
            activeFilterElement &&
            typeof activeFilterElement.click === "function"
          ) {
            const activeFilter =
              activeFilterElement.getAttribute("data-filter");
            if (activeFilter !== "all") {
              setTimeout(() => activeFilterElement.click(), 100);
            }
          }
        }

        // Update Button State
        loadMoreBtn.disabled = true;
        loadMoreBtn.innerHTML = "All Caught Up!";
        loadMoreBtn.style.opacity = "0.6";
        loadMoreBtn.style.cursor = "not-allowed";
      }, 1500);
    });
  }

  // 6. Newsletter Form
  if (newsletterSection) {
    newsletterSection.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = newsletterSection.querySelector('input[type="email"]');
      const submitBtn = newsletterSection.querySelector("button");
      const originalIcon = submitBtn.innerHTML;

      if (emailInput.value) {
        submitBtn.innerHTML = '<i class="ph ph-check"></i>';
        submitBtn.style.backgroundColor = "var(--clr-cat-wildlife)";
        emailInput.value = "";
        emailInput.placeholder = "Subscribed successfully!";

        setTimeout(() => {
          submitBtn.innerHTML = originalIcon;
          submitBtn.style.backgroundColor = "";
          emailInput.placeholder = "Your email address";
        }, 3000);
      }
    });
  }

  // 7. Add Article Modal Logic (Submits to LocalStorage 'communityNews')
  const addArticleBtn = document.getElementById("btn-add-article");
  const addArticleModal = document.getElementById("add-article-modal");
  const closeModalBtn = document.querySelector(".close-modal-btn");
  const addArticleForm = document.getElementById("add-article-form");

  if (addArticleBtn && addArticleModal) {
    addArticleBtn.addEventListener("click", () => {
      addArticleModal.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  }

  const closeModal = () => {
    if (addArticleModal) {
      addArticleModal.classList.remove("active");
      document.body.style.overflow = "";
      if (addArticleForm) addArticleForm.reset();
    }
  };

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);

  window.addEventListener("click", (e) => {
    if (e.target === addArticleModal) {
      closeModal();
    }
  });

  if (addArticleForm) {
    addArticleForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const submitBtn = document.getElementById("btn-submit-article");
      const originalText = submitBtn.innerHTML;

      // Simulate AI Verification
      submitBtn.innerHTML =
        '<i class="ph ph-spinner ph-spin"></i> Initializing AI Fact Check...';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.innerHTML =
          '<i class="ph ph-check-circle"></i> Verification Passed';
        submitBtn.style.backgroundColor = "var(--clr-cat-climate)";

        setTimeout(() => {
          const title = document.getElementById("article-title").value;
          const category = document.getElementById("article-category").value;
          const imageUrl =
            document.getElementById("article-image").value ||
            "https://images.unsplash.com/photo-1596423735880-5c6a1eabbfd4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
          const content = document.getElementById("article-content").value;
          const dateStr = new Date().toISOString();
          const id = "user-" + Date.now();

          const newArticle = {
            id: id,
            title: title,
            description: content,
            image: imageUrl,
            url: `article.html?id=${id}&source=communityNews`,
            publishedAt: dateStr,
            source: { name: "Community • Verified" },
            category: category,
            content: content,
          };

          // Save to localStorage 'communityNews' array
          let communityNews = JSON.parse(
            localStorage.getItem("communityNews") || "[]",
          );
          communityNews.unshift(newArticle);
          localStorage.setItem("communityNews", JSON.stringify(communityNews));

          closeModal();
          alert(
            "Article verified successfully! Redirecting to Community Portal.",
          );
          window.location.href = "community.html";

          // Reset button in case they go back
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
          submitBtn.style.backgroundColor = "";
        }, 800);
      }, 2500); // 2.5 second AI delay simulation
    });
  }

  // 8. Scroll Header Effect
  const header = document.querySelector(".navbar");
  if (header) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        header.style.padding = "0.5rem 0";
        header.style.boxShadow = "var(--shadow-md)";
      } else {
        header.style.padding = "1rem 0";
        header.style.boxShadow = "none";
      }
    });
  }

  // 9. Fetch Live News API (Mumbai Locals) & Save to LocalStorage for article.html to read
  async function fetchLiveNews() {
    // Fallback robust area-specific mock data
    const mockArticles = [
      {
        id: "mumbai-1",
        title: "Kandivali East Residents Kick Off Zero-Waste Initiative",
        description:
          "Hundreds of families in Kandivali East have banded together to compost wet waste and recycle plastics, reducing local landfill contributions by 30% this month alone.",
        content:
          "Hundreds of families in Kandivali East have banded together to compost wet waste and recycle plastics, reducing local landfill contributions by 30% this month alone. Volunteers met at Lokhandwala Township to distribute composting bins to over 500 households, aiming to make Kandivali East a model zero-waste suburb in Mumbai within a year. Experts applaud the decentralized waste model and the massive neighborhood participation.",
        image:
          "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        url: "#",
        publishedAt: new Date().toISOString(),
        source: { name: "Local Kandivali Times" },
        category: "climate",
      },
      {
        id: "mumbai-2",
        title: "Thakur Village Park Turns into a Dense Urban Forest",
        description:
          "The Miyawaki method of planting is bringing a dense urban forest right inside Thakur Complex and Thakur Village, seeing a 200% increase in local bird species.",
        content:
          "Thanks to the Miyawaki technique, which involves planting dozens of native species close together, the local park in Thakur Village is slowly turning into a mini-forest. Activists and residents of Thakur Complex joined authorities on Sunday to plant an additional 1,500 saplings. The dense canopy is already lowering local temperatures and attracting previously unseen avifauna to the Borivali-Kandivali belt.",
        image:
          "https://images.unsplash.com/photo-1448375240586-882707db888b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        url: "#",
        publishedAt: new Date(Date.now() - 86400000).toISOString(),
        source: { name: "Mumbai Green Weekly" },
        category: "wildlife",
      },
      {
        id: "mumbai-3",
        title: "Borivali National Park Boundaries Secured",
        description:
          "In an effort to protect the leopard habitat and surrounding flora, the forest department has enforced stricter ecotourism zoning near Borivali's Sanjay Gandhi National Park.",
        content:
          "The forest department has finalized new zoning laws separating the dense leopard habitats of Sanjay Gandhi National Park from growing commercial properties in Borivali. Ecotourism will now be restricted to key buffer zones. This aims to minimize human-animal conflicts while preserving the dense green lung of Mumbai.",
        image:
          "https://images.unsplash.com/photo-1542317148-8dfbc26a090e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        url: "#",
        publishedAt: new Date(Date.now() - 172800000).toISOString(),
        source: { name: "Flora & Fauna Watch" },
        category: "policy",
      },
      {
        id: "mumbai-4",
        title: "Malad Creek Clean-Up Drive Extracts 5 Tons of Plastic",
        description:
          "A coalition of local college students and environmental groups spent the weekend removing plastics and micro-waste from the Malad Creek mangroves.",
        content:
          "Over 500 volunteers descended on the Malad Creek mangroves early Sunday. By evening, over 5 tons of non-biodegradable waste, predominantly single-use plastics and discarded nets, were extracted. This area is a crucial buffer for flood mitigation in the western suburbs (Malad/Kandivali).",
        image:
          "https://images.unsplash.com/photo-1566552881560-0be862a7c445?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        url: "#",
        publishedAt: new Date(Date.now() - 259200000).toISOString(),
        source: { name: "EcoMumbai" },
        category: "wildlife",
      },
      {
        id: "mumbai-5",
        title: "Solar Panels Mandated for High-Rises in Western Suburbs",
        description:
          "Authorities announce that all new skyscraper constructions above 30 floors in the Kandivali-Borivali corridor must install rooftop solar panels for common electricity.",
        content:
          "In a bold move to cut grid reliance, the local authority issued a circular requiring all new residential high-rises exceeding 30 stories in the Kandivali and Borivali area to integrate solar panels. The generated electricity must power elevators, lobby lights, and water pumps. Real estate developers welcome the eco-friendly mandate despite initial installation costs.",
        image:
          "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        url: "#",
        publishedAt: new Date(Date.now() - 345600000).toISOString(),
        source: { name: "Mumbai Tech Updates" },
        category: "technology",
      },
    ];

    // Emulate fetch
    setTimeout(() => {
      processAndCacheArticles(mockArticles);
    }, 500);
  }

  function processAndCacheArticles(articles) {
    // Ensure articles have IDs and setup new URLs
    const localArticles = articles.map((art) => {
      return {
        ...art,
        url: `article.html?id=${art.id}&source=mumbaiNews`,
      };
    });

    // Store internally so article.html can retrieve them
    localStorage.setItem("mumbaiNews", JSON.stringify(localArticles));
    renderLiveNews(localArticles);
  }

  // Function to render fetched articles into the Hero Section and Grid
  function renderLiveNews(articles) {
    if (!articles || articles.length === 0) return;

    // 1. Update Hero Section
    const topArticle = articles[0];
    const heroTitle = document.querySelector(".hero-title");
    const heroExcerpt = document.querySelector(".hero-excerpt");
    const heroBg = document.querySelector(".hero-bg");
    const heroBtn = document.querySelector(".hero-content .btn-primary.mt-4");
    const heroMetaDate = document.querySelector(".hero-meta span:first-child");
    const heroMetaAuthor = document.querySelector(".hero-meta span:last-child");

    if (heroTitle && heroExcerpt && heroBg) {
      heroTitle.textContent = topArticle.title;
      heroExcerpt.textContent =
        topArticle.description ||
        "Click to read the full brief on this latest environmental update.";
      heroBtn.href = topArticle.url;

      const img = new Image();
      img.src =
        topArticle.image ||
        "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80";
      img.onload = () => {
        heroBg.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.7)), url('${img.src}')`;
      };
      img.onerror = () => {
        heroBg.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`;
      };

      const topDate = new Date(topArticle.publishedAt).toLocaleDateString(
        "en-US",
        { month: "short", day: "numeric" },
      );
      heroMetaDate.innerHTML = `<i class="ph ph-clock"></i> ${topDate}`;
      heroMetaAuthor.innerHTML = `<i class="ph ph-user"></i> ${topArticle.source?.name || "Live Desk"}`;
    }

    // 2. Render remaining format to Grid
    if (articlesContainer) {
      const gridArticles = articles.slice(1);
      articlesContainer.innerHTML = "";

      gridArticles.forEach((article) => {
        const randomCategory = article.category || "climate";
        const dateStr = new Date(article.publishedAt).toLocaleDateString(
          "en-US",
          { month: "short", day: "numeric" },
        );

        const card = document.createElement("article");
        card.className = "news-card fade-in";
        card.setAttribute("data-category", randomCategory);

        const defaultFallbackImg =
          "https://images.unsplash.com/photo-1566552881560-0be862a7c445?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
        const articleImg = article.image || defaultFallbackImg;

        card.innerHTML = `
                    <div class="card-img-wrapper">
                        <img src="${articleImg}" alt="News Image" onerror="this.onerror=null;this.src='${defaultFallbackImg}';">
                        <span class="badge category-badge ${randomCategory === "technology" ? "tech" : randomCategory}">${randomCategory}</span>
                    </div>
                    <div class="card-body">
                        <!-- Make the title point to article.html -->
                        <h3 class="card-title"><a href="${article.url}">${article.title}</a></h3>
                        <p class="card-text">${article.description ? article.description.substring(0, 100) + "..." : ""}</p>
                        <div class="card-meta">
                            <span><i class="ph ph-map-pin"></i> Mumbai Area</span>
                            <span><i class="ph ph-calendar-blank"></i> ${dateStr}</span>
                        </div>
                    </div>
                `;
        articlesContainer.appendChild(card);
      });

      // Re-apply filter
      const activeFilterElement = document.querySelector(".nav-links a.active");
      if (
        activeFilterElement &&
        typeof activeFilterElement.click === "function"
      ) {
        const activeFilter = activeFilterElement.getAttribute("data-filter");
        if (activeFilter !== "all") {
          // Small delay to allow elements to paint
          setTimeout(() => activeFilterElement.click(), 100);
        }
      }
    }
  }

  // Community Page Render Logic
  const communityContainer = document.getElementById(
    "community-articles-container",
  );
  if (communityContainer) {
    // Read articles added by user
    const communityNews = JSON.parse(
      localStorage.getItem("communityNews") || "[]",
    );

    if (communityNews.length === 0) {
      communityContainer.innerHTML = `<div class="p-5" style="grid-column: 1/-1; text-align: center; color: var(--clr-text-muted);">No community reports yet. Be the first to report from Mumbai! Click Add Article above.</div>`;
    } else {
      communityContainer.innerHTML = "";
      communityNews.forEach((article) => {
        const category = article.category || "climate";
        const dateStr = new Date(article.publishedAt).toLocaleDateString(
          "en-US",
          { month: "short", day: "numeric" },
        );

        const card = document.createElement("article");
        card.className = "news-card fade-in";

        const fallbackImg =
          "https://images.unsplash.com/photo-1540348705357-194452140a7b?ixlib=rb-4.0.3&w=800";
        const articleImg = article.image || fallbackImg;

        card.innerHTML = `
                    <div class="card-img-wrapper">
                        <img src="${articleImg}" alt="News Image" onerror="this.onerror=null;this.src='${fallbackImg}';">
                        <span class="badge category-badge ${category === "technology" ? "tech" : category}">${category}</span>
                    </div>
                    <div class="card-body">
                        <h3 class="card-title"><a href="${article.url}">${article.title}</a></h3>
                        <p class="card-text">${article.description.substring(0, 100)}...</p>
                        <div class="card-meta">
                            <span><i class="ph ph-user"></i> ${article.source.name}</span>
                            <span><i class="ph ph-calendar-blank"></i> ${dateStr}</span>
                        </div>
                    </div>
                `;
        communityContainer.appendChild(card);
      });
    }
  }

  // Run fetch logic if we are on the main index strictly
  const isMainIndex = document.getElementById("articles-container");
  if (isMainIndex) {
    fetchLiveNews();
  }

  // 10. Search Modal Logic
  const searchBtn = document.getElementById("btn-search");
  const searchModal = document.getElementById("search-modal");
  const closeSearchModalBtn = document.getElementById("close-search-modal");
  const locationSearchInput = document.getElementById("location-search-input");
  const searchResultsList = document.getElementById("search-results-list");

  const mumbaiDistricts = [
    "Andheri",
    "Bandra",
    "Borivali",
    "Byculla",
    "Chembur",
    "Colaba",
    "Dadar",
    "Dahisar",
    "Ghatkopar",
    "Goregaon",
    "Jogeshwari",
    "Juhu",
    "Kandivali",
    "Kurla",
    "Mahim",
    "Malad",
    "Mulund",
    "Navi Mumbai",
    "Parel",
    "Powai",
    "Santacruz",
    "Sion",
    "Thane",
    "Vikhroli",
    "Vile Parle",
    "Worli",
  ];

  if (searchBtn && searchModal) {
    searchBtn.addEventListener("click", () => {
      searchModal.classList.add("active");
      document.body.style.overflow = "hidden";
      if (locationSearchInput) locationSearchInput.focus();
    });
  }

  const closeSearchModal = () => {
    if (searchModal) {
      searchModal.classList.remove("active");
      document.body.style.overflow = "";
      if (locationSearchInput) locationSearchInput.value = "";
      if (searchResultsList) searchResultsList.innerHTML = "";
    }
  };

  if (closeSearchModalBtn)
    closeSearchModalBtn.addEventListener("click", closeSearchModal);

  window.addEventListener("click", (e) => {
    if (e.target === searchModal) {
      closeSearchModal();
    }
  });

  if (locationSearchInput && searchResultsList) {
    locationSearchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase().trim();
      searchResultsList.innerHTML = "";

      if (query.length > 0) {
        const matches = mumbaiDistricts.filter((dist) =>
          dist.toLowerCase().includes(query),
        );

        if (matches.length > 0) {
          matches.forEach((match) => {
            const li = document.createElement("li");
            li.style.padding = "1rem";
            li.style.background = "var(--clr-surface)";
            li.style.borderRadius = "var(--radius-sm)";
            li.style.cursor = "pointer";
            li.style.fontWeight = "600";
            li.style.transition = "background-color 0.2s ease";

            li.onmouseover = () =>
              (li.style.background = "rgba(16, 185, 129, 0.1)");
            li.onmouseout = () => (li.style.background = "var(--clr-surface)");

            li.innerHTML = `<i class="ph ph-map-pin" style="color: var(--clr-primary); margin-right: 0.5rem;"></i> ${match}`;
            li.addEventListener("click", () => {
              window.location.href = `location.html?place=${encodeURIComponent(match)}`;
            });
            searchResultsList.appendChild(li);
          });
        } else {
          const li = document.createElement("li");
          li.style.padding = "1rem";
          li.style.color = "var(--clr-text-muted)";
          li.textContent = 'No locations found. Try "Bandra" or "Andheri".';
          searchResultsList.appendChild(li);
        }
      }
    });
  }

  // 11. Location Page Render Logic
  const locationContainer = document.getElementById(
    "location-articles-container",
  );
  if (locationContainer) {
    const params = new URLSearchParams(window.location.search);
    const place = params.get("place") || "Mumbai";

    const locationNameDisplay = document.getElementById(
      "location-name-display",
    );
    if (locationNameDisplay) locationNameDisplay.textContent = place;

    // Generate specific mock data for this location
    const locationSpecificArticles = [
      {
        id: `loc-${place.toLowerCase()}-1`,
        title: `New Plastic Ban Enforcement Squad Deployed in ${place}`,
        description: `To crack down on single-use plastics, civic authorities have rolled out dedicated teams specifically patrolling markets in ${place}.`,
        content: `Following massive campaigns against plastic, the local authorities have specifically targeted ${place} due to its high commercial activity. The newly deployed squads will fine local vendors heavily and provide biodegradable alternatives sourced from local NGOs. Residents of ${place} have widely supported this initiative.`,
        image:
          "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        publishedAt: new Date(Date.now() - 50000000).toISOString(),
        source: { name: `${place} Local Updates` },
        category: "policy",
      },
      {
        id: `loc-${place.toLowerCase()}-2`,
        title: `Community Green Walk Organized at ${place} Park`,
        description: `Hundreds gathered early morning at the central park in ${place} to raise awareness about native tree planting.`,
        content: `In an amazing display of community strength, over 400 families from ${place} participated in the annual Green Walk. Volunteers planted over 200 native saplings in an effort to restore local green cover and counter the urban heat island effect common to dense parts of the city.`,
        image:
          "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        publishedAt: new Date(Date.now() - 150000000).toISOString(),
        source: { name: "EcoMumbai Press" },
        category: "climate",
      },
      {
        id: `loc-${place.toLowerCase()}-3`,
        title: `Solar Energy Subsidies Reach 500 Homes in ${place}`,
        description: `The recent solar push has been highly successful in ${place}, with 500 societies adopting rooftop solar in the last two months.`,
        content: `Renewable energy adoption is skyrocketing in ${place}. After significant policy pushes, local housing societies have effectively reduced their grid dependency by up to 40%. The local corporator intends to turn ${place} into the first 'Solar Dependent Area' of the city.`,
        image:
          "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        publishedAt: new Date(Date.now() - 300000000).toISOString(),
        source: { name: "Green Tech Journal" },
        category: "technology",
      },
    ];

    // Store them so they can be read by article.html
    let storedNews = JSON.parse(localStorage.getItem("mumbaiNews") || "[]");
    const newLocalArticles = locationSpecificArticles.map((art) => ({
      ...art,
      url: `article.html?id=${art.id}&source=mumbaiNews`,
    }));

    // Add to cache without duplicates (simple overwrite based on append)
    storedNews = [...storedNews, ...newLocalArticles];
    localStorage.setItem("mumbaiNews", JSON.stringify(storedNews));

    locationContainer.innerHTML = "";

    newLocalArticles.forEach((article) => {
      const category = article.category || "climate";
      const dateStr = new Date(article.publishedAt).toLocaleDateString(
        "en-US",
        { month: "short", day: "numeric" },
      );

      const card = document.createElement("article");
      card.className = "news-card fade-in";

      const fallbackImg =
        "https://images.unsplash.com/photo-1540348705357-194452140a7b?ixlib=rb-4.0.3&w=800";
      const articleImg = article.image || fallbackImg;

      card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${articleImg}" alt="News Image" onerror="this.onerror=null;this.src='${fallbackImg}';">
                <span class="badge category-badge ${category === "technology" ? "tech" : category}">${category}</span>
            </div>
            <div class="card-body">
                <h3 class="card-title"><a href="${article.url}">${article.title}</a></h3>
                <p class="card-text">${article.description.substring(0, 100)}...</p>
                <div class="card-meta">
                    <span><i class="ph ph-user"></i> ${article.source.name}</span>
                    <span><i class="ph ph-calendar-blank"></i> ${dateStr}</span>
                </div>
            </div>
        `;
      locationContainer.appendChild(card);
    });
  }
});
