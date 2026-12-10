/* =========================================================
   LUXE SOUVENIR — PREMIUM E-COMMERCE JAVASCRIPT
   ========================================================= */

// 1. 30 TA PREMIUM MAHSULOTLAR BAZASI (HAQIQIY SIFATLI RASMLAR BILAN)
const productsData = [
    {
        id: 1,
        name: "Rishton Oltin Naqshli Qirollik Lagani",
        category: "Milliy suvenirlar",
        price: 480000,
        oldPrice: 600000,
        discount: "-20%",
        rating: 5.0,
        reviews: 142,
        popular: true,
        material: "Tabiiy loy, 24K oltin suvi",
        origin: "Rishton, Farg'ona",
        image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=700&q=85",
        description: "Mohir Rishton kulollari tomonidan qo'lda chizilgan va haqiqiy oltin suvi yuritilgan eksklyuziv sopol lagan. Devorga osish uchun maxsus ilgagi mavjud."
    },
    {
        id: 2,
        name: "Buxoro Mis O‘ymakorlik Ko‘zasi (Oftoba)",
        category: "Qo‘l mehnati buyumlari",
        price: 890000,
        oldPrice: 1100000,
        discount: "-19%",
        rating: 4.9,
        reviews: 98,
        popular: true,
        material: "Sof mis, kandakorlik",
        origin: "Buxoro",
        image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=700&q=85",
        description: "Qadimiy Buxoro kandakorlik maktabi an'analari asosida sof misdan zarb qilingan hashamatli ko'za. Interyer uchun bebaho ko'rk."
    },
    {
        id: 3,
        name: "Yong‘oq Yog‘ochidan Eksklyuziv Shaxmat To‘plami",
        category: "Yog‘och buyumlar",
        price: 1450000,
        oldPrice: 1800000,
        discount: "-19%",
        rating: 5.0,
        reviews: 84,
        popular: true,
        material: "Qora yong'oq yog'ochi, baxmal",
        origin: "Toshkent",
        image: "https://images.unsplash.com/photo-1586165368502-1bad197a6461?auto=format&fit=crop&w=700&q=85",
        description: "Qo'lda o'yilgan figuralar va sadaf qadalgan yong'oq yog'ochli shaxmat taxtasi. Rahbarlar va yaqinlar uchun oliy darajadagi sovg'a."
    },
    {
        id: 4,
        name: "Registon Ansambli 3D Bronza Haykalchasi",
        category: "Haykalchalar",
        price: 720000,
        oldPrice: 850000,
        discount: "-15%",
        rating: 4.9,
        reviews: 115,
        popular: true,
        material: "Quyma bronza, marmar taglik",
        origin: "Samarqand",
        image: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?auto=format&fit=crop&w=700&q=85",
        description: "Samarqandning yuragi — Registon maydonining o'ta aniqlikda ishlangan bronza maketi. Tabiiy qora marmar taglikka o'rnatilgan."
    },
    {
        id: 5,
        name: "VIP Sharqona Choy Dasturxoni Sovg‘a To‘plami",
        category: "Sovg‘a to‘plamlari",
        price: 1250000,
        oldPrice: 1500000,
        discount: "-17%",
        rating: 5.0,
        reviews: 76,
        popular: true,
        material: "Chinni, baxmal quti",
        origin: "Toshkent",
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=700&q=85",
        description: "Oltin hoshiyali choynak, 6 ta piyola va naqshinkor patnisdan iborat hashamatli sovg'a to'plami. Maxsus charmli qutida taqdim etiladi."
    },
    {
        id: 6,
        name: "Samarqand Ipak Gilamchasi (Miniatyura)",
        category: "Premium sovg‘alar",
        price: 2100000,
        oldPrice: 2500000,
        discount: "-16%",
        rating: 5.0,
        reviews: 63,
        popular: true,
        material: "100% tabiiy ipak",
        origin: "Samarqand",
        image: "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=700&q=85",
        description: "Tabiiy o'simlik bo'yoqlari bilan bo'yalgan sof ipak tolalaridan to'qilgan miniatyura gilam. Har bir tuguni qo'lda bog'langan."
    },
    {
        id: 7,
        name: "Oltin Suvi Yuritilgan Qalam va Vizitnitsa",
        category: "Premium sovg‘alar",
        price: 640000,
        oldPrice: 780000,
        discount: "-18%",
        rating: 4.8,
        reviews: 91,
        popular: true,
        material: "Po'lat, 18K oltin qoplama",
        origin: "Toshkent",
        image: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=700&q=85",
        description: "Milliy islimiy naqshlar bilan bezatilgan biznes-klass avtoruchka va tashrif qog'ozlari g'ilofi."
    },
    {
        id: 8,
        name: "Xiva Ichan-Qal’a Keramika Magnitlar To‘plami",
        category: "Magnitlar",
        price: 135000,
        oldPrice: 170000,
        discount: "-21%",
        rating: 4.8,
        reviews: 210,
        popular: true,
        material: "Sopol, qo'l bo'yog'i",
        origin: "Xiva",
        image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=700&q=85",
        description: "Xiva me'moriy obidalari tasvirlangan 4 donalik qo'l mehnati keramika magnitlari. Sovg'abop qutichada."
    },
    {
        id: 9,
        name: "Marg‘ilon Atlas Bezakli Zargarlik Qutichasi",
        category: "Esdalik sovg‘alari",
        price: 390000,
        oldPrice: 460000,
        discount: "-15%",
        rating: 4.9,
        reviews: 129,
        popular: true,
        material: "Yog'och, tabiiy xon-atlas",
        origin: "Marg'ilon",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85",
        description: "Ayollar va qizlar uchun ajoyib sovg'a: ichki qismi yumshoq baxmal bilan qoplangan, usti esa tabiiy Marg'ilon atlasi bilan bezatilgan quticha."
    },
    {
        id: 10,
        name: "Chust Pichoq — Kumush Naqshli Eksklyuziv",
        category: "Milliy suvenirlar",
        price: 780000,
        oldPrice: 920000,
        discount: "-15%",
        rating: 5.0,
        reviews: 167,
        popular: true,
        material: "Zanglamas po'lat, sadaf, kumush",
        origin: "Chust, Namangan",
        image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?auto=format&fit=crop&w=700&q=85",
        description: "Chust pichoqchilik maktabining eng sara namunasi. Dastasi sadaf va kumush bilan bezatilgan, maxsus charm qini mavjud."
    },
    {
        id: 11,
        name: "Buxoro Zardo‘zi Suzana Panno",
        category: "Qo‘l mehnati buyumlari",
        price: 1150000,
        oldPrice: 1350000,
        discount: "-15%",
        rating: 4.9,
        reviews: 54,
        popular: false,
        material: "Baxmal, zar ip",
        origin: "Buxoro",
        image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=700&q=85",
        description: "Oltin rangli zar iplar bilan tikilgan noyob zardo'zi devor pannosi. Uy va ofisga sharqona hashamat bag'ishlaydi."
    },
    {
        id: 12,
        name: "Karvon — Bronza Tuyalar Haykalchasi",
        category: "Haykalchalar",
        price: 540000,
        oldPrice: 650000,
        discount: "-17%",
        rating: 4.8,
        reviews: 73,
        popular: false,
        material: "Bronza, tabiiy tosh",
        origin: "Buxoro",
        image: "https://images.unsplash.com/photo-1567225557594-88d73e55f2cb?auto=format&fit=crop&w=700&q=85",
        description: "Buyuk Ipak Yo'li ramzi bo'lgan tuyalar karvoni kompozitsiyasi. Ish stoli va javonlar uchun ajoyib suvenir."
    },
    {
        id: 13,
        name: "Yog‘och O‘ymakorlik Lavh (Kitob Tagligi)",
        category: "Yog‘och buyumlar",
        price: 420000,
        oldPrice: 500000,
        discount: "-16%",
        rating: 4.9,
        reviews: 108,
        popular: false,
        material: "Chinor yog'ochi",
        origin: "Qo'qon",
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&q=85",
        description: "Yaxlit chinor yog'ochidan hech qanday mixsiz o'yib yasalgan an'anaviy lavh. Qo'qon yog'och o'ymakorligi namunasi."
    },
    {
        id: 14,
        name: "Samarqand Moviy Gumbazli Choynak To‘plami",
        category: "Milliy suvenirlar",
        price: 510000,
        oldPrice: 620000,
        discount: "-18%",
        rating: 4.8,
        reviews: 88,
        popular: false,
        material: "Sifatli chinni",
        origin: "Samarqand",
        image: "https://images.unsplash.com/photo-1563822249366-3efb23b8e0c9?auto=format&fit=crop&w=700&q=85",
        description: "Feruza va oltin naqshlar uyg'unligidagi chinni choynak va 4 ta piyola. Issiqlikni uzoq saqlaydi."
    },
    {
        id: 15,
        name: "O‘zbekiston Ramzlari 3D Metall Magnit",
        category: "Magnitlar",
        price: 95000,
        oldPrice: 120000,
        discount: "-21%",
        rating: 4.7,
        reviews: 195,
        popular: false,
        material: "Qotishma metall, emal",
        origin: "Toshkent",
        image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=700&q=85",
        description: "Oltin rangli relyefga ega og'ir va sifatli metall magnit. Sayyohlar va mehmonlar uchun ixcham esdalik."
    },
    {
        id: 16,
        name: "Korporativ VIP Sovg‘a Qutisi (Kofe & Mis Turka)",
        category: "Sovg‘a to‘plamlari",
        price: 960000,
        oldPrice: 1150000,
        discount: "-17%",
        rating: 4.9,
        reviews: 64,
        popular: false,
        material: "Mis, yog'och quti",
        origin: "Toshkent",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=700&q=85",
        description: "Qo'lda zarb qilingan mis turka, 2 ta mis finjon va saralangan arabika qahvasi jamlangan premium to'plam."
    },
    {
        id: 17,
        name: "Sharqona Chiroq — Mozaika Shisha Shamdon",
        category: "Esdalik sovg‘alari",
        price: 340000,
        oldPrice: 410000,
        discount: "-17%",
        rating: 4.8,
        reviews: 112,
        popular: false,
        material: "Rangli shisha, latun",
        origin: "Buxoro",
        image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=700&q=85",
        description: "Kechki payt xonaga sehrli sharqona yog'du taratuvchi mozaik shishali chiroq-shamdon."
    },
    {
        id: 18,
        name: "G‘ijduvon Kulolchilik Naqshinkor Ko‘zasi",
        category: "Qo‘l mehnati buyumlari",
        price: 460000,
        oldPrice: 550000,
        discount: "-16%",
        rating: 4.9,
        reviews: 79,
        popular: false,
        material: "Tabiiy sopol, sir",
        origin: "G'ijduvon",
        image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=700&q=85",
        description: "G'ijduvon kulolchilik maktabiga xos issiq jigarrang va zaytun ranglaridagi qo'l mehnati vaza."
    },
    {
        id: 19,
        name: "Amir Temur Haykalchasi (Bronza & Oltin)",
        category: "Haykalchalar",
        price: 1180000,
        oldPrice: 1400000,
        discount: "-16%",
        rating: 5.0,
        reviews: 95,
        popular: false,
        material: "Bronza, marmar",
        origin: "Toshkent",
        image: "https://images.unsplash.com/photo-1554188248-986adbb73be4?auto=format&fit=crop&w=700&q=85",
        description: "Sohibqiron Amir Temur haykalining yuqori aniqlikda ishlangan kolleksion nusxasi. Kabinet uchun muhtasham bezak."
    },
    {
        id: 20,
        name: "O‘ymakor Yog‘och Nard (Backgammon) Lux",
        category: "Yog‘och buyumlar",
        price: 1320000,
        oldPrice: 1600000,
        discount: "-18%",
        rating: 4.9,
        reviews: 71,
        popular: false,
        material: "Yong'oq yog'ochi, latun",
        origin: "Qo'qon",
        image: "https://images.unsplash.com/photo-1611195974226-a6a9be9dd763?auto=format&fit=crop&w=700&q=85",
        description: "Ichki va tashqi tomoni chuqur o'ymakorlik naqshlari bilan bezatilgan katta o'lchamli premium nard."
    },
    {
        id: 21,
        name: "Toshkent Teleminorasi Kristall Suveniri",
        category: "Esdalik sovg‘alari",
        price: 290000,
        oldPrice: 350000,
        discount: "-17%",
        rating: 4.7,
        reviews: 82,
        popular: false,
        material: "Optik billur (K9)",
        origin: "Toshkent",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=700&q=85",
        description: "Lazer texnologiyasi yordamida billur ichiga tushirilgan Toshkent teleminorasi va LED yoritgichli taglik."
    },
    {
        id: 22,
        name: "Milliy Do‘ppi — Chust va Iroqi To‘plami",
        category: "Milliy suvenirlar",
        price: 310000,
        oldPrice: 380000,
        discount: "-18%",
        rating: 4.9,
        reviews: 134,
        popular: false,
        material: "Baxmal, ipak ip",
        origin: "Chust / Shahrisabz",
        image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=700&q=85",
        description: "Qo'lda tikilgan asl Chust do'ppisi va rang-barang Shahrisabz iroqi do'ppisidan iborat sovg'abop juftlik."
    },
    {
        id: 23,
        name: "Kandakorlik Mis Patnis (Katta O‘lcham)",
        category: "Qo‘l mehnati buyumlari",
        price: 840000,
        oldPrice: 990000,
        discount: "-15%",
        rating: 4.9,
        reviews: 67,
        popular: false,
        material: "Sof mis, qo'l zarbi",
        origin: "Buxoro",
        image: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?auto=format&fit=crop&w=700&q=85",
        description: "Diametri 45 sm bo'lgan, har bir millimetriga qo'lda naqsh o'yilgan og'ir mis patnis."
    },
    {
        id: 24,
        name: "Samarqand Noni — Dekorativ Magnit",
        category: "Magnitlar",
        price: 85000,
        oldPrice: 100000,
        discount: "-15%",
        rating: 4.8,
        reviews: 240,
        popular: false,
        material: "Polimer gil, qo'l ishi",
        origin: "Samarqand",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=85",
        description: "Mashhur Samarqand nonining o'ta tabiiy va quvnoq ko'rinishdagi miniatyura magniti."
    },
    {
        id: 25,
        name: "Oltin Qoplamali Stoldagi Soat — Registon",
        category: "Premium sovg‘alar",
        price: 1580000,
        oldPrice: 1900000,
        discount: "-17%",
        rating: 5.0,
        reviews: 49,
        popular: false,
        material: "Latun, oltin qoplama, kvarts",
        origin: "Toshkent",
        image: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=700&q=85",
        description: "Ish kabineti uchun mo'ljallangan, milliy bezaklar bilan uyg'unlashgan hashamatli stol soati."
    },
    {
        id: 26,
        name: "Milliy Shirinliklar va Choy VIP To‘plami",
        category: "Sovg‘a to‘plamlari",
        price: 590000,
        oldPrice: 700000,
        discount: "-16%",
        rating: 4.9,
        reviews: 118,
        popular: false,
        material: "Yog'och quti, tabiiy mahsulotlar",
        origin: "Samarqand",
        image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=85",
        description: "Samarqand holvasi, bodomli novvot, ko'k choy va oltin qoshiqcha jamlangan mehmondo'stlik to'plami."
    },
    {
        id: 27,
        name: "Qo‘qon Aravasi — Yog‘och Model Suvenir",
        category: "Yog‘och buyumlar",
        price: 490000,
        oldPrice: 580000,
        discount: "-16%",
        rating: 4.8,
        reviews: 61,
        popular: false,
        material: "Yong'oq va tut yog'ochi",
        origin: "Qo'qon",
        image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=700&q=85",
        description: "Tarixiy Qo'qon aravasining harakatlanuvchi g'ildiraklarga ega nozik qo'l mehnati modeli."
    },
    {
        id: 28,
        name: "Xumo Qushi — Baxt va Omad Haykalchasi",
        category: "Haykalchalar",
        price: 820000,
        oldPrice: 980000,
        discount: "-16%",
        rating: 5.0,
        reviews: 87,
        popular: false,
        material: "Bronza, oltin rang patina",
        origin: "Toshkent",
        image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=700&q=85",
        description: "Baxt va davlat ramzi bo'lgan afsonaviy Xumo qushining nafis ishlangan haykalchasi."
    },
    {
        id: 29,
        name: "Ipak Ro‘mol — Buxoro Naqshlari (100% Silk)",
        category: "Esdalik sovg‘alari",
        price: 670000,
        oldPrice: 800000,
        discount: "-16%",
        rating: 4.9,
        reviews: 103,
        popular: false,
        material: "100% sof ipak",
        origin: "Marg'ilon",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85",
        description: "Qo'lda gullar bosilgan sof ipak sharf-ro'mol. Maxsus brendlangan sovg'a konvertida taqdim etiladi."
    },
    {
        id: 30,
        name: "Buxoro Minorai Kalon Yog‘och Magnit",
        category: "Magnitlar",
        price: 90000,
        oldPrice: 115000,
        discount: "-22%",
        rating: 4.8,
        reviews: 174,
        popular: false,
        material: "Yong'oq yog'ochi, lazer o'yma",
        origin: "Buxoro",
        image: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?auto=format&fit=crop&w=700&q=85",
        description: "Tabiiy yong'oq yog'ochidan ko'p qatlamli qilib ishlangan Minorai Kalon magniti."
    }
];

