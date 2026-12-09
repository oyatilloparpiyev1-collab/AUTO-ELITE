/* =========================================
   AUTO ELITE — JAVASCRIPT LOGIC (54 CARS)
========================================= */

// Rasm yuklanmay qolganda ishlaydigan SVG Fallback generator
function getFallbackImage(brand, model) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
        <defs>
            <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#141419"/>
                <stop offset="100%" stop-color="#08080a"/>
            </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#g)"/>
        <rect x="20" y="20" width="760" height="460" fill="none" stroke="#d4af37" stroke-width="2" stroke-opacity="0.4"/>
        <text x="400" y="215" fill="#d4af37" font-family="sans-serif" font-size="22" font-weight="bold" letter-spacing="4" text-anchor="middle">AUTO ELITE</text>
        <text x="400" y="260" fill="#ffffff" font-family="sans-serif" font-size="30" font-weight="bold" text-anchor="middle">${brand} ${model}</text>
        <text x="400" y="300" fill="#a1a1aa" font-family="sans-serif" font-size="16" text-anchor="middle">Premium Showroom Edition</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// Brend rasmlari (Unsplash)
const BRAND_IMAGES = {
    "Bugatti": [
        "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1627454820516-dc767bcb4d3e?auto=format&fit=crop&w=900&q=80"
    ],
    "Ferrari": [
        "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=900&q=80"
    ],
    "Lamborghini": [
        "https://images.unsplash.com/photo-1519245659620-e859806a8d3b?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=900&q=80"
    ],
    "Porsche": [
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=900&q=80"
    ],
    "BMW": [
        "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=900&q=80"
    ],
    "Mercedes-Benz": [
        "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=900&q=80"
    ],
    "Chevrolet": [
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&w=900&q=80"
    ],
    "McLaren": [
        "https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=900&q=80"
    ],
    "Rolls-Royce": [
        "https://images.unsplash.com/photo-1631295868223-63265b40d9e4?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=900&q=80"
    ],
    "Aston Martin": [
        "https://images.unsplash.com/photo-1600712242805-5f78671b24da?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1596468138838-0f34c2d0773b?auto=format&fit=crop&w=900&q=80"
    ],
    "Audi": [
        "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=900&q=80"
    ],
    "Bentley": [
        "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1622199678271-5c5c8a537e63?auto=format&fit=crop&w=900&q=80"
    ]
};

// 54 ta eksklyuziv avtomobil bazasi
const RAW_CARS = [
    // BMW (5)
    { brand: "BMW", model: "M8 Competition", year: 2025, price: 142000, speed: 305, accel: 3.2, hp: 617, engine: "4.4L Twin-Turbo V8", transmission: "8-Speed M Steptronic", drive: "AWD" },
    { brand: "BMW", model: "M5 CS", year: 2024, price: 148000, speed: 305, accel: 2.9, hp: 627, engine: "4.4L Twin-Turbo V8", transmission: "8-Speed Automatic", drive: "AWD" },
    { brand: "BMW", model: "M4 CSL", year: 2024, price: 139900, speed: 307, accel: 3.6, hp: 543, engine: "3.0L Twin-Turbo I6", transmission: "8-Speed Automatic", drive: "RWD" },
    { brand: "BMW", model: "XM Label Red", year: 2025, price: 185000, speed: 290, accel: 3.7, hp: 738, engine: "4.4L V8 Plug-in Hybrid", transmission: "8-Speed M Steptronic", drive: "AWD" },
    { brand: "BMW", model: "i7 M70 xDrive", year: 2025, price: 168500, speed: 250, accel: 3.5, hp: 650, engine: "Dual Electric Motors", transmission: "Single-Speed Direct", drive: "AWD" },

    // Mercedes-Benz (5)
    { brand: "Mercedes-Benz", model: "AMG GT Black Series", year: 2024, price: 389000, speed: 325, accel: 3.1, hp: 720, engine: "4.0L Flat-Plane V8", transmission: "7-Speed DCT", drive: "RWD" },
    { brand: "Mercedes-Benz", model: "AMG G 63 Grand Edition", year: 2025, price: 225000, speed: 240, accel: 4.5, hp: 577, engine: "4.0L Biturbo V8", transmission: "9-Speed AMG Speedshift", drive: "AWD" },
    { brand: "Mercedes-Benz", model: "Maybach S 680 V12", year: 2025, price: 242000, speed: 250, accel: 4.4, hp: 621, engine: "6.0L Biturbo V12", transmission: "9G-TRONIC", drive: "AWD" },
    { brand: "Mercedes-Benz", model: "AMG SL 63 Roadster", year: 2025, price: 187000, speed: 315, accel: 3.5, hp: 577, engine: "4.0L Biturbo V8", transmission: "9-Speed MCT", drive: "AWD" },
    { brand: "Mercedes-Benz", model: "AMG ONE", year: 2024, price: 2750000, speed: 352, accel: 2.9, hp: 1049, engine: "1.6L F1 Hybrid V6", transmission: "7-Speed Automated", drive: "AWD" },

    // Lamborghini (5)
    { brand: "Lamborghini", model: "Revuelto", year: 2025, price: 608000, speed: 350, accel: 2.5, hp: 1001, engine: "6.5L V12 + 3 Electric", transmission: "8-Speed DCT", drive: "AWD" },
    { brand: "Lamborghini", model: "Aventador SVJ", year: 2023, price: 575000, speed: 352, accel: 2.8, hp: 759, engine: "6.5L Naturally Aspirated V12", transmission: "7-Speed ISR", drive: "AWD" },
    { brand: "Lamborghini", model: "Huracan STO", year: 2024, price: 345000, speed: 310, accel: 3.0, hp: 631, engine: "5.2L Naturally Aspirated V10", transmission: "7-Speed LDF", drive: "RWD" },
    { brand: "Lamborghini", model: "Urus Performante", year: 2025, price: 275000, speed: 306, accel: 3.3, hp: 657, engine: "4.0L Twin-Turbo V8", transmission: "8-Speed Automatic", drive: "AWD" },
    { brand: "Lamborghini", model: "Huracan Tecnica", year: 2024, price: 265000, speed: 325, accel: 3.2, hp: 631, engine: "5.2L V10", transmission: "7-Speed DCT", drive: "RWD" },

    // Ferrari (5)
    { brand: "Ferrari", model: "SF90 Stradale", year: 2025, price: 528000, speed: 340, accel: 2.5, hp: 986, engine: "4.0L Twin-Turbo V8 Hybrid", transmission: "8-Speed F1 DCT", drive: "AWD" },
    { brand: "Ferrari", model: "812 Competizione", year: 2024, price: 615000, speed: 340, accel: 2.8, hp: 819, engine: "6.5L Naturally Aspirated V12", transmission: "7-Speed F1 DCT", drive: "RWD" },
    { brand: "Ferrari", model: "296 GTB", year: 2025, price: 342000, speed: 330, accel: 2.9, hp: 819, engine: "3.0L Twin-Turbo V6 Hybrid", transmission: "8-Speed DCT", drive: "RWD" },
    { brand: "Ferrari", model: "Purosangue V12", year: 2025, price: 425000, speed: 310, accel: 3.3, hp: 715, engine: "6.5L Naturally Aspirated V12", transmission: "8-Speed F1 DCT", drive: "AWD" },
    { brand: "Ferrari", model: "Roma Spider", year: 2025, price: 279000, speed: 320, accel: 3.4, hp: 612, engine: "3.9L Twin-Turbo V8", transmission: "8-Speed DCT", drive: "RWD" },

    // Porsche (5)
    { brand: "Porsche", model: "911 GT3 RS", year: 2025, price: 245000, speed: 296, accel: 3.0, hp: 518, engine: "4.0L Flat-6", transmission: "7-Speed PDK", drive: "RWD" },
    { brand: "Porsche", model: "911 Turbo S", year: 2025, price: 234000, speed: 330, accel: 2.6, hp: 640, engine: "3.7L Twin-Turbo Flat-6", transmission: "8-Speed PDK", drive: "AWD" },
    { brand: "Porsche", model: "Taycan Turbo GT", year: 2025, price: 232000, speed: 305, accel: 2.1, hp: 1019, engine: "Dual Electric Motors", transmission: "2-Speed Automatic", drive: "AWD" },
    { brand: "Porsche", model: "Cayenne Turbo GT", year: 2025, price: 205000, speed: 305, accel: 3.1, hp: 650, engine: "4.0L Twin-Turbo V8", transmission: "8-Speed Tiptronic", drive: "AWD" },
    { brand: "Porsche", model: "718 Cayman GT4 RS", year: 2024, price: 165000, speed: 315, accel: 3.2, hp: 493, engine: "4.0L Flat-6", transmission: "7-Speed PDK", drive: "RWD" },

    // Chevrolet (5)
    { brand: "Chevrolet", model: "Corvette Z06", year: 2025, price: 118000, speed: 314, accel: 2.6, hp: 670, engine: "5.5L Flat-Plane V8", transmission: "8-Speed DCT", drive: "RWD" },
    { brand: "Chevrolet", model: "Corvette ZR1", year: 2025, price: 175000, speed: 375, accel: 2.3, hp: 1064, engine: "5.5L Twin-Turbo V8", transmission: "8-Speed DCT", drive: "RWD" },
    { brand: "Chevrolet", model: "Corvette E-Ray", year: 2025, price: 108000, speed: 295, accel: 2.5, hp: 655, engine: "6.2L V8 + Electric Motor", transmission: "8-Speed DCT", drive: "AWD" },
    { brand: "Chevrolet", model: "Camaro ZL1 1LE", year: 2024, price: 82000, speed: 318, accel: 3.5, hp: 650, engine: "6.2L Supercharged V8", transmission: "6-Speed Manual", drive: "RWD" },
    { brand: "Chevrolet", model: "Tahoe High Country", year: 2025, price: 85000, speed: 210, accel: 5.8, hp: 420, engine: "6.2L EcoTec3 V8", transmission: "10-Speed Automatic", drive: "4WD" },

    // Bugatti (4)
    { brand: "Bugatti", model: "Chiron Super Sport", year: 2024, price: 3825000, speed: 440, accel: 2.4, hp: 1578, engine: "8.0L Quad-Turbo W16", transmission: "7-Speed DSG", drive: "AWD" },
    { brand: "Bugatti", model: "Tourbillon", year: 2026, price: 4100000, speed: 445, accel: 2.0, hp: 1775, engine: "8.3L V16 Hybrid", transmission: "8-Speed DCT", drive: "AWD" },
    { brand: "Bugatti", model: "Mistral Roadster", year: 2025, price: 5000000, speed: 420, accel: 2.4, hp: 1578, engine: "8.0L Quad-Turbo W16", transmission: "7-Speed DSG", drive: "AWD" },
    { brand: "Bugatti", model: "Divo", year: 2023, price: 5800000, speed: 380, accel: 2.4, hp: 1479, engine: "8.0L Quad-Turbo W16", transmission: "7-Speed DSG", drive: "AWD" },

    // McLaren (4)
    { brand: "McLaren", model: "750S Coupe", year: 2025, price: 329000, speed: 332, accel: 2.7, hp: 740, engine: "4.0L Twin-Turbo V8", transmission: "7-Speed SSG", drive: "RWD" },
    { brand: "McLaren", model: "P1 GTR", year: 2023, price: 2450000, speed: 350, accel: 2.4, hp: 986, engine: "3.8L Twin-Turbo V8 Hybrid", transmission: "7-Speed DCT", drive: "RWD" },
    { brand: "McLaren", model: "Artura Spider", year: 2025, price: 273000, speed: 330, accel: 3.0, hp: 690, engine: "3.0L Twin-Turbo V6 Hybrid", transmission: "8-Speed SSG", drive: "RWD" },
    { brand: "McLaren", model: "765LT Spider", year: 2024, price: 410000, speed: 330, accel: 2.7, hp: 755, engine: "4.0L Twin-Turbo V8", transmission: "7-Speed SSG", drive: "RWD" },

    // Rolls-Royce (4)
    { brand: "Rolls-Royce", model: "Phantom Series II", year: 2025, price: 515000, speed: 250, accel: 5.1, hp: 563, engine: "6.75L Twin-Turbo V12", transmission: "8-Speed Satellite Aided", drive: "RWD" },
    { brand: "Rolls-Royce", model: "Cullinan Black Badge", year: 2025, price: 465000, speed: 250, accel: 4.9, hp: 591, engine: "6.75L Twin-Turbo V12", transmission: "8-Speed Automatic", drive: "AWD" },
    { brand: "Rolls-Royce", model: "Spectre Electric", year: 2025, price: 422000, speed: 250, accel: 4.4, hp: 577, engine: "Dual Electric Motors", transmission: "Single-Speed", drive: "AWD" },
    { brand: "Rolls-Royce", model: "Ghost Extended", year: 2025, price: 395000, speed: 250, accel: 4.6, hp: 563, engine: "6.75L Twin-Turbo V12", transmission: "8-Speed Automatic", drive: "AWD" },

    // Aston Martin (4)
    { brand: "Aston Martin", model: "DBS 770 Ultimate", year: 2024, price: 387000, speed: 340, accel: 3.2, hp: 759, engine: "5.2L Twin-Turbo V12", transmission: "8-Speed ZF", drive: "RWD" },
    { brand: "Aston Martin", model: "Valkyrie AMR", year: 2024, price: 3200000, speed: 355, accel: 2.5, hp: 1160, engine: "6.5L Cosworth V12 Hybrid", transmission: "7-Speed Sequential", drive: "RWD" },
    { brand: "Aston Martin", model: "DB12 Volante", year: 2025, price: 265000, speed: 325, accel: 3.6, hp: 671, engine: "4.0L Twin-Turbo V8", transmission: "8-Speed Automatic", drive: "RWD" },
    { brand: "Aston Martin", model: "Vantage F1 Edition", year: 2025, price: 198000, speed: 325, accel: 3.4, hp: 656, engine: "4.0L Twin-Turbo V8", transmission: "8-Speed ZF", drive: "RWD" },

    // Audi (4)
    { brand: "Audi", model: "R8 V10 GT RWD", year: 2024, price: 253000, speed: 320, accel: 3.3, hp: 602, engine: "5.2L Naturally Aspirated V10", transmission: "7-Speed S tronic", drive: "RWD" },
    { brand: "Audi", model: "RS6 Avant Performance", year: 2025, price: 129000, speed: 305, accel: 3.3, hp: 621, engine: "4.0L Twin-Turbo V8", transmission: "8-Speed Tiptronic", drive: "AWD" },
    { brand: "Audi", model: "RS e-tron GT", year: 2025, price: 148000, speed: 250, accel: 3.1, hp: 637, engine: "Dual Electric Motors", transmission: "2-Speed Automatic", drive: "AWD" },
    { brand: "Audi", model: "RS Q8 Performance", year: 2025, price: 138000, speed: 305, accel: 3.5, hp: 631, engine: "4.0L Twin-Turbo V8", transmission: "8-Speed Tiptronic", drive: "AWD" },

    // Bentley (4)
    { brand: "Bentley", model: "Continental GT Speed", year: 2025, price: 305000, speed: 335, accel: 3.1, hp: 771, engine: "4.0L V8 Ultra Hybrid", transmission: "8-Speed DCT", drive: "AWD" },
    { brand: "Bentley", model: "Flying Spur Mulliner", year: 2025, price: 295000, speed: 333, accel: 3.5, hp: 771, engine: "4.0L V8 Hybrid", transmission: "8-Speed DCT", drive: "AWD" },
    { brand: "Bentley", model: "Bentayga EWB Azure", year: 2025, price: 245000, speed: 290, accel: 4.4, hp: 542, engine: "4.0L Twin-Turbo V8", transmission: "8-Speed Automatic", drive: "AWD" },
    { brand: "Bentley", model: "Batur Coupe", year: 2024, price: 2100000, speed: 336, accel: 3.3, hp: 740, engine: "6.0L Twin-Turbo W12", transmission: "8-Speed DCT", drive: "AWD" }
];

// Har bir avtomobilga ID va rasm biriktirish
const CARS = RAW_CARS.map((car, index) => {
    const imgs = BRAND_IMAGES[car.brand] || BRAND_IMAGES["Porsche"];
    const imgUrl = imgs[index % imgs.length];
    return {
        id: index + 1,
        ...car,
        image: imgUrl,
        description: `${car.brand} ${car.model} (${car.year}) — ${car.engine} dvigateli va ${car.hp} ot kuchi bilan jihozlangan, ${car.accel} soniyada 100 km/s tezlikka chiquvchi eksklyuziv premium avtomobil.`
    };
});

// State
let wishlist = JSON.parse(localStorage.getItem("autoEliteWishlist")) || [];
let compareList = [CARS[10].id, CARS[15].id]; // Default: Lamborghini Revuelto vs Ferrari SF90
let activeBrand = "all";

// DOM Elements
const carsGrid = document.getElementById("carsGrid");
const brandsGrid = document.getElementById("brandsGrid");
const brandFilter = document.getElementById("brandFilter");
const priceFilter = document.getElementById("priceFilter");
const sortFilter = document.getElementById("sortFilter");
const searchInput = document.getElementById("searchInput");
const resultsCount = document.getElementById("resultsCount");
const wishlistCount = document.getElementById("wishlistCount");
const compareCount = document.getElementById("compareCount");

// =========================================
// INITIALIZATION
// =========================================
document.addEventListener("DOMContentLoaded", () => {
    initHeroSlider();
    renderBrands();
    populateSelects();
    renderCars();
    renderCompareBoard();
    updateBadges();
    setupEventListeners();
});

// =========================================
// HERO CAROUSEL
// =========================================
function initHeroSlider() {
    const slides = document.querySelectorAll(".hero-slide");
    const dotsContainer = document.getElementById("sliderDots");
    let current = 0;

    slides.forEach((_, idx) => {
        const dot = document.createElement("div");
        dot.className = `slider-dot ${idx === 0 ? "active" : ""}`;
        dot.addEventListener("click", () => goToSlide(idx));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll(".slider-dot");

    function goToSlide(index) {
        slides[current].classList.remove("active");
        dots[current].classList.remove("active");
        current = (index + slides.length) % slides.length;
        slides[current].classList.add("active");
        dots[current].classList.add("active");
    }

    document.getElementById("prevSlide").addEventListener("click", () => goToSlide(current - 1));
    document.getElementById("nextSlide").addEventListener("click", () => goToSlide(current + 1));

    setInterval(() => goToSlide(current + 1), 6500);
}

// =========================================
// RENDER BRANDS
// =========================================
function renderBrands() {
    const brandMap = {};
    CARS.forEach(c => {
        brandMap[c.brand] = (brandMap[c.brand] || 0) + 1;
    });

    const brands = Object.keys(brandMap);
    brandsGrid.innerHTML = brands.map(brand => `
        <div class="brand-card ${activeBrand === brand ? "active" : ""}" data-brand="${brand}">
            <i class="fa-solid fa-shield-halved"></i>
            <h4>${brand}</h4>
            <span>${brandMap[brand]} ta model</span>
        </div>
    `).join("");

    // Brand Filter Select
    brandFilter.innerHTML = `<option value="all">Barcha Brendlar (${CARS.length})</option>` +
        brands.map(b => `<option value="${b}">${b} (${brandMap[b]})</option>`).join("");

    document.querySelectorAll(".brand-card").forEach(card => {
        card.addEventListener("click", () => {
            const selected = card.dataset.brand;
            activeBrand = activeBrand === selected ? "all" : selected;
            brandFilter.value = activeBrand;
            renderBrands();
            renderCars();
            document.getElementById("cars").scrollIntoView({ behavior: "smooth" });
        });
    });
}

// =========================================
// RENDER CARS CATALOG
// =========================================
function formatPrice(num) {
    return "$" + num.toLocaleString("en-US");
}

function renderCars() {
    const query = searchInput.value.trim().toLowerCase();
    const brandVal = brandFilter.value;
    const priceVal = priceFilter.value;
    const sortVal = sortFilter.value;

    let filtered = CARS.filter(car => {
        const matchesQuery =
            car.model.toLowerCase().includes(query) ||
            car.brand.toLowerCase().includes(query) ||
            car.engine.toLowerCase().includes(query);

        const matchesBrand = brandVal === "all" || car.brand === brandVal;

        let matchesPrice = true;
        if (priceVal !== "all") {
            const [min, max] = priceVal.split("-").map(Number);
            matchesPrice = car.price >= min && car.price <= max;
        }

        return matchesQuery && matchesBrand && matchesPrice;
    });

    // Saralash
    if (sortVal === "price-asc") filtered.sort((a, b) => a.price - b.price);
    if (sortVal === "price-desc") filtered.sort((a, b) => b.price - a.price);
    if (sortVal === "speed-desc") filtered.sort((a, b) => b.speed - a.speed);
    if (sortVal === "year-desc") filtered.sort((a, b) => b.year - a.year);

    resultsCount.textContent = filtered.length;

    if (filtered.length === 0) {
        carsGrid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 50px; color: var(--text-muted);">
            <h3>Hech qanday avtomobil topilmadi</h3>
            <p>Filtrlarni o'zgartirib qayta urinib ko'ring.</p>
        </div>`;
        return;
    }

    carsGrid.innerHTML = filtered.map(car => {
        const isFav = wishlist.includes(car.id);
        const isCompared = compareList.includes(car.id);
        const fallback = getFallbackImage(car.brand, car.model);

        return `
        <article class="car-card">
            <div class="car-img-wrap">
                <img src="${car.image}" alt="${car.brand} ${car.model}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}';">
                <span class="car-year-badge">${car.year}</span>
                <div class="car-card-actions-top">
                    <button class="card-icon-btn ${isFav ? "active" : ""}" onclick="toggleWishlist(${car.id})" title="Sevimlilarga qo'shish">
                        <i class="fa-${isFav ? "solid" : "regular"} fa-heart"></i>
                    </button>
                    <button class="card-icon-btn ${isCompared ? "active" : ""}" onclick="addToCompare(${car.id})" title="Taqqoslashga qo'shish">
                        <i class="fa-solid fa-scale-balanced"></i>
                    </button>
                </div>
            </div>
            <div class="car-body">
                <span class="car-brand">${car.brand}</span>
                <h3 class="car-title">${car.model}</h3>
                <div class="car-specs-mini">
                    <div><span>Tezlik</span><strong>${car.speed} km/s</strong></div>
                    <div><span>0-100 km/s</span><strong>${car.accel} s</strong></div>
                    <div><span>Quvvat</span><strong>${car.hp} HP</strong></div>
                </div>
                <div class="car-footer">
                    <div class="car-price">${formatPrice(car.price)}</div>
                    <div class="car-btns">
                        <button class="btn btn-outline btn-sm" onclick="openDetailsModal(${car.id})">Batafsil</button>
                        <button class="btn btn-gold btn-sm" onclick="openTestDriveModal(${car.id})">Test Drive</button>
                    </div>
                </div>
            </div>
        </article>`;
    }).join("");
}

// =========================================
// COMPARE SYSTEM
// =========================================
function populateSelects() {
    const options = CARS.map(c => `<option value="${c.id}">${c.brand} ${c.model} (${formatPrice(c.price)})</option>`).join("");
    const sel1 = document.getElementById("compareSelect1");
    const sel2 = document.getElementById("compareSelect2");
    const tdSel = document.getElementById("tdCarSelect");

    sel1.innerHTML = options;
    sel2.innerHTML = options;
    tdSel.innerHTML = CARS.map(c => `<option value="${c.brand} ${c.model}">${c.brand} ${c.model} — ${c.year}</option>`).join("");

    sel1.value = compareList[0];
    sel2.value = compareList[1];

    sel1.addEventListener("change", () => {
        compareList[0] = Number(sel1.value);
        renderCompareBoard();
        renderCars();
        updateBadges();
    });

    sel2.addEventListener("change", () => {
        compareList[1] = Number(sel2.value);
        renderCompareBoard();
        renderCars();
        updateBadges();
    });
}

function addToCompare(id) {
    if (compareList.includes(id)) {
        showToast("Bu avtomobil taqqoslash jadvalida mavjud.");
        document.getElementById("compare").scrollIntoView({ behavior: "smooth" });
        return;
    }
    compareList = [compareList[1], id];
    document.getElementById("compareSelect1").value = compareList[0];
    document.getElementById("compareSelect2").value = compareList[1];
    renderCompareBoard();
    renderCars();
    updateBadges();
    showToast("Avtomobil taqqoslash jadvaliga qo'shildi!");
}

function renderCompareBoard() {
    const car1 = CARS.find(c => c.id === compareList[0]) || CARS[0];
    const car2 = CARS.find(c => c.id === compareList[1]) || CARS[1];
    const board = document.getElementById("compareBoard");

    board.innerHTML = `
        <table class="compare-table">
            <thead>
                <tr>
                    <th>Parametrlar</th>
                    <th class="compare-car-header">
                        <img src="${car1.image}" alt="${car1.model}" onerror="this.onerror=null;this.src='${getFallbackImage(car1.brand, car1.model)}';">
                        <h4>${car1.brand} ${car1.model}</h4>
                    </th>
                    <th class="compare-car-header">
                        <img src="${car2.image}" alt="${car2.model}" onerror="this.onerror=null;this.src='${getFallbackImage(car2.brand, car2.model)}';">
                        <h4>${car2.brand} ${car2.model}</h4>
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>Narxi</td>
                    <td class="${car1.price <= car2.price ? "winner-cell" : ""}">${formatPrice(car1.price)}</td>
                    <td class="${car2.price <= car1.price ? "winner-cell" : ""}">${formatPrice(car2.price)}</td>
                </tr>
                <tr>
                    <td>Ishlab chiqarilgan yili</td>
                    <td>${car1.year}</td>
                    <td>${car2.year}</td>
                </tr>
                <tr>
                    <td>Maksimal tezlik</td>
                    <td class="${car1.speed >= car2.speed ? "winner-cell" : ""}">${car1.speed} km/s ${car1.speed > car2.speed ? "👑" : ""}</td>
                    <td class="${car2.speed >= car1.speed ? "winner-cell" : ""}">${car2.speed} km/s ${car2.speed > car1.speed ? "👑" : ""}</td>
                </tr>
                <tr>
                    <td>0–100 km/s tezlanish</td>
                    <td class="${car1.accel <= car2.accel ? "winner-cell" : ""}">${car1.accel} soniya ${car1.accel < car2.accel ? "👑" : ""}</td>
                    <td class="${car2.accel <= car1.accel ? "winner-cell" : ""}">${car2.accel} soniya ${car2.accel < car1.accel ? "👑" : ""}</td>
                </tr>
                <tr>
                    <td>Ot kuchi (HP)</td>
                    <td class="${car1.hp >= car2.hp ? "winner-cell" : ""}">${car1.hp} HP ${car1.hp > car2.hp ? "👑" : ""}</td>
                    <td class="${car2.hp >= car1.hp ? "winner-cell" : ""}">${car2.hp} HP ${car2.hp > car1.hp ? "👑" : ""}</td>
                </tr>
                <tr>
                    <td>Dvigatel (Motor)</td>
                    <td>${car1.engine}</td>
                    <td>${car2.engine}</td>
                </tr>
                <tr>
                    <td>Uzatmalar qutisi</td>
                    <td>${car1.transmission}</td>
                    <td>${car2.transmission}</td>
                </tr>
                <tr>
                    <td>Tortish tizimi</td>
                    <td>${car1.drive}</td>
                    <td>${car2.drive}</td>
                </tr>
            </tbody>
        </table>
    `;
}

// =========================================
// WISHLIST SYSTEM
// =========================================
function toggleWishlist(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
        showToast("Sevimlilardan olib tashlandi.");
    } else {
        wishlist.push(id);
        showToast("Sevimlilarga qo'shildi!");
    }
    localStorage.setItem("autoEliteWishlist", JSON.stringify(wishlist));
    updateBadges();
    renderCars();
    renderWishlist();
}

function renderWishlist() {
    const body = document.getElementById("wishlistBody");
    if (wishlist.length === 0) {
        body.innerHTML = `<p style="color: var(--text-muted); text-align:center; margin-top: 40px;">Hozircha sevimli avtomobillar ro'yxati bo'sh.</p>`;
        return;
    }

    body.innerHTML = wishlist.map(id => {
        const car = CARS.find(c => c.id === id);
        if (!car) return "";
        return `
        <div class="wishlist-item">
            <img src="${car.image}" alt="${car.model}" onerror="this.onerror=null;this.src='${getFallbackImage(car.brand, car.model)}';">
            <div class="wishlist-item-info">
                <h4>${car.brand} ${car.model}</h4>
                <span>${formatPrice(car.price)}</span>
            </div>
            <button class="card-icon-btn" onclick="toggleWishlist(${car.id})" title="O'chirish">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>`;
    }).join("");
}

function updateBadges() {
    wishlistCount.textContent = wishlist.length;
    compareCount.textContent = compareList.length;
}

// =========================================
// MODALS (DETAILS & TEST DRIVE)
// =========================================
function openDetailsModal(id) {
    const car = CARS.find(c => c.id === id);
    if (!car) return;

    const modalBody = document.getElementById("detailsModalBody");
    modalBody.innerHTML = `
        <div class="details-grid">
            <div>
                <img class="details-img" src="${car.image}" alt="${car.model}" onerror="this.onerror=null;this.src='${getFallbackImage(car.brand, car.model)}';">
            </div>
            <div>
                <span class="section-subtitle">${car.brand} • ${car.year}</span>
                <h2 class="modal-title">${car.model}</h2>
                <p style="color: var(--text-muted); font-size: 0.92rem;">${car.description}</p>
                <table class="specs-table">
                    <tr><td>Narxi:</td><td>${formatPrice(car.price)}</td></tr>
                    <tr><td>Dvigatel:</td><td>${car.engine}</td></tr>
                    <tr><td>Ot kuchi:</td><td>${car.hp} HP</td></tr>
                    <tr><td>Maksimal tezlik:</td><td>${car.speed} km/s</td></tr>
                    <tr><td>0–100 km/s:</td><td>${car.accel} soniya</td></tr>
                    <tr><td>Transmissiya:</td><td>${car.transmission}</td></tr>
                    <tr><td>Tortish tizimi:</td><td>${car.drive}</td></tr>
                </table>
                <div style="display:flex; gap:10px;">
                    <button class="btn btn-gold" onclick="closeModal('detailsModal'); openTestDriveModal(${car.id})">Test Drive Band Qilish</button>
                    <button class="btn btn-outline" onclick="toggleWishlist(${car.id})">Sevimlilarga</button>
                </div>
            </div>
        </div>
    `;
    openModal("detailsModal");
}

function openTestDriveModal(carIdOrName) {
    const tdSel = document.getElementById("tdCarSelect");
    const conf = document.getElementById("tdConfirmation");
    conf.classList.add("hidden");

    if (typeof carIdOrName === "number") {
        const car = CARS.find(c => c.id === carIdOrName);
        if (car) tdSel.value = `${car.brand} ${car.model}`;
    } else if (typeof carIdOrName === "string") {
        tdSel.value = carIdOrName;
    }

    openModal("testDriveModal");
}

function openModal(id) {
    document.getElementById(id).classList.add("open");
}

function closeModal(id) {
    document.getElementById(id).classList.remove("open");
}

// =========================================
// EVENT LISTENERS & TOAST
// =========================================
function setupEventListeners() {
    // Filter & Search
    searchInput.addEventListener("input", renderCars);
    brandFilter.addEventListener("change", () => {
        activeBrand = brandFilter.value;
        renderBrands();
        renderCars();
    });
    priceFilter.addEventListener("change", renderCars);
    sortFilter.addEventListener("change", renderCars);

    document.getElementById("resetFiltersBtn").addEventListener("click", () => {
        searchInput.value = "";
        brandFilter.value = "all";
        priceFilter.value = "all";
        sortFilter.value = "default";
        activeBrand = "all";
        renderBrands();
        renderCars();
    });

    // Navbar Mobile Menu
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    mobileBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => navLinks.classList.remove("active"));
    });

    // Navbar Scroll Effect
    window.addEventListener("scroll", () => {
        const navbar = document.getElementById("navbar");
        navbar.classList.toggle("scrolled", window.scrollY > 40);
    });

    // Test Drive Triggers
    document.getElementById("navTestDriveBtn").addEventListener("click", () => openTestDriveModal());
    document.getElementById("aboutTestDriveBtn").addEventListener("click", () => openTestDriveModal());
    document.querySelectorAll(".hero-td-btn").forEach(btn => {
        btn.addEventListener("click", () => openTestDriveModal(btn.dataset.car));
    });

    // Wishlist Drawer
    document.getElementById("openWishlistBtn").addEventListener("click", () => {
        renderWishlist();
        openModal("wishlistModal");
    });

    // Close Modals
    document.querySelectorAll("[data-close]").forEach(el => {
        el.addEventListener("click", () => closeModal(el.dataset.close));
    });

    // Test Drive Form Submit
    document.getElementById("testDriveForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const car = document.getElementById("tdCarSelect").value;
        const name = document.getElementById("tdName").value;
        const date = document.getElementById("tdDate").value;
        const time = document.getElementById("tdTime").value;
        const ticket = "AE-" + Math.floor(100000 + Math.random() * 900000);

        const conf = document.getElementById("tdConfirmation");
        conf.innerHTML = `
            <h4 style="color: var(--gold); margin-bottom: 6px;">TEST DRIVE TASDIQLANDI!</h4>
            <p>Hurmatli <strong>${name}</strong>, sizning <strong>${car}</strong> uchun Test Drive buyurtmangiz qabul qilindi.</p>
            <p style="margin-top:6px;">Sana: <strong>${date}</strong> | Vaqt: <strong>${time}</strong> | Chipta: <strong>${ticket}</strong></p>
        `;
        conf.classList.remove("hidden");
        showToast(`Test Drive band qilindi! Chipta: ${ticket}`);
        e.target.reset();
    });

    // Contact Form Submit
    document.getElementById("contactForm").addEventListener("submit", (e) => {
        e.preventDefault();
        showToast("Xabaringiz qabul qilindi! VIP menejer tez orada bog'lanadi.");
        e.target.reset();
    });

    // Newsletter Form Submit
    document.getElementById("newsletterForm").addEventListener("submit", (e) => {
        e.preventDefault();
        showToast("AUTO ELITE VIP yangiliklariga muvaffaqiyatli obuna bo'ldingiz!");
        e.target.reset();
    });
}

function showToast(message) {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
}