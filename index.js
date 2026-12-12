// Data kuliner khas Kabupaten Cianjur
const culinaryItems = [
  {
    id: "geco",
    title: "Geco Cianjur",
    category: "berat",
    categoryLabel: "Makanan Berat",
    featured: true,
    taste: "Gurih tauco, asam segar, renyah",
    moment: "Makan siang atau sore hari di sekitar alun-alun",
    shortDesc:
      "Perpaduan tauge segar, mie kuning, ketupat, tahu goreng, dan kerupuk aci yang disiram kuah tauco khas Cianjur bersama cuka lahang manis-asam.",
    fullDesc:
      "Geco — akronim dari tauge dan tauco — adalah salah satu kuliner paling otentik yang hanya mudah ditemui di Cianjur. Di atas alas daun pisang, potongan ketupat, mie sagu atau mie kuning, kentang rebus, tahu, dan tauge rebus disiram kuah tauco hangat yang dimasak bersama cuka lahang dari nira aren, menghasilkan keseimbangan rasa gurih, manis, dan sedikit asam yang segar.",
    image: "logo/Geco.jpg"
  },
  {
    id: "tauco",
    title: "Tauco Cianjur",
    category: "oleholeh",
    categoryLabel: "Oleh-oleh & Camilan",
    featured: true,
    taste: "Gurih fermentasi kedelai & manis lembut",
    moment: "Bumbu andalan dapur & oleh-oleh wajib dari Cianjur",
    shortDesc:
      "Bumbu fermentasi kacang kedelai legendaris yang diolah secara turun-temurun, beraroma khas dan menjadi jiwa berbagai masakan Sunda.",
    fullDesc:
      "Tauco Cianjur dikenal luas sejak akhir abad ke-19 lewat resep peranakan yang berpadu dengan selera Sunda. Terbuat dari kacang kedelai pilihan yang direbus, difermentasi alami, lalu dimasak bersama gula aren dan rempah, tauco dalam botol kaca ikonik ini sering dibawa pulang sebagai buah tangan wajib ketika melintasi Cianjur.",
    image: "logo/tauco.jpeg"
  },
  {
    id: "laksa",
    title: "Laksa Cianjur",
    category: "berat",
    categoryLabel: "Makanan Berat",
    taste: "Gurih santan kunyit & wangi oncom",
    moment: "Sarapan hangat saat udara Cianjur sedang sejuk",
    shortDesc:
      "Sajian berkuah santan kuning harum rempah dengan isian bihun, oncom merah, tauge, telur rebus, daun kemangi, dan emping renyah.",
    fullDesc:
      "Berbeda dari laksa daerah lain, Laksa Cianjur memiliki kuah santan berwarna kuning keemasan yang kaya bumbu kunyit, serai, dan taburan oncom merah bakar. Aroma daun kemangi segar dan kerenyahan emping melinjo membuat semangkuk laksa ini sangat nikmat disantap selagi mengepul di pagi hari.",
    image: "assets/laksa-cianjur.jpg"
  },
  {
    id: "manisan",
    title: "Manisan Cianjur",
    category: "oleholeh",
    categoryLabel: "Oleh-oleh & Camilan",
    taste: "Manis, asam segar, renyah alami",
    moment: "Camilan perjalanan & buah tangan keluarga",
    shortDesc:
      "Aneka buah segar seperti mangga muda, kedondong, pala, salak, dan pepaya yang diawetkan dalam larutan gula — tersedia varian basah maupun kering.",
    fullDesc:
      "Deretan toples kaca berisi potongan buah berwarna cerah sudah lama menjadi pemandangan khas di sepanjang jalan raya Cianjur. Manisan Cianjur diolah dari buah-buahan muda pilihan agar teksturnya tetap renyah, direndam gula tebu asli dan sedikit cabai untuk menghadirkan sensasi manis, asam, serta pedas yang menyegarkan.",
    image: "logo/manisan.jpeg"
  },
  {
    id: "nasi-pepes",
    title: "Nasi Pepes",
    category: "berat",
    categoryLabel: "Makanan Berat",
    taste: "Harum daun pisang, gurih rempah Sunda",
    moment: "Santap siang keluarga bersama lalapan & sambal",
    shortDesc:
      "Nasi beras Pandanwangi berbumbu rempah, petai, teri, dan suwiran ayam yang dibungkus daun pisang lalu dikukus dan dibakar hingga wangi.",
    fullDesc:
      "Memanfaatkan keistimewaan beras Pandanwangi yang pulen dan harum, Nasi Pepes khas Cianjur dipadukan bersama kemangi, cabai merah, petai, serta isian ikan asin atau ayam suwir. Proses pembakaran singkat di akhir pemasakan menghadirkan aroma asap daun pisang yang menggugah selera.",
    image: "logo/NasiPepes.jpg"
  },
  {
    id: "moci",
    title: "Moci Cianjur",
    category: "oleholeh",
    categoryLabel: "Oleh-oleh & Camilan",
    taste: "Kenyal lembut dengan isian kacang manis",
    moment: "Teman minum teh sore di teras rumah",
    shortDesc:
      "Kue mungil berbahan tepung ketan lembut bertabur tepung sangrai, dengan isian kacang tanah tumbuk manis dan beragam rasa buah.",
    fullDesc:
      "Moci menjadi salah satu jajanan favorit di wilayah Priangan Barat termasuk Cianjur. Kulit ketannya yang kenyal dan lembut membalut adonan kacang tanah sangrai tumbuk yang legit, kini hadir pula dengan pilihan rasa pandan, stroberi, hingga wijen sangrai dalam besek anyaman bambu tradisional.",
    image: "logo/moci.jpg"
  },
  {
    id: "bandrek",
    title: "Bandrek",
    category: "minuman",
    categoryLabel: "Minuman Hangat",
    taste: "Pedas hangat jahe, manis gula aren",
    moment: "Malam hari saat kabut sejuk pegunungan turun",
    shortDesc:
      "Minuman rempah tradisional dari rebusan jahe bakar, gula aren, kayu manis, cengkeh, dan daun pandan yang menghangatkan tubuh.",
    fullDesc:
      "Udara malam Cianjur yang sejuk di lereng Gunung Gede paling pas ditemani segelas Bandrek hangat. Seduhan jahe merah geprek bersama gula aren asli, sereh, kayu manis, dan sejumput garam menghasilkan rasa manis-pedas alami yang menenangkan tenggorokan.",
    image: "assets/bandrek-cianjur.jpg"
  },
  {
    id: "batagor",
    title: "Batagor Cianjur",
    category: "oleholeh",
    categoryLabel: "Oleh-oleh & Camilan",
    taste: "Renyah gurih ikan tenggiri & bumbu kacang",
    moment: "Jajanan sore bersama perasan jeruk limau",
    shortDesc:
      "Bakso tahu goreng renyah berbahan adonan ikan dan tapioka, disajikan hangat dengan siraman bumbu kacang kental serta jeruk limau.",
    fullDesc:
      "Salah satu jajanan sore paling digemari warga Cianjur, Batagor disajikan dengan kulit pangsit dan tahu yang digoreng keemasan hingga renyah di luar namun tetap kenyal di dalam. Siraman saus kacang gurih-pedas, kecap manis, dan kucuran jeruk limau melengkapi setiap gigitan.",
    image: "logo/Batagor-Cianjur.jpg"
  }
];

// Toggle menu mobile (tetap memakai nama fungsi myFunction untuk kompatibilitas)
function myFunction() {
  const nav = document.getElementById("myNav");
  const menuToggle = document.getElementById("menuToggle");
  if (!nav || !menuToggle) return;

  const isOpen = nav.classList.toggle("responsive");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
}

// Toggle mode gelap / terang dengan penyimpanan preferensi
function applyTheme(isDark) {
  const body = document.body;
  const sun = document.getElementById("sun");
  const moon = document.getElementById("moon");

  body.classList.toggle("dark", isDark);
  if (sun && moon) {
    sun.style.display = isDark ? "inline" : "none";
    moon.style.display = isDark ? "none" : "inline";
  }
}

function dark() {
  const nextIsDark = !document.body.classList.contains("dark");
  applyTheme(nextIsDark);
  try {
    localStorage.setItem("cianjur-theme", nextIsDark ? "dark" : "light");
  } catch (e) {
    // Abaikan jika storage tidak tersedia
  }
}

// Render daftar kuliner sesuai kategori aktif
const productsContainer = document.getElementById("products");

function renderProducts(filter = "semua") {
  if (!productsContainer) return;

  const filtered =
    filter === "semua"
      ? culinaryItems
      : culinaryItems.filter((item) => item.category === filter);

  productsContainer.innerHTML = filtered
    .map((item, index) => {
      const isFeatured = filter === "semua" && index < 2 && item.featured;
      return `
        <article class="product-items${isFeatured ? " is-featured" : ""}">
          <div class="product-media">
            <img src="${item.image}" alt="${item.title} khas Cianjur">
          </div>
          <div class="desc">
            <span class="product-category">${item.categoryLabel}</span>
            <h3>${item.title}</h3>
            <p>${item.shortDesc}</p>
            <div class="product-footer">
              <span class="product-taste">${item.taste}</span>
              <button type="button" class="btn-detail" data-item-id="${item.id}">
                <span>Detail</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// Modal detail kuliner
const modal = document.getElementById("culinaryModal");
const modalClose = document.getElementById("modalClose");
const modalImage = document.getElementById("modalImage");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalTaste = document.getElementById("modalTaste");
const modalMoment = document.getElementById("modalMoment");
let lastFocusedElement = null;

function openModal(itemId) {
  const item = culinaryItems.find((entry) => entry.id === itemId);
  if (!item || !modal) return;

  lastFocusedElement = document.activeElement;
  modalImage.src = item.image;
  modalImage.alt = `${item.title} khas Cianjur`;
  modalCategory.textContent = item.categoryLabel;
  modalTitle.textContent = item.title;
  modalDesc.textContent = item.fullDesc;
  modalTaste.textContent = item.taste;
  modalMoment.textContent = item.moment;

  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => {
    modal.classList.add("is-open");
    modalClose.focus();
  });
}

function closeModal() {
  if (!modal || modal.hidden) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  setTimeout(() => {
    modal.hidden = true;
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }, 200);
}

// Inisialisasi saat DOM siap
document.addEventListener("DOMContentLoaded", () => {
  // Restore tema tersimpan
  try {
    const saved = localStorage.getItem("cianjur-theme");
    if (saved === "dark") {
      applyTheme(true);
    }
  } catch (e) {
    // Abaikan jika storage tidak tersedia
  }

  // Render awal kuliner
  renderProducts("semua");

  // Event filter kategori
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderProducts(btn.dataset.filter || "semua");
    });
  });

  // Delegasi klik tombol Detail pada kartu kuliner
  if (productsContainer) {
    productsContainer.addEventListener("click", (event) => {
      const btn = event.target.closest(".btn-detail");
      if (btn && btn.dataset.itemId) {
        openModal(btn.dataset.itemId);
      }
    });
  }

  // Event tutup modal
  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });

  // Tutup menu mobile saat tautan diklik
  const nav = document.getElementById("myNav");
  const menuToggle = document.getElementById("menuToggle");
  document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (nav && nav.classList.contains("responsive")) {
        nav.classList.remove("responsive");
        if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  // Perubahan tampilan header saat halaman digulir
  const header = document.getElementById("siteHeader");
  const handleScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 48);
  };
  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });
});