// 2. HOLAT (STATE) VA LOCALSTORAGE
let cart = JSON.parse(localStorage.getItem('luxe_souvenir_cart')) || [];
let currentCategory = 'all';
let currentSearch = '';
let currentSort = 'default';
let carouselIndex = 0;
let testimonialIndex = 0;

// 3. YORDAMCHI FUNKSIYALAR
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="ri-checkbox-circle-fill"></i><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 350);
    }, 3000);
}

// 4. PREMIUM CAROUSEL (ENG MASHHUR 10 TA SUVENIR)
function renderCarousel() {
    const track = document.getElementById('carousel-track');
    const popularProducts = productsData.filter(p => p.popular).slice(0, 10);

    track.innerHTML = popularProducts.map((product, idx) => `
        <div class="carousel-item" onclick="openProductModal(${product.id})">
            <div class="carousel-img-box">
                <span class="top-rank-badge">TOP #${idx + 1}</span>
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="carousel-info">
                <span class="product-category">${product.category}</span>
                <h4>${product.name}</h4>
                <div class="carousel-price-row">
                    <span class="carousel-price">${formatPrice(product.price)}</span>
                    <button class="icon-btn" style="width:36px;height:36px;" onclick="event.stopPropagation(); addToCart(${product.id})" title="Savatga qo'shish">
                        <i class="ri-shopping-bag-3-line"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function moveCarousel(direction) {
    const track = document.getElementById('carousel-track');
    const items = track.children;
    if (!items.length) return;

    const visibleCount = window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 4;
    const maxIndex = items.length - visibleCount;

    carouselIndex += direction;
    if (carouselIndex < 0) carouselIndex = maxIndex;
    if (carouselIndex > maxIndex) carouselIndex = 0;

    const itemWidth = items[0].offsetWidth + 24;
    track.style.transform = `translateX(-${carouselIndex * itemWidth}px)`;
}

// Avtomatik aylanuvchi carousel
let autoCarousel = setInterval(() => moveCarousel(1), 4500);

document.getElementById('carousel-prev').addEventListener('click', () => {
    moveCarousel(-1);
    resetAutoCarousel();
});

document.getElementById('carousel-next').addEventListener('click', () => {
    moveCarousel(1);
    resetAutoCarousel();
});

function resetAutoCarousel() {
    clearInterval(autoCarousel);
    autoCarousel = setInterval(() => moveCarousel(1), 4500);
}

// 5. MAHSULOTLAR KATALOGI RENDER & FILTER
function renderProducts() {
    const grid = document.getElementById('products-grid');
    const countText = document.getElementById('products-count-text');
    const resetBtn = document.getElementById('reset-filters');

    let filtered = productsData.filter(product => {
        const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
        const matchesSearch = product.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
                              product.category.toLowerCase().includes(currentSearch.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (currentSort === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    countText.textContent = `Jami ${filtered.length} ta mahsulot ko‘rsatilmoqda`;
    resetBtn.style.display = (currentCategory !== 'all' || currentSearch !== '' || currentSort !== 'default') ? 'inline-block' : 'none';

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-muted);">
                <i class="ri-search-eye-line" style="font-size: 3rem; color: var(--gold-primary);"></i>
                <h3 style="margin: 12px 0; color: #fff;">Hech qanday suvenir topilmadi</h3>
                <p>Boshqa kalit so'z bilan qidirib ko'ring yoki filtrlarni tozalang.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(product => `
        <div class="product-card">
            <div class="product-img-wrapper">
                <span class="discount-badge">${product.discount}</span>
                <button class="quick-view-icon" onclick="openProductModal(${product.id})" title="Tezkor ko'rish">
                    <i class="ri-eye-line"></i>
                </button>
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-body">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    <i class="ri-star-fill"></i>
                    <i class="ri-star-fill"></i>
                    <i class="ri-star-fill"></i>
                    <i class="ri-star-fill"></i>
                    <i class="ri-star-fill"></i>
                    <span>${product.rating.toFixed(1)} (${product.reviews})</span>
                </div>
                <div class="product-price-box">
                    <span class="current-price">${formatPrice(product.price)}</span>
                    <span class="old-price">${formatPrice(product.oldPrice)}</span>
                </div>
                <div class="product-actions">
                    <button class="add-cart-btn" onclick="addToCart(${product.id})">
                        <i class="ri-shopping-bag-3-line"></i> Savatga
                    </button>
                    <button class="detail-btn" onclick="openProductModal(${product.id})">
                        Batafsil
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Kategoriyalar kartochkalari bosilganda
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        currentCategory = card.dataset.category;
        document.getElementById('category-select').value = currentCategory;
        renderProducts();
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
});

