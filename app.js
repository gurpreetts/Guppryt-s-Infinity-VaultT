/* ==========================================================================
   MARVEL VAULT — Collector Action Figure Data & Interactivity
   Add or edit figures inside the FIGURES array to customize your GitHub site.
   ========================================================================== */

const FIGURES = [
  {
    id: 'thor-thunder-god',
    name: 'Thor',
    edition: 'Storm-Forged Asgard Edition',
    series: 'Avengers',
    wave: 'Mythic Wave • 03',
    scale: '1/6',
    height: '12.6 in (32 cm)',
    articulation: 32,
    material: 'Gunmetal Armor & Wired Cape',
    status: 'Limited',
    price: 369,
    rating: 4.9,
    reviews: 121,
    year: 2026,
    image: 'assets/thunder-warrior.jpg',
    alt: '1/6 scale armored thunder warrior action figure with crimson cape raising electric warhammer',
    description:
      'Features weathered gunmetal scale sleeves, a deeply saturated crimson cape with hidden posing wire, and a die-cast forged warhammer surrounded by translucent crackling lightning arcs.',
    accessories: [
      'Die-Cast Forged Warhammer',
      'Translucent Lightning Effect Wraps',
      'Full-Length Wired Crimson Cape',
      'Illuminated Storm Eye Faceplate',
      '6 Armored Gauntlet Hands',
      'Rocky Cliff Diorama Base',
    ],
    collectorTip: 'Curve the bottom edge of the wired cape upward behind the raised knee so the fabric looks wind-swept by storm energy.',
  },
  {
    id: 'spider-web-acrobat',
    name: 'Spider-Man',
    edition: 'Upgraded Suit Collector Edition',
    series: 'Spider-Verse',
    wave: 'Multiverse Wave • 04',
    scale: '1/12',
    height: '6.2 in (15.7 cm)',
    articulation: 36,
    material: 'Matte PVC & Woven Texture',
    status: 'In Vault',
    price: 79,
    rating: 4.8,
    reviews: 263,
    year: 2026,
    image: 'assets/web-acrobat.jpg',
    alt: '1/12 scale red and blue web-slinging superhero action figure in crouching rooftop pose',
    description:
      'Built for extreme aerial acrobatics with double-ball diaphragm joints, butterfly shoulders, and toe hinges. Includes crisp raised webbing and swappable expressive eye lenses for comic-accurate wall-crawling setups.',
    accessories: [
      '3 Swappable Eye Lens Pairs',
      '4 Flexible Web-Line Effects',
      '10 Poseable Web-Thwip Hands',
      'Concrete Rooftop Mini Base',
      'Clear Articulated Flight Stand',
      'Foldable Back Web-Wings',
    ],
    collectorTip: 'Keep one shoulder rolled higher than the other and angle the ankle rocker flat to sell mid-air momentum.',
  },
  {
    id: 'wolverine-mutant-claw',
    name: 'Wolverine',
    edition: 'Tiger-Stripe Battle Armor',
    series: 'X-Men',
    wave: 'Uncanny Wave • 05',
    scale: '1/12',
    height: '5.9 in (15 cm)',
    articulation: 31,
    material: 'Sculpted PVC & Steel Claws',
    status: 'In Vault',
    price: 89,
    rating: 4.8,
    reviews: 207,
    year: 2026,
    image: 'assets/claw-mutant.jpg',
    alt: '1/12 scale yellow and black mutant action figure crouching with triple steel claws extended',
    description:
      'A fierce modern homage to the classic yellow-and-black cowl silhouette, engineered with deep crunch articulation for hunched predator poses and gleaming triple stainless-steel claws that never warp on the shelf.',
    accessories: [
      'Triple Steel-Claw Gauntlet Hands',
      'Retracted-Claw Alternate Fists',
      'Snarling & Calm Masked Head Sculpts',
      'Slash Energy Arc Effect Piece',
      'Jagged Industrial Steel Base',
      'Removable Shoulder Pauldrons',
    ],
    collectorTip: 'Drop the center of gravity low over the front shin and turn the cowl slightly sideways for an unmistakable battle-ready stance.',
  },
  {
    id: 'iron-armor-lxxxv',
    name: 'Iron Man',
    edition: 'Mark LXXXV Die-Cast Armor',
    series: 'Avengers',
    wave: 'Infinity Wave • 01',
    scale: '1/6',
    height: '12.8 in (32.5 cm)',
    articulation: 34,
    material: 'Die-Cast Alloy & ABS',
    status: 'Limited',
    price: 419,
    rating: 4.9,
    reviews: 184,
    year: 2025,
    image: 'assets/iron-armor.jpg',
    alt: '1/6 scale crimson and gold armored action figure with glowing chest reactor on dark hexagonal pedestal',
    description:
      'Engineered with weighted die-cast chest and leg plates, high-gloss metallic crimson paintwork, and LED-lit arc reactor and repulsor palms. Articulated air-flaps and nano-shield mount points bring centerpiece presence to any glass cabinet.',
    accessories: [
      'LED Nano Lightning Refocuser',
      'Detachable Energy Blade',
      'Swap Helmeted & Open Mask Heads',
      '6 Interchangeable Repulsor Hands',
      'Hexagonal Magnetic Display Base',
      'Articulated Back Thruster Flaps',
    ],
    collectorTip: 'Use a low-angle warm spotlight to catch the bevels on the brushed gold face plate without blowing out the chest LED.',
  },
  {
    id: 'captain-shield-tactical',
    name: 'Captain America',
    edition: 'Star-Shield Tactical Deluxe',
    series: 'Avengers',
    wave: 'Heritage Wave • 02',
    scale: '1/6',
    height: '12.2 in (31 cm)',
    articulation: 30,
    material: 'Ballistic Fabric & Die-Cast Shield',
    status: 'In Vault',
    price: 335,
    rating: 4.9,
    reviews: 149,
    year: 2025,
    image: 'assets/shield-captain.jpg',
    alt: '1/6 scale tactical navy soldier action figure holding weathered concentric metallic shield',
    description:
      'Combines finely tailored navy scale-weave suit panels with real-stitched leather utility belts and a brushed die-cast concentric shield featuring magnetic forearm straps and subtle battle-scuff detailing.',
    accessories: [
      'Die-Cast Concentric Shield',
      'Damaged Shield Alternate',
      'Swap Helmeted & Unmasked Heads',
      'Leather Straps & Clip-On Buckles',
      '7 Gloved Tactical Hand Sculpts',
      'Weathered Concrete Emblem Base',
    ],
    collectorTip: 'Pair with a cool cyan edge light opposite a soft neutral front fill to emphasize the concentric rings on the metal shield.',
  },
  {
    id: 'black-knight-ebony',
    name: 'Black Knight',
    edition: 'Ebony Armor Reserve',
    series: 'Mystic',
    wave: 'Shadow Vault • 01',
    scale: '1/4',
    height: '18.1 in (46 cm)',
    articulation: 38,
    material: 'Matte Alloy Armor & Resin Base',
    status: 'Limited',
    price: 625,
    rating: 5.0,
    reviews: 94,
    year: 2026,
    image: 'assets/stealth-king.jpg',
    alt: '1/4 scale horned obsidian-armored knight action figure with tattered cape and violet energy veins on carved basalt pedestal',
    description:
      'Museum-grade 1/4 scale centerpiece pairing matte-obsidian layered armor and a weathered tattered shoulder cloak with UV-reactive violet energy veins etched across the breastplate and gauntlets.',
    accessories: [
      'UV-Reactive Arcane Chest Plates',
      'Carved Basalt Ruin Diorama Base',
      'Weathered Wired Shoulder Cloak',
      'Armored Claw & Grip Hands',
      'Concealed Magnetic Base Lock',
      'Numbered Collector Plaque',
    ],
    collectorTip: 'Add a subtle violet UV accent strip inside the display cube to make the etched armor seams glow against the dark matte plates.',
  },
];

