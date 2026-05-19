"use client";

import React, { useState, useEffect } from "react";

// Data produk statis berbahasa Indonesia
const PRODUCTS = [
  {
    id: 1,
    name: "Astra Batik Modern Outer",
    category: "Outerwear",
    price: "Rp 289.000",
    rawPrice: 289000,
    imageUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=800",
    description: "Outer batik buatan tangan dengan potongan kontemporer modern, menggunakan katun premium yang lembut dan motif lokal yang menawan. Sangat cocok untuk gaya formal maupun semi-kasual.",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: 2,
    name: "Kala Linen Casual Shirt",
    category: "Kemeja",
    price: "Rp 199.000",
    rawPrice: 199000,
    imageUrl: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800",
    description: "Kemeja linen organik yang sejuk dan bersirkulasi udara baik, dirancang untuk kenyamanan aktivitas sehari-hari. Dilengkapi kerah model camp collar minimalis dan kancing tempurung kelapa.",
    sizes: ["M", "L", "XL"],
  },
  {
    id: 3,
    name: "Sienna Woven Tote Bag",
    category: "Aksesori",
    price: "Rp 149.000",
    rawPrice: 149000,
    imageUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800",
    description: "Tas anyaman estetik yang dibuat langsung oleh perajin perempuan lokal menggunakan serat rumput laut alami. Dilapisi kain katun organik di bagian dalam dan dilengkapi saku fungsional.",
    sizes: ["Semua Ukuran"],
  },
  {
    id: 4,
    name: "Senja Earthy Wrap Dress",
    category: "Gaun",
    price: "Rp 349.000",
    rawPrice: 349000,
    imageUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800",
    description: "Gaun model wrap anggun yang dibuat dari campuran linen-viscose ramah lingkungan. Menampilkan siluet yang memperindah bentuk tubuh, lengan lonceng, dan tali pengikat yang dapat disesuaikan.",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: 5,
    name: "Mentari Classic Culottes",
    category: "Celana",
    price: "Rp 229.000",
    rawPrice: 229000,
    imageUrl: "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?auto=format&fit=crop&q=80&w=800",
    description: "Celana kulot berpinggang tinggi dengan warna pasir alami yang hangat. Dilengkapi karet elastis di bagian pinggang belakang untuk fleksibilitas dan saku samping yang dalam.",
    sizes: ["S", "M", "L"],
  },
  {
    id: 6,
    name: "Rana Tenun Accent Vest",
    category: "Outerwear",
    price: "Rp 259.000",
    rawPrice: 259000,
    imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800",
    description: "Rompi layering unik dengan aksen tenun ikat tradisional buatan tangan pada bagian saku dan kerah. Struktur pakaian yang rapi namun tetap nyaman untuk cuaca tropis.",
    sizes: ["M", "L", "XL"],
  }
];

const CATEGORIES = ["Semua", "Outerwear", "Kemeja", "Gaun", "Celana", "Aksesori"];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [toast, setToast] = useState({ show: false, message: "" });

  // Mengatur styling navbar saat scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Memicu notifikasi toast otomatis menghilang
  const triggerToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => {
      setToast({ show: false, message: "" });
    }, 3000);
  };

  // Filter produk berdasarkan kategori
  const filteredProducts = activeCategory === "Semua" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  // Membuka modal detail produk
  const openQuickView = (product) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes[0]);
  };

  // Membuat tautan pesanan WhatsApp dalam Bahasa Indonesia
  const getWhatsAppLink = (product, size) => {
    const phone = "6281234567890"; // Nomor WhatsApp dummy UMKM
    const message = `Halo NusaThread, saya tertarik untuk memesan produk berikut:\n\n` +
                    `- Nama Produk: ${product.name}\n` +
                    `- Kategori: ${product.category}\n` +
                    `- Ukuran: ${size}\n` +
                    `- Harga: ${product.price}\n\n` +
                    `Mohon info ketersediaan barang dan langkah pembayaran selanjutnya. Terima kasih!`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  };

  const handleWhatsAppRedirect = (product, size) => {
    triggerToast("Membuka chat WhatsApp...");
    setTimeout(() => {
      window.open(getWhatsAppLink(product, size), "_blank");
    }, 800);
  };

  return (
    <div className="relative min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-brand-200 selection:text-brand-900 overflow-x-hidden">
      
      {/* Toast Notification */}
      {toast.show && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center bg-stone-900 text-stone-100 py-3 px-6 rounded-lg shadow-xl border border-stone-880 animate-fade-in max-w-sm">
          <svg className="w-5 h-5 text-brand-300 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-sm font-medium">{toast.message}</span>
        </div>
      )}

      {/* Navigasi / Header */}
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? "bg-white/80 backdrop-blur-md border-b border-stone-200/50 py-4 shadow-sm" 
          : "bg-transparent py-6"
      }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <span className="font-display text-2xl font-bold tracking-tight text-stone-900 transition-colors group-hover:text-brand-600">
              NUSA<span className="text-brand-500 font-light">THREAD</span>
            </span>
          </a>

          {/* Menu Desktop */}
          <nav className="hidden md:flex items-center space-x-10 text-sm font-medium tracking-wide uppercase">
            <a href="#home" className="text-stone-600 hover:text-stone-900 transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-brand-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left">Beranda</a>
            <a href="#about" className="text-stone-600 hover:text-stone-900 transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-brand-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left">Tentang Kami</a>
            <a href="#catalog" className="text-stone-600 hover:text-stone-900 transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-brand-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left">Katalog</a>
            <a href="#ordering" className="text-stone-600 hover:text-stone-900 transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-brand-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left">Cara Order</a>
            <a href="#contact" className="text-stone-600 hover:text-stone-900 transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-brand-500 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left">Kontak</a>
          </nav>

          {/* CTA Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="#catalog" 
              className="bg-brand-900 text-brand-50 py-2.5 px-6 text-xs font-semibold uppercase tracking-wider hover:bg-brand-850 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Lihat Koleksi
            </a>
          </div>

          {/* Tombol Menu Mobile */}
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 text-stone-700 hover:text-stone-950 focus:outline-none"
            aria-label="Buka Menu Navigasi"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Panel Menu Mobile */}
      <div className={`fixed inset-0 z-50 bg-stone-955/40 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
        mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}>
        <div className={`fixed top-0 right-0 bottom-0 w-4/5 max-w-sm bg-white p-6 shadow-2xl transition-transform duration-300 ease-out transform ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}>
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-stone-100">
            <span className="font-display text-xl font-bold text-stone-900">
              NUSA<span className="text-brand-500 font-light">THREAD</span>
            </span>
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-stone-505 hover:text-stone-900 focus:outline-none"
              aria-label="Tutup Menu Navigasi"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <nav className="flex flex-col space-y-6 text-base font-medium tracking-wide">
            <a 
              href="#home" 
              onClick={() => setMobileMenuOpen(false)} 
              className="text-stone-850 hover:text-brand-650 transition-colors py-1 block"
            >
              Beranda
            </a>
            <a 
              href="#about" 
              onClick={() => setMobileMenuOpen(false)} 
              className="text-stone-850 hover:text-brand-650 transition-colors py-1 block"
            >
              Tentang Kami
            </a>
            <a 
              href="#catalog" 
              onClick={() => setMobileMenuOpen(false)} 
              className="text-stone-850 hover:text-brand-650 transition-colors py-1 block"
            >
              Katalog Produk
            </a>
            <a 
              href="#ordering" 
              onClick={() => setMobileMenuOpen(false)} 
              className="text-stone-850 hover:text-brand-650 transition-colors py-1 block"
            >
              Cara Order
            </a>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)} 
              className="text-stone-850 hover:text-brand-650 transition-colors py-1 block"
            >
              Kontak
            </a>
          </nav>
          
          <div className="mt-12">
            <a 
              href="#catalog" 
              onClick={() => setMobileMenuOpen(false)} 
              className="w-full text-center block bg-brand-900 text-brand-50 text-sm font-semibold uppercase tracking-wider py-3.5 hover:bg-brand-850 transition-colors"
            >
              Belanja Sekarang
            </a>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 md:py-40 bg-gradient-to-b from-brand-100/50 to-stone-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Konten Teks Hero */}
            <div className="lg:col-span-7 flex flex-col justify-center text-left max-w-xl md:max-w-2xl lg:max-w-none">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest text-brand-600 uppercase mb-4 animate-fade-in">
                <span className="w-1.5 h-1.5 bg-brand-500 rounded-full"></span>
                Dibuat Secara Etis / Gaya Klasik Kontemporer
              </span>
              
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-stone-900 tracking-tight leading-[1.1] mb-6 animate-fade-in delay-100">
                Tingkatkan Gaya <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-700 via-brand-500 to-stone-800">Harian Anda</span>
              </h1>
              
              <p className="text-base sm:text-lg text-stone-600 font-light leading-relaxed mb-8 animate-fade-in delay-200">
                Temukan perpaduan harmonis antara warisan budaya tradisional dan desain modern minimalis. Kami memproduksi pakaian slow-fashion ramah lingkungan dengan keahlian perajin lokal terbaik. Nyaman dipakai, dirancang untuk tampil beda.
              </p>
              
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 animate-fade-in delay-300">
                <a 
                  href="#catalog" 
                  className="bg-brand-900 text-brand-50 text-sm font-bold uppercase tracking-wider px-8 py-4 text-center hover:bg-brand-850 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  Jelajahi Koleksi
                </a>
                <a 
                  href="#about" 
                  className="border border-stone-300 text-stone-850 text-sm font-bold uppercase tracking-wider px-8 py-4 text-center hover:bg-stone-100 hover:text-stone-900 transition-colors"
                >
                  Pelajari Kisah Kami
                </a>
              </div>
            </div>
            
            {/* Visual Hero */}
            <div className="lg:col-span-5 relative mt-6 lg:mt-0 animate-fade-in delay-200">
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-200 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
              <div className="absolute -bottom-10 -right-6 w-36 h-36 bg-stone-300/40 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
              
              <div className="relative border-4 border-white shadow-2xl overflow-hidden aspect-[4/5] max-w-md mx-auto">
                <img 
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1200" 
                  alt="Tampilan koleksi pakaian linen modern dan ramah lingkungan" 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                
                {/* Kartu Melayang */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 shadow-lg border-l-4 border-brand-500">
                  <p className="text-xs text-brand-600 font-semibold uppercase tracking-wider mb-1">Warisan Kerajinan Lokal</p>
                  <p className="text-stone-900 text-sm font-semibold">100% Katun Tenun & Linen Organik</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Bar Statistik */}
      <section className="bg-white border-y border-stone-200 py-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
            <div>
              <p className="font-display text-3xl font-extrabold text-brand-900 mb-1">100%</p>
              <p className="text-xs uppercase tracking-wider font-semibold text-stone-500">Karya Perajin Lokal</p>
            </div>
            <div>
              <p className="font-display text-3xl font-extrabold text-brand-900 mb-1">Sustainable</p>
              <p className="text-xs uppercase tracking-wider font-semibold text-stone-500">Bahan Ramah Lingkungan</p>
            </div>
            <div>
              <p className="font-display text-3xl font-extrabold text-brand-900 mb-1">5000+</p>
              <p className="text-xs uppercase tracking-wider font-semibold text-stone-500">Pelanggan Puas</p>
            </div>
            <div>
              <p className="font-display text-3xl font-extrabold text-brand-900 mb-1">Premium</p>
              <p className="text-xs uppercase tracking-wider font-semibold text-stone-500">Fesyen Lambat Terjangkau</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tentang Kami Section */}
      <section id="about" className="py-20 md:py-28 bg-brand-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Kolase Gambar Cerita */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-none overflow-hidden shadow-md aspect-[3/4]">
                    <img 
                      src="https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?auto=format&fit=crop&q=80&w=400" 
                      alt="Detail serat kain perajin" 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="rounded-none overflow-hidden shadow-md aspect-[1/1]">
                    <img 
                      src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=400" 
                      alt="Aksen alami tenun" 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="rounded-none overflow-hidden shadow-md aspect-[1/1]">
                    <img 
                      src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400" 
                      alt="Estetika studio menjahit" 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="rounded-none overflow-hidden shadow-md aspect-[3/4]">
                    <img 
                      src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=400" 
                      alt="Proses menjahit slow fashion" 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Teks Deskripsi Tentang Kami */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <span className="text-xs font-semibold tracking-widest text-brand-600 uppercase mb-3 block">Warisan Budaya Kita</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 mb-6 leading-tight">
                Slow Fashion,<br />Dibuat Sepenuh Jiwa.
              </h2>
              
              <div className="space-y-5 text-stone-600 font-light leading-relaxed">
                <p>
                  Di <strong className="font-semibold text-stone-850">NusaThread</strong>, kami believe pakaian harus memiliki makna. Lahir sebagai UMKM fesyen lokal, misi kami adalah mendefinisikan ulang pakaian harian dengan memadukan identitas budaya Indonesia dengan siluet modern yang minimalis dan fleksibel.
                </p>
                <p>
                  Setiap produk dalam katalog kami dibuat melalui proses yang penuh perhatian. Kami berkolaborasi langsung dengan komunitas penenun lokal dan penjahit terampil, memastikan kondisi kerja yang etis, upah yang adil, serta pelestarian tradisi tekstil Nusantara.
                </p>
                <p>
                  Dengan menggunakan bahan linen pilihan, katun organik, dan pewarna ramah lingkungan, kami memproduksi pakaian berkualitas tinggi dalam jumlah terbatas guna meminimalkan dampak lingkungan. Kami menciptakan fesyen berkelanjutan yang tahan lama bagi mereka yang menghargai dedikasi perajin dan kisah di balik pakaian mereka.
                </p>
              </div>

              {/* Kutipan Pendiri */}
              <div className="mt-8 border-l-4 border-brand-500 pl-4 py-1 italic text-stone-700 bg-white/40 p-4">
                "Kami tidak hanya merancang pakaian. Kami menenun cerita, merayakan warisan budaya, dan mengapresiasi tangan-tangan kreatif yang membuatnya."
                <span className="block mt-2 text-xs font-semibold uppercase tracking-wider text-brand-600 not-italic">— Pendiri NusaThread</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Katalog Produk Section */}
      <section id="catalog" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-widest text-brand-600 uppercase mb-3 block">Koleksi Pilihan</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 mb-4">Katalog Unggulan Kami</h2>
            <p className="text-stone-500 font-light">
              Jelajahi rilisan terbaru kami yang menampilkan palet warna bumi yang hangat, bahan alami ringan yang sejuk, dan detail tenun tradisional yang elegan.
            </p>
          </div>

          {/* Tab Filter Kategori */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`text-xs font-bold uppercase tracking-wider px-6 py-3 transition-all duration-300 rounded-none border ${
                  activeCategory === category
                    ? "bg-brand-900 border-brand-900 text-brand-50 shadow-md"
                    : "bg-transparent border-stone-200 text-stone-600 hover:border-stone-400 hover:text-stone-900"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Grid Katalog */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8">
              {filteredProducts.map((product) => (
                <div 
                  key={product.id} 
                  className="group flex flex-col h-full bg-stone-50/50 border border-stone-100 hover:border-stone-200/80 transition-all duration-300"
                >
                  {/* Gambar Produk */}
                  <div className="relative overflow-hidden aspect-[4/5] bg-stone-100">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    
                    {/* Tag Kategori */}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-brand-700 py-1 px-3 shadow-sm">
                      {product.category}
                    </div>

                    {/* Tombol Overlay Quick View */}
                    <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                      <button
                        onClick={() => openQuickView(product)}
                        className="bg-white text-stone-900 text-xs font-bold uppercase tracking-wider px-6 py-3 shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-brand-900 hover:text-white"
                      >
                        Detail Cepat
                      </button>
                    </div>
                  </div>

                  {/* Detail Teks Kartu Produk */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="font-display text-lg font-bold text-stone-900 tracking-tight mb-1 group-hover:text-brand-650 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-stone-500 font-light mb-4 flex-grow">
                      {product.description.substring(0, 80)}...
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-stone-100 mt-auto">
                      <span className="font-display font-semibold text-brand-700 text-base">{product.price}</span>
                      <button 
                        onClick={() => openQuickView(product)}
                        className="text-stone-850 hover:text-brand-600 text-xs font-bold uppercase tracking-wider flex items-center gap-1 group/btn"
                      >
                        Pesan Sekarang
                        <svg className="w-3.5 h-3.5 transform group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-stone-50 border border-dashed border-stone-200">
              <p className="text-stone-500 font-light mb-4">Tidak ada produk dalam kategori ini.</p>
              <button 
                onClick={() => setActiveCategory("Semua")}
                className="bg-brand-900 text-brand-50 text-xs font-bold uppercase tracking-wider px-6 py-3"
              >
                Lihat Semua Produk
              </button>
            </div>
          )}

        </div>
      </section>

      {/* Modal Detail Produk (Quick View) */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative border border-stone-100 flex flex-col md:flex-row">
            
            {/* Tombol Tutup Modal */}
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-white/80 hover:bg-stone-100 text-stone-700 hover:text-stone-955 rounded-full shadow-md transition-colors"
              aria-label="Tutup Detail"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Gambar Modal */}
            <div className="w-full md:w-1/2 aspect-[4/5] bg-stone-100 relative">
              <img 
                src={selectedProduct.imageUrl} 
                alt={selectedProduct.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-brand-900 text-brand-50 text-[10px] font-bold uppercase tracking-wider py-1.5 px-3">
                {selectedProduct.category}
              </div>
            </div>

            {/* Detail Deskripsi Modal */}
            <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block mb-1">NusaThread Signature</span>
                <h3 className="font-display text-2xl font-extrabold text-stone-900 leading-tight mb-2">
                  {selectedProduct.name}
                </h3>
                <span className="font-display text-xl font-bold text-brand-700 block mb-6">{selectedProduct.price}</span>
                
                <hr className="border-stone-150 mb-5" />

                <p className="text-stone-600 font-light text-sm leading-relaxed mb-6">
                  {selectedProduct.description}
                </p>

                {/* Pemilih Ukuran */}
                <div className="mb-8">
                  <span className="block text-xs font-bold uppercase tracking-wider text-stone-850 mb-3">Pilih Ukuran</span>
                  <div className="flex gap-2 flex-wrap">
                    {selectedProduct.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`text-xs font-bold px-4 py-2.5 border transition-all duration-200 ${
                          selectedSize === size
                            ? "bg-brand-900 border-brand-900 text-white"
                            : "bg-transparent border-stone-200 text-stone-600 hover:border-stone-400"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tautan Hubungi via WhatsApp */}
              <div>
                <button
                  onClick={() => handleWhatsAppRedirect(selectedProduct, selectedSize)}
                  className="w-full bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider py-4 text-center flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors shadow-lg"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.403.002 9.803-4.394 9.805-9.795.001-2.617-1.015-5.078-2.862-6.93C16.37 2.03 13.914.993 11.998.993c-5.399 0-9.795 4.393-9.797 9.793-.001 1.558.423 3.082 1.229 4.42l-1.018 3.714 3.811-1.002c1.378.75 2.809 1.146 3.834 1.146zm11.367-7.639c-.33-.164-1.951-.964-2.251-1.074-.3-.109-.519-.164-.738.164-.219.329-.85 1.074-1.041 1.293-.192.219-.384.246-.714.082-1.193-.599-2.007-1.107-2.812-2.493-.213-.367-.079-.567.086-.73.148-.147.33-.384.495-.575.164-.191.219-.328.329-.547.11-.218.055-.41-.027-.574-.082-.164-.738-1.777-1.012-2.44-.268-.644-.54-.555-.738-.565-.19-.01-.41-.01-.629-.01s-.574.082-.875.41c-.301.328-1.147 1.12-1.147 2.733 0 1.614 1.175 3.172 1.339 3.391.164.218 2.31 3.527 5.596 4.945.781.337 1.39.539 1.865.69.784.249 1.498.214 2.062.13.629-.094 1.951-.798 2.225-1.57.273-.772.273-1.433.191-1.57-.082-.136-.3-.218-.629-.382z"/>
                  </svg>
                  Hubungi & Pesan via WhatsApp
                </button>
                <p className="text-stone-450 text-[10px] text-center mt-2.5">
                  Tautan ini akan mengarahkan Anda ke WhatsApp dengan format pesan otomatis.
                </p>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Cara Pemesanan Section */}
      <section id="ordering" className="py-20 md:py-28 bg-stone-100/70 border-y border-stone-200/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-widest text-brand-600 uppercase mb-3 block">Prosedur</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 mb-4">Cara Pemesanan</h2>
            <p className="text-stone-500 font-light">
              Kami merancang proses pemesanan yang mudah, personal, dan aman. Ikuti tiga langkah sederhana berikut untuk mendapatkan pakaian pilihan Anda.
            </p>
          </div>

          {/* Kisi Alur Order */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 relative">
            {/* Langkah 1 */}
            <div className="bg-white p-8 border border-stone-200/60 shadow-sm relative group hover:shadow-md transition-all duration-300">
              <span className="font-display text-5xl font-extrabold text-brand-100 group-hover:text-brand-200 transition-colors absolute top-4 right-6">01</span>
              <div className="w-12 h-12 bg-brand-100 text-brand-800 flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <h3 className="font-display text-lg font-bold text-stone-900 mb-3">1. Pilih Produk & Ukuran</h3>
              <p className="text-stone-500 text-sm font-light leading-relaxed">
                Telusuri katalog pilihan kami. Pilih pakaian kontemporer lokal favorit Anda dan tentukan ukuran berdasarkan referensi di panduan kami.
              </p>
            </div>

            {/* Langkah 2 */}
            <div className="bg-white p-8 border border-stone-200/60 shadow-sm relative group hover:shadow-md transition-all duration-300">
              <span className="font-display text-5xl font-extrabold text-brand-100 group-hover:text-brand-200 transition-colors absolute top-4 right-6">02</span>
              <div className="w-12 h-12 bg-brand-100 text-brand-800 flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="font-display text-lg font-bold text-stone-900 mb-3">2. Hubungi Kami via WhatsApp</h3>
              <p className="text-stone-500 text-sm font-light leading-relaxed">
                Klik tombol "Pesan Sekarang" untuk memulai chat WhatsApp. Detail produk, ukuran pilihan, dan kode pesanan Anda akan terisi secara otomatis.
              </p>
            </div>

            {/* Langkah 3 */}
            <div className="bg-white p-8 border border-stone-200/60 shadow-sm relative group hover:shadow-md transition-all duration-300">
              <span className="font-display text-5xl font-extrabold text-brand-100 group-hover:text-brand-200 transition-colors absolute top-4 right-6">03</span>
              <div className="w-12 h-12 bg-brand-100 text-brand-800 flex items-center justify-center mb-6">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="font-display text-lg font-bold text-stone-900 mb-3">3. Pembayaran & Pengiriman</h3>
              <p className="text-stone-500 text-sm font-light leading-relaxed">
                Lakukan transfer bank sesuai rincian tagihan. Setelah pembayaran dikonfirmasi, pesanan dikemas ramah lingkungan dan segera dikirim ke alamat Anda.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Kontak Kami Section (Hanya memuat kontak detail tanpa form pesan) */}
      <section id="contact" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-widest text-brand-600 uppercase mb-3 block">Hubungi Kami</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 mb-4">Hubungi Studio Kami</h2>
            <p className="text-stone-500 font-light leading-relaxed">
              Punya pertanyaan mengenai ukuran khusus, penawaran grosir, kemitraan, atau ingin tahu lebih banyak tentang proses tenun kami? Tim kami selalu senang melayani Anda.
            </p>
          </div>

          {/* Grid Informasi Kontak - 3 Kolom Seimbang */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Kontak WhatsApp */}
            <button 
              onClick={() => handleWhatsAppRedirect({name: "Pertanyaan Umum", category: "Kontak", price: "N/A"}, "N/A")}
              className="flex flex-col items-center text-center p-8 border border-stone-200/60 bg-brand-50/20 hover:border-brand-350 hover:bg-brand-50/50 transition-all duration-300 group shadow-sm hover:shadow-md w-full"
            >
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.403.002 9.803-4.394 9.805-9.795.001-2.617-1.015-5.078-2.862-6.93C16.37 2.03 13.914.993 11.998.993c-5.399 0-9.795 4.393-9.797 9.793-.001 1.558.423 3.082 1.229 4.42l-1.018 3.714 3.811-1.002c1.378.75 2.809 1.146 3.834 1.146zm11.367-7.639c-.33-.164-1.951-.964-2.251-1.074-.3-.109-.519-.164-.738.164-.219.329-.85 1.074-1.041 1.293-.192.219-.384.246-.714.082-1.193-.599-2.007-1.107-2.812-2.493-.213-.367-.079-.567.086-.73.148-.147.33-.384.495-.575.164-.191.219-.328.329-.547.11-.218.055-.41-.027-.574-.082-.164-.738-1.777-1.012-2.44-.268-.644-.54-.555-.738-.565-.19-.01-.41-.01-.629-.01s-.574.082-.875.41c-.301.328-1.147 1.12-1.147 2.733 0 1.614 1.175 3.172 1.339 3.391.164.218 2.31 3.527 5.596 4.945.781.337 1.39.539 1.865.69.784.249 1.498.214 2.062.13.629-.094 1.951-.798 2.225-1.57.273-.772.273-1.433.191-1.57-.082-.136-.3-.218-.629-.382z"/>
                </svg>
              </div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-stone-900 mb-1">WhatsApp Chat</h3>
              <p className="text-xs text-stone-500 font-light mb-2">Layanan Konsumen & Order</p>
              <p className="text-sm font-semibold text-stone-900">+62 812-3456-7890</p>
            </button>

            {/* Kontak Email */}
            <a 
              href="mailto:hello@nusathread.com" 
              className="flex flex-col items-center text-center p-8 border border-stone-200/60 bg-brand-50/20 hover:border-brand-350 hover:bg-brand-50/50 transition-all duration-300 group shadow-sm hover:shadow-md"
            >
              <div className="w-12 h-12 rounded-full bg-brand-100 text-brand-800 flex items-center justify-center flex-shrink-0 mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-stone-900 mb-1">Email Inkuiri</h3>
              <p className="text-xs text-stone-500 font-light mb-2">Surat & Kemitraan Bisnis</p>
              <p className="text-sm font-semibold text-stone-900">hello@nusathread.com</p>
            </a>

            {/* Alamat Fisik / Workshop */}
            <div className="flex flex-col items-center text-center p-8 border border-stone-200/60 bg-brand-50/20 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-brand-100 text-brand-800 flex items-center justify-center flex-shrink-0 mb-4">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-stone-900 mb-1">Studio & Workshop</h3>
              <p className="text-xs text-stone-500 font-light mb-2">Kunjungi Showroom Kami</p>
              <p className="text-sm font-semibold text-stone-900">Jl. Lokaltrend No. 45, Seminyak, Bali</p>
            </div>

          </div>
          
          <div className="text-center mt-12 text-xs text-stone-400 font-light">
            Jam Operasional Layanan: Senin – Sabtu, 09:00 – 17:00 WIB.
          </div>
        </div>
      </section>

      {/* Footer Simpel */}
      <footer className="bg-stone-950 text-stone-400 py-16 border-t border-stone-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-stone-900">
            {/* Deskripsi Brand */}
            <div className="md:col-span-6">
              <span className="font-display text-xl font-bold tracking-tight text-white block mb-4">
                NUSA<span className="text-brand-400 font-light">THREAD</span>
              </span>
              <p className="text-stone-400 text-sm font-light leading-relaxed max-w-md mb-6">
                Mendefinisikan ulang gaya kontemporer melalui keahlian pakaian slow-fashion lokal Indonesia. Dibuat secara etis, ramah lingkungan, dan dirancang untuk memberikan kenyamanan maksimal.
              </p>
              
              {/* Tautan Media Sosial */}
              <div className="flex gap-4">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-stone-900 hover:bg-brand-900 hover:text-white rounded-none transition-colors" aria-label="Profil Instagram NusaThread">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-stone-900 hover:bg-brand-900 hover:text-white rounded-none transition-colors" aria-label="Profil Facebook NusaThread">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M9 8H7v3h2v9h3v-9h3.6l.4-3H12V6c0-.9.2-1.2 1-1.2h2V2h-3c-3 0-5 1.8-5 4.8V8z"/>
                  </svg>
                </a>
              </div>
            </div>
            
            {/* Tautan Navigasi Cepat */}
            <div className="md:col-span-3">
              <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Navigasi Cepat</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#home" className="hover:text-white transition-colors">Beranda</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">Tentang Kami</a></li>
                <li><a href="#catalog" className="hover:text-white transition-colors">Katalog Koleksi</a></li>
                <li><a href="#ordering" className="hover:text-white transition-colors">Cara Order</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Kontak Studio</a></li>
              </ul>
            </div>

            {/* Info Butik / Workshop */}
            <div className="md:col-span-3">
              <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Butik & Hubungi</h4>
              <ul className="space-y-3 text-sm text-stone-400 font-light">
                <li>WhatsApp: +62 812-3456-7890</li>
                <li>Email: hello@nusathread.com</li>
                <li>Butik: Tegallega, Bogor, Indonesia</li>
              </ul>
            </div>
          </div>

          {/* Bar Hak Cipta */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 font-light gap-4">
            <p>© {new Date().getFullYear()} NusaThread Studio. Hak Cipta Dilindungi.</p>
            <p>Dirancang dengan ❤️ untuk Pengrajin Indonesia</p>
          </div>

        </div>
      </footer>

    </div>
  );
}