// Footer havolalaridan filterlash
window.filterFromFooter = function(category) {
    currentCategory = category;
    document.getElementById('category-select').value = category;
    document.querySelectorAll('.category-card').forEach(c => {
        c.classList.toggle('active', c.dataset.category === category);
    });
    renderProducts();
};

// Select va Qidiruv hodisalari
document.getElementById('category-select').addEventListener('change', (e) => {
    currentCategory = e.target.value;
    document.querySelectorAll('.category-card').forEach(c => {
        c.classList.toggle('active', c.dataset.category === currentCategory);
    });
    renderProducts();
});

document.getElementById('sort-select').addEventListener('change', (e) => {
    currentSort = e.target.value;
    renderProducts();
});

document.getElementById('catalog-search').addEventListener('input', (e) => {
    currentSearch = e.target.value;
    document.getElementById('global-search-input').value = currentSearch;
    renderProducts();
});

document.getElementById('global-search-input').addEventListener('input', (e) => {
    currentSearch = e.target.value;
    document.getElementById('catalog-search').value = currentSearch;
    renderProducts();
});

document.getElementById('reset-filters').addEventListener('click', () => {
    currentCategory = 'all';
    currentSearch = '';
    currentSort = 'default';
    document.getElementById('category-select').value = 'all';
    document.getElementById('sort-select').value = 'default';
    document.getElementById('catalog-search').value = '';
    document.getElementById('global-search-input').value = '';
    document.querySelectorAll('.category-card').forEach(c => {
        c.classList.toggle('active', c.dataset.category === 'all');
    });
    renderProducts();
});