const WISHLIST_STORAGE_KEY = 'marvel-vault-wishlist-v1';

const state = {
  series: 'All',
  scale: 'All',
  search: '',
  sort: 'featured',
  spotlightIndex: 0,
  wishlist: loadWishlist(),
  activeModalId: null,
};

// DOM References
const header = document.getElementById('siteHeader');
const mainNav = document.getElementById('mainNav');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const spotlightCard = document.getElementById('spotlightCard');
const spotlightIndexEl = document.getElementById('spotlightIndex');
const spotlightPrev = document.getElementById('spotlightPrev');
const spotlightNext = document.getElementById('spotlightNext');
const seriesFilters = document.getElementById('seriesFilters');
const searchInput = document.getElementById('searchInput');
const scaleFilter = document.getElementById('scaleFilter');
const sortSelect = document.getElementById('sortSelect');
const figureGrid = document.getElementById('figureGrid');
const catalogResults = document.getElementById('catalogResults');
const emptyState = document.getElementById('emptyState');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');
const statFigureCount = document.getElementById('statFigureCount');
const shelfHeightSelect = document.getElementById('shelfHeightSelect');
const scaleCards = Array.from(document.querySelectorAll('.scale-card'));

const detailModal = document.getElementById('detailModal');
const modalContent = document.getElementById('modalContent');
const modalCloseBtn = document.getElementById('modalCloseBtn');

