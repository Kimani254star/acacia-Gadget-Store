// Theme: light / dark, remembered in this browser
(function () {
    const root = document.documentElement;
    const button = document.getElementById('theme-toggle');
    const key = 'voltgrid-theme';
    function apply(theme) {
        root.classList.toggle('dark', theme === 'dark');
        root.classList.toggle('light', theme === 'light');
        button.textContent = theme === 'dark' ? '☀️' : '🌙';
        button.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
        button.setAttribute('aria-label', button.title);
    }
    let saved = null;
    try { saved = localStorage.getItem(key); } catch (e) {}
    apply(saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
    button.addEventListener('click', () => {
        const next = root.classList.contains('dark') ? 'light' : 'dark';
        apply(next);
        try { localStorage.setItem(key, next); } catch (e) {}
    });
})();

// --- MULTI-CURRENCY CONFIGURATION & LIVE RATES (BASE: 1.00 USD) ---
const defaultCurrencies = {
    USD: { code: 'USD', symbol: '$', name: 'US Dollar', rate: 1.00, decimals: 2 },
    KES: { code: 'KES', symbol: 'KSh ', name: 'Kenyan Shilling', rate: 129.50, decimals: 0 },
    EUR: { code: 'EUR', symbol: '€', name: 'Euro', rate: 0.92, decimals: 2 },
    GBP: { code: 'GBP', symbol: '£', name: 'British Pound', rate: 0.79, decimals: 2 },
    AED: { code: 'AED', symbol: 'AED ', name: 'UAE Dirham', rate: 3.67, decimals: 2 },
    ZAR: { code: 'ZAR', symbol: 'R ', name: 'South African Rand', rate: 18.15, decimals: 2 }
};

let currencies = JSON.parse(JSON.stringify(defaultCurrencies));
let activeCurrency = 'USD';

// --- 14 REALISTIC IT HARDWARE PRODUCTS (PRICES IN BASE USD) ---
const products = [
    // SMARTPHONES (3)
    {
        id: 1,
        sku: "VG-PHN-16PM",
        name: "iPhone 16 Pro Max 256GB",
        department: "Smartphones",
        brand: "Apple",
        condition: "Brand New",
        inStock: true,
        warranty: "2-Yr AppleCare+ Eligible",
        priceUSD: 1199,
        origPriceUSD: 1299,
        rating: 4.9,
        reviews: 312,
        featuredRank: 14,
        crossSellId: 11,
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=900&q=80",
        pills: ["A18 Pro Chip", "256GB NVMe", "6.9\" 120Hz OLED"],
        specs: {
            "Processor": "Apple A18 Pro (3nm 6-Core)",
            "Display": "6.9\" Super Retina XDR ProMotion",
            "Memory & Storage": "8GB RAM / 256GB Storage",
            "Camera System": "48MP Fusion + 5x Telephoto",
            "Connectivity": "5G Sub-6, Wi-Fi 7, USB-C 10Gbps",
            "Chassis": "Grade 5 Desert Titanium"
        },
        variants: [
            { label: "256GB Titanium", deltaUSD: 0 },
            { label: "512GB Titanium", deltaUSD: 200 },
            { label: "1TB Pro Bundle", deltaUSD: 400 }
        ],
        description: "Flagship Grade 5 titanium smartphone featuring the A18 Pro neural engine, Camera Control capacitive button, 4K120 Dolby Vision video capture, and all-day battery endurance."
    },
    {
        id: 2,
        sku: "VG-PHN-S25U",
        name: "Samsung Galaxy S25 Ultra",
        department: "Smartphones",
        brand: "Samsung",
        condition: "Brand New",
        inStock: true,
        warranty: "2-Yr Samsung Official",
        priceUSD: 1299,
        origPriceUSD: 1399,
        rating: 4.9,
        reviews: 248,
        featuredRank: 13,
        crossSellId: 11,
        image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=900&q=80",
        pills: ["Snapdragon 8 Elite", "12GB / 512GB", "Integrated S-Pen"],
        specs: {
            "Processor": "Snapdragon 8 Elite for Galaxy",
            "Display": "6.9\" QHD+ Dynamic AMOLED 2X",
            "Memory & Storage": "12GB LPDDR5X / 512GB UFS 4.0",
            "Camera System": "200MP Main + Dual Telephoto",
            "Stylus & Extras": "Built-in Low-Latency S-Pen",
            "Battery": "5,000mAh • 45W Fast Charge"
        },
        variants: [
            { label: "512GB Titanium Black", deltaUSD: 0 },
            { label: "1TB Titanium Silver", deltaUSD: 220 }
        ],
        description: "Enterprise-grade Android powerhouse with Gorilla Armor anti-reflective display, Galaxy AI productivity suite, integrated S-Pen, and 200MP quad-telephoto optics."
    },
    {
        id: 3,
        sku: "VG-PHN-PX9P",
        name: "Google Pixel 9 Pro",
        department: "Smartphones",
        brand: "Google",
        condition: "Certified Refurbished",
        inStock: true,
        warranty: "1-Yr VoltGrid Certified",
        priceUSD: 849,
        origPriceUSD: 999,
        rating: 4.7,
        reviews: 145,
        featuredRank: 10,
        crossSellId: 11,
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80",
        pills: ["Google Tensor G4", "16GB RAM", "Super Actua OLED"],
        specs: {
            "Processor": "Google Tensor G4 + Titan M2",
            "Display": "6.3\" LTPO OLED (1–120Hz, 3000 nits)",
            "Memory & Storage": "16GB RAM / 256GB Storage",
            "Camera System": "50MP Octa PD + 48MP 5x Optical",
            "OS Support": "7 Years Android Security Updates",
            "Condition Grade": "Grade A+ Certified Refurbished"
        },
        variants: [
            { label: "256GB Obsidian", deltaUSD: 0 },
            { label: "512GB Hazel", deltaUSD: 120 }
        ],
        description: "Certified refurbished flagship with 16GB RAM engineered for on-device Gemini AI, pro-level computational photography, and pristine Grade A+ factory housing."
    },

    // LAPTOPS & WORKSTATIONS (4)
    {
        id: 4,
        sku: "VG-LAP-MBP14",
        name: "MacBook Pro 14\" M4 Pro",
        department: "Laptops & Workstations",
        brand: "Apple",
        condition: "Brand New",
        inStock: true,
        warranty: "2-Yr Global Hardware",
        priceUSD: 1999,
        origPriceUSD: 2199,
        rating: 5.0,
        reviews: 410,
        featuredRank: 12,
        crossSellId: 13,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80",
        pills: ["M4 Pro 14-Core", "24GB Unified", "1TB SSD • TB5"],
        specs: {
            "CPU / GPU": "Apple M4 Pro (14-Core CPU / 20-Core GPU)",
            "Memory": "24GB Unified Memory (273GB/s)",
            "Storage": "1TB PCIe Gen4 NVMe SSD",
            "Display": "14.2\" Liquid Retina XDR (1600 nits)",
            "Ports": "3x Thunderbolt 5, HDMI 2.1, SDXC",
            "Battery Life": "Up to 22 Hours Video Playback"
        },
        variants: [
            { label: "24GB / 1TB Space Black", deltaUSD: 0 },
            { label: "48GB / 2TB Studio Spec", deltaUSD: 600 }
        ],
        description: "Next-generation mobile workstation powered by M4 Pro silicon with Thunderbolt 5 connectivity, nano-texture option XDR display, and whisper-quiet dual-fan thermal architecture."
    },
    {
        id: 5,
        sku: "VG-LAP-XPS15",
        name: "Dell XPS 15 OLED Workstation",
        department: "Laptops & Workstations",
        brand: "Dell",
        condition: "Brand New",
        inStock: true,
        warranty: "3-Yr Dell ProSupport",
        priceUSD: 1749,
        origPriceUSD: 1949,
        rating: 4.8,
        reviews: 192,
        featuredRank: 11,
        crossSellId: 13,
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=80",
        pills: ["Core Ultra 9", "32GB DDR5", "3.5K OLED Touch"],
        specs: {
            "Processor": "Intel Core Ultra 9 185H (16 Cores)",
            "Graphics": "NVIDIA GeForce RTX 4060 8GB",
            "Memory & Storage": "32GB DDR5-5600 / 1TB NVMe SSD",
            "Display": "15.6\" 3.5K (3456x2160) OLED 100% DCI-P3",
            "Build": "CNC Machined Aluminum & Carbon Fiber",
            "OS": "Windows 11 Pro"
        },
        variants: [
            { label: "32GB / 1TB RTX 4060", deltaUSD: 0 },
            { label: "64GB / 2TB RTX 4070", deltaUSD: 450 }
        ],
        description: "Creator and engineering laptop combining a color-accurate 3.5K OLED touchscreen, dedicated NVIDIA RTX graphics, and CNC aluminum chassis."
    },
    {
        id: 6,
        sku: "VG-LAP-X1C12",
        name: "Lenovo ThinkPad X1 Carbon Gen 12",
        department: "Laptops & Workstations",
        brand: "Lenovo",
        condition: "Brand New",
        inStock: true,
        warranty: "3-Yr Onsite Premier",
        priceUSD: 1629,
        origPriceUSD: 1799,
        rating: 4.9,
        reviews: 167,
        featuredRank: 9,
        crossSellId: 12,
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=80",
        pills: ["1.09 kg Ultralight", "32GB LPDDR5x", "MIL-STD-810H"],
        specs: {
            "Processor": "Intel Core Ultra 7 165U vPro",
            "Memory & Storage": "32GB LPDDR5x / 1TB Gen4 SSD",
            "Display": "14\" 2.8K 120Hz Anti-Glare OLED",
            "Weight": "1.09 kg (2.40 lbs) Carbon Weave",
            "Security": "dTPM 2.0, IR Camera, Fingerprint",
            "Connectivity": "Wi-Fi 7, 2x Thunderbolt 4, HDMI"
        },
        variants: [
            { label: "32GB / 1TB vPro", deltaUSD: 0 },
            { label: "32GB / 1TB + 5G WWAN", deltaUSD: 180 }
        ],
        description: "The gold-standard executive ultrabook weighing just 1.09 kg. Tested against 12 MIL-STD-810H durability benchmarks with Intel vPro enterprise manageability."
    },
    {
        id: 7,
        sku: "VG-LAP-SPX14",
        name: "HP Spectre x360 14 2-in-1",
        department: "Laptops & Workstations",
        brand: "HP",
        condition: "Certified Refurbished",
        inStock: true,
        warranty: "1-Yr HP Renew Warranty",
        priceUSD: 1149,
        origPriceUSD: 1399,
        rating: 4.7,
        reviews: 118,
        featuredRank: 7,
        crossSellId: 12,
        image: "https://images.unsplash.com/photo-1544731612-de7f96afe55f?auto=format&fit=crop&w=900&q=80",
        pills: ["2.8K 120Hz OLED", "16GB / 1TB SSD", "Tilt Pen Included"],
        specs: {
            "Processor": "Intel Core Ultra 7 155H",
            "Memory & Storage": "16GB LPDDR5x / 1TB PCIe SSD",
            "Display": "14\" 2.8K (2880x1800) OLED Convertible",
            "Audio": "Poly Studio Quad Speakers",
            "Accessories": "HP Rechargeable MPP 2.0 Tilt Pen",
            "Condition": "HP Certified Refurbished"
        },
        variants: [
            { label: "16GB / 1TB Nightfall Black", deltaUSD: 0 },
            { label: "32GB / 2TB Slate Blue", deltaUSD: 250 }
        ],
        description: "Versatile 360-degree convertible laptop with haptic touchpad, 9MP AI webcam, and included magnetic rechargeable stylus for presentations and sketching."
    },

    // PRINTERS & SCANNERS (3)
    {
        id: 8,
        sku: "VG-PRT-L3250",
        name: "Epson EcoTank L3250 Wi-Fi All-in-One",
        department: "Printers & Scanners",
        brand: "Epson",
        condition: "Brand New",
        inStock: true,
        warranty: "2-Yr Epson InkTank",
        priceUSD: 239,
        origPriceUSD: 279,
        rating: 4.8,
        reviews: 384,
        featuredRank: 8,
        crossSellId: 14,
        image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=900&q=80",
        pills: ["Cartridge-Free Tank", "33 PPM Mono", "Wi-Fi Direct"],
        specs: {
            "Functions": "Print, Flatbed Scan, Copy",
            "Print Speed": "33 ppm Black / 15 ppm Color",
            "Resolution": "5760 x 1440 dpi Micro Piezo",
            "Included Ink Yield": "Up to 8,100 Black / 6,500 Color Pages",
            "Connectivity": "Wi-Fi 4, Wi-Fi Direct, USB 2.0",
            "Mobile App": "Epson Smart Panel iOS/Android"
        },
        variants: [
            { label: "Standard Ink Bottle Set", deltaUSD: 0 },
            { label: "+ Extra 4-Color Ink Pack", deltaUSD: 38 }
        ],
        description: "Ultra-low-cost-per-page cartridge-free EcoTank printer engineered for home offices and small businesses. Includes spill-free keyed ink bottles in the box."
    },
    {
        id: 9,
        sku: "VG-PRT-4103",
        name: "HP LaserJet Pro MFP 4103fdw",
        department: "Printers & Scanners",
        brand: "HP",
        condition: "Brand New",
        inStock: true,
        warranty: "2-Yr HP Business",
        priceUSD: 469,
        origPriceUSD: 529,
        rating: 4.9,
        reviews: 215,
        featuredRank: 6,
        crossSellId: 14,
        image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80",
        pills: ["42 PPM Laser", "Auto-Duplex ADF", "Dual-Band Wi-Fi"],
        specs: {
            "Functions": "Print, Copy, Duplex Scan, Fax",
            "Print Speed": "Up to 42 ppm (First Page Out 6.3s)",
            "Paper Handling": "350-Sheet Input + 50-Sheet ADF",
            "Monthly Duty Cycle": "Up to 80,000 Pages",
            "Security": "HP Wolf Pro Embedded Security",
            "Toner Compatibility": "HP 58A / 58X Original LaserJet"
        },
        variants: [
            { label: "Printer + Starter Toner", deltaUSD: 0 },
            { label: "+ Extra HP 58A Toner", deltaUSD: 115 }
        ],
        description: "High-speed monochrome workgroup laser multifunction printer featuring single-pass two-sided ADF scanning, self-healing Wi-Fi, and HP Wolf Pro security."
    },
    {
        id: 10,
        sku: "VG-PRT-MF656",
        name: "Canon imageCLASS MF656Cdw Color Laser",
        department: "Printers & Scanners",
        brand: "Canon",
        condition: "Brand New",
        inStock: false,
        warranty: "3-Yr Canon Commercial",
        priceUSD: 429,
        origPriceUSD: 489,
        rating: 4.7,
        reviews: 132,
        featuredRank: 5,
        crossSellId: 14,
        image: "https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=900&q=80",
        pills: ["22 PPM Color Laser", "5\" Color Touchscreen", "Single-Pass Duplex"],
        specs: {
            "Functions": "Color Laser Print, Scan, Copy, Fax",
            "Print Speed": "22 ppm Color & Monochrome",
            "Control Panel": "5-Inch Customizable Color LCD",
            "Scanner": "50-Sheet Single-Pass Duplex ADF",
            "Connectivity": "Gigabit Ethernet, Wi-Fi, AirPrint",
            "Toner Series": "Canon 067 / 067H High-Capacity"
        },
        variants: [
            { label: "Standard Color Laser Unit", deltaUSD: 0 }
        ],
        description: "Vibrant color laser all-in-one tailored for marketing teams and clinics, featuring a 5-inch intuitive touchscreen and cloud print integration."
    },

    // ACCESSORIES & PERIPHERALS (4)
    {
        id: 11,
        sku: "VG-ACC-ANK250",
        name: "Anker Prime 27,650mAh 250W Power Bank",
        department: "Accessories & Peripherals",
        brand: "Anker",
        condition: "Brand New",
        inStock: true,
        warranty: "2-Yr Anker Replacement",
        priceUSD: 179,
        origPriceUSD: 199,
        rating: 4.9,
        reviews: 520,
        featuredRank: 4,
        crossSellId: 13,
        image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=900&q=80",
        pills: ["250W Total Output", "99.5Wh Airline Safe", "Smart OLED Telemetry"],
        specs: {
            "Capacity": "27,650mAh / 99.54Wh (TSA Carry-On Approved)",
            "Max Output": "250W Total (2x 140W USB-C PD 3.1 + 1x USB-A)",
            "Recharge Speed": "170W Dual-USB-C Input (0–100% in 37m)",
            "Display": "Real-Time Wattage & Temp OLED Screen",
            "App Control": "Anker Bluetooth Smart App",
            "Compatibility": "MacBook Pro 16\", XPS, iPhone, Galaxy"
        },
        variants: [
            { label: "Power Bank Only", deltaUSD: 0 },
            { label: "+ 100W Charging Base", deltaUSD: 50 }
        ],
        description: "Airline-compliant 99.5Wh high-density GaN portable power station capable of fast-charging two laptops simultaneously at up to 140W per USB-C port."
    },
    {
        id: 12,
        sku: "VG-ACC-MXCOMBO",
        name: "Logitech MX Master 3S & MX Keys S Combo",
        department: "Accessories & Peripherals",
        brand: "Logitech",
        condition: "Brand New",
        inStock: true,
        warranty: "2-Yr Logitech Business",
        priceUSD: 199,
        origPriceUSD: 229,
        rating: 4.9,
        reviews: 615,
        featuredRank: 3,
        crossSellId: 13,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",
        pills: ["8K DPI Darkfield", "Smart Illumination", "Multi-OS 3-Device"],
        specs: {
            "Mouse Sensor": "8,000 DPI Track-on-Glass Darkfield",
            "Scroll Wheel": "MagSpeed Electromagnetic (1,000 lines/sec)",
            "Keyboard": "Low-Profile Scissor Keys + Smart Backlight",
            "Connectivity": "Logi Bolt USB Receiver + Bluetooth LE",
            "Included": "MX Palm Rest + USB-C Charging Cable",
            "Compatibility": "Windows, macOS, Linux, iPadOS"
        },
        variants: [
            { label: "Graphite Edition", deltaUSD: 0 },
            { label: "Pale Gray Edition", deltaUSD: 0 }
        ],
        description: "The definitive productivity desk duo featuring whisper-quiet tactile clicks, MagSpeed steel scroll wheel, and automated Smart Actions macros."
    },
    {
        id: 13,
        sku: "VG-ACC-TS4",
        name: "CalDigit TS4 Thunderbolt 4 Dock (18-Port)",
        department: "Accessories & Peripherals",
        brand: "CalDigit",
        condition: "Brand New",
        inStock: true,
        warranty: "2-Yr CalDigit Pro",
        priceUSD: 379,
        origPriceUSD: 399,
        rating: 4.9,
        reviews: 289,
        featuredRank: 2,
        crossSellId: 12,
        image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=900&q=80",
        pills: ["18 Connectivity Ports", "98W Host Charging", "2.5GbE Ethernet"],
        specs: {
            "Host Interface": "Thunderbolt 4 (40Gbps) w/ 98W PD",
            "Downstream TB4": "3x Thunderbolt 4 Ports (15W)",
            "USB Ports": "3x USB-C (10Gbps) + 5x USB-A (10Gbps)",
            "Display Output": "Up to Dual 6K 60Hz or Single 8K",
            "Networking & Cards": "2.5 Gigabit Ethernet + UHS-II SD/microSD",
            "Included Cable": "0.8m Braided Thunderbolt 4 Cable"
        },
        variants: [
            { label: "TS4 Dock (0.8m Cable)", deltaUSD: 0 },
            { label: "TS4 Dock (2.0m Active Cable)", deltaUSD: 35 }
        ],
        description: "Single-cable studio docking station delivering 18 ports of expansion, 98W laptop power delivery, 2.5GbE networking, and UHS-II card readers."
    },
    {
        id: 14,
        sku: "VG-ACC-HP58A",
        name: "HP 58A Black Original LaserJet Toner",
        department: "Accessories & Peripherals",
        brand: "HP",
        condition: "Brand New",
        inStock: true,
        warranty: "HP Genuine Lifetime",
        priceUSD: 119,
        origPriceUSD: 135,
        rating: 4.8,
        reviews: 412,
        featuredRank: 1,
        crossSellId: 9,
        image: "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&w=900&q=80",
        pills: ["3,000 Page Yield", "JetIntelligence", "Tamper-Resistant Chip"],
        specs: {
            "Cartridge Model": "HP 58A (CF258A) Original Black",
            "Page Yield": "~3,000 Standard ISO Pages",
            "Compatible Printers": "LaserJet Pro M404 / MFP M428 / 4103fdw",
            "Technology": "Precision Black Toner + Anti-Fraud Chip",
            "Recycling": "HP Planet Partners Free Return Label",
            "Packaging": "Factory Sealed Retail Box"
        },
        variants: [
            { label: "58A Standard (3,000 pgs)", deltaUSD: 0 },
            { label: "58X High-Yield (10,000 pgs)", deltaUSD: 110 }
        ],
        description: "Genuine HP JetIntelligence monochrome toner cartridge formulated for crisp text, zero-leak reliability, and enterprise firmware security."
    }
];

// --- APPLICATION STATE ---
let wishlistIds = new Set([1, 4]);
let compareIds = new Set([4, 5]);
let cart = new Map(); // key: `${id}::${variantIndex}` -> { id, variantIndex, qty }
let currentNav = 'catalog'; // 'catalog' | 'wishlist' | 'compare'
let activeModalProductId = null;
let activeModalVariantIdx = 0;
let promoApplied = false;
let railCollapsed = false;

// Seed 1 item in cart for immediate multi-currency visibility
cart.set("1::0", { id: 1, variantIndex: 0, qty: 1 });

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    updateWishlistBadge();
    updateCompareBadges();
    updateCartUI();
    syncCurrencyUI();
    applyFilters();
});

// --- MULTI-CURRENCY ENGINE ---
function getCurr() {
    return currencies[activeCurrency] || currencies.USD;
}

function convertFromUSD(usdAmount) {
    return usdAmount * getCurr().rate;
}

function convertToUSD(localAmount) {
    return localAmount / getCurr().rate;
}

function formatPrice(usdAmount) {
    const c = getCurr();
    const converted = usdAmount * c.rate;
    return c.symbol + converted.toLocaleString('en-US', {
        minimumFractionDigits: c.decimals,
        maximumFractionDigits: c.decimals
    });
}

function changeCurrency(code) {
    if (!currencies[code]) return;
    activeCurrency = code;
    syncCurrencyUI();
    applyFilters();
    updateCartUI();

    if (currentNav === 'compare') {
        renderCompareMatrix();
    }
    if (activeModalProductId !== null) {
        refreshModalPricing();
    }
    showToast(`Currency switched to ${currencies[code].name} (${code})`);
}

function syncCurrencyUI() {
    const c = getCurr();
    document.getElementById('header-currency-select').value = c.code;
    document.getElementById('sidebar-currency-select').value = c.code;
    document.getElementById('cart-currency-select').value = c.code;

    const rateText = c.code === 'USD'
        ? '1 USD = 1.00 USD'
        : `1 USD = ${c.rate.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${c.code}`;

    document.getElementById('header-rate-text').textContent = rateText;
    document.getElementById('sidebar-rate-badge').textContent = rateText;
    document.getElementById('budget-curr-code').textContent = c.code;
    document.getElementById('compare-curr-label').textContent = `${c.name} (${c.code})`;

    // Update budget slider bounds in local currency (base max = $2,600 USD)
    const slider = document.getElementById('filter-budget-slider');
    const minLocal = Math.round(50 * c.rate);
    const maxLocal = Math.round(2600 * c.rate);
    const stepLocal = Math.max(1, Math.round(50 * c.rate));
    slider.min = minLocal;
    slider.max = maxLocal;
    slider.step = stepLocal;
    slider.value = maxLocal;
    document.getElementById('budget-slider-label').textContent = 'Any Price';
    document.getElementById('filter-min-price').value = '';
    document.getElementById('filter-max-price').value = '';
    document.getElementById('filter-min-price').placeholder = `Min (${c.symbol.trim()})`;
    document.getElementById('filter-max-price').placeholder = `Max (${c.symbol.trim()})`;

    // Update popover fields
    document.getElementById('popover-curr-name').textContent = `${c.name} (${c.code})`;
    document.getElementById('custom-rate-input').value = c.rate;
}

function toggleRatePopover() {
    const pop = document.getElementById('rate-popover');
    pop.classList.toggle('hidden');
    if (!pop.classList.contains('hidden')) {
        document.getElementById('custom-rate-input').value = getCurr().rate;
    }
}

function saveCustomRate() {
    const val = parseFloat(document.getElementById('custom-rate-input').value);
    if (!val || val <= 0) {
        showToast('Please enter a valid positive exchange rate.');
        return;
    }
    currencies[activeCurrency].rate = val;
    toggleRatePopover();
    syncCurrencyUI();
    applyFilters();
    updateCartUI();
    if (currentNav === 'compare') renderCompareMatrix();
    if (activeModalProductId !== null) refreshModalPricing();
    showToast(`Updated ${activeCurrency} exchange rate to ${val}`);
}

function resetDefaultRates() {
    currencies = JSON.parse(JSON.stringify(defaultCurrencies));
    toggleRatePopover();
    syncCurrencyUI();
    applyFilters();
    updateCartUI();
    if (currentNav === 'compare') renderCompareMatrix();
    if (activeModalProductId !== null) refreshModalPricing();
    showToast('Restored official market FX rates');
}

// --- SIDEBAR & NAVIGATION ---
function toggleMobileSidebar(open) {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    if (open) {
        sidebar.classList.remove('-translate-x-full');
        backdrop.classList.remove('hidden');
    } else {
        sidebar.classList.add('-translate-x-full');
        backdrop.classList.add('hidden');
    }
}

function toggleDesktopRail() {
    railCollapsed = !railCollapsed;
    const sidebar = document.getElementById('sidebar');
    const labels = document.querySelectorAll('.sidebar-label');
    const btn = document.getElementById('rail-collapse-btn');

    if (railCollapsed) {
        sidebar.classList.remove('w-[296px]');
        sidebar.classList.add('w-[76px]');
        labels.forEach(el => el.classList.add('hidden'));
        btn.innerHTML = `<i data-lucide="panel-left-open" class="w-4 h-4"></i>`;
        btn.title = 'Expand Sidebar';
    } else {
        sidebar.classList.remove('w-[76px]');
        sidebar.classList.add('w-[296px]');
        labels.forEach(el => el.classList.remove('hidden'));
        btn.innerHTML = `<i data-lucide="panel-left-close" class="w-4 h-4"></i>`;
        btn.title = 'Collapse Sidebar';
    }
    lucide.createIcons();
}

function switchNav(nav) {
    currentNav = nav;
    toggleMobileSidebar(false);

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('bg-cobalt-600', 'text-white', 'shadow-sm');
        btn.classList.add('text-slate-300', 'hover:bg-slate-800', 'hover:text-white');
    });
    const activeBtn = document.getElementById(`nav-${nav}`);
    if (activeBtn) {
        activeBtn.classList.add('bg-cobalt-600', 'text-white', 'shadow-sm');
        activeBtn.classList.remove('text-slate-300', 'hover:bg-slate-800');
    }

    const catView = document.getElementById('view-catalog');
    const compView = document.getElementById('view-compare');

    if (nav === 'compare') {
        catView.classList.add('hidden');
        compView.classList.remove('hidden');
        renderCompareMatrix();
    } else {
        compView.classList.add('hidden');
        catView.classList.remove('hidden');

        if (nav === 'wishlist') {
            document.getElementById('page-title').textContent = 'Saved Hardware Wishlist';
            document.getElementById('page-subtitle').textContent = 'Devices and peripherals saved for upcoming workstation upgrades or procurement.';
        } else {
            document.getElementById('page-title').textContent = 'Enterprise & Consumer Hardware';
            document.getElementById('page-subtitle').textContent = 'Factory-sealed smartphones, workstations, laser/inktank printers, and Thunderbolt accessories with multi-currency checkout.';
        }
        applyFilters();
    }
}