// 6. SAVATCHA (CART) TIZIMI VA LOCALSTORAGE
function saveCart() {
    localStorage.setItem('luxe_souvenir_cart', JSON.stringify(cart));
    updateCartUI();
}

window.addToCart = function(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    showToast(`"${product.name}" savatchaga qo‘shildi`);
};

window.updateQuantity = function(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }
    saveCart();
};

window.removeFromCart = function(productId) {
    cart = cart.filter(i => i.id !== productId);
    saveCart();
    showToast("Mahsulot savatchadan o‘chirildi");
};

function updateCartUI() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCountBadge = document.getElementById('cart-count');
    const drawerCartCount = document.getElementById('drawer-cart-count');
    const totalPriceEl = document.getElementById('cart-total-price');
    const checkoutTotalEl = document.getElementById('checkout-modal-total');
    const cartFooter = document.getElementById('cart-footer');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartCountBadge.textContent = totalItems;
    drawerCartCount.textContent = `(${totalItems})`;
    totalPriceEl.textContent = formatPrice(totalPrice);
    checkoutTotalEl.textContent = formatPrice(totalPrice);

    if (cart.length === 0) {
        cartFooter.style.display = 'none';
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="ri-shopping-bag-3-line"></i>
                <h4>Savatchangiz bo‘sh</h4>
                <p>Premium suvenirlar kolleksiyasidan o‘zingizga yoqqanini tanlang.</p>
            </div>
        `;
        return;
    }

    cartFooter.style.display = 'block';
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h5>${item.name}</h5>
                <div class="cart-item-price">${formatPrice(item.price)}</div>
                <div class="cart-qty-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item-btn" onclick="removeFromCart(${item.id})" title="O'chirish">
                <i class="ri-delete-bin-6-line"></i>
            </button>
        </div>
    `).join('');
}