const wishlistOpenBtn = document.getElementById('wishlistOpenBtn');
const wishlistCloseBtn = document.getElementById('wishlistCloseBtn');
const wishlistDrawer = document.getElementById('wishlistDrawer');
const wishlistItemsEl = document.getElementById('wishlistItems');
const wishlistCountEl = document.getElementById('wishlistCount');
const wishlistTotalEl = document.getElementById('wishlistTotal');
const copyWishlistBtn = document.getElementById('copyWishlistBtn');
const clearWishlistBtn = document.getElementById('clearWishlistBtn');
const toastEl = document.getElementById('toast');

let toastTimer = null;

// Helpers
function loadWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => FIGURES.some((f) => f.id === id)) : [];
  } catch {
    return [];
  }
}

function saveWishlist() {
  try {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(state.wishlist));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

function formatPrice(value) {
  return `$${value.toLocaleString('en-US')}`;
}

function isSaved(id) {
  return state.wishlist.includes(id);
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2400);
}

function toggleWishlist(id) {
  const figure = FIGURES.find((f) => f.id === id);
  if (!figure) return;

  if (isSaved(id)) {
    state.wishlist = state.wishlist.filter((item) => item !== id);
    showToast(`Removed ${figure.name} from wishlist`);
  } else {
    state.wishlist = [...state.wishlist, id];
    showToast(`Saved ${figure.name} to wishlist`);
  }

  saveWishlist();
  updateWishlistUI();
  renderSpotlight();
  renderGrid();
  if (state.activeModalId === id) {
    renderModal(id);
  }
}

function heartIcon(filled = false) {
  return `<svg viewBox="0 0 24 24" width="16" height="16" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
  </svg>`;
}

