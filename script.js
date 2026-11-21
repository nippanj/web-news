const stories = [
  {
    category: "ท่องเที่ยวชุมชน",
    province: "พัทลุง",
    title: "เที่ยวชุมชน เรียนรู้วิถีคนใต้ริมทะเลสาบ",
    summary: "ชวนรู้จักเสน่ห์ของท้องถิ่นผ่านอาหาร งานฝีมือ และเรื่องเล่าจากคนในชุมชน",
    image: "assets/southern/southern-landscape.jpg",
    alt: "ทะเลสาบและภูเขาหินปูนทางภาคใต้"
  },
  {
    category: "เศรษฐกิจ",
    province: "สงขลา",
    title: "ท่าเรือและการค้าชายแดน กับโอกาสของเศรษฐกิจใต้",
    summary: "ชวนทำความเข้าใจบทบาทการขนส่ง การค้า และผู้ประกอบการในเมืองท่าภาคใต้",
    image: "assets/southern/southern-port.jpg",
    alt: "ท่าเรือและการขนส่งสินค้าในพื้นที่ภาคใต้"
  },
  {
    category: "เศรษฐกิจ",
    province: "สุราษฎร์ธานี",
    title: "ปาล์มน้ำมันกับวิถีเกษตรกรและเศรษฐกิจท้องถิ่น",
    summary: "เรื่องราวของผลผลิต อาชีพ และการสร้างมูลค่าเพิ่มที่เริ่มต้นจากชุมชน",
    image: "assets/southern/southern-palm-oil.jpg",
    alt: "เกษตรกรทำงานในสวนปาล์มน้ำมัน"
  },
  {
    category: "เกษตร",
    province: "ตรัง",
    title: "สวนยางพารา อาชีพที่ผูกพันกับชีวิตคนใต้",
    summary: "สำรวจภูมิปัญญาและวิถีการทำสวนยางที่ส่งต่อจากรุ่นสู่รุ่น",
    image: "assets/southern/southern-rubber.jpg",
    alt: "เกษตรกรทำงานในสวนยางพารา"
  },
  {
    category: "สังคม",
    province: "ปัตตานี",
    title: "ฟังเสียงชุมชน วางอนาคตท้องถิ่นไปด้วยกัน",
    summary: "พื้นที่พูดคุยแลกเปลี่ยนมุมมอง เพื่อให้เรื่องของชุมชนได้รับการรับฟัง",
    image: "assets/southern/southern-community.jpg",
    alt: "สมาชิกชุมชนร่วมพูดคุยในเวทีท้องถิ่น"
  },
  {
    category: "สิ่งแวดล้อม",
    province: "สงขลา",
    title: "ชวนดูแลชายฝั่ง เริ่มต้นจากความร่วมมือของทุกคน",
    summary: "รู้จักกิจกรรมอาสาและวิธีที่ชุมชนช่วยกันดูแลทรัพยากรชายฝั่ง",
    image: "assets/southern/southern-coast.jpg",
    alt: "อาสาสมัครร่วมกันทำความสะอาดชายหาด"
  },
  {
    category: "ท่องเที่ยวชุมชน",
    province: "ภูเก็ต",
    title: "เดินเล่นย่านเมืองเก่า มองภูเก็ตผ่านเรื่องเล่าของผู้คน",
    summary: "ชวนสัมผัสสถาปัตยกรรม อาหาร และความทรงจำที่ทำให้ย่านเก่ามีชีวิต",
    image: "assets/southern/southern-old-town.jpg",
    alt: "บรรยากาศถนนย่านเมืองเก่าทางใต้"
  },
  {
    category: "สังคม",
    province: "พังงา",
    title: "ตลาดชุมชน พื้นที่พบปะและส่งต่อของดีท้องถิ่น",
    summary: "จากวัตถุดิบพื้นบ้านถึงสินค้าทำมือ ตลาดสะท้อนความหลากหลายของชุมชน",
    image: "assets/southern/southern-market.jpg",
    alt: "ผู้ซื้อและผู้ขายพบปะกันในตลาดชุมชน"
  }
];

const newsGrid = document.querySelector("#news-grid");
const searchInput = document.querySelector("#news-search");
const searchToggle = document.querySelector("#search-toggle");
const filterButtons = [...document.querySelectorAll(".filter-chip")];
const emptyState = document.querySelector("#empty-state");
let selectedCategory = "ทั้งหมด";
let searchQuery = "";

function renderStories() {
  const filteredStories = stories.filter((story) => {
    const matchesCategory = selectedCategory === "ทั้งหมด" || story.category === selectedCategory;
    const searchableText = `${story.title} ${story.summary} ${story.category} ${story.province}`.toLocaleLowerCase("th");
    return matchesCategory && searchableText.includes(searchQuery.toLocaleLowerCase("th"));
  });

  newsGrid.innerHTML = filteredStories.map((story) => `
    <article class="news-card">
      <a class="news-image-wrap" href="#local-stories" aria-label="${story.title}">
        <img class="news-image" src="${story.image}" alt="${story.alt}" loading="lazy">
        <span class="news-category">${story.category}</span>
        <span class="image-caption">ภาพประกอบ</span>
      </a>
      <div class="news-card-body">
        <div class="news-meta"><span>${story.province}</span><span class="meta-dot"></span><span>เรื่องเล่าต้นแบบ</span></div>
        <h3><a href="#local-stories">${story.title}</a></h3>
        <p>${story.summary}</p>
        <a class="read-more" href="#local-stories">อ่านต่อ <span aria-hidden="true">→</span></a>
      </div>
    </article>
  `).join("");

  emptyState.hidden = filteredStories.length > 0;
  newsGrid.hidden = filteredStories.length === 0;
}

function selectCategory(category) {
  selectedCategory = category;
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === category;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  renderStories();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => selectCategory(button.dataset.filter));
});

document.querySelectorAll("[data-category-link]").forEach((link) => {
  link.addEventListener("click", () => selectCategory(link.dataset.categoryLink));
});

document.querySelectorAll("[data-topic]").forEach((button) => {
  button.addEventListener("click", () => {
    selectCategory(button.dataset.topic);
    document.querySelector("#local-stories").scrollIntoView({ behavior: "smooth" });
  });
});

searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value.trim();
  renderStories();
});

searchToggle.addEventListener("click", () => {
  const isExpanded = searchToggle.getAttribute("aria-expanded") !== "true";
  searchToggle.setAttribute("aria-expanded", String(isExpanded));
  searchToggle.setAttribute("aria-label", isExpanded ? "ปิดช่องค้นหา" : "เปิดช่องค้นหา");
  searchToggle.closest(".search-box").classList.toggle("is-open", isExpanded);
  if (isExpanded) {
    searchInput.focus();
  } else {
    searchInput.value = "";
    searchQuery = "";
    renderStories();
  }
});

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && searchToggle.getAttribute("aria-expanded") === "true") {
    searchToggle.click();
    searchToggle.focus();
  }
});

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

const dateFormatter = new Intl.DateTimeFormat("th-TH", { day: "numeric", month: "long", year: "numeric" });
document.querySelector("#today-date").textContent = dateFormatter.format(new Date());
renderStories();