// 7. MODAL OYNALAR (BATAFSIL KO'RISH & CHECKOUT)
window.openProductModal = function(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const modalBody = document.getElementById('modal-body');
    modalBody.innerHTML = `
        <div class="modal-product-grid">
            <img src="${product.image}" alt="${product.name}">
            <div class="modal-product-info">
                <span class="section-tag">${product.category}</span>
                <h2>${product.name}</h2>
                <div class="product-rating">
                    <i class="ri-star-fill"></i><i class="ri-star-fill"></i><i class="ri-star-fill"></i><i class="ri-star-fill"></i><i class="ri-star-fill"></i>
                    <span>${product.rating.toFixed(1)} (${product.reviews} ta sharh)</span>
                </div>
                <p class="modal-desc">${product.description}</p>
                <div class="modal-specs">
                    <div><span style="color:var(--text-muted)">Material:</span><br><strong>${product.material}</strong></div>
                    <div><span style="color:var(--text-muted)">Ishlab chiqarilgan:</span><br><strong>${product.origin}</strong></div>
                </div>
                <div class="product-price-box">
                    <span class="current-price" style="font-size:1.5rem;color:var(--gold-primary)">${formatPrice(product.price)}</span>
                    <span class="old-price">${formatPrice(product.oldPrice)}</span>
                </div>
                <button class="btn btn-primary btn-full" onclick="addToCart(${product.id}); closeProductModal();">
                    <i class="ri-shopping-bag-3-line"></i> Savatchaga qo‘shish
                </button>
            </div>
        </div>
    `;
    document.getElementById('product-modal').classList.add('active');
};

function closeProductModal() {
    document.getElementById('product-modal').classList.remove('active');
}

document.getElementById('modal-close').addEventListener('click', closeProductModal);
document.getElementById('product-modal').addEventListener('click', (e) => {
    if (e.target.id === 'product-modal') closeProductModal();
});

// Savatcha Drawer ochish/yopish
const cartDrawer = document.getElementById('cart-drawer');
const cartBackdrop = document.getElementById('cart-backdrop');

function openCart() {
    cartDrawer.classList.add('active');
    cartBackdrop.classList.add('active');
}

function closeCart() {
    cartDrawer.classList.remove('active');
    cartBackdrop.classList.remove('active');
}

document.getElementById('cart-toggle').addEventListener('click', openCart);
document.getElementById('cart-close').addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', closeCart);

// Checkout modal
const checkoutModal = document.getElementById('checkout-modal');
document.getElementById('checkout-btn').addEventListener('click', () => {
    closeCart();
    checkoutModal.classList.add('active');
});

document.getElementById('checkout-close').addEventListener('click', () => {
    checkoutModal.classList.remove('active');
});

document.getElementById('order-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('customer-name').value;
    checkoutModal.classList.remove('active');
    cart = [];
    saveCart();
    e.target.reset();
    showToast(`Rahmat, ${name}! Buyurtmangiz qabul qilindi.`);
});