// Rendering
function renderSpotlight() {
  const figure = FIGURES[state.spotlightIndex];
  const saved = isSaved(figure.id);
  spotlightIndexEl.textContent = `${String(state.spotlightIndex + 1).padStart(2, '0')} / ${String(FIGURES.length).padStart(2, '0')}`;

  spotlightCard.innerHTML = `
    <div class="spotlight-media">
      <img src="${figure.image}" alt="${figure.alt}" />
      <div class="spotlight-badge-row">
        <span class="tag-badge red">${figure.series}</span>
        <span class="tag-badge gold">${figure.scale} Scale</span>
      </div>
    </div>
    <div class="spotlight-body">
      <span class="spotlight-wave">${figure.wave}</span>
      <h3 class="spotlight-title">${figure.name}</h3>
      <p class="spotlight-edition">${figure.edition}</p>
      <p class="spotlight-summary">${figure.description}</p>
      <div class="spec-mini-grid">
        <div class="spec-box">
          <span>Height</span>
          <strong>${figure.height}</strong>
        </div>
        <div class="spec-box">
          <span>Articulation</span>
          <strong>${figure.articulation} Points</strong>
        </div>
        <div class="spec-box">
          <span>Materials</span>
          <strong>${figure.material}</strong>
        </div>
        <div class="spec-box">
          <span>Collector Score</span>
          <strong>★ ${figure.rating.toFixed(1)} (${figure.reviews})</strong>
        </div>
      </div>
      <div class="spotlight-footer">
        <div class="price-block">
          <span class="price-label">Est. Retail</span>
          <span class="price-value">${formatPrice(figure.price)}</span>
        </div>
        <div class="spotlight-actions">
          <button class="btn btn-primary" type="button" data-open-modal="${figure.id}">Inspect Full Specs</button>
          <button class="btn btn-ghost" type="button" data-toggle-wish="${figure.id}">
            ${heartIcon(saved)}
            <span>${saved ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

function getFilteredFigures() {
  const query = state.search.trim().toLowerCase();

  const filtered = FIGURES.filter((fig) => {
    const matchesSeries = state.series === 'All' || fig.series === state.series;
    const matchesScale = state.scale === 'All' || fig.scale === state.scale;
    const matchesQuery =
      !query ||
      fig.name.toLowerCase().includes(query) ||
      fig.edition.toLowerCase().includes(query) ||
      fig.series.toLowerCase().includes(query) ||
      fig.wave.toLowerCase().includes(query) ||
      fig.accessories.some((a) => a.toLowerCase().includes(query));

    return matchesSeries && matchesScale && matchesQuery;
  });

  switch (state.sort) {
    case 'price-asc':
      return filtered.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return filtered.sort((a, b) => b.price - a.price);
    case 'rating-desc':
      return filtered.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    case 'articulation-desc':
      return filtered.sort((a, b) => b.articulation - a.articulation);
    default:
      return filtered;
  }
}

function renderGrid() {
  const list = getFilteredFigures();
  catalogResults.textContent = `Showing ${list.length} of ${FIGURES.length} figure${FIGURES.length === 1 ? '' : 's'}`;
  emptyState.hidden = list.length > 0;
  figureGrid.hidden = list.length === 0;

  figureGrid.innerHTML = list
    .map((fig) => {
      const saved = isSaved(fig.id);
      const isLimited = fig.status.toLowerCase() === 'limited';
      return `
        <article class="figure-card">
          <div class="card-media" data-open-modal="${fig.id}" role="button" tabindex="0" aria-label="View specs for ${fig.name} ${fig.edition}">
            <img src="${fig.image}" alt="${fig.alt}" loading="lazy" />
            <div class="card-top-bar">
              <span class="tag-badge">${fig.series}</span>
              <button
                class="fav-btn ${saved ? 'saved' : ''}"
                type="button"
                data-toggle-wish="${fig.id}"
                aria-label="${saved ? 'Remove' : 'Save'} ${fig.name} in wishlist"
                aria-pressed="${saved}"
              >
                ${heartIcon(saved)}
              </button>
            </div>
            <div class="card-bottom-badges">
              <span class="tag-badge gold">${fig.scale} Scale</span>
              <span class="status-chip ${isLimited ? 'limited' : ''}">${fig.status}</span>
            </div>
          </div>
          <div class="card-body">
            <div class="card-meta-row">
              <span class="card-wave">${fig.wave}</span>
              <span class="card-rating">★ ${fig.rating.toFixed(1)}</span>
            </div>
            <h3 class="card-title">${fig.name}</h3>
            <p class="card-subtitle">${fig.edition}</p>
            <div class="card-specs-line">
              <span class="spec-pill">${fig.articulation} pts</span>
              <span class="spec-pill">${fig.height.split(' ')[0]} ${fig.height.split(' ')[1]}</span>
              <span class="spec-pill">${fig.year}</span>
            </div>
            <div class="card-footer">
              <span class="card-price">${formatPrice(fig.price)}</span>
              <button class="card-inspect-btn" type="button" data-open-modal="${fig.id}">Inspect Specs</button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderModal(id) {
  const index = FIGURES.findIndex((f) => f.id === id);
  if (index === -1) return;
  const fig = FIGURES[index];
  const saved = isSaved(fig.id);
  const prevFig = FIGURES[(index - 1 + FIGURES.length) % FIGURES.length];
  const nextFig = FIGURES[(index + 1) % FIGURES.length];

  modalContent.innerHTML = `
    <div class="modal-grid">
      <div class="modal-image">
        <img src="${fig.image}" alt="${fig.alt}" />
      </div>
      <div class="modal-body">
        <div class="modal-tags">
          <span class="tag-badge red">${fig.series}</span>
          <span class="tag-badge gold">${fig.scale} Scale</span>
          <span class="tag-badge">${fig.year}</span>
        </div>
        <h3 class="modal-title" id="modalTitle">${fig.name}</h3>
        <p class="modal-subtitle">${fig.edition}</p>
        <p class="modal-desc">${fig.description}</p>
        <div class="modal-specs">
          <div class="spec-box"><span>Height</span><strong>${fig.height}</strong></div>
          <div class="spec-box"><span>Articulation</span><strong>${fig.articulation} Points</strong></div>
          <div class="spec-box"><span>Build</span><strong>${fig.material}</strong></div>
          <div class="spec-box"><span>Collector Rating</span><strong>★ ${fig.rating.toFixed(1)} (${fig.reviews})</strong></div>
        </div>
        <div class="modal-accessories">
          <h4>Included Accessories</h4>
          <ul class="accessory-list">
            ${fig.accessories.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>
        <div class="modal-tip">
          <strong>Display Tip:</strong> ${fig.collectorTip}
        </div>
        <div class="modal-footer">
          <div class="price-block">
            <span class="price-label">Est. Retail</span>
            <span class="price-value">${formatPrice(fig.price)}</span>
          </div>
          <div class="spotlight-actions">
            <button class="icon-btn" type="button" data-open-modal="${prevFig.id}" aria-label="Previous figure: ${prevFig.name}">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </button>
            <button class="icon-btn" type="button" data-open-modal="${nextFig.id}" aria-label="Next figure: ${nextFig.name}">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
            <button class="btn ${saved ? 'btn-ghost' : 'btn-primary'}" type="button" data-toggle-wish="${fig.id}">
              ${heartIcon(saved)}
              <span>${saved ? 'In Wishlist' : 'Save to Wishlist'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function openModal(id) {
  state.activeModalId = id;
  renderModal(id);
  detailModal.hidden = false;
  document.body.style.overflow = 'hidden';
  modalCloseBtn.focus();
}

function closeModal() {
  state.activeModalId = null;
  detailModal.hidden = true;
  if (wishlistDrawer.hidden) {
    document.body.style.overflow = '';
  }
}

function updateWishlistUI() {
  const savedFigures = FIGURES.filter((f) => state.wishlist.includes(f.id));
  const total = savedFigures.reduce((sum, f) => sum + f.price, 0);

  wishlistCountEl.textContent = String(savedFigures.length);
  wishlistTotalEl.textContent = formatPrice(total);
  copyWishlistBtn.disabled = savedFigures.length === 0;
  clearWishlistBtn.disabled = savedFigures.length === 0;

  if (savedFigures.length === 0) {
    wishlistItemsEl.innerHTML = `<p class="drawer-empty">Your wishlist is empty.<br />Tap the heart on any figure to start tracking your shelf.</p>`;
    return;
  }

  wishlistItemsEl.innerHTML = savedFigures
    .map(
      (fig) => `
      <div class="wish-item">
        <img src="${fig.image}" alt="${fig.alt}" />
        <div>
          <h4>${fig.name}</h4>
          <p>${fig.edition}</p>
          <p class="mono">${fig.scale} Scale</p>
        </div>
        <div class="wish-item-right">
          <span class="wish-price">${formatPrice(fig.price)}</span>
          <button class="wish-remove" type="button" data-toggle-wish="${fig.id}">Remove</button>
        </div>
      </div>
    `
    )
    .join('');
}

function openWishlist() {
  wishlistDrawer.hidden = false;
  wishlistDrawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  wishlistCloseBtn.focus();
}

function closeWishlist() {
  wishlistDrawer.hidden = true;
  wishlistDrawer.setAttribute('aria-hidden', 'true');
  if (detailModal.hidden) {
    document.body.style.overflow = '';
  }
}

function updateScaleFit() {
  const shelfHeight = Number(shelfHeightSelect.value);
  scaleCards.forEach((card) => {
    const min = Number(card.dataset.minClearance);
    const badge = card.querySelector('[data-fit-label]');
    const fits = shelfHeight >= min;
    card.classList.toggle('fits', fits);
    card.classList.toggle('no-fit', !fits);
    badge.textContent = fits ? 'Fits Shelf' : `Needs ${min}"+`;
  });
}