// --- FILTERING & SORTING ---
function quickFilterDept(dept) {
    document.querySelectorAll('.dept-pill').forEach(pill => {
        if (pill.dataset.dept === dept) {
            pill.classList.remove('bg-slate-100', 'hover:bg-slate-200', 'text-slate-700', 'font-medium');
            pill.classList.add('bg-cobalt-600', 'text-white', 'font-semibold', 'shadow-2xs');
        } else {
            pill.classList.add('bg-slate-100', 'hover:bg-slate-200', 'text-slate-700', 'font-medium');
            pill.classList.remove('bg-cobalt-600', 'text-white', 'font-semibold', 'shadow-2xs');
        }
    });

    document.querySelectorAll('.dept-cb').forEach(cb => {
        cb.checked = (dept === 'all' || cb.value === dept);
    });

    if (currentNav === 'compare') switchNav('catalog');
    else applyFilters();
}

function syncCategoryCheckboxes() {
    const checked = Array.from(document.querySelectorAll('.dept-cb:checked')).map(cb => cb.value);
    const activePill = checked.length === 4 ? 'all' : (checked.length === 1 ? checked[0] : '');
    document.querySelectorAll('.dept-pill').forEach(pill => {
        if (pill.dataset.dept === activePill) {
            pill.classList.remove('bg-slate-100', 'hover:bg-slate-200', 'text-slate-700', 'font-medium');
            pill.classList.add('bg-cobalt-600', 'text-white', 'font-semibold', 'shadow-2xs');
        } else {
            pill.classList.add('bg-slate-100', 'hover:bg-slate-200', 'text-slate-700', 'font-medium');
            pill.classList.remove('bg-cobalt-600', 'text-white', 'font-semibold', 'shadow-2xs');
        }
    });
    applyFilters();
}

function handleBudgetSlider(localVal) {
    const c = getCurr();
    const num = parseFloat(localVal);
    const maxLocal = parseFloat(document.getElementById('filter-budget-slider').max);
    const label = document.getElementById('budget-slider-label');
    const maxInput = document.getElementById('filter-max-price');

    if (num >= maxLocal) {
        label.textContent = 'Any Price';
        maxInput.value = '';
    } else {
        label.textContent = `Up to ${c.symbol}${num.toLocaleString('en-US', { maximumFractionDigits: c.decimals })}`;
        maxInput.value = num;
    }
    applyFilters();
}

function handleMaxBudgetInput(localVal) {
    const c = getCurr();
    const num = parseFloat(localVal);
    const slider = document.getElementById('filter-budget-slider');
    const label = document.getElementById('budget-slider-label');

    if (!num || num >= parseFloat(slider.max)) {
        slider.value = slider.max;
        label.textContent = 'Any Price';
    } else {
        slider.value = Math.max(parseFloat(slider.min), num);
        label.textContent = `Up to ${c.symbol}${num.toLocaleString('en-US', { maximumFractionDigits: c.decimals })}`;
    }
    applyFilters();
}

function resetAllFilters() {
    document.getElementById('search-input').value = '';
    document.querySelectorAll('.dept-cb').forEach(cb => cb.checked = true);
    document.querySelectorAll('.brand-cb').forEach(cb => cb.checked = true);
    document.querySelectorAll('.cond-cb').forEach(cb => cb.checked = true);
    document.getElementById('filter-instock-only').checked = false;
    syncCategoryCheckboxes();
    syncCurrencyUI();
    applyFilters();
    showToast('All hardware filters reset');
}

function applyFilters() {
    const query = document.getElementById('search-input').value.trim().toLowerCase();
    const checkedDepts = Array.from(document.querySelectorAll('.dept-cb:checked')).map(cb => cb.value);
    const checkedBrands = Array.from(document.querySelectorAll('.brand-cb:checked')).map(cb => cb.value);
    const checkedConds = Array.from(document.querySelectorAll('.cond-cb:checked')).map(cb => cb.value);
    const inStockOnly = document.getElementById('filter-instock-only').checked;

    const minLocal = parseFloat(document.getElementById('filter-min-price').value) || 0;
    const maxLocal = parseFloat(document.getElementById('filter-max-price').value) || Infinity;
    const minUSD = convertToUSD(minLocal);
    const maxUSD = maxLocal === Infinity ? Infinity : convertToUSD(maxLocal);

    const sortBy = document.getElementById('sort-select').value;

    let filtered = products.filter(p => {
        if (currentNav === 'wishlist' && !wishlistIds.has(p.id)) return false;
        if (!checkedDepts.includes(p.department)) return false;
        if (!checkedBrands.includes(p.brand)) return false;
        if (!checkedConds.includes(p.condition)) return false;
        if (inStockOnly && !p.inStock) return false;
        if (p.priceUSD < minUSD || p.priceUSD > maxUSD) return false;

        if (query) {
            const haystack = `${p.sku} ${p.name} ${p.brand} ${p.department} ${p.pills.join(' ')} ${Object.values(p.specs).join(' ')} ${p.description}`.toLowerCase();
            if (!haystack.includes(query)) return false;
        }
        return true;
    });

    filtered.sort((a, b) => {
        if (sortBy === 'price-asc') return a.priceUSD - b.priceUSD;
        if (sortBy === 'price-desc') return b.priceUSD - a.priceUSD;
        if (sortBy === 'rating-desc') return b.rating - a.rating || b.reviews - a.reviews;
        return b.featuredRank - a.featuredRank;
    });

    renderProductGrid(filtered);
}

// --- RENDER PRODUCT CARDS ---
function renderProductGrid(list) {
    const grid = document.getElementById('product-grid');
    const emptyState = document.getElementById('empty-state');

    document.getElementById('results-badge').textContent = `${list.length} Item${list.length === 1 ? '' : 's'}`;
    document.getElementById('nav-catalog-badge').textContent = products.length;

    if (list.length === 0) {
        grid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');
    grid.innerHTML = list.map(p => {
        const isSaved = wishlistIds.has(p.id);
        const isCompared = compareIds.has(p.id);

        return `
            <article class="group bg-white rounded-2xl border border-slate-200 hover:border-cobalt-500/60 overflow-hidden shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col">
                <!-- Card Image Header -->
                <div class="relative h-52 bg-slate-100 overflow-hidden cursor-pointer" onclick="openDetailModal(${p.id})">
                    <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://placehold.co/600x450/0f172a/ffffff?text=${encodeURIComponent(p.brand + ' ' + p.name)}'" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                    <div class="absolute inset-0 bg-gradient-to-t from-obsidian-950/60 via-transparent to-black/15"></div>

                    <!-- Top Left Badges -->
                    <div class="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                        <span class="px-2.5 py-1 rounded-lg bg-obsidian-900/90 backdrop-blur-xs text-white font-mono font-semibold text-[11px]">
                            ${p.brand}
                        </span>
                        <span class="px-2.5 py-1 rounded-lg ${p.condition === 'Brand New' ? 'bg-cobalt-600 text-white' : 'bg-amber-400 text-obsidian-950'} font-semibold text-[11px]">
                            ${p.condition}
                        </span>
                    </div>

                    <!-- Top Right Wishlist Button -->
                    <button onclick="event.stopPropagation(); toggleWishlist(${p.id})" aria-label="Save to Wishlist" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 hover:bg-white flex items-center justify-center shadow-md transition-transform active:scale-90">
                        <i data-lucide="heart" class="w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : 'text-slate-700'}"></i>
                    </button>

                    <!-- Bottom Overlay Stock & Warranty Badge -->
                    <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px]">
                        ${p.inStock
                            ? `<span class="px-2 py-0.5 rounded-md bg-emerald-500/95 text-white font-semibold flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-white"></span> In Stock</span>`
                            : `<span class="px-2 py-0.5 rounded-md bg-amber-500/95 text-obsidian-950 font-semibold">Ships in 3 Days</span>`
                        }
                        <span class="px-2 py-0.5 rounded-md bg-obsidian-950/80 text-slate-200 font-mono">
                            ${p.warranty}
                        </span>
                    </div>
                </div>

                <!-- Card Body -->
                <div class="p-5 flex-1 flex flex-col justify-between">
                    <div>
                        <div class="flex items-center justify-between text-[11px] text-slate-400 font-mono mb-1">
                            <span class="text-cobalt-600 font-semibold">${p.department}</span>
                            <span class="flex items-center gap-1 text-amber-500 font-sans font-bold">
                                <i data-lucide="star" class="w-3.5 h-3.5 fill-amber-400 text-amber-400"></i>
                                ${p.rating} <span class="text-slate-400 font-normal">(${p.reviews})</span>
                            </span>
                        </div>

                        <h3 onclick="openDetailModal(${p.id})" class="font-bold text-base sm:text-lg text-obsidian-900 group-hover:text-cobalt-600 transition-colors cursor-pointer line-clamp-1">
                            ${p.name}
                        </h3>

                        <!-- Key 3-Spec Pill Bar -->
                        <div class="flex flex-wrap gap-1.5 mt-3">
                            ${p.pills.map(spec => `
                                <span class="text-[11px] font-mono px-2 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200/80">
                                    ${spec}
                                </span>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Card Footer: Converted Price + Compare + Add to Cart -->
                    <div class="mt-5 pt-4 border-t border-slate-100">
                        <div class="flex items-baseline justify-between mb-3">
                            <div>
                                <span class="font-mono font-extrabold text-xl text-obsidian-900 block leading-none">${formatPrice(p.priceUSD)}</span>
                                ${p.origPriceUSD ? `<span class="font-mono text-xs text-slate-400 line-through mt-1 block">${formatPrice(p.origPriceUSD)}</span>` : ''}
                            </div>
                            <label class="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-obsidian-900 cursor-pointer select-none">
                                <input type="checkbox" ${isCompared ? 'checked' : ''} onchange="toggleCompare(${p.id})" class="rounded border-slate-300 text-cobalt-600 focus:ring-cobalt-500 cursor-pointer">
                                <span>Compare</span>
                            </label>
                        </div>

                        <div class="flex items-center gap-2">
                            <button onclick="openDetailModal(${p.id})" class="px-3 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-colors">
                                Specs
                            </button>
                            <button onclick="addToCart(${p.id}, 0)" class="flex-1 py-2.5 px-4 rounded-xl bg-cobalt-600 hover:bg-cobalt-700 text-white text-xs font-bold shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer">
                                <i data-lucide="plus" class="w-3.5 h-3.5 stroke-[2.5]"></i>
                                <span>Add to Cart</span>
                            </button>
                        </div>
                    </div>
                </div>
            </article>
        `;
    }).join('');

    lucide.createIcons();
}

// --- WISHLIST LOGIC ---
function toggleWishlist(id) {
    const p = products.find(item => item.id === id);
    if (!p) return;

    if (wishlistIds.has(id)) {
        wishlistIds.delete(id);
        showToast(`Removed ${p.name} from Saved Wishlist`);
    } else {
        wishlistIds.add(id);
        showToast(`Saved ${p.name} to Wishlist`);
    }
    updateWishlistBadge();
    applyFilters();
    if (activeModalProductId === id) updateModalWishlistBtn(id);
}

function updateWishlistBadge() {
    document.getElementById('nav-wishlist-badge').textContent = wishlistIds.size;
}

function toggleWishlistCurrentModal() {
    if (activeModalProductId !== null) toggleWishlist(activeModalProductId);
}

function updateModalWishlistBtn(id) {
    const btn = document.getElementById('modal-wishlist-btn');
    const isSaved = wishlistIds.has(id);
    btn.innerHTML = `<i data-lucide="heart" class="w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : 'text-slate-700'}"></i><span>${isSaved ? 'Saved' : 'Wishlist'}</span>`;
    lucide.createIcons();
}

// --- COMPARE SPECS VIEW LOGIC ---
function toggleCompare(id) {
    if (compareIds.has(id)) {
        compareIds.delete(id);
    } else {
        if (compareIds.size >= 3) {
            showToast('Maximum 3 hardware devices can be compared simultaneously.');
            applyFilters();
            return;
        }
        compareIds.add(id);
        showToast('Added device to Spec Comparison Matrix');
    }
    updateCompareBadges();
    if (currentNav === 'compare') renderCompareMatrix();
}

function clearCompare() {
    compareIds.clear();
    updateCompareBadges();
    applyFilters();
    renderCompareMatrix();
}

function updateCompareBadges() {
    document.getElementById('nav-compare-badge').textContent = `${compareIds.size}/3`;
    document.getElementById('inline-compare-count').textContent = compareIds.size;
}

function renderCompareMatrix() {
    const container = document.getElementById('compare-matrix-container');
    const selected = products.filter(p => compareIds.has(p.id));

    if (selected.length === 0) {
        container.innerHTML = `
            <div class="p-12 text-center">
                <i data-lucide="columns-3" class="w-10 h-10 text-slate-400 mx-auto mb-3"></i>
                <h3 class="font-bold text-lg text-obsidian-900">No devices selected for comparison</h3>
                <p class="text-xs text-slate-500 mt-1">Tick "Compare" on up to 3 product cards to benchmark specs side-by-side.</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    const allSpecKeys = Array.from(new Set(selected.flatMap(p => Object.keys(p.specs))));

    container.innerHTML = `
        <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                    <tr class="border-b border-slate-200 bg-slate-50">
                        <th class="p-4 text-slate-500 font-mono uppercase text-xs w-44">Specification</th>
                        ${selected.map(p => `
                            <th class="p-4 min-w-[220px] align-top">
                                <div class="relative h-32 rounded-xl overflow-hidden bg-white border border-slate-200 mb-3">
                                    <img src="${p.image}" class="w-full h-full object-cover" onerror="this.src='https://placehold.co/300x200/0f172a/ffffff?text=${encodeURIComponent(p.brand)}'">
                                    <button onclick="toggleCompare(${p.id})" class="absolute top-2 right-2 w-6 h-6 rounded-full bg-obsidian-900/80 text-white flex items-center justify-center hover:bg-rose-600">×</button>
                                </div>
                                <span class="text-[11px] font-mono text-cobalt-600 font-bold block">${p.brand} • ${p.department}</span>
                                <span class="font-bold text-base text-obsidian-900 block mt-0.5">${p.name}</span>
                                <span class="font-mono font-extrabold text-lg text-emerald-600 block mt-1">${formatPrice(p.priceUSD)}</span>
                            </th>
                        `).join('')}
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-200">
                    <tr>
                        <td class="p-4 font-semibold text-slate-600">Condition & Warranty</td>
                        ${selected.map(p => `<td class="p-4 text-slate-800">${p.condition} • <span class="font-mono text-xs">${p.warranty}</span></td>`).join('')}
                    </tr>
                    ${allSpecKeys.map(key => `
                        <tr class="hover:bg-slate-50/80">
                            <td class="p-4 font-semibold text-slate-600">${key}</td>
                            ${selected.map(p => `<td class="p-4 font-mono text-xs text-slate-800">${p.specs[key] || '—'}</td>`).join('')}
                        </tr>
                    `).join('')}
                    <tr class="bg-slate-50">
                        <td class="p-4 font-semibold text-slate-600">Action</td>
                        ${selected.map(p => `
                            <td class="p-4">
                                <button onclick="addToCart(${p.id}, 0)" class="w-full py-2.5 px-4 rounded-xl bg-cobalt-600 hover:bg-cobalt-700 text-white text-xs font-bold">
                                    + Add to Cart
                                </button>
                            </td>
                        `).join('')}
                    </tr>
                </tbody>
            </table>
        </div>
    `;
    lucide.createIcons();
}

// --- PRODUCT DETAIL & SPEC INSPECTOR MODAL ---
function openDetailModal(id) {
    const p = products.find(item => item.id === id);
    if (!p) return;
    activeModalProductId = id;
    activeModalVariantIdx = 0;

    document.getElementById('modal-brand-badge').textContent = p.brand;
    document.getElementById('modal-img').src = p.image;
    document.getElementById('modal-warranty').textContent = p.warranty;
    document.getElementById('modal-sku').textContent = `SKU: ${p.sku}`;
    document.getElementById('modal-dept').textContent = p.department;
    document.getElementById('modal-title').textContent = p.name;
    document.getElementById('modal-desc').textContent = p.description;

    const stockBadge = document.getElementById('modal-stock-badge');
    if (p.inStock) {
        stockBadge.className = 'px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-semibold text-xs flex items-center gap-1.5';
        stockBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-500"></span> In Stock Ready to Ship`;
    } else {
        stockBadge.className = 'px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-semibold text-xs flex items-center gap-1.5';
        stockBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-amber-500"></span> Backorder (3–5 Days)`;
    }

    // Spec Table
    document.getElementById('modal-spec-table').innerHTML = Object.entries(p.specs).map(([k, v]) => `
        <div class="bg-white p-2.5 rounded-xl border border-slate-200/80">
            <span class="text-[10px] font-mono uppercase text-slate-400 block">${k}</span>
            <span class="font-semibold text-obsidian-900 mt-0.5 block">${v}</span>
        </div>
    `).join('');

    // Cross-Sell Compatible Accessory
    const cross = products.find(item => item.id === p.crossSellId);
    const crossBox = document.getElementById('modal-cross-sell');
    if (cross) {
        crossBox.innerHTML = `
            <div class="flex items-center gap-3 min-w-0">
                <img src="${cross.image}" class="w-11 h-11 rounded-xl object-cover border border-cobalt-200 shrink-0" onerror="this.src='https://placehold.co/100x100/0f172a/ffffff?text=Addon'">
                <div class="min-w-0">
                    <span class="font-bold text-xs text-obsidian-900 block truncate">${cross.name}</span>
                    <span class="font-mono text-xs text-cobalt-700 font-semibold">${formatPrice(cross.priceUSD)}</span>
                </div>
            </div>
            <button type="button" onclick="addToCart(${cross.id}, 0)" class="shrink-0 px-3 py-2 rounded-xl bg-obsidian-900 hover:bg-cobalt-600 text-white text-xs font-semibold transition-colors">
                + Add Add-On
            </button>
        `;
    }

    renderModalVariants();
    refreshModalPricing();
    updateModalWishlistBtn(id);

    document.getElementById('detail-modal').classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    lucide.createIcons();
}

function renderModalVariants() {
    const p = products.find(item => item.id === activeModalProductId);
    if (!p) return;
    const container = document.getElementById('modal-variants');
    container.innerHTML = p.variants.map((v, idx) => `
        <button type="button" onclick="selectModalVariant(${idx})" class="p-2.5 rounded-xl border text-left transition-all ${idx === activeModalVariantIdx ? 'border-cobalt-600 bg-cobalt-50/80 ring-1 ring-cobalt-600' : 'border-slate-200 bg-white hover:border-slate-400'}">
            <span class="text-xs font-bold text-obsidian-900 block">${v.label}</span>
            <span class="font-mono text-[11px] text-slate-500">${v.deltaUSD === 0 ? 'Base Price' : '+' + formatPrice(v.deltaUSD)}</span>
        </button>
    `).join('');
}

function selectModalVariant(idx) {
    activeModalVariantIdx = idx;
    renderModalVariants();
    refreshModalPricing();
}

function refreshModalPricing() {
    const p = products.find(item => item.id === activeModalProductId);
    if (!p) return;
    const variant = p.variants[activeModalVariantIdx] || p.variants[0];
    const finalUSD = p.priceUSD + variant.deltaUSD;
    const origUSD = p.origPriceUSD ? p.origPriceUSD + variant.deltaUSD : null;

    document.getElementById('modal-price').textContent = formatPrice(finalUSD);
    const origEl = document.getElementById('modal-orig-price');
    if (origUSD) {
        origEl.textContent = formatPrice(origUSD);
        origEl.classList.remove('hidden');
    } else {
        origEl.classList.add('hidden');
    }
    document.getElementById('modal-curr-pill').textContent = activeCurrency;
    document.getElementById('modal-installment').textContent = `${formatPrice(finalUSD / 12)} / mo`;
}

function closeDetailModal() {
    document.getElementById('detail-modal').classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
    activeModalProductId = null;
}

function addCurrentModalToCart() {
    if (activeModalProductId !== null) {
        addToCart(activeModalProductId, activeModalVariantIdx);
        closeDetailModal();
        openCartDrawer();
    }
}

// --- SHOPPING CART & MULTI-CURRENCY CHECKOUT ---
function openCartDrawer() {
    toggleMobileSidebar(false);
    document.getElementById('cart-backdrop').classList.remove('hidden');
    document.getElementById('cart-drawer').classList.remove('translate-x-full');
    updateCartUI();
}

function closeCartDrawer() {
    document.getElementById('cart-backdrop').classList.add('hidden');
    document.getElementById('cart-drawer').classList.add('translate-x-full');
}

function addToCart(id, variantIndex = 0) {
    const p = products.find(item => item.id === id);
    if (!p) return;
    const key = `${id}::${variantIndex}`;
    const existing = cart.get(key);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.set(key, { id, variantIndex, qty: 1 });
    }
    updateCartUI();
    showToast(`Added ${p.name} to cart (${formatPrice(p.priceUSD + (p.variants[variantIndex]?.deltaUSD || 0))})`);
}

function changeCartItemQty(key, delta) {
    const entry = cart.get(key);
    if (!entry) return;
    entry.qty += delta;
    if (entry.qty <= 0) {
        cart.delete(key);
    }
    updateCartUI();
}

function applyPromoCode() {
    const code = document.getElementById('promo-code-input').value.trim().toUpperCase();
    if (code === 'VOLT10') {
        promoApplied = true;
        updateCartUI();
        showToast('Promo code VOLT10 applied: 10% hardware discount!');
    } else {
        showToast('Invalid promo code. Try VOLT10 for 10% off.');
    }
}

function updateCartUI() {
    let totalCount = 0;
    let subtotalUSD = 0;

    cart.forEach(entry => {
        const p = products.find(item => item.id === entry.id);
        if (p) {
            const unitUSD = p.priceUSD + (p.variants[entry.variantIndex]?.deltaUSD || 0);
            totalCount += entry.qty;
            subtotalUSD += unitUSD * entry.qty;
        }
    });

    const discountUSD = promoApplied ? subtotalUSD * 0.10 : 0;
    const taxableUSD = subtotalUSD - discountUSD;
    const taxUSD = taxableUSD * 0.08;
    const grandTotalUSD = taxableUSD + taxUSD;

    // Update Header & Sidebar Badges
    document.getElementById('header-cart-count').textContent = totalCount;
    document.getElementById('header-cart-total').textContent = formatPrice(grandTotalUSD);
    document.getElementById('nav-cart-badge').textContent = `${totalCount} • ${formatPrice(grandTotalUSD)}`;

    // Render Cart Items
    const container = document.getElementById('cart-items-container');
    if (cart.size === 0) {
        container.innerHTML = `
            <div class="py-12 text-center text-slate-400">
                <i data-lucide="shopping-cart" class="w-10 h-10 mx-auto mb-3 text-slate-300"></i>
                <p class="font-bold text-base text-obsidian-900">Your hardware cart is empty</p>
                <p class="text-xs mt-1">Add smartphones, laptops, printers, or docks to begin.</p>
            </div>
        `;
    } else {
        const rows = [];
        cart.forEach((entry, key) => {
            const p = products.find(item => item.id === entry.id);
            if (!p) return;
            const variant = p.variants[entry.variantIndex] || p.variants[0];
            const unitUSD = p.priceUSD + variant.deltaUSD;

            rows.push(`
                <div class="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-2xl p-3">
                    <img src="${p.image}" alt="${p.name}" onerror="this.src='https://placehold.co/100x100/0f172a/ffffff?text=Tech'" class="w-14 h-14 rounded-xl object-cover bg-white border border-slate-200 shrink-0">
                    <div class="flex-1 min-w-0">
                        <span class="text-[10px] font-mono text-cobalt-600 font-bold block">${p.brand} • ${variant.label}</span>
                        <h4 class="font-bold text-xs text-obsidian-900 truncate">${p.name}</h4>
                        <span class="font-mono text-xs text-slate-500">${formatPrice(unitUSD)} each</span>
                    </div>
                    <div class="flex flex-col items-end gap-1.5">
                        <span class="font-mono font-bold text-xs text-obsidian-900">${formatPrice(unitUSD * entry.qty)}</span>
                        <div class="inline-flex items-center bg-white border border-slate-300 rounded-lg">
                            <button onclick="changeCartItemQty('${key}', -1)" class="px-2 py-0.5 text-slate-700 hover:bg-slate-100 text-xs font-bold">−</button>
                            <span class="px-2 font-mono text-xs font-bold">${entry.qty}</span>
                            <button onclick="changeCartItemQty('${key}', 1)" class="px-2 py-0.5 text-slate-700 hover:bg-slate-100 text-xs font-bold">+</button>
                        </div>
                    </div>
                </div>
            `);
        });
        container.innerHTML = rows.join('');
    }

    // Update Totals Display
    document.getElementById('cart-subtotal').textContent = formatPrice(subtotalUSD);
    const discRow = document.getElementById('cart-discount-row');
    if (discountUSD > 0) {
        discRow.classList.remove('hidden');
        document.getElementById('cart-discount').textContent = `-${formatPrice(discountUSD)}`;
    } else {
        discRow.classList.add('hidden');
    }
    document.getElementById('cart-tax').textContent = formatPrice(taxUSD);
    document.getElementById('cart-grand-total').textContent = formatPrice(grandTotalUSD);

    lucide.createIcons();
}

function processCheckout() {
    if (cart.size === 0) {
        showToast('Add at least one hardware item before checkout.');
        return;
    }

    const invoiceId = 'VG-' + Math.floor(100000 + Math.random() * 900000);
    const c = getCurr();
    let subtotalUSD = 0;
    const lineHtml = [];

    cart.forEach(entry => {
        const p = products.find(item => item.id === entry.id);
        if (!p) return;
        const variant = p.variants[entry.variantIndex] || p.variants[0];
        const unitUSD = p.priceUSD + variant.deltaUSD;
        subtotalUSD += unitUSD * entry.qty;
        lineHtml.push(`<div class="flex justify-between"><span>${entry.qty}x ${p.name} (${variant.label})</span><span>${formatPrice(unitUSD * entry.qty)}</span></div>`);
    });

    const discountUSD = promoApplied ? subtotalUSD * 0.10 : 0;
    const taxUSD = (subtotalUSD - discountUSD) * 0.08;
    const grandTotalUSD = subtotalUSD - discountUSD + taxUSD;

    document.getElementById('receipt-order-id').textContent = `Invoice #${invoiceId} • Currency: ${c.code} (Rate: ${c.rate})`;
    document.getElementById('receipt-body').innerHTML = `
        ${lineHtml.join('')}
        <div class="border-t border-slate-300 pt-2 mt-2 space-y-1">
            <div class="flex justify-between text-slate-500"><span>Subtotal</span><span>${formatPrice(subtotalUSD)}</span></div>
            ${discountUSD > 0 ? `<div class="flex justify-between text-emerald-600"><span>Promo (VOLT10)</span><span>-${formatPrice(discountUSD)}</span></div>` : ''}
            <div class="flex justify-between text-slate-500"><span>VAT / Tax (8%)</span><span>${formatPrice(taxUSD)}</span></div>
            <div class="flex justify-between font-bold text-obsidian-900 text-sm pt-1 border-t border-slate-300"><span>Total Paid (${c.code})</span><span>${formatPrice(grandTotalUSD)}</span></div>
        </div>
    `;

    cart.clear();
    promoApplied = false;
    document.getElementById('promo-code-input').value = '';
    updateCartUI();
    closeCartDrawer();
    document.getElementById('receipt-modal').classList.remove('hidden');
    lucide.createIcons();
}

function closeReceiptModal() {
    document.getElementById('receipt-modal').classList.add('hidden');
}

// --- BULK QUOTE MODAL ---
function openBulkModal() {
    toggleMobileSidebar(false);
    document.getElementById('bulk-currency-display').value = activeCurrency;
    document.getElementById('bulk-modal').classList.remove('hidden');
}

function closeBulkModal() {
    document.getElementById('bulk-modal').classList.add('hidden');
}

function handleBulkQuoteSubmit(e) {
    e.preventDefault();
    closeBulkModal();
    e.target.reset();
    showToast(`B2B Proforma Quote submitted in ${activeCurrency}! Account manager assigned.`);
}

// --- TOAST MESSAGE SYSTEM ---
function showToast(msg) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'pointer-events-auto flex items-center gap-2.5 bg-obsidian-900 text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 text-xs font-medium transition-all duration-300';
    toast.innerHTML = `<i data-lucide="zap" class="w-4 h-4 text-cobalt-400 shrink-0"></i><span>${msg}</span>`;
    container.appendChild(toast);
    lucide.createIcons();

    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => toast.remove(), 300);
    }, 3200);
}