// 8. MIJOZLAR FIKRI CAROUSEL
const dots = document.querySelectorAll('.dot');
const testimonialsTrack = document.getElementById('testimonials-track');

function setTestimonial(index) {
    testimonialIndex = index;
    testimonialsTrack.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
}

dots.forEach(dot => {
    dot.addEventListener('click', () => setTestimonial(Number(dot.dataset.index)));
});

setInterval(() => {
    setTestimonial((testimonialIndex + 1) % dots.length);
}, 5000);

// 9. HEADER, QIDIRUV, MOBIL MENYU VA SCROLL ANIMATSIYALAR
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    header.classList.toggle('scrolled', window.scrollY > 50);
});

// Qidiruv paneli
const searchOverlay = document.getElementById('search-overlay');
document.getElementById('search-toggle').addEventListener('click', () => {
    searchOverlay.classList.toggle('active');
    if (searchOverlay.classList.contains('active')) {
        document.getElementById('global-search-input').focus();
    }
});

document.getElementById('search-close').addEventListener('click', () => {
    searchOverlay.classList.remove('active');
});

// Mobil menyu
const navMenu = document.getElementById('nav-menu');
document.getElementById('nav-toggle').addEventListener('click', () => navMenu.classList.add('active'));
document.getElementById('nav-close').addEventListener('click', () => navMenu.classList.remove('active'));
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('active'));
});

// Intersection Observer (Scroll animatsiyalar)
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
    revealObserver.observe(el);
});

// 10. DASTLABKI ISHGA TUSHIRISH
document.addEventListener('DOMContentLoaded', () => {
    renderCarousel();
    renderProducts();
    updateCartUI();
});