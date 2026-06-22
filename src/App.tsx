import React, { useState, useMemo, useEffect, FormEvent } from "react";
import { 
  Tent, 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  Search, 
  ShoppingBag, 
  Calendar, 
  CheckCircle2, 
  Flame, 
  ShieldAlert, 
  Sparkles, 
  Plus, 
  Minus, 
  Trash2, 
  Navigation, 
  Info, 
  X, 
  ChevronRight, 
  Check, 
  BookOpen, 
  UtensilsCrossed, 
  Compass, 
  Award,
  ExternalLink,
  MessageSquare
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { 
  GEAR_ITEMS, 
  RENTAL_TERMS, 
  REVIEWS_DATA, 
  SHOP_INFO, 
  GearItem 
} from "./data";

export default function App() {
  // Application State
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [rentalDuration, setRentalDuration] = useState<number>(1);
  const [pickupDate, setPickupDate] = useState<string>(() => {
    // Default to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().substring(0, 10);
  });
  
  // Custom picker state for dates (optional calculation helper)
  const [returnDate, setReturnDate] = useState<string>(() => {
    const dayAfter = new Date();
    dayAfter.setDate(dayAfter.getDate() + 2);
    return dayAfter.toISOString().substring(0, 10);
  });

  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [identityGuarantee, setIdentityGuarantee] = useState<string>("KTP");
  const [acceptedTerms, setAcceptedTerms] = useState<boolean>(false);
  
  // Interactive Terms and Conditions checkbox trackers
  const [activeTab, setActiveTab] = useState<"catalog" | "terms" | "reviews">("catalog");
  const [showInvoicePreview, setShowInvoicePreview] = useState<boolean>(false);

  // Auto Adjust Return Date based on Pickup Date + Duration
  useEffect(() => {
    if (pickupDate && rentalDuration) {
      const pDate = new Date(pickupDate);
      pDate.setDate(pDate.getDate() + rentalDuration);
      setReturnDate(pDate.toISOString().substring(0, 10));
    }
  }, [pickupDate, rentalDuration]);

  // Handle return date manual change to calculate duration
  const handleReturnDateChange = (val: string) => {
    setReturnDate(val);
    if (pickupDate && val) {
      const pDate = new Date(pickupDate);
      const rDate = new Date(val);
      const diffTime = rDate.getTime() - pDate.getTime();
      const diffDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
      setRentalDuration(diffDays);
    }
  };

  // Handle pickup date change
  const handlePickupDateChange = (val: string) => {
    setPickupDate(val);
    const pDate = new Date(val);
    pDate.setDate(pDate.getDate() + rentalDuration);
    setReturnDate(pDate.toISOString().substring(0, 10));
  };

  // Categories metadata
  const categories = [
    { id: "all", name: "Semua Alat", icon: Compass },
    { id: "tenda", name: "Tenda & Shelter", icon: Tent },
    { id: "tas", name: "Tas & Carrier", icon: ShoppingBag },
    { id: "masak", name: "Alat Masak", icon: Flame },
    { id: "tidur", name: "Peralatan Tidur", icon: Clock },
    { id: "aksesoris", name: "Aksesoris", icon: Sparkles },
    { id: "paket", name: "Paket Hemat", icon: Award },
  ];

  // Filter and search items
  const filteredGear = useMemo(() => {
    return GEAR_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Cart operations
  const addToCart = (id: string) => {
    setCart((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => {
      const updated = { ...prev };
      if (updated[id] <= 1) {
        delete updated[id];
      } else {
        updated[id]--;
      }
      return updated;
    });
  };

  const updateCartQty = (id: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      });
    } else {
      setCart((prev) => ({
        ...prev,
        [id]: qty,
      }));
    }
  };

  const clearCart = () => {
    setCart({});
  };

  // Calculate invoice details
  const cartDetails = useMemo(() => {
    let totalItemsCount = 0;
    let totalPricePerDay = 0;
    const itemsList: { item: GearItem; qty: number; subtotalPerDay: number }[] = [];

    Object.entries(cart).forEach(([id, qty]) => {
      const item = GEAR_ITEMS.find((g) => g.id === id);
      if (item) {
        const qtyNum = Number(qty);
        const subtotalPerDay = item.price * qtyNum;
        totalItemsCount += qtyNum;
        totalPricePerDay += subtotalPerDay;
        itemsList.push({ item, qty: qtyNum, subtotalPerDay });
      }
    });

    const grandTotal = totalPricePerDay * rentalDuration;
    const minDP = grandTotal * 0.50;
    const remainingBill = grandTotal - minDP;

    return {
      itemsList,
      totalItemsCount,
      totalPricePerDay,
      grandTotal,
      minDP,
      remainingBill
    };
  }, [cart, rentalDuration]);

  // Format currency helpers
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(num);
  };

  // Format date helper for localized Indonesian string
  const formatDateIndo = (dateStr: string) => {
    try {
      const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
      const months = [
        "Januari", "Februari", "Maret", "April", "Mei", "Juni", 
        "Juli", "Agustus", "September", "Oktober", "November", "Desember"
      ];
      const d = new Date(dateStr);
      return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
    } catch {
      return dateStr;
    }
  };

  // Handle WhatsApp Booking Message Creation
  const handleWA_Submit = (e: FormEvent) => {
    e.preventDefault();
    if (cartDetails.itemsList.length === 0) {
      alert("Keranjang belanja Anda masih kosong!");
      return;
    }
    if (!customerName.trim()) {
      alert("Mohon masukkan Nama Anda!");
      return;
    }
    if (!acceptedTerms) {
      alert("Anda harus membaca dan menyetujui Syarat & Ketentuan kami!");
      return;
    }

    // Compose formatted WhatsApp text
    let text = `*Halo Admin DASH ADVENTURE!* ⛰️🏕️\nSaya ingin memesan sewa alat outdoor Gowa-Makassar dengan rincian berikut:\n\n`;
    text += `*====================*\n`;
    text += `*👤 DATA PENYEWA:*\n`;
    text += `*====================*\n`;
    text += `👉 *Nama:* ${customerName.trim()}\n`;
    text += `👉 *No. WA:* ${customerPhone ? customerPhone.trim() : "Sesuai No Pengirim"}\n`;
    text += `👉 *Tanggal Ambil:* ${formatDateIndo(pickupDate)}\n`;
    text += `👉 *Tanggal Kembali:* ${formatDateIndo(returnDate)} (${rentalDuration} Hari)\n`;
    text += `👉 *Jaminan Identitas:* ${identityGuarantee}\n\n`;
    
    text += `*====================*\n`;
    text += `*📦 DAFTAR ALAT YANG DISEWA:*\n`;
    text += `*====================*\n`;
    
    cartDetails.itemsList.forEach((entry, idx) => {
      text += `${idx + 1}. *${entry.item.name}*\n`;
      text += `   [ ${entry.qty} pcs ] x ${formatIDR(entry.item.price)} / hari\n`;
    });
    
    text += `\n*====================*\n`;
    text += `*🧾 RINCIAN BIAYA (Durasi: ${rentalDuration} Hari):*\n`;
    text += `*====================*\n`;
    text += `👉 *Biaya Per Hari:* ${formatIDR(cartDetails.totalPricePerDay)}\n`;
    text += `👉 *Durasi Sewa:* ${rentalDuration} hari\n`;
    text += `💰 *TOTAL AKHIR:* *${formatIDR(cartDetails.grandTotal)}*\n`;
    text += `--------------------\n`;
    text += `📌 *DP Booking (50%):* *${formatIDR(cartDetails.minDP)}*\n`;
    text += `📌 *Pelunasan Toko:* *${formatIDR(cartDetails.remainingBill)}*\n\n`;
    
    text += `*====================*\n`;
    text += `*✓ Persetujuan Syarat & Ketentuan:*\n`;
    text += `Saya menyetujui semua peraturan, sanksi kehilangan/kerusakan, dan toleransi pengembalian di DASH ADVENTURE.\n\n`;
    text += `Mohon dicek ketersediaan alatnya, terima kasih admin! 🙏🌲`;

    const encodedText = encodeURIComponent(text);
    const waUrl = `https://api.whatsapp.com/send?phone=${SHOP_INFO.whatsappFormatted}&text=${encodedText}`;
    window.open(waUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-canvas-amber font-sans antialiased text-pine-950 pb-16">
      
      {/* HEADER SECTION WITH ADVANTURE RUGGED DESIGNS */}
      <header id="header-section" className="relative text-white overflow-hidden bg-pine-950 border-b border-pine-900">
        {/* Real-life background image with blur & dark overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/src/assets/images/dash_adventure_logo_1782019549807.jpg" 
            alt="DASH ADVENTURE Logo Background" 
            className="w-full h-full object-cover object-center blur-[8px] scale-110 opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-pine-950/80 via-pine-950/85 to-pine-950/95"></div>
        </div>
        
        {/* Retro styling grid background */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FAF6F0_1px,transparent_1px)] [background-size:16px_16px] z-1"></div>
        
        {/* Accent color radial glow */}
        <div className="absolute -top-40 -left-45 w-96 h-96 rounded-full bg-sunset-600/20 blur-3xl pointer-events-none z-1"></div>
        <div className="absolute -right-32 top-10 w-80 h-80 rounded-full bg-pine-600/20 blur-3xl pointer-events-none z-1"></div>

        <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 relative z-10">
          <div className="flex flex-col items-center text-center">
            
            {/* Real Logo Emblem */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="w-32 h-32 md:w-36 md:h-36 rounded-full border-4 border-white/25 bg-white shadow-2xl flex items-center justify-center p-0.5 mb-6 relative group overflow-hidden"
            >
              <img 
                src="/src/assets/images/dash_adventure_logo_1782019549807.jpg" 
                alt="DASH ADVENTURE Logo" 
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Title & Taglines */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sunset-600/20 border border-sunset-500/30 text-sunset-500 font-semibold text-xs uppercase tracking-widest mb-3">
                <Sparkles className="w-3 h-3 text-sunset-500" />
                <span>Pusat Penyewaan Terpercaya Parangloe</span>
              </div>
              
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight mb-2">
                DASH ADVENTURE
              </h1>
              
              <p className="font-mono text-sm uppercase tracking-widest text-sunset-500 font-semibold mb-4">
                {SHOP_INFO.slogan}
              </p>
              
              <p className="max-w-2xl text-sm sm:text-base text-pine-100/90 leading-relaxed font-sans mb-6">
                Sewa alat outdoor budget pelajar di Gowa - Makassar. Melayani jalur pendakian Gunung Bawakaraeng, Lembah Ramma, Danau Tanralili, dan wisata sejuk Malino Highlands. Buka 24 jam di jalur strategis!
              </p>
            </motion.div>

            {/* Quick Badges cards */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl w-full mt-2"
            >
              <div className="bg-pine-950/40 border border-pine-800 p-3 rounded-xl flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-sunset-500/10 flex items-center justify-center shrink-0">
                  <Star className="w-4 h-4 text-sunset-500 fill-sunset-500" />
                </div>
                <div className="text-left">
                  <p className="font-mono text-xs text-gray-400">Rating Google</p>
                  <p className="font-display font-bold text-sm text-white">5.0 ★ (11 Ulasan)</p>
                </div>
              </div>

              <div className="bg-pine-950/40 border border-pine-800 p-3 rounded-xl flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-pine-600/10 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-pine-600" />
                </div>
                <div className="text-left">
                  <p className="font-mono text-xs text-gray-400">Jam Operasional</p>
                  <p className="font-display font-bold text-sm text-white">Buka 24 Jam Nonstop</p>
                </div>
              </div>

              <div className="bg-pine-950/40 border border-pine-800 p-3 rounded-xl flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-pine-600/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-pine-600" />
                </div>
                <div className="text-left">
                  <p className="font-mono text-xs text-gray-400">Lokasi Pitstop</p>
                  <p className="font-display font-semibold text-xs text-white line-clamp-1">Parangloe Km.51 Gowa</p>
                </div>
              </div>

              <a 
                href={`tel:${SHOP_INFO.phone}`} 
                className="bg-pine-950/40 border border-pine-850 hover:bg-pine-800/60 p-3 rounded-xl flex items-center gap-3 transition"
              >
                <div className="w-8 h-8 rounded-lg bg-sunset-500/10 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-sunset-500" />
                </div>
                <div className="text-left">
                  <p className="font-mono text-xs text-gray-400">Hubungi Langsung</p>
                  <p className="font-display font-bold text-sm text-sunset-500">{SHOP_INFO.phone}</p>
                </div>
              </a>
            </motion.div>

          </div>
        </div>
      </header>

      {/* QUICK STATS & ANNOUNCEMENT BAR */}
      <section className="bg-sunset-50 border-b border-sunset-100 py-3.5">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-3 text-xs md:text-sm text-sunset-700">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            <p className="font-medium">
              <strong className="font-semibold text-sunset-600">Info Pengambilan:</strong> Berada di jalan utama Poros Malino Km. 51, memudahkan ambil barang tanpa membuang waktu daki!
            </p>
          </div>
          <div className="flex items-center gap-3 font-mono font-bold">
            <span>Rekomendasi Pendaki Budget Pelajar 🎒</span>
          </div>
        </div>
      </section>

      {/* NAVIGATION TABS FOR DESKTOP & MOBILE INTEGRATION */}
      <nav className="sticky top-0 z-40 bg-canvas-amber/95 backdrop-blur border-b border-pine-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            
            {/* Left brand inline */}
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-pine-700" />
              <span className="font-display font-bold text-sm tracking-wide text-pine-900">DASH ADV RENTAL</span>
            </div>

            {/* Core Tabs */}
            <div className="flex gap-1">
              <button 
                onClick={() => setActiveTab("catalog")}
                className={`px-3 sm:px-4 py-2 font-display text-xs sm:text-sm font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
                  activeTab === "catalog" 
                    ? "bg-pine-900 text-white shadow-md" 
                    : "text-pine-800 hover:bg-pine-100"
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Katalog Alat</span>
              </button>
              
              <button 
                onClick={() => setActiveTab("terms")}
                className={`px-3 sm:px-4 py-2 font-display text-xs sm:text-sm font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
                  activeTab === "terms" 
                    ? "bg-pine-900 text-white shadow-md" 
                    : "text-pine-800 hover:bg-pine-100"
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Syarat & Sanksi</span>
              </button>

              <button 
                onClick={() => setActiveTab("reviews")}
                className={`px-3 sm:px-4 py-2 font-display text-xs sm:text-sm font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
                  activeTab === "reviews" 
                    ? "bg-pine-900 text-white shadow-md" 
                    : "text-pine-800 hover:bg-pine-100"
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>Testimoni ({SHOP_INFO.reviewsCount})</span>
              </button>
            </div>

            {/* Floating cart indicator widget */}
            <div className="hidden md:block">
              <div className="flex items-center gap-2 bg-pine-100 px-3 py-1.5 rounded-lg border border-pine-200 text-xs font-mono font-bold text-pine-800">
                <ShoppingBag className="w-4 h-4 text-pine-600" />
                <span>Selected: {cartDetails.totalItemsCount} pcs</span>
              </div>
            </div>

          </div>
        </div>
      </nav>

      {/* CORE WRAPPER SECTION BASED ON SELECTED TAB */}
      <main className="max-w-7xl mx-auto px-4 mt-8">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: CATALOGUE AND CALCULATOR */}
          {activeTab === "catalog" && (
            <motion.div
              key="catalog-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              
              {/* LEFT & CENTER COLLUMNS: ITEM CATALOG FILTER AND CARDS (8 COLS FOR DESKTOP) */}
              <div className="lg:col-span-8 flex flex-col gap-6" id="catalog-area">
                
                {/* Search and Category Filtering Header */}
                <div className="bg-white p-5 rounded-2xl border border-pine-200 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
                  <div className="relative w-full md:max-w-sm">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-pine-600" />
                    <input 
                      type="text" 
                      placeholder="Cari alat daki (tenda, carrier, kompor)..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-pine-200 focus:outline-none focus:ring-2 focus:ring-pine-600 focus:border-pine-600 text-sm font-sans placeholder-pine-600/45 bg-pine-50/50"
                    />
                    {searchQuery && (
                      <button 
                        onClick={() => setSearchQuery("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-pine-600 hover:text-pine-905"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2 whitespace-nowrap text-xs text-pine-600">
                    <Info className="w-4 h-4 text-sunset-500" />
                    <span>Harga dihitung *per hari sewa* (24 jam)</span>
                  </div>
                </div>

                {/* Categories Tabs layout - Horizontal scrollable on smaller screens */}
                <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                  {categories.map((cat) => {
                    const IconComp = cat.icon;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-display font-bold flex items-center gap-2 border transition-all duration-200 shrink-0 ${
                          selectedCategory === cat.id
                            ? "bg-pine-900 border-pine-900 text-white shadow-md scale-102"
                            : "bg-white border-pine-200 text-pine-800 hover:border-pine-450 hover:bg-pine-50/50 hover:text-pine-950"
                        }`}
                      >
                        <IconComp className={`w-4 h-4 ${selectedCategory === cat.id ? 'text-sunset-500' : 'text-pine-600'}`} />
                        <span>{cat.name}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Subtitle count result */}
                <p className="text-xs font-mono text-pine-600">
                  Menampilkan {filteredGear.length} jenis alat outdoor yang disewakan
                </p>

                {/* Catalog Grid of Cards */}
                {filteredGear.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {filteredGear.map((item) => {
                      const qty = cart[item.id] || 0;
                      
                      // Highlight matching icons for groups
                      let cardIcon = <Tent className="w-10 h-10 text-pine-600" />;
                      if (item.category === 'tas') cardIcon = <ShoppingBag className="w-10 h-10 text-pine-600" />;
                      if (item.category === 'masak') cardIcon = <Flame className="w-10 h-10 text-pine-600" />;
                      if (item.category === 'tidur') cardIcon = <Clock className="w-10 h-10 text-pine-600" />;
                      if (item.category === 'aksesoris') cardIcon = <Sparkles className="w-10 h-10 text-pine-600" />;
                      if (item.category === 'paket') cardIcon = <Award className="w-10 h-10 text-sunset-500" />;

                      return (
                        <div 
                          key={item.id} 
                          className={`bg-white rounded-2xl border transition-all p-5 flex flex-col justify-between ${
                            qty > 0 
                              ? "border-sans-orange-border ring-1 ring-sunset-500 border-sunset-500/50 bg-sunset-50/5" 
                              : "border-pine-200 hover:border-pine-300"
                          } hover:shadow-md`}
                        >
                          <div>
                            {/* Card Header Category Badge */}
                            <div className="flex items-start justify-between gap-4 mb-3">
                              <div className="px-2 py-0.5 rounded-md bg-pine-50 text-[10px] font-mono font-bold uppercase text-pine-600 tracking-wider">
                                {item.category}
                              </div>
                              <span className="font-mono text-sm font-extrabold text-sunset-600">
                                {formatIDR(item.price)}
                                <span className="text-[10px] font-normal text-pine-600">/{item.unit}</span>
                              </span>
                            </div>

                            {/* Card Content with Dynamic Icons to represent images cleanly */}
                            <div className="flex gap-4 items-start mb-4">
                              <div className="w-14 h-14 rounded-xl bg-pine-50/80 shrink-0 flex items-center justify-center border border-pine-100">
                                {cardIcon}
                              </div>
                              <div>
                                <h3 className="font-display font-bold text-sm sm:text-base text-pine-900 tracking-tight leading-tight mb-1">
                                  {item.name}
                                </h3>
                                {item.description && (
                                  <p className="text-xs text-pine-600/90 leading-relaxed line-clamp-2">
                                    {item.description}
                                  </p>
                                )}
                              </div>
                            </div>

                            {/* Product Highlights bullets */}
                            {item.highlights && item.highlights.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 mb-5">
                                {item.highlights.map((hlt, h_idx) => (
                                  <span key={h_idx} className="inline-flex items-center gap-1 text-[10px] font-medium bg-pine-50 text-pine-700 px-2 py-0.5 rounded-full">
                                    <span className="w-1 h-1 rounded-full bg-sunset-500"></span>
                                    {hlt}
                                  </span>
                                ))}
                              </div>
                            )}

                          </div>

                          {/* Order Action Footer inside Card */}
                          <div className="flex items-center justify-between border-t border-pine-50 pt-3 mt-4">
                            <span className="text-xs font-mono text-pine-600">
                              {qty > 0 ? "Jumlah: " + qty + " unit" : "Ready sewa 24 Jam"}
                            </span>

                            {qty > 0 ? (
                              <div className="flex items-center gap-2 bg-pine-100 px-2 py-1 rounded-lg">
                                <button 
                                  onClick={() => removeFromCart(item.id)}
                                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-md bg-white hover:bg-sunset-500 p-1 flex items-center justify-center text-pine-900 hover:text-white border border-pine-200 transition-colors"
                                >
                                  <Minus className="w-4 h-4" />
                                </button>
                                
                                <span className="w-6 text-center font-mono font-bold text-sm text-pine-900">
                                  {qty}
                                </span>
                                
                                <button 
                                  onClick={() => addToCart(item.id)}
                                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-md bg-white hover:bg-pine-900 p-1 flex items-center justify-center text-pine-900 hover:text-white border border-pine-200 transition-colors"
                                >
                                  <Plus className="w-4 h-4" />
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => addToCart(item.id)}
                                className="px-3.5 py-2 rounded-lg bg-pine-900 text-white font-display text-xs font-bold hover:bg-sunset-500 hover:text-white transition shadow-sm flex items-center gap-1.5"
                              >
                                <Plus className="w-3.5 h-3.5" />
                                <span>Pilih Alat</span>
                              </button>
                            )}
                          </div>

                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl border border-pine-200 py-12 px-4 shadow-sm text-center flex flex-col items-center justify-center">
                    <Compass className="w-12 h-12 text-pine-200 stroke-[1.5] mb-3 animate-spin duration-3000" />
                    <h3 className="font-display font-semibold text-pine-900 mb-1">
                      Alat tidak ditemukan
                    </h3>
                    <p className="text-xs text-pine-600 max-w-sm mb-4">
                      Kami tidak dapat menemukan "{searchQuery}" di katalog kami. Silakan ketik kata kunci yang lain atau reset filter kategori.
                    </p>
                    <button 
                      onClick={() => {
                        setSelectedCategory("all");
                        setSearchQuery("");
                      }}
                      className="text-xs font-mono font-bold text-sunset-500 hover:underline"
                    >
                      Reset Cari & Kategori
                    </button>
                  </div>
                )}

              </div>

              {/* RIGHT COLLUMN: SIDEBAR INVOICE CALCULATOR AND BOOKING FORM (4 COLS FOR DESKTOP) */}
              <div className="lg:col-span-4" id="calculator-sidebar">
                <div className="bg-white p-6 rounded-2xl border border-pine-200 shadow-lg sticky top-20 flex flex-col gap-6">
                  
                  {/* Calculator Header */}
                  <div>
                    <h2 className="font-display font-bold text-lg text-pine-900 flex items-center gap-2">
                      <Compass className="w-5 h-5 text-sunset-500" />
                      <span>Kalkulator Rental</span>
                    </h2>
                    <p className="text-xs text-pine-600 mt-0.5">
                      Hitung otomatis biaya sewa dan draf pesan WhatsApp Anda.
                    </p>
                  </div>

                  {/* Date Settings for Rental */}
                  <div className="p-4 bg-pine-50 rounded-xl flex flex-col gap-3 border border-pine-100">
                    <h3 className="font-display font-bold text-xs text-pine-800 uppercase tracking-wider flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-pine-600" />
                      <span>Atur Jadwal Sewa</span>
                    </h3>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-pine-700 uppercase mb-1">Ambil Barang</label>
                        <input 
                          type="date" 
                          value={pickupDate}
                          onChange={(e) => handlePickupDateChange(e.target.value)}
                          className="w-full text-xs font-mono p-2 rounded-lg border border-pine-200 bg-white focus:outline-none focus:ring-1 focus:ring-pine-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-pine-700 uppercase mb-1">Kembali Barang</label>
                        <input 
                          type="date" 
                          value={returnDate}
                          onChange={(e) => handleReturnDateChange(e.target.value)}
                          className="w-full text-xs font-mono p-2 rounded-lg border border-pine-200 bg-white focus:outline-none focus:ring-1 focus:ring-pine-500"
                        />
                      </div>
                    </div>

                    {/* Duration Slider helper */}
                    <div className="mt-2 pt-2 border-t border-pine-100">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-medium text-pine-600">Durasi Penyewaan:</span>
                        <span className="font-mono font-bold text-sunset-600">{rentalDuration} Hari</span>
                      </div>
                      <input 
                        type="range" 
                        min="1" 
                        max="14" 
                        value={rentalDuration}
                        onChange={(e) => setRentalDuration(parseInt(e.target.value))}
                        className="w-full accent-sunset-500 h-1.5 bg-pine-200 rounded-lg cursor-pointer"
                      />
                      <div className="flex justify-between text-[8px] font-mono font-bold text-pine-600 mt-0.5">
                        <span>1 Hari</span>
                        <span>3 Hari</span>
                        <span>7 Hari (Seminggu)</span>
                        <span>14 Hari</span>
                      </div>
                    </div>
                  </div>

                  {/* Cart items list in Calculator */}
                  <div>
                    <h3 className="font-display font-bold text-xs text-pine-800 uppercase tracking-wider mb-2.5 flex items-center justify-between">
                      <span>Daftar Belanja ({cartDetails.totalItemsCount} pcs)</span>
                      {cartDetails.totalItemsCount > 0 && (
                        <button 
                          onClick={clearCart}
                          className="text-[10px] font-mono text-red-500 hover:underline flex items-center gap-0.5"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Hapus Semua</span>
                        </button>
                      )}
                    </h3>

                    {cartDetails.itemsList.length > 0 ? (
                      <div className="max-h-48 overflow-y-auto pr-1 flex flex-col gap-2 scrollbar-thin">
                        {cartDetails.itemsList.map(({ item, qty, subtotalPerDay }) => (
                          <div 
                            key={item.id}
                            className="bg-pine-50/50 hover:bg-pine-50 p-2.5 rounded-lg border border-pine-100 flex items-center justify-between text-xs"
                          >
                            <div className="min-w-0 pr-2">
                              <p className="font-bold text-pine-900 truncate">{item.name}</p>
                              <p className="text-[10px] font-mono text-sunset-500 mt-0.5">
                                {formatIDR(item.price)} x {qty} pcs
                              </p>
                            </div>
                            <div className="flex items-center gap-2.5 shrink-0 ml-1">
                              <span className="font-mono font-semibold text-pine-900">
                                {formatIDR(subtotalPerDay)}
                              </span>
                              <button 
                                onClick={() => removeFromCart(item.id)}
                                className="text-pine-600 hover:text-red-500"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-6 border border-dashed border-pine-200 rounded-xl text-center text-xs text-pine-600">
                        <ShoppingBag className="w-6 h-6 text-pine-200 mx-auto stroke-[1.5] mb-2" />
                        <p>Silakan klik tombol <strong className="font-semibold text-pine-800">"Pilih Alat"</strong> di sebelah kiri untuk memasukkan alat ke kalkulator.</p>
                      </div>
                    )}
                  </div>

                  {/* Customer Information Form */}
                  <form onSubmit={handleWA_Submit} className="flex flex-col gap-3.5 border-t border-pine-100 pt-4">
                    <h3 className="font-display font-bold text-xs text-pine-850 uppercase tracking-widest">
                      Formulir Penyewa
                    </h3>
                    
                    <div>
                      <label className="block text-[10px] font-bold text-pine-750 uppercase mb-1">Nama Lengkap*</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Contoh: Fila Ilah" 
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full text-xs font-sans p-2.5 rounded-lg border border-pine-200 focus:outline-none focus:ring-2 focus:ring-pine-500 bg-pine-50/20"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-pine-750 uppercase mb-1">No. WhatsApp Pendaki</label>
                      <input 
                        type="tel" 
                        placeholder="Contoh: 0812345678" 
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="w-full text-xs font-sans p-2.5 rounded-lg border border-pine-200 focus:outline-none focus:ring-2 focus:ring-pine-500 bg-pine-50/20"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-pine-750 uppercase mb-1">Jaminan Identitas Asli*</label>
                      <select 
                        value={identityGuarantee}
                        onChange={(e) => setIdentityGuarantee(e.target.value)}
                        className="w-full text-xs font-sans p-2.5 rounded-lg border border-pine-200 bg-white focus:outline-none focus:ring-2 focus:ring-pine-500"
                      >
                        <option value="KTP">KTP Asli (Kartu Tanda Penduduk)</option>
                        <option value="SIM">SIM Asli (Surat Izin Mengemudi)</option>
                        <option value="KTM">KTM Asli (Kartu Tanda Mahasiswa)</option>
                        <option value="KIS">KIS / Kartu Identitas Anak/Pelajar</option>
                      </select>
                      <p className="text-[9px] text-zinc-500 mt-1 font-sans italic leading-tight">
                        *Wajib ditinggalkan saat mengambil alat sebagai jaminan komitmen sewa.
                      </p>
                    </div>

                    {/* Receipt Calculation Details with JetBrains Mono code-design */}
                    <div className="bg-pine-900 text-white p-4 rounded-xl font-mono text-xs flex flex-col gap-2 relative overflow-hidden">
                      {/* Ticket zig zag deco on left & right */}
                      <div className="absolute top-0 bottom-0 left-0 w-1 bg-[radial-gradient(ellipse_at_left,#FAF6F0_2px,transparent_2px)] [background-size:1px_8px] opacity-80"></div>
                      <div className="absolute top-0 bottom-0 right-0 w-1 bg-[radial-gradient(ellipse_at_right,#FAF6F0_2px,transparent_2px)] [background-size:1px_8px] opacity-80"></div>
                      
                      <div className="text-center pb-2 border-b border-dashed border-white/20">
                        <p className="font-bold text-sunset-500">DASH ADVENTURE INVOICE</p>
                        <p className="text-[9px] text-gray-400">Parangloe Gowa • Sulawesi Selatan</p>
                      </div>

                      <div className="flex justify-between mt-1">
                        <span>Biaya per Hari:</span>
                        <span>{formatIDR(cartDetails.totalPricePerDay)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Durasi Sewa:</span>
                        <span>{rentalDuration} Hari</span>
                      </div>
                      
                      <div className="border-t border-dashed border-white/20 pt-2 flex justify-between font-bold text-sm text-sunset-500">
                        <span>TOTAL AKHIR:</span>
                        <span>{formatIDR(cartDetails.grandTotal)}</span>
                      </div>
                      
                      <div className="border-t border-dashed border-white/10 pt-2 flex justify-between text-[10px] text-gray-300">
                        <span>DP Booking (50%):</span>
                        <span className="font-semibold text-white">{formatIDR(cartDetails.minDP)}</span>
                      </div>
                      <div className="flex justify-between text-[10px] text-gray-300">
                        <span>Pelunasan Toko:</span>
                        <span className="font-semibold text-white">{formatIDR(cartDetails.remainingBill)}</span>
                      </div>
                    </div>

                    {/* Interactive Terms checkmark */}
                    <div className="flex items-start gap-2.5 p-3 rounded-lg border border-sunset-100 bg-sunset-50">
                      <input 
                        type="checkbox" 
                        id="terms-checkbox" 
                        checked={acceptedTerms}
                        onChange={(e) => setAcceptedTerms(e.target.checked)}
                        className="mt-0.5 rounded text-sunset-600 focus:ring-sunset-500"
                      />
                      <label htmlFor="terms-checkbox" className="text-[10px] text-sunset-800 leading-tight cursor-pointer">
                        Saya/Kami telah membaca & menyetujui seluruh <strong>Syarat & Ketentuan Sewa</strong> DASH ADVENTURE (termasuk denda/ganti rugi kehilangan).
                      </label>
                    </div>

                    {/* Booking Buttons handling */}
                    {cartDetails.totalItemsCount === 0 ? (
                      <button
                        type="button"
                        disabled
                        className="w-full py-3 rounded-xl bg-gray-200 text-gray-400 font-display font-bold text-xs uppercase tracking-wider text-center cursor-not-allowed"
                      >
                        Pilih Alat Terlebih Dahulu
                      </button>
                    ) : (
                      <div className="flex flex-col gap-2">
                        {/* Submit Order directly through Whatsapp */}
                        <button
                          type="submit"
                          className={`w-full py-3.5 rounded-xl text-white font-display font-bold text-xs uppercase tracking-widest text-center shadow-lg transition-transform flex items-center justify-center gap-2 ${
                            acceptedTerms 
                              ? "bg-emerald-600 hover:bg-emerald-700 hover:scale-101 active:scale-99 cursor-pointer" 
                              : "bg-emerald-600/50 cursor-not-allowed"
                          }`}
                        >
                          <svg className="w-4.5 h-4.5 fill-white" viewBox="0 0 24 24">
                            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.864-9.843.002-2.63-1.023-5.101-2.886-6.968C16.586 1.928 14.113.903 11.488.903c-5.442 0-9.866 4.414-9.87 9.846-.001 1.77.476 3.498 1.38 5.03L1.96 21.516l5.88-.154c-1.56.002-1.56.002-.193-.808zm11.396-7.854c-.3-.15-1.77-.874-2.045-.975-.276-.1-.476-.15-.676.15-.2.3-.775.975-.95 1.175-.175.2-.35.225-.65.075-.3-.15-1.267-.467-2.413-1.49-.893-.797-1.496-1.782-1.672-2.08-.176-.3-.018-.462.13-.61.135-.133.3-.35.45-.525.15-.175.2-.3.3-.5s.05-.375-.025-.525c-.075-.15-.676-1.625-.926-2.225-.244-.589-.493-.51-.676-.519-.174-.009-.373-.01-.572-.01-.2 0-.525.075-.8.375-.275.3-1.05 1.025-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.11 3.225 5.12 4.525.715.31 1.273.495 1.71.635.717.228 1.37.195 1.885.118.574-.085 1.77-.724 2.02-1.385.25-.66.25-1.225.175-1.38-.075-.15-.275-.225-.575-.375z"/>
                          </svg>
                          <span>Kirim Form ke WhatsApp</span>
                        </button>
                        
                        {/* Manual validation warning */}
                        {!acceptedTerms && (
                          <p className="text-[10px] text-center text-red-500 font-sans italic">
                            💡 Centang persetujuan di atas untuk melanjutkan pemesanan.
                          </p>
                        )}
                      </div>
                    )}

                  </form>

                  {/* Operational location disclaimer */}
                  <div className="text-[11px] bg-pine-50 p-3 rounded-xl border border-pine-100 flex items-start gap-2 text-pine-700 font-sans leading-snug">
                    <MapPin className="w-4 h-4 text-sunset-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-pine-900">Lokasi Ambil & Kembali:</p>
                      <p className="mt-0.5">{SHOP_INFO.address}</p>
                    </div>
                  </div>

                </div>
              </div>

            </motion.div>
          )}

          {/* TAB 2: EXPLICIT TERMS & CONDITIONS & CO-OPERATION SANKSI EXPLAINED */}
          {activeTab === "terms" && (
            <motion.div
              key="terms-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              <div className="bg-white rounded-2xl border border-pine-200 p-6 md:p-8 shadow-sm">
                
                {/* Intro Title */}
                <div className="text-center max-w-2xl mx-auto mb-8">
                  <div className="w-12 h-12 bg-sunset-100 rounded-full flex items-center justify-center mx-auto mb-3 text-sunset-600">
                    <ShieldAlert className="w-6 h-6" />
                  </div>
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-pine-900">
                    Syarat & Ketentuan Sewa Alat Outdoor
                  </h2>
                  <p className="text-xs sm:text-sm text-pine-600 mt-1">
                    Demi kenyamanan bersama, mohon pelajari tata tertib penyewaan di DASH ADVENTURE Gowa Makassar secara seksama.
                  </p>
                </div>

                {/* Core Rules List */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {RENTAL_TERMS.map((rule, idx) => {
                    let ruleIcon = <Check className="w-4.5 h-4.5 text-pine-600" />;
                    let isCrucial = false;
                    
                    // Highlight sensitive rules
                    if (idx === 1 || idx === 7 || idx === 8 || idx === 9) {
                      ruleIcon = <ShieldAlert className="w-4.5 h-4.5 text-sunset-600" />;
                      isCrucial = true;
                    }

                    return (
                      <div 
                        key={idx} 
                        className={`p-4 rounded-xl border flex gap-3 items-start transition ${
                          isCrucial 
                            ? "bg-sunset-50/20 border-sunset-200" 
                            : "bg-pine-50/10 border-pine-100 hover:bg-pine-50/30"
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          isCrucial ? "bg-sunset-50 text-sunset-500" : "bg-pine-50 text-pine-600"
                        }`}>
                          <span className="font-mono text-xs font-bold">{idx + 1}</span>
                        </div>
                        
                        <div className="text-xs sm:text-sm">
                          <p className={`font-medium leading-relaxed ${isCrucial ? 'text-sunset-900 font-semibold' : 'text-pine-850'}`}>
                            {rule}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Commitment Action box */}
                <div className="mt-8 pt-6 border-t border-pine-100 flex flex-col sm:flex-row items-center justify-between gap-4 bg-pine-50 p-5 rounded-2xl">
                  <div className="text-left">
                    <p className="font-display font-bold text-sm text-pine-900">Butuh Konsultasi Perjalanan atau Ketersediaan Alat?</p>
                    <p className="text-xs text-pine-600 mt-1">Toko kami buka 24 jam untuk melayani pendaki di Gowa & Makassar.</p>
                  </div>
                  <button
                    onClick={() => setActiveTab("catalog")}
                    className="px-5 py-2.5 rounded-xl bg-pine-900 text-white font-display text-sm font-semibold hover:bg-sunset-500 transition-colors shadow-md flex items-center gap-1.5"
                  >
                    <span>Mulai Pilih Alat</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </div>

              {/* Sanksi & Komitmen Ganti Rugi Panel */}
              <div className="bg-red-50/30 border border-red-100 rounded-2xl p-6 flex flex-col md:flex-row gap-5 items-start">
                <div className="w-12 h-12 rounded-xl bg-red-100 hover:bg-red-200 text-red-650 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-6 h-6 text-red-600" />
                </div>
                <div className="text-sm">
                  <h3 className="font-display font-extrabold text-red-950 mb-1">
                    Kebijakan Sanksi, Kerusakan & Kehilangan
                  </h3>
                  <p className="text-red-900/90 leading-relaxed max-w-4xl text-xs sm:text-sm">
                    Penyewa bertanggung jawab penuh atas keutuhan alat. Apabila tenda robek/sobek, frame patah, nesting penyok berlebih, pasak hilang, atau selimut robek, akan dikenakan denda sesuai biaya servis nyata atau ganti unit komparabel. Jaminan identitas asli Anda hanya dapat diambil kembali jika seluruh laporan pengembalian alat selesai diperiksa oleh kru DASH ADVENTURE. Terima kasih atas pengertian dan kerja sama pelestarian alat daki!
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: CUSTOMER REVIEWS & MAPS GEOLOCATION */}
          {activeTab === "reviews" && (
            <motion.div
              key="reviews-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              
              {/* Review Overview with Google maps summary cards */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Visual score card - 4 cols */}
                <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-pine-200 shadow-sm flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-lg text-pine-900 mb-3">Google Maps Reviews</h3>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-5xl font-display font-extrabold text-pine-900">5.0</span>
                      <span className="text-sm font-semibold text-pine-600">dari 5.0</span>
                    </div>
                    
                    {/* Stars row */}
                    <div className="flex gap-0.5 text-sunset-500 mb-4">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-5 h-5 fill-sunset-500" />
                      ))}
                    </div>

                    <p className="text-xs text-pine-600 leading-relaxed">
                      Skor sempurna didasarkan pada testimoni pendaki yang puas dengan kebersihan alat, ketepatan waktu, keramahan pelayanan, dan harga yang sangat ramah kantong siswa/mahasiswa.
                    </p>
                  </div>

                  <div className="border-t border-pine-100 pt-4 mt-6">
                    <p className="text-xs font-mono font-bold text-pine-800 uppercase mb-2">Aspek Skor Tertinggi:</p>
                    <div className="flex flex-col gap-1.5 text-xs text-pine-700">
                      <div className="flex justify-between">
                        <span>Keramahan Admin:</span>
                        <span className="font-bold text-emerald-600">100% (Sangat Ramah)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Kondisinya Bersih & Wangi:</span>
                        <span className="font-bold text-emerald-600">100% (Siap Pakai)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Budget Pelajar:</span>
                        <span className="font-bold text-emerald-600">Rekomendasi Utama ⭐</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* List of true reviews - 8 cols */}
                <div className="lg:col-span-8 space-y-4">
                  <h3 className="font-display font-bold text-lg text-pine-900 mb-3 flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-pine-700" />
                    <span>Daftar Cerita Petualang (11 Ulasan Asli)</span>
                  </h3>

                  <div className="flex flex-col gap-3">
                    {REVIEWS_DATA.map((rev, r_idx) => (
                      <div key={r_idx} className="bg-white p-5 rounded-2xl border border-pine-200 shadow-xs">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-pine-100 flex items-center justify-center font-display font-extrabold text-pine-700">
                              {rev.avatarLetter}
                            </div>
                            <div>
                              <p className="font-display font-bold text-sm text-pine-900">{rev.name}</p>
                              <p className="text-[10px] font-mono text-pine-500">{rev.time}</p>
                            </div>
                          </div>
                          
                          {/* Rating stars */}
                          <div className="flex gap-0.5 text-sunset-500">
                            {Array.from({ length: rev.rating }).map((_, st_idx) => (
                              <Star key={st_idx} className="w-3.5 h-3.5 fill-sunset-500 text-sunset-500" />
                            ))}
                          </div>
                        </div>
                        
                        <p className="text-xs sm:text-sm text-pine-850 leading-relaxed italic">
                          "{rev.text}"
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Call user to review online */}
                  <div className="text-center p-4">
                    <p className="text-xs text-zinc-500 italic">
                      Pernah menyewa alat di DASH ADVENTURE? Bantu kami tumbuh dengan memberikan saran di lokasi resmi google maps!
                    </p>
                  </div>
                </div>

              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* DETAILED GOOGLE MAPS EMBED AND GEO HUB */}
      <section className="bg-white border-y border-pine-200 mt-16 py-12" id="location-hub">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Map Info card left */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="px-3 py-1 rounded-full bg-pine-50 border border-pine-200 text-pine-750 font-bold text-xs uppercase tracking-widest inline-flex items-center gap-1.5 self-start">
              <MapPin className="w-3.5 h-3.5 text-sunset-500" />
              <span>Lokasi Strategis Jalur Malino</span>
            </div>

            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-pine-900">
              Pitstop Wajib Sebelum Mendaki
            </h2>

            <p className="text-xs sm:text-sm text-pine-650 leading-relaxed font-sans">
              Terletak tepat di <strong>Jl. Malino Km.51, Bontojai, Kec. Parangloe</strong>. Sangat menguntungkan bagi pendaki yang berangkat dari Gowa, Makassar, atau Maros karena berada tepat di tepi jalan poros utama menuju puncak Malino Highlands ataupun titik daki Gunung Bawakaraeng (Lembanna). Anda bisa menghemat tenaga dan waktu pengangkutan alat!
            </p>

            <div className="space-y-3 mt-2 text-xs sm:text-sm text-pine-900">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                <p><strong>Buka 24 Jam:</strong> Bisa mengambil atau mengembalikan barang kapan pun di malam/pagi hari sekalipun.</p>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                <p><strong>Parkir Luas & Aman:</strong> Memudahkan bongkar muat alat sewa ke kendaraan/motor pendaki.</p>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                <p><strong>Konsultasi Jalur Gratis:</strong> Kru toko berpengalaman mendaki siap membagikan info kondisi badai gunung terkini.</p>
              </div>
            </div>

            {/* Google maps direction CTA */}
            <div className="flex flex-wrap gap-3 mt-4">
              <a 
                href="https://maps.google.com/?q=DASH+ADVENTURE+Sewa+Alat+Outdoor+Parangloe+Gowa"
                target="_blank" 
                rel="no-referrer"
                className="px-5 py-3 rounded-xl bg-pine-900 text-white font-display text-xs font-bold hover:bg-sunset-500 hover:text-white transition shadow-sm inline-flex items-center gap-2"
              >
                <Navigation className="w-4 h-4" />
                <span>Petunjuk Arah Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a 
                href={`tel:${SHOP_INFO.phone}`}
                className="px-5 py-3 rounded-xl bg-pine-50 hover:bg-pine-100 text-pine-900 font-display text-xs font-bold border border-pine-200 transition inline-flex items-center gap-1.5"
              >
                <Phone className="w-4 h-4 text-pine-600" />
                <span>Telepon: {SHOP_INFO.phone}</span>
              </a>
            </div>
          </div>

          {/* Interactive map visualization right */}
          <div className="lg:col-span-7 bg-pine-50 rounded-2xl overflow-hidden border border-pine-200 h-80 sm:h-96 relative shadow-inner">
            
            {/* Custom high fidelity styled Map card */}
            <div className="absolute inset-0 bg-pine-100/60 flex flex-col items-center justify-center text-center p-6">
              
              {/* Compass Decoration icon */}
              <div className="w-16 h-16 rounded-full bg-white/90 shadow-md flex items-center justify-center mb-4 text-pine-750 animate-bounce">
                <MapPin className="w-8 h-8 text-sunset-500 fill-sunset-500" />
              </div>
              
              <h4 className="font-display font-extrabold text-sm sm:text-base text-pine-900 tracking-tight">
                DASH ADVENTURE SEWA ALAT OUTDOOR GOWA MAKASSAR
              </h4>
              
              <p className="text-xs text-pine-650 max-w-sm mt-1.5 font-sans">
                {SHOP_INFO.address}
              </p>
              
              <p className="text-[10px] text-zinc-500 font-mono mt-0.5 uppercase tracking-wider">
                {SHOP_INFO.coordinates}
              </p>

              {/* Fake Styled Map UI representation for instant offline work */}
              <div className="mt-5 p-3 rounded-xl bg-white border border-pine-150 text-xs shadow-xs max-w-xs flex items-center gap-3">
                <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 inline-block"></span>
                <div className="text-left font-sans">
                  <p className="font-bold text-pine-900">Jalur Bebas Macet Poros Malino</p>
                  <p className="text-[10px] text-pine-500 mt-0.5">Ambil logistik & tenda langsung jalan daki!</p>
                </div>
              </div>

              <div className="absolute bottom-3 right-3 text-[9px] font-mono text-zinc-400">
                Dash Adventure Geographic Tracker v1.0
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="max-w-4xl mx-auto px-4 mt-16">
        <div className="text-center mb-8">
          <h2 className="font-display font-extrabold text-xl sm:text-2xl text-pine-900">
            Sering Ditanyakan (F.A.Q)
          </h2>
          <p className="text-xs sm:text-sm text-pine-600 mt-0.5">
            Pertanyaan umum pelanggan DASH ADVENTURE Gowa Makassar.
          </p>
        </div>

        <div className="space-y-4">
          <div className="bg-white p-5 rounded-xl border border-pine-200">
            <h4 className="font-display font-bold text-sm text-pine-900 mb-1.5">
              Apakah bisa menyewa tenda tanpa membayar DP?
            </h4>
            <p className="text-xs sm:text-sm text-pine-650 leading-relaxed font-sans">
              Sesuai poin 4 aturan Syarat & Ketentuan kami, pemesanan alat wajib menyertakan bukti pembayaran DP minimal 50% untuk mengunci jadwal alat Anda, demi kenyamanan antrean pelanggan lainnya.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-pine-200">
            <h4 className="font-display font-bold text-sm text-pine-900 mb-1.5">
              Bagaimana jika barang yang saya sewa dalam kondisi kotor saat pengembalian?
            </h4>
            <p className="text-xs sm:text-sm text-pine-650 leading-relaxed font-sans">
              Kami memaklumi sisa tanah gunung pada bagian bawah tenda atau matras. Namun untuk kenyamanan, mohon tidak meninggalkan sampah sisa makanan/logistik di dalam tenda atau panci nesting guna mempermudah kru kami menjaga sanitasi alat.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-pine-200">
            <h4 className="font-display font-bold text-sm text-pine-900 mb-1.5">
              Apakah jaminan identitas KTP wajib dari orang yang sama yang memesan?
            </h4>
            <p className="text-xs sm:text-sm text-pine-650 leading-relaxed font-sans">
              Ya. Identitas berupa KTP/SIM/KTM wajib atas nama penyewa itu sendiri dan dalam status masih berlaku, guna memudahkan pelacakan bila terjadi hal-hal tak terduga.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER SPACES */}
      <footer className="text-center mt-20 pt-8 border-t border-pine-150 max-w-7xl mx-auto px-4 text-xs text-pine-600 font-sans">
        <p className="font-display font-bold uppercase tracking-wider text-pine-900 mb-1.5">
          DASH ADVENTURE RENTAL
        </p>
        <p className="font-mono text-[10px] text-zinc-500 mb-4">
          Jl. Malino No.Km.51, Bontojai, Kec. Parangloe, Kabupaten Gowa, Sulawesi Selatan 92173
        </p>
        <p className="max-w-md mx-auto text-[10px] leading-relaxed mb-6 text-zinc-400">
          Aplikasi informasi tarif sewa, draf kalkulator, dan konfirmasi pesan WhatsApp DASH ADVENTURE. Hak cipta dilindungi undang-undang kelompok pecinta alam Sulawesi Selatan.
        </p>
        <div className="flex justify-center gap-4 text-[10px] font-mono text-zinc-500">
          <span>Hike</span>
          <span>•</span>
          <span>Camp</span>
          <span>•</span>
          <span>Explore</span>
          <span>•</span>
          <span>Heal</span>
        </div>
      </footer>

      {/* STICKY BOTTOM INVOICE FOR MOBILE DEVICES */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 z-40">
        {cartDetails.totalItemsCount > 0 && (
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-pine-900 text-white p-4 rounded-xl border border-pine-850 shadow-2xl flex items-center justify-between gap-4"
          >
            <div>
              <p className="text-[10px] font-mono text-sunset-500 uppercase">Keranjang Alat</p>
              <p className="font-display font-bold text-sm">{cartDetails.totalItemsCount} Pcs sewa ({rentalDuration} hari)</p>
              <p className="font-mono text-xs text-gray-200 mt-0.5">Total: <strong className="text-white text-sm">{formatIDR(cartDetails.grandTotal)}</strong></p>
            </div>
            
            <button
              onClick={() => {
                setActiveTab("catalog");
                const sidebarEl = document.getElementById("calculator-sidebar");
                if (sidebarEl) {
                  sidebarEl.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="px-4 py-2.5 rounded-lg bg-sunset-500 hover:bg-sunset-600 text-white font-display text-xs font-bold uppercase tracking-wider shadow-sm transition"
            >
              Isi Data Diri 👉
            </button>
          </motion.div>
        )}
      </div>

    </div>
  );
}