// Event Listeners
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 24);
});

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

spotlightPrev.addEventListener('click', () => {
  state.spotlightIndex = (state.spotlightIndex - 1 + FIGURES.length) % FIGURES.length;
  renderSpotlight();
});

spotlightNext.addEventListener('click', () => {
  state.spotlightIndex = (state.spotlightIndex + 1) % FIGURES.length;
  renderSpotlight();
});

seriesFilters.addEventListener('click', (event) => {
  const pill = event.target.closest('.pill');
  if (!pill) return;
  state.series = pill.dataset.series;
  seriesFilters.querySelectorAll('.pill').forEach((el) => {
    const active = el === pill;
    el.classList.toggle('active', active);
    el.setAttribute('aria-selected', String(active));
  });
  renderGrid();
});

searchInput.addEventListener('input', (event) => {
  state.search = event.target.value;
  renderGrid();
});

scaleFilter.addEventListener('change', (event) => {
  state.scale = event.target.value;
  renderGrid();
});

sortSelect.addEventListener('change', (event) => {
  state.sort = event.target.value;
  renderGrid();
});

resetFiltersBtn.addEventListener('click', () => {
  state.series = 'All';
  state.scale = 'All';
  state.search = '';
  state.sort = 'featured';
  searchInput.value = '';
  scaleFilter.value = 'All';
  sortSelect.value = 'featured';
  seriesFilters.querySelectorAll('.pill').forEach((el) => {
    const active = el.dataset.series === 'All';
    el.classList.toggle('active', active);
    el.setAttribute('aria-selected', String(active));
  });
  renderGrid();
});

shelfHeightSelect.addEventListener('change', updateScaleFit);

// Delegated clicks for wishlist toggle and modal trigger
document.addEventListener('click', (event) => {
  const wishBtn = event.target.closest('[data-toggle-wish]');
  if (wishBtn) {
    event.stopPropagation();
    toggleWishlist(wishBtn.dataset.toggleWish);
    return;
  }

  const modalTrigger = event.target.closest('[data-open-modal]');
  if (modalTrigger) {
    openModal(modalTrigger.dataset.openModal);
  }
});

// Keyboard activation on figure card image areas
figureGrid.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  const cardMedia = event.target.closest('.card-media[data-open-modal]');
  if (!cardMedia) return;
  event.preventDefault();
  openModal(cardMedia.dataset.openModal);
});

modalCloseBtn.addEventListener('click', closeModal);
detailModal.addEventListener('click', (event) => {
  if (event.target === detailModal) closeModal();
});

wishlistOpenBtn.addEventListener('click', openWishlist);
wishlistCloseBtn.addEventListener('click', closeWishlist);
wishlistDrawer.addEventListener('click', (event) => {
  if (event.target === wishlistDrawer) closeWishlist();
});

copyWishlistBtn.addEventListener('click', async () => {
  const savedFigures = FIGURES.filter((f) => state.wishlist.includes(f.id));
  if (savedFigures.length === 0) return;
  const total = savedFigures.reduce((sum, f) => sum + f.price, 0);
  const lines = [
    '## My Marvel Action Figure Wishlist',
    '',
    ...savedFigures.map((f) => `- **${f.name}** — ${f.edition} (${f.scale} scale) — ${formatPrice(f.price)}`),
    '',
    `**Estimated Total:** ${formatPrice(total)}`,
  ];
  const markdown = lines.join('\n');

  try {
    await navigator.clipboard.writeText(markdown);
    showToast('Wishlist copied as Markdown');
  } catch {
    showToast('Could not access clipboard');
  }
});

clearWishlistBtn.addEventListener('click', () => {
  if (state.wishlist.length === 0) return;
  state.wishlist = [];
  saveWishlist();
  updateWishlistUI();
  renderSpotlight();
  renderGrid();
  showToast('Wishlist cleared');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (!detailModal.hidden) closeModal();
    if (!wishlistDrawer.hidden) closeWishlist();
  }
});

// Initialize
statFigureCount.textContent = String(FIGURES.length).padStart(2, '0');
renderSpotlight();
renderGrid();
updateWishlistUI();
updateScaleFit();
