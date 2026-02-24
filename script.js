// ==========================================
// DATA PRODUK - UBAH SESUAI PRODUK ANDA
// ==========================================
const products = [
    {
        id: 1,
        name: "Kostum Spiderman Premium",
        category: "superhero",
        price: 150000,
        description: "Kostum Spiderman berkualitas tinggi dengan bahan spandex yang nyaman dan elastis. Cocok untuk cosplay, pesta Halloween, atau acara tematik. Tersedia ukuran S, M, L, XL.",
        images: [
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
            "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=600",
            "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600"
        ]
    },
    {
        id: 2,
        name: "Kostum Frozen Elsa",
        category: "disney",
        price: 200000,
        description: "Gaun Elsa Frozen yang indah dengan efek sparkle dan kristal. Bahan berkualitas premium terasa ringan dan nyaman. Include aksesoris crown dan gloves.",
        images: [
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600",
            "https://images.unsplash.com/photo-1529139574466-a302c27e3844?w=600",
            "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600"
        ]
    },
    {
        id: 3,
        name: "Kostum tradisional Jawa",
        category: "traditional",
        price: 175000,
        description: "Kostum tradisional Jawa lengkap dengan blangkon dan properti tradisional. Cocok untuk acara budaya, pertunjukan seni, atau pemotretan.",
        images: [
            "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600",
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600",
            "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600"
        ]
    },
    {
        id: 4,
        name: "Kostum Zombie Halloween",
        category: "halloween",
        price: 125000,
        description: "Kostum zombie seram dengan efek luka dan darah palsu. Bahan nyaman dipakai sepanjang malam. Include makeup kit sederhana.",
        images: [
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600",
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
            "https://images.unsplash.com/photo-1463453091185-61582044d556?w=600"
        ]
    },
    {
        id: 5,
        name: "Kostum Batman Dark Knight",
        category: "superhero",
        price: 185000,
        description: "Kostum Batman dengan desain Dark Knight yang gagah. Include cape, belt, dan mask. Bahan berkualitas tinggi tahan lama.",
        images: [
            "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600",
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
            "https://images.unsplash.com/photo-1463453091185-61582044d556?w=600"
        ]
    },
    {
        id: 6,
        name: "Kostum Princess Disney",
        category: "disney",
        price: 225000,
        description: "Gaun princess Disney dengan desain elegan dan mewah. Tersedia berbagai karakter: Cinderella, Belle, Ariel, dan lainnya.",
        images: [
            "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600",
            "https://images.unsplash.com/photo-1529139574466-a302c27e3844?w=600",
            "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600"
        ]
    }
];

// ==========================================
// KONFIGURASI
// ==========================================
let currentSlide = 0;
let currentProduct = null;

// GANTI NOMOR WHATSAPP ANDA (format: 628xxxxxxxxxx)
const WHATSAPP_NUMBER = "6281234567890";

// ==========================================
// FUNGSI UTAMA
// ==========================================

// Load produk ke halaman
function loadProducts(filter = 'all') {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);

    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<p style="text-align:center; grid-column:1/-1; color:#666;">Tidak ada produk dalam kategori ini.</p>';
        return;
    }

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.onclick = () => openModal(product);

        card.innerHTML = `
            <div class="product-image-container">
                <img src="${product.images[0]}" alt="${product.name}" class="product-image">
                <span class="product-badge">${product.category}</span>
            </div>
            <div class="product-details">
                <span class="product-category-tag">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">
                    Rp ${formatRupiah(product.price)}
                    <span>/ hari</span>
                </div>
                <button class="btn-view">Lihat Detail</button>
            </div>
        `;

        productsGrid.appendChild(card);
    });
}

// Format angka ke Rupiah
function formatRupiah(angka) {
    return angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Filter produk berdasarkan kategori
function filterProducts(category) {
    loadProducts(category);
    
    // Update active state pada kategori
    document.querySelectorAll('.category-card').forEach(card => {
        card.style.borderColor = 'transparent';
        card.style.transform = 'none';
    });
    
    event.currentTarget.style.borderColor = '#e74c3c';
    event.currentTarget.style.transform = 'translateY(-5px)';
}

// ==========================================
// MODAL & SLIDER
// ==========================================

// Buka modal produk
function openModal(product) {
    currentProduct = product;
    currentSlide = 0;

    const modal = document.getElementById('productModal');
    const sliderContainer = document.getElementById('sliderContainer');
    const sliderDots = document.getElementById('sliderDots');

    // Set informasi produk
    document.getElementById('modalCategory').textContent = product.category;
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalPrice').textContent = `Rp ${formatRupiah(product.price)} / hari`;
    document.getElementById('modalDescription').textContent = product.description;

    // Set gambar slider
    sliderContainer.innerHTML = product.images.map((img, index) => `
        <div class="slide">
            <img src="${img}" alt="${product.name} ${index + 1}">
        </div>
    `).join('');

    // Set dots
    sliderDots.innerHTML = product.images.map((_, index) => `
        <span class="dot ${index === 0 ? 'active' : ''}" onclick="goToSlide(${index})"></span>
    `).join('');

    // Reset quantity
    document.getElementById('quantity').value = 1;

    // Tampilkan modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Tutup modal
function closeModal() {
    document.getElementById('productModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Ganti slide
function changeSlide(direction) {
    const slides = document.querySelectorAll('.slide');
    currentSlide += direction;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    updateSlider();
}

// Pergi ke slide tertentu
function goToSlide(index) {
    currentSlide = index;
    updateSlider();
}

// Update tampilan slider
function updateSlider() {
    const sliderContainer = document.getElementById('sliderContainer');
    const dots = document.querySelectorAll('.dot');

    sliderContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

// ==========================================
// QUANTITY SELECTOR
// ==========================================

function changeQty(change) {
    const qtyInput = document.getElementById('quantity');
    let currentQty = parseInt(qtyInput.value);
    let newQty = currentQty + change;

    if (newQty >= 1 && newQty <= 10) {
        qtyInput.value = newQty;
    }
}

// ==========================================
// WHATSAPP BOOKING
// ==========================================

function bookViaWhatsApp() {
    if (!currentProduct) return;

    const qty = document.getElementById('quantity').value;
    const totalPrice = currentProduct.price * qty;

    // Format pesan
    const message = `Halo Kak, saya mau booking kostum berikut:

📦 *Produk:* ${currentProduct.name}
📊 *Jumlah:* ${qty} pcs
💰 *Harga:* Rp ${formatRupiah(currentProduct.price)}/hari
💵 *Total:* Rp ${formatRupiah(totalPrice)}

Mohon konfirmasi ketersediaan ya kak. Terima kasih! 🙏`;

    // Encode pesan untuk URL
    const encodedMessage = encodeURIComponent(message);

    // Buat URL WhatsApp
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    // Buka WhatsApp di tab baru
    window.open(whatsappURL, '_blank');
}

// ==========================================
// EVENT LISTENERS
// ==========================================

// Tutup modal saat klik tombol close
document.querySelector('.close-modal').addEventListener('click', closeModal);

// Tutup modal saat klik di luar modal content
window.addEventListener('click', (e) => {
    const modal = document.getElementById('productModal');
    if (e.target === modal) {
        closeModal();
    }
});

// Tutup modal dengan tombol Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// ==========================================
// NAVIGATION SCROLL
// ==========================================

// Smooth scroll untuk link navigasi
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ==========================================
// INITIALIZATION
// ==========================================

// Load produk saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
});