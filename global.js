// global.js - FUNGSI GLOBAL UNTUK SEMUA HALAMAN

// ========== DATA PRODUK GLOBAL ==========
window.GLOBAL_PRODUCTS = {
    // Produk Best Seller - 5 PRODUK YANG AKAN DITAMPILKAN DI LANDING PAGE
    bestSeller: [
        {
            id: 36,
            name: "Kemeja Flanel",
            price: 109000,
            category: "pria",
            description: "Kemeja Flanel nyaman untuk sehari-hari",
            image: "images/products/pria-05.jpg",
            size: ["M", "L", "XL"],
            color: ["Merah", "Biru"],
            stock: 10,
            bestSeller: true,
            type: "top"
        },
        {
            id: 38,
            name: "Sweater Salur Lucu",
            price: 120000,
            category: "anak",
            description: "Sweater lucu yang nyaman dipadukan dengan musim hujan",
            image: "images/products/atasan-anak-02.jpg",
            size: ["S", "M"],
            color: ["Biru", "Merah"],
            stock: 8,
            bestSeller: true,
            type: "top"
        },
        {
            id: 40,
            name: "Sweater Half Zipper",
            price: 509000,
            category: "wanita",
            description: "Atasan elegan yang cocok dipadukan dengan bawahan apapun",
            image: "images/products/atasan-dewasa-02.jpg",
            size: ["S", "M", "L"],
            color: ["Abu", "Hitam"],
            stock: 12,
            bestSeller: true,
            type: "top"
        },
        {
            id: 6,
            name: "Rajut Cream Crop",
            price: 149000,
            category: "wanita",
            image: "images/products/atasan-dewasa-03.jpg",
            description: "Setelan wanita bahan nyaman",
            size: ["S", "M"],
            color: ["Cream", "Coklat"],
            stock: 9,
            bestSeller: true, // Ditambahkan sebagai best seller
            type: "top"
        },
        {
            id: 24,
            name: "Sepatu Pria",
            price: 899000,
            category: "pria",
            image: "images/products/pria-10.jpg", 
            description: "Sepatu Stylish",
            size: ["40", "42", "44"],
            color: ["Hitam", "Coklat"],
            stock: 7,
            bestSeller: true, // Ditambahkan sebagai best seller
            type: "shoes"
        }
    ],
    
    // Produk Catalog (seluruh produk)
    catalog: [
        {
            id: 36,
            name: "Kemeja Flanel",
            price: 109000,
            category: "pria",
            image: "images/products/pria-05.jpg",
            description: "Kemeja Flanel nyaman untuk sehari-hari",
            size: ["M", "L", "XL"],
            color: ["Merah", "Biru"],
            stock: 10,
            bestSeller: true
        },
        {
            id: 37,
            name: "Jaket Hangat Pink",
            price: 349000,
            category: "anak",
            image: "images/products/atasan-anak.jpg",
            description: "Jaket hangat yang dibalut dengan bahan halus",
            size: ["S", "M"],
            color: ["Pink"],
            stock: 5,
            type: "top"
        },
        {
            id: 38,
            name: "Sweater Salur Lucu",
            price: 120000,
            category: "anak",
            image: "images/products/atasan-anak-02.jpg",
            description: "Sweater lucu yang nyaman dipadukan dengan musim hujan",
            size: ["S", "M"],
            color: ["Biru", "Merah"],
            stock: 8,
            type: "top",
            bestSeller: true
        },
        {
            id: 39,
            name: "Dress Cream Cantik",
            price: 109000,
            category: "anak",
            image: "images/products/atasan-anak-04.jpg",
            description: "Dress cantik dengan bahan halus dan lembut",
            size: ["S", "M"],
            color: ["Cream", "Pink"],
            stock: 7,
            type: "top"
        },
        {
            id: 40,
            name: "Sweater Half Zipper",
            price: 509000,
            category: "wanita",
            image: "images/products/atasan-dewasa-02.jpg",
            description: "Atasan elegan yang cocok dipadukan dengan bawahan apapun",
            size: ["S", "M", "L"],
            color: ["Abu", "Hitam"],
            stock: 12,
            type: "top",
            bestSeller: true
        },
        {
            id: 6,
            name: "Rajut Cream Crop",
            price: 149000,
            category: "wanita",
            image: "images/products/atasan-dewasa-03.jpg",
            description: "Setelan wanita bahan nyaman",
            size: ["S", "M"],
            color: ["Cream", "Coklat"],
            stock: 9,
            type: "top",
            bestSeller: true
        },
        {
            id: 7,
            name: "Salur Crop",
            price: 99000,
            category: "wanita",
            image: "images/products/atasan-dewasa-05.jpg",
            description: "Setelan wanita bahan nyaman",
            size: ["S", "M"],
            color: ["Biru", "Putih"],
            stock: 15,
            type: "top"
        },
        {
            id: 8,
            name: "Denim Crop",
            price: 149000,
            category: "wanita",
            image: "images/products/atasan-dewasa-06.jpg",
            description: "Setelan wanita bahan nyaman",
            size: ["S", "M"],
            color: ["Biru", "Hitam"],
            stock: 11,
            type: "top"
        },
        {
            id: 9,
            name: "Baggy Overalls",
            price: 749000,
            category: "wanita",
            image: "images/products/atasan-dewasa-08.jpg", 
            description: "Setelan wanita bahan nyaman",
            size: ["S", "M"],
            color: ["Biru", "Hitam"],
            stock: 11,
            type: "top"
        },
        {
            id: 10,
            name: "Coat Cream",
            price: 1949000,
            category: "wanita",
            image: "images/products/atasan-wanita.jpg", 
            description: "Setelan wanita bahan nyaman",
            size: ["S", "M"],
            color: ["Cream", "Putih"],
            stock: 3,
            type: "top"
        },
        {
            id: 11,
            name: "Wide Hight Jeans",
            price: 549000,
            category: "wanita",
            image: "images/products/bawahan-dewasa-03.jpg", 
            description: "Setelan wanita bahan nyaman",
            size: ["S", "M"],
            color: ["Biru", "Hitam"],
            stock: 8,
            type: "bottom"
        },
        {
            id: 12,
            name: "Corduroy Skorts",
            price: 170000,
            category: "wanita",
            image: "images/products/bawahan-dewasa-04.jpg",
            description: "Setelan wanita bahan nyaman",
            size: ["S", "M"],
            color: ["Coklat", "Hitam"],
            stock: 6,
            type: "bottom"
        },
        {
            id: 13,
            name: "Newborn Girls Summer",
            price: 449000,
            category: "babys",
            image: "images/products/bayi-01.jpg", 
            description: "Setelan bayi bahan nyaman",
            size: ["6M", "12M"],
            color: ["Pink", "Putih"],
            stock: 7,
            type: "top"
        },
        {
            id: 14,
            name: "Newborn Boys Summer",
            price: 449000,
            category: "babys",
            image: "images/products/bayi-02.jpg",
            description: "Setelan Bayi bahan nyaman",
            size: ["6M", "12M"],
            color: ["Biru", "Putih"],
            stock: 5,
            type: "top"
        },
        {
            id: 15,
            name: "Newborn Girls Winter",
            price: 449000,
            category: "babys",
            image: "images/products/bayi-03.jpg", 
            description: "Setelan bayi bahan nyaman",
            size: ["6M", "12M"],
            color: ["Merah", "Pink"],
            stock: 4,
            type: "top"
        },
        {
            id: 16,
            name: "Newborn Boys Winter",
            price: 449000,
            category: "babys",
            image: "images/products/bayi-04.jpg", 
            description: "Setelan bayi bahan nyaman",
            size: ["6M", "12M"],
            color: ["Biru", "Hijau"],
            stock: 6,
            type: "top"
        },
        {
            id: 17,
            name: "GPU Jaket Boys",
            price: 449000,
            category: "anak",
            image: "images/products/jaket-anak.jpg", 
            description: "Setelan anak bahan nyaman",
            size: ["S", "M"],
            color: ["Biru", "Hitam"],
            stock: 9,
            type: "top"
        },
        {
            id: 18,
            name: "Kaos Salur Pria",
            price: 199000,
            category: "pria",
            image: "images/products/pria-04.jpg", 
            description: "Setelan pria bahan nyaman",
            size: ["M", "L", "XL"],
            color: ["Biru", "Hitam"],
            stock: 15,
            type: "top"
        },
        {
            id: 19,
            name: "Kemeja Lengan Pendek Pria",
            price: 399000,
            category: "pria",
            image: "images/products/pria-03.jpg",
            description: "Setelan pria bahan nyaman",
            size: ["M", "L", "XL"],
            color: ["Putih", "Biru"],
            stock: 12,
            type: "top"
        },
        {
            id: 20,
            name: "Sweater Salur Pria",
            price: 799000,
            category: "pria",
            image: "images/products/pria-06.jpg", 
            description: "Setelan pria bahan nyaman",
            size: ["M", "L", "XL"],
            color: ["Abu", "Hitam"],
            stock: 8,
            type: "top"
        },
        {
            id: 21,
            name: "Celana Panjang Kain Pria",
            price: 399000,
            category: "pria",
            image: "images/products/pria-07.jpg", 
            description: "Setelan pria bahan nyaman",
            size: ["30", "32", "34"],
            color: ["Coklat", "Hitam"],
            stock: 10,
            type: "bottom"
        },
        {
            id: 22,
            name: "Celana Pendek Kain Pria",
            price: 299000,
            category: "pria",
            image: "images/products/pria-08.jpg", 
            description: "Setelan pria bahan nyaman",
            size: ["30", "32", "34"],
            color: ["Coklat", "Krem"],
            stock: 14,
            type: "bottom"
        },
        {
            id: 23,
            name: "Celana Pendek Denim Pria",
            price: 499000,
            category: "pria",
            image: "images/products/pria-09.jpg", 
            description: "Setelan pria bahan nyaman",
            size: ["30", "32", "34"],
            color: ["Biru", "Hitam"],
            stock: 11,
            type: "bottom"
        },
        {
            id: 24,
            name: "Sepatu Pria",
            price: 899000,
            category: "pria",
            image: "images/products/pria-10.jpg", 
            description: "Sepatu Stylish",
            size: ["40", "42", "44"],
            color: ["Hitam", "Coklat"],
            stock: 7,
            type: "shoes",
            bestSeller: true
        },
        {
            id: 25,
            name: "Sepatu Pria Casual",
            price: 1099000,
            category: "pria",
            image: "images/products/pria-11.jpg", 
            description: "Sepatu Stylish",
            size: ["40", "42", "44"],
            color: ["Putih", "Hitam"],
            stock: 5,
            type: "shoes"
        },
        {
            id: 26,
            name: "Flat Shoes",
            price: 399000,
            category: "wanita",
            image: "images/products/sepatu-wanita.jpg",
            description: "Sepatu Stylish",
            size: ["37", "38", "39"],
            color: ["Hitam", "Coklat"],
            stock: 9,
            type: "shoes"
        },
        {
            id: 27,
            name: "TwinTrap Flat Shoes",
            price: 599000,
            category: "wanita",
            image: "images/products/sepatu-wanita-02.jpg",
            description: "Sepatu Stylish",
            size: ["37", "38", "39"],
            color: ["Putih", "Hitam"],
            stock: 6,
            type: "shoes"
        },
        {
            id: 28,
            name: "Baby Pink Shoes",
            price: 299000,
            category: "babys",
            image: "images/products/sepatu-bayi-01.jpg", 
            description: "Sepatu Lucu",
            size: ["18", "20", "22"],
            color: ["Pink", "Putih"],
            stock: 8,
            type: "shoes"
        },
        {
            id: 29,
            name: "Pink high Shoes",
            price: 599000,
            category: "anak",
            image: "images/products/sepatu-anak.jpg", 
            description: "Sepatu Lucu",
            size: ["28", "30", "32"],
            color: ["Pink", "Putih"],
            stock: 7,
            type: "shoes"
        },
        {
            id: 30,
            name: "Boot Shoes",
            price: 399000,
            category: "anak",
            image: "images/products/sepatu-anak-03.jpg", 
            description: "Sepatu Lucu",
            size: ["28", "30", "32"],
            color: ["Coklat", "Hitam"],
            stock: 9,
            type: "shoes"
        },
        {
            id: 31,
            name: "Casual Shoes",
            price: 499000,
            category: "anak",
            image: "images/products/sepatu-anak-05.jpg",
            description: "Sepatu Lucu",
            size: ["28", "30", "32"],
            color: ["Biru", "Putih"],
            stock: 11,
            type: "shoes"
        },
        {
            id: 32,
            name: "Booth Shoes",
            price: 499000,
            category: "anak",
            image: "images/products/sepatu-anak-07.jpg", 
            description: "Sepatu Lucu",
            size: ["28", "30", "32"],
            color: ["Hitam", "Abu"],
            stock: 6,
            type: "shoes"
        },
        {
            id: 33,
            name: "Casual Topi",
            price: 199000,
            category: "anak",
            image: "images/products/topi-anak.jpg", 
            description: "Topi Lucu",
            size: ["One Size"],
            color: ["Biru", "Merah"],
            stock: 15,
            type: "accessory"
        },
        {
            id: 34,
            name: "Sandal",
            price: 99000,
            category: "anak",
            image: "images/products/sandal-anak-02.jpg", 
            description: "Sandal casual Lucu",
            size: ["28", "30", "32"],
            color: ["Biru", "Merah"],
            stock: 20,
            type: "shoes"
        },
        {
            id: 35,
            name: "Sandal",
            price: 99000,
            category: "anak",
            image: "images/products/sandal-anak.jpg",
            description: "Sandal casual",
            size: ["28", "30", "32"],
            color: ["Hitam", "Biru"],
            stock: 18,
            type: "shoes"
        }
    ]
};

// ========== FUNGSI GLOBAL ==========

// 1. UPDATE COUNTER (untuk semua halaman)
function updateAllCounters() {
    try {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        
        // Update cart counter di semua elemen
        document.querySelectorAll('#cart-count, .cart-count').forEach(el => {
            if (el) el.textContent = cart.length;
        });
        
        // Update favorites counter di semua elemen
        document.querySelectorAll('#favorite-count, .favorite-count').forEach(el => {
            if (el) el.textContent = favorites.length;
        });
        
        console.log('🔄 Counters updated - Cart:', cart.length, 'Favorites:', favorites.length);
        
    } catch (error) {
        console.error('❌ Error updating counters:', error);
    }
}

// 2. TAMBAH KE FAVORITES (STANDAR UNTUK SEMUA HALAMAN)
function addToFavoritesGlobal(productId) {
    console.log('❤️ addToFavoritesGlobal called for ID:', productId);
    
    // Cari produk dari semua sumber
    let product = null;
    
    // Cari di bestSeller
    if (window.GLOBAL_PRODUCTS.bestSeller) {
        product = window.GLOBAL_PRODUCTS.bestSeller.find(p => p.id === productId);
    }
    
    // Cari di catalog
    if (!product && window.GLOBAL_PRODUCTS.catalog) {
        product = window.GLOBAL_PRODUCTS.catalog.find(p => p.id === productId);
    }
    
    if (!product) {
        console.error('❌ Product not found:', productId);
        showNotificationGlobal('Produk tidak ditemukan!', 'error');
        return;
    }
    
    console.log('✅ Product found:', product.name);
    
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const existingIndex = favorites.findIndex(item => item.id === productId);
    
    if (existingIndex === -1) {
        // Tambah ke favorites
        const favoriteProduct = {
            id: product.id,
            name: product.name,
            price: product.price,
            category: product.category || 'uncategorized',
            image: product.image || 'https://via.placeholder.com/400x500/eee/666?text=Produk',
            description: product.description || 'Produk berkualitas dari PaduPakai',
            size: product.size || ['M'],
            color: product.color || ['Default'],
            stock: product.stock || 10,
            bestSeller: product.bestSeller || false
        };
        
        favorites.push(favoriteProduct);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        
        console.log('💾 Saved to favorites:', favoriteProduct);
        
        updateAllCounters();
        showNotificationGlobal(`"${product.name}" ditambahkan ke favorit!`, 'success');
        
    } else {
        // Hapus dari favorites
        favorites.splice(existingIndex, 1);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        
        updateAllCounters();
        showNotificationGlobal(`"${product.name}" dihapus dari favorit`, 'info');
    }
}

// 3. TAMBAH KE CART (STANDAR UNTUK SEMUA HALAMAN)
function addToCartGlobal(productId) {
    console.log('🛒 addToCartGlobal called for ID:', productId);
    
    // Cari produk dari semua sumber
    let product = null;
    
    // Cari di bestSeller
    if (window.GLOBAL_PRODUCTS.bestSeller) {
        product = window.GLOBAL_PRODUCTS.bestSeller.find(p => p.id === productId);
    }
    
    // Cari di catalog
    if (!product && window.GLOBAL_PRODUCTS.catalog) {
        product = window.GLOBAL_PRODUCTS.catalog.find(p => p.id === productId);
    }
    
    if (!product) {
        console.error('❌ Product not found for cart:', productId);
        showNotificationGlobal('Produk tidak ditemukan!', 'error');
        return;
    }
    
    console.log('✅ Product found for cart:', product.name);
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
        console.log('➕ Quantity increased for:', product.name);
    } else {
        const cartItem = {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image || 'https://via.placeholder.com/400x500/eee/666?text=Produk',
            quantity: 1,
            selectedSize: product.size ? product.size[0] : 'M',
            selectedColor: product.color ? product.color[0] : 'Default',
            category: product.category || 'uncategorized',
            bestSeller: product.bestSeller || false
        };
        
        cart.push(cartItem);
        console.log('🆕 New item added to cart:', cartItem);
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    console.log('📦 Total items in cart:', cart.length);
    
    updateAllCounters();
    showNotificationGlobal(`"${product.name}" ditambahkan ke keranjang!`, 'success');
}

// 4. BELI SEKARANG (STANDAR)
function buyNowGlobal(productId) {
    console.log('⚡ buyNowGlobal called for ID:', productId);
    
    // Cari produk dari semua sumber
    let product = null;
    
    // Cari di bestSeller
    if (window.GLOBAL_PRODUCTS.bestSeller) {
        product = window.GLOBAL_PRODUCTS.bestSeller.find(p => p.id === productId);
    }
    
    // Cari di catalog
    if (!product && window.GLOBAL_PRODUCTS.catalog) {
        product = window.GLOBAL_PRODUCTS.catalog.find(p => p.id === productId);
    }
    
    if (!product) {
        console.error('❌ Product not found for buy now:', productId);
        showNotificationGlobal('Produk tidak ditemukan!', 'error');
        return;
    }
    
    console.log('✅ Product found for buy now:', product.name);
    
    // BUAT CART BARU KHUSUS UNTUK PRODUK INI SAJA
    const buyNowCart = [{
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image || 'https://via.placeholder.com/400x500/eee/666?text=Produk',
        quantity: 1,
        selectedSize: product.size ? product.size[0] : 'M',
        selectedColor: product.color ? product.color[0] : 'Default',
        category: product.category || 'uncategorized',
        bestSeller: product.bestSeller || false,
        buyNow: true // Flag khusus untuk beli sekarang
    }];
    
    // Simpan ke localStorage khusus untuk beli sekarang
    localStorage.setItem('buynow_cart', JSON.stringify(buyNowCart));
    localStorage.setItem('buynow_mode', 'true');
    
    // Tampilkan notifikasi
    showNotificationGlobal(`"${product.name}" siap dibeli!`, 'success');
    
    // Redirect ke checkout dengan parameter khusus
    setTimeout(() => {
        window.location.href = 'checkout.html?source=buynow';
    }, 800);
}

// 5. KE HALAMAN DETAIL PRODUK
function goToProductDetail(productId) {
    console.log('🔗 Going to product detail ID:', productId);
    window.location.href = `product-detail.html?id=${productId}`;
}

// 6. NOTIFICATION GLOBAL
function showNotificationGlobal(message, type = 'success') {
    // Hapus notifikasi lama
    const oldNotifications = document.querySelectorAll('.custom-notification');
    oldNotifications.forEach(notif => notif.remove());
    
    // Buat notifikasi baru
    const notification = document.createElement('div');
    notification.className = 'custom-notification';
    
    const colors = {
        success: '#2ecc71',
        error: '#e74c3c',
        info: '#3498db'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        background: ${colors[type]};
        color: white;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        display: flex;
        align-items: center;
        gap: 10px;
    `;
    
    let icon = 'info-circle';
    if (type === 'success') icon = 'check-circle';
    if (type === 'error') icon = 'exclamation-circle';
    
    notification.innerHTML = `
        <i class="fas fa-${icon}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Hapus setelah 3 detik
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// 7. FUNGSI UNTUK MENDAPATKAN 5 PRODUK BEST SELLER (UNTUK LANDING PAGE)
function getBestSellerProducts() {
    console.log('🔥 Getting best seller products...');
    
    // Langsung kembalikan 5 produk dari bestSeller array
    if (window.GLOBAL_PRODUCTS && window.GLOBAL_PRODUCTS.bestSeller) {
        const bestSellers = window.GLOBAL_PRODUCTS.bestSeller;
        console.log(`✅ Found ${bestSellers.length} best seller products`);
        
        // Pastikan hanya mengambil maksimal 5 produk
        return bestSellers.slice(0, 5);
    }
    
    console.warn('⚠️ No best seller products found, using catalog as fallback');
    
    // Fallback: ambil 5 produk pertama dari catalog
    if (window.GLOBAL_PRODUCTS && window.GLOBAL_PRODUCTS.catalog) {
        return window.GLOBAL_PRODUCTS.catalog.slice(0, 5);
    }
    
    // Jika tidak ada data sama sekali
    console.error('❌ No product data available!');
    return [];
}

// 8. FUNGSI UNTUK MENCARI PRODUK BERDASARKAN ID
function findProductById(productId) {
    console.log('🔍 Searching for product ID:', productId);
    
    // Cari di bestSeller terlebih dahulu
    if (window.GLOBAL_PRODUCTS && window.GLOBAL_PRODUCTS.bestSeller) {
        const product = window.GLOBAL_PRODUCTS.bestSeller.find(p => p.id === productId);
        if (product) {
            console.log('✅ Found in bestSeller:', product.name);
            return product;
        }
    }
    
    // Cari di catalog
    if (window.GLOBAL_PRODUCTS && window.GLOBAL_PRODUCTS.catalog) {
        const product = window.GLOBAL_PRODUCTS.catalog.find(p => p.id === productId);
        if (product) {
            console.log('✅ Found in catalog:', product.name);
            return product;
        }
    }
    
    // Jika tidak ditemukan, return produk default
    console.warn('⚠️ Product not found, using default for ID:', productId);
    return {
        id: productId,
        name: `Produk ${productId}`,
        price: 100000,
        category: "uncategorized",
        description: "Produk berkualitas dari PaduPakai",
        image: "https://via.placeholder.com/600x800/eee/666?text=Produk",
        size: ["M"],
        color: ["Default"],
        stock: 10,
        bestSeller: false
    };
}

// 9. TAMBAH CSS UNTUK NOTIFICATION & GLOBAL STYLES
function addGlobalStyles() {
    if (!document.querySelector('#global-styles')) {
        const style = document.createElement('style');
        style.id = 'global-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
            
            /* Fix untuk gambar error */
            .product-img {
                background-color: #f8f9fa;
                object-fit: cover;
            }
            
            /* Cursor pointer untuk semua card produk */
            .product-card, .product-fullscreen {
                cursor: pointer;
            }
            
            /* Hover effect */
            .product-card:hover {
                transform: translateY(-5px);
                transition: transform 0.3s;
            }
        `;
        document.head.appendChild(style);
    }
}

// 10. INISIALISASI GLOBAL
function initGlobal() {
    console.log('🚀 Global functions initialized');
    
    // Validasi data dulu
    if (!window.GLOBAL_PRODUCTS) {
        console.error('❌ GLOBAL_PRODUCTS is not defined!');
        // Buat data default
        window.GLOBAL_PRODUCTS = {
            bestSeller: [],
            catalog: []
        };
    }
    
    // Pastikan ada bestSeller array
    if (!window.GLOBAL_PRODUCTS.bestSeller) {
        window.GLOBAL_PRODUCTS.bestSeller = [];
    }
    
    // Pastikan ada catalog array
    if (!window.GLOBAL_PRODUCTS.catalog) {
        window.GLOBAL_PRODUCTS.catalog = [];
    }
    
    console.log(`📊 Product data loaded:`);
    console.log(`   - Best Seller: ${window.GLOBAL_PRODUCTS.bestSeller.length} products`);
    console.log(`   - Catalog: ${window.GLOBAL_PRODUCTS.catalog.length} products`);
    
    addGlobalStyles();
    updateAllCounters();
	// Signal bahwa data sudah siap
    setTimeout(signalGlobalReady, 300);
}

// Jalankan saat halaman dimuat
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGlobal);
} else {
    initGlobal();
}
// ========== FUNGSI CHECKOUT HELPER ==========

// Generate order code
function generateOrderCode() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
    return `PP-${year}${month}${day}-${random}`;
}

// Generate invoice number
function generateInvoiceNumber() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
    return `INV/${year}${month}${day}/${random}`;
}

// Save order function
function saveOrder(orderData) {
    try {
        // Ensure order has required fields
        if (!orderData.orderCode) orderData.orderCode = generateOrderCode();
        if (!orderData.invoiceNumber) orderData.invoiceNumber = generateInvoiceNumber();
        if (!orderData.status) orderData.status = 'pending_payment';
        if (!orderData.statusText) orderData.statusText = 'Menunggu Pembayaran';
        if (!orderData.createdAt) orderData.createdAt = new Date().toISOString();
        
        // Save to localStorage
        localStorage.setItem('lastOrder', JSON.stringify(orderData));
        
        const allOrders = JSON.parse(localStorage.getItem('allOrders')) || [];
        allOrders.push(orderData);
        localStorage.setItem('allOrders', JSON.stringify(allOrders));
        
        console.log('✅ Order saved:', orderData.orderCode);
        return true;
        
    } catch (error) {
        console.error('❌ Error saving order:', error);
        return false;
    }
}

// Expose functions to window
window.generateOrderCode = generateOrderCode;
window.generateInvoiceNumber = generateInvoiceNumber;
window.saveOrder = saveOrder;
// 11. SIGNAL KE HALAMAN LAIN BAHWA DATA SUDAH SIAP
function signalGlobalReady() {
    console.log('📢 Signaling GLOBAL_PRODUCTS ready');
    const event = new Event('GLOBAL_PRODUCTS_READY');
    window.dispatchEvent(event);}
	
	// Tambahkan fungsi ini di akhir file global.js:

// ========== FUNGSI TRACKING ==========

// Update order status
function updateOrderStatus(orderCode, status, note) {
    try {
        const allOrders = JSON.parse(localStorage.getItem('allOrders')) || [];
        const orderIndex = allOrders.findIndex(o => o.orderCode === orderCode);
        
        if (orderIndex !== -1) {
            allOrders[orderIndex].status = status;
            allOrders[orderIndex].statusUpdated = new Date().toISOString();
            allOrders[orderIndex].statusNote = note;
            
            // Add to timeline
            if (!allOrders[orderIndex].timeline) {
                allOrders[orderIndex].timeline = [];
            }
            
            const statusMap = {
                'pending': 'Pesanan Dibuat',
                'paid': 'Pembayaran Dikonfirmasi',
                'processing': 'Sedang Diproses',
                'shipped': 'Dalam Pengiriman',
                'delivered': 'Pesanan Diterima'
            };
            
            allOrders[orderIndex].timeline.push({
                status: status,
                title: statusMap[status] || 'Status Diperbarui',
                date: new Date().toLocaleDateString('id-ID'),
                description: note || 'Status pesanan diperbarui',
                completed: true
            });
            
            localStorage.setItem('allOrders', JSON.stringify(allOrders));
            console.log(`✅ Order ${orderCode} status updated to: ${status}`);
            return true;
        }
        return false;
    } catch (error) {
        console.error('Error updating order status:', error);
        return false;
    }
}

// Get order by code
function getOrderByCode(orderCode) {
    try {
        const allOrders = JSON.parse(localStorage.getItem('allOrders')) || [];
        return allOrders.find(o => o.orderCode === orderCode);
    } catch (error) {
        console.error('Error getting order:', error);
        return null;
    }
}

// ========== FUNGSI CHAT ==========

// Initialize chat
function initializeChat() {
    if (!localStorage.getItem('chatConversations')) {
        const defaultConvo = {
            id: 'admin_chat',
            contactId: 'admin_padu',
            contactName: 'Admin PaduPakai',
            contactAvatar: 'A',
            lastMessage: 'Halo! Ada yang bisa saya bantu?',
            lastTime: new Date().toISOString(),
            unread: 0,
            isPinned: true
        };
        
        localStorage.setItem('chatConversations', JSON.stringify([defaultConvo]));
    }
}

// Add chat message
function addChatMessage(chatId, sender, content) {
    try {
        const messages = JSON.parse(localStorage.getItem(`chat_messages_${chatId}`)) || [];
        const newMessage = {
            id: Date.now().toString(),
            sender: sender,
            content: content,
            timestamp: new Date().toISOString(),
            type: 'text'
        };
        
        messages.push(newMessage);
        localStorage.setItem(`chat_messages_${chatId}`, JSON.stringify(messages));
        
        // Update conversation
        const conversations = JSON.parse(localStorage.getItem('chatConversations')) || [];
        const convoIndex = conversations.findIndex(c => c.id === chatId);
        
        if (convoIndex !== -1) {
            conversations[convoIndex].lastMessage = content;
            conversations[convoIndex].lastTime = new Date().toISOString();
            
            if (sender !== 'user') {
                conversations[convoIndex].unread = (conversations[convoIndex].unread || 0) + 1;
            }
            
            localStorage.setItem('chatConversations', JSON.stringify(conversations));
        }
        
        return true;
    } catch (error) {
        console.error('Error adding chat message:', error);
        return false;
    }
}

// ========== FUNGSI INVOICE ==========

// Generate invoice number
function generateInvoiceNumber() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    
    return `INV-${year}${month}${day}-${random}`;
}

// Save invoice
function saveInvoice(orderCode, invoiceData) {
    try {
        const invoices = JSON.parse(localStorage.getItem('invoices')) || {};
        invoices[orderCode] = {
            ...invoiceData,
            generatedAt: new Date().toISOString(),
            invoiceNumber: generateInvoiceNumber()
        };
        
        localStorage.setItem('invoices', JSON.stringify(invoices));
        return invoices[orderCode];
    } catch (error) {
        console.error('Error saving invoice:', error);
        return null;
    }
}

// Get invoice
function getInvoice(orderCode) {
    try {
        const invoices = JSON.parse(localStorage.getItem('invoices')) || {};
        return invoices[orderCode] || null;
    } catch (error) {
        console.error('Error getting invoice:', error);
        return null;
    }
}

// ========== FUNGSI NOTIFIKASI GLOBAL ==========

// Show notification
function showNotificationGlobal(message, type = 'info') {
    // Check if notification container exists
    let notificationContainer = document.getElementById('global-notification-container');
    
    if (!notificationContainer) {
        notificationContainer = document.createElement('div');
        notificationContainer.id = 'global-notification-container';
        notificationContainer.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            display: flex;
            flex-direction: column;
            gap: 10px;
        `;
        document.body.appendChild(notificationContainer);
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'global-notification';
    
    // Set colors based on type
    const colors = {
        'success': '#2ecc71',
        'error': '#e74c3c',
        'info': '#3498db',
        'warning': '#f39c12'
    };
    
    const icons = {
        'success': 'fa-check-circle',
        'error': 'fa-exclamation-circle',
        'info': 'fa-info-circle',
        'warning': 'fa-exclamation-triangle'
    };
    
    notification.style.cssText = `
        background: ${colors[type] || colors.info};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        display: flex;
        align-items: center;
        gap: 12px;
        animation: slideInRight 0.3s ease;
        max-width: 350px;
    `;
    
    notification.innerHTML = `
        <i class="fas ${icons[type] || icons.info}" style="font-size: 1.2rem;"></i>
        <div style="flex: 1;">${message}</div>
        <button onclick="this.parentElement.remove()" style="background: none; border: none; color: white; cursor: pointer; font-size: 1.2rem;">
            &times;
        </button>
    `;
    
    // Add to container
    notificationContainer.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
    
    // Add animation styles if not exists
    if (!document.getElementById('global-notification-styles')) {
        const style = document.createElement('style');
        style.id = 'global-notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
}

// ========== INISIALISASI GLOBAL ==========

// Initialize all features
function initializeGlobalFeatures() {
    // Initialize chat
    initializeChat();
    
    // Check for new notifications
    checkNotifications();
    
    console.log('✅ Global features initialized');
}

// Check notifications
function checkNotifications() {
    // Check for unread chat messages
    try {
        const conversations = JSON.parse(localStorage.getItem('chatConversations')) || [];
        const unreadCount = conversations.reduce((sum, conv) => sum + (conv.unread || 0), 0);
        
        if (unreadCount > 0) {
            document.getElementById('chat-count').textContent = unreadCount;
        }
    } catch (error) {
        console.error('Error checking notifications:', error);
    }
}

// Update all counters
function updateAllCounters() {
    // Cart counter
    try {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        document.getElementById('cart-count').textContent = cart.length;
    } catch (error) {
        console.error('Error updating cart counter:', error);
    }
    
    // Favorites counter
    try {
        const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        document.getElementById('favorite-count').textContent = favorites.length;
    } catch (error) {
        console.error('Error updating favorites counter:', error);
    }
    
    // Check notifications
    checkNotifications();
}
// ========== FUNGSI MANAJEMEN ORDER ==========

// Simpan pesanan baru
function saveOrder(orderData) {
    try {
        // Generate order code jika belum ada
        if (!orderData.orderCode) {
            orderData.orderCode = generateOrderCode();
        }
        
        // Set status default
        orderData.status = 'pending_payment';
        orderData.statusText = 'Menunggu Pembayaran';
        orderData.createdAt = new Date().toISOString();
        orderData.invoiceNumber = generateInvoiceNumber();
        
        // Simpan order
        const allOrders = JSON.parse(localStorage.getItem('allOrders')) || [];
        allOrders.push(orderData);
        localStorage.setItem('allOrders', JSON.stringify(allOrders));
        
        // Simpan juga sebagai lastOrder untuk konfirmasi
        localStorage.setItem('lastOrder', JSON.stringify(orderData));
        
        console.log('✅ Order saved:', orderData.orderCode);
        return orderData;
        
    } catch (error) {
        console.error('Error saving order:', error);
        return null;
    }
}

// Generate order code
function generateOrderCode() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
    return `PP-${year}${month}${day}-${random}`;
}

// Generate invoice number
function generateInvoiceNumber() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = String(Math.floor(Math.random() * 1000)).padStart(3, '0');
    return `INV/${year}${month}${day}/${random}`;
}

// Update order status
function updateOrderStatus(orderCode, newStatus, notes = '') {
    try {
        const allOrders = JSON.parse(localStorage.getItem('allOrders')) || [];
        const orderIndex = allOrders.findIndex(o => o.orderCode === orderCode);
        
        if (orderIndex === -1) {
            console.error('Order not found:', orderCode);
            return false;
        }
        
        // Update status
        allOrders[orderIndex].status = newStatus;
        allOrders[orderIndex].statusUpdated = new Date().toISOString();
        
        // Set status text
        const statusMap = {
            'pending_payment': 'Menunggu Pembayaran',
            'payment_received': 'Pembayaran Diterima',
            'processing': 'Diproses',
            'shipped': 'Dikirim',
            'delivered': 'Sampai',
            'cancelled': 'Dibatalkan'
        };
        allOrders[orderIndex].statusText = statusMap[newStatus] || newStatus;
        
        // Add notes if provided
        if (notes) {
            allOrders[orderIndex].statusNotes = notes;
        }
        
        // Save back
        localStorage.setItem('allOrders', JSON.stringify(allOrders));
        
        console.log(`✅ Order ${orderCode} status updated to: ${newStatus}`);
        return true;
        
    } catch (error) {
        console.error('Error updating order status:', error);
        return false;
    }
}

// Get order by code
function getOrderByCode(orderCode) {
    try {
        const allOrders = JSON.parse(localStorage.getItem('allOrders')) || [];
        return allOrders.find(o => o.orderCode === orderCode);
    } catch (error) {
        console.error('Error getting order:', error);
        return null;
    }
}

// Get user's orders
function getUserOrders() {
    try {
        const allOrders = JSON.parse(localStorage.getItem('allOrders')) || [];
        // Return sorted by date (newest first)
        return allOrders.sort((a, b) => 
            new Date(b.createdAt) - new Date(a.createdAt)
        );
    } catch (error) {
        console.error('Error getting user orders:', error);
        return [];
    }
}

// Confirm payment (simulated)
function confirmPayment(orderCode, paymentMethod = 'bank_transfer') {
    try {
        const order = getOrderByCode(orderCode);
        if (!order) {
            console.error('Order not found:', orderCode);
            return false;
        }
        
        // Update order status
        updateOrderStatus(orderCode, 'payment_received', 
            `Pembayaran via ${paymentMethod} dikonfirmasi`);
        
        // Create invoice
        const invoice = {
            invoiceNumber: order.invoiceNumber || generateInvoiceNumber(),
            orderCode: order.orderCode,
            customer: order.customer,
            items: order.items,
            subtotal: order.subtotal || 0,
            shippingCost: order.shippingCost || 0,
            total: order.total || 0,
            paymentMethod: paymentMethod,
            paidAt: new Date().toISOString(),
            status: 'paid'
        };
        
        // Save invoice
        const invoices = JSON.parse(localStorage.getItem('invoices')) || {};
        invoices[orderCode] = invoice;
        localStorage.setItem('invoices', JSON.stringify(invoices));
        
        console.log('✅ Payment confirmed for order:', orderCode);
        return invoice;
        
    } catch (error) {
        console.error('Error confirming payment:', error);
        return null;
    }
}
// Di global.js, tambahkan fungsi untuk menghapus pesanan dummy
function removeDummyOrders() {
    try {
        const dummyOrderCodes = ['PP-20241225-001', 'PP-20241220-002', 'PP-20241215-003'];
        let allOrders = JSON.parse(localStorage.getItem('allOrders')) || [];
        
        // Filter out dummy orders
        const realOrders = allOrders.filter(order => {
            const isDummy = dummyOrderCodes.includes(order.orderCode);
            if (isDummy) {
                console.log('🗑️ Removing dummy order:', order.orderCode);
            }
            return !isDummy;
        });
        
        // Save back if changed
        if (realOrders.length !== allOrders.length) {
            localStorage.setItem('allOrders', JSON.stringify(realOrders));
            console.log('✅ Removed dummy orders. Real orders:', realOrders.length);
        }
        
        return realOrders;
    } catch (error) {
        console.error('Error removing dummy orders:', error);
        return [];
    }
}

// Panggil fungsi ini saat global.js diinisialisasi
function initGlobal() {
    console.log('🚀 Global functions initialized');
    
    // Hapus pesanan dummy
    removeDummyOrders();
    
    // ... kode lainnya yang sudah ada ...
}
// Run initialization when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Global.js loaded');
    updateAllCounters();
    initializeGlobalFeatures();
    
    // Expose functions to window
    window.showNotificationGlobal = showNotificationGlobal;
    window.updateAllCounters = updateAllCounters;
    window.initializeGlobalFeatures = initializeGlobalFeatures;
});

