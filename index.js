// ============================================
// CONFIGURATION - يمكنك تعديل هذه القيم
// ============================================
const CONFIG = {
    whatsappNumber:' 078009251759', // رقم الواتساب (مع كود الدولة)
    phoneNumber: '07800925175',      // رقم الهاتف المحلي
    location: 'najaf'   // العنوان
};

// ============================================
// INITIALIZATION - تهيئة الموقع
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة السلايدر
    initializeSwiper();
    
    // إعداد القائمة المنسدلة
    setupMobileMenu();
    
    // إعداد الفلاتر
    setupFilters();
    
    // إعداد النموذج
    setupContactForm();
    
    // إعداد التمرير السلس
    setupSmoothScroll();
    
    // إعداد تفاصيل المنتجات
    setupProductDetails();
    
    // إعداد إغلاق النافذة المنبثقة
    setupModalClose();
});

// ============================================
// MOBILE MENU - القائمة للموبايل
// ============================================
function setupMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    
    if (!menuToggle || !mainNav) return;
    
    // عند النقر على زر القائمة
    menuToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        mainNav.classList.toggle('active');
        this.innerHTML = mainNav.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // إغلاق القائمة عند النقر على رابط
    document.querySelectorAll('.nav-list a, .dropdown-menu a').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // إغلاق القائمة عند النقر خارجها
    document.addEventListener('click', function(e) {
        if (!menuToggle.contains(e.target) && !mainNav.contains(e.target)) {
            mainNav.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
}

// ============================================
// SWIPER INITIALIZATION - تهيئة السلايدر
// ============================================
function initializeSwiper() {
    const swiper = new Swiper('.swiper-container', {
        slidesPerView: 1,
        spaceBetween: 0,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        speed: 800
    });
}

// ============================================
// FILTERS - الفلاتر
// ============================================
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // إزالة النشط من جميع الأزرار
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // إضافة النشط للزر المحدد
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            // تصفية المنتجات
            productCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ============================================
// PRODUCT DETAILS - تفاصيل المنتجات
// ============================================
function setupProductDetails() {
    // بيانات المنتجات (من HTML)
    const productData = {
        1: {
            name: "بروتين مصل اللبن الذهبي 2 كجم",
            category: "بروتين",
            price: "180 ريال",
            brand: "Gold Standard",
            description: "بروتين عالي الجودة، مصنوع من مصل اللبن المعزول، سريع الامتصاص لبناء العضلات والتعافي. مثالي للاستخدام بعد التمرين.",
            image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=400&q=80",
            whatsappMessage: "أريد شراء بروتين مصل اللبن الذهبي 2 كجم"
        },
        2: {
            name: "كرياتين مونوهيدرات 500 جرام",
            category: "كرياتين",
            price: "95 ريال",
            brand: "Pure Creatine",
            description: "كرياتين نقي عالي الجودة لزيادة القوة وتحسين الأداء الرياضي. مناسب لجميع أنواع الرياضات.",
            image: "https://images.unsplash.com/photo-1623874106689-19c8d4cbd4c8?auto=format&fit=crop&w=400&q=80",
            whatsappMessage: "أريد شراء كرياتين مونوهيدرات 500 جرام"
        },
        3: {
            name: "أحماض أمينية BCAA",
            category: "أحماض أمينية",
            price: "120 ريال",
            brand: "XTEND",
            description: "مكمل BCAA لتعافي العضلات ومنع الهدم أثناء التمرين. نسبة مثالية 2:1:1.",
            image: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=400&q=80",
            whatsappMessage: "أريد شراء أحماض أمينية BCAA"
        },
        4: {
            name: "بري ووركأوت للطاقة",
            category: "طاقة",
            price: "85 ريال",
            brand: "C4",
            description: "مكمل قبل التمرين لزيادة الطاقة والتركيز والأداء. خالي من السكر.",
            image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=400&q=80",
            whatsappMessage: "أريد شراء بري ووركأوت للطاقة"
        },
        5: {
            name: "بروتين كازين 1.8 كجم",
            category: "بروتين",
            price: "200 ريال",
            brand: "Casein Pro",
            description: "بروتين كازين للاستخدام الليلي، يمتص ببطء لمدة 8 ساعات. مثالي قبل النوم.",
            image: "https://images.unsplash.com/photo-1627485937980-221c6c8e6c5a?auto=format&fit=crop&w=400&q=80",
            whatsappMessage: "أريد شراء بروتين كازين 1.8 كجم"
        },
        6: {
            name: "مكمل حرق الدهون",
            category: "طاقة",
            price: "110 ريال",
            brand: "Thermo Burn",
            description: "مكمل حراري لتعزيز حرق الدهون وزيادة التمثيل الغذائي. مكونات طبيعية.",
            image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80",
            whatsappMessage: "أريد شراء مكمل حرق الدهون"
        },
        7: {
            name: "جلوتامين 400 جرام",
            category: "أحماض أمينية",
            price: "90 ريال",
            brand: "Glutamine Pure",
            description: "جلوتامين نقي لتعافي العضلات وتقوية المناعة. نقاوة 99%.",
            image: "https://images.unsplash.com/photo-1584467735871-8db9ac8d0915?auto=format&fit=crop&w=400&q=80",
            whatsappMessage: "أريد شراء جلوتامين 400 جرام"
        },
        8: {
            name: "كرياتين HCL 300 جرام",
            category: "كرياتين",
            price: "130 ريال",
            brand: "Con-Cret",
            description: "كرياتين HCL عالي الذوبان، أكثر فعالية وسرعة امتصاص. سهل على المعدة.",
            image: "https://images.unsplash.com/photo-1597074861083-9b2ca4e7e754?auto=format&fit=crop&w=400&q=80",
            whatsappMessage: "أريد شراء كرياتين HCL 300 جرام"
        }
    };
    
    // تخزين البيانات في المتغير العام
    window.productData = productData;
}

// ============================================
// SHOW PRODUCT DETAILS - عرض تفاصيل المنتج
// ============================================
function showProductDetails(productId) {
    const product = window.productData[productId];
    if (!product) return;
    
    // تعبئة البيانات في النافذة المنبثقة
    document.getElementById('modalProductImage').src = product.image;
    document.getElementById('modalProductImage').alt = product.name;
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalProductCategory').textContent = product.category;
    document.getElementById('modalProductPrice').textContent = product.price;
    document.getElementById('modalProductBrand').innerHTML = `<strong>العلامة التجارية:</strong> ${product.brand}`;
    document.getElementById('modalProductDescription').textContent = product.description;
    
    // تحديث زر الشراء
    const buyButton = document.getElementById('modalBuyButton');
    buyButton.onclick = function() {
        buyProduct(productId);
    };
    
    // إظهار النافذة
    const modal = document.getElementById('productModal');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    modal.style.display = 'none';
    document.body.style.overflow = '';
}

// ============================================
// MODAL CLOSE SETUP - إعداد إغلاق النافذة
// ============================================
function setupModalClose() {
    // إغلاق النافذة عند النقر على الخلفية
    document.getElementById('productModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeProductModal();
        }
    });
    
    // إغلاق النافذة بالزر ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeProductModal();
        }
    });
}

// ============================================
// BUY PRODUCT - شراء المنتج
// ============================================
function buyProduct(productId) {
    const product = window.productData[productId];
    if (!product) return;
    
    const message = encodeURIComponent(product.whatsappMessage);
    window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${message}`, '_blank');
    
    // إغلاق نافذة التفاصيل
    closeProductModal();
}

// ============================================
// OPEN WHATSAPP - فتح واتساب
// ============================================
function openWhatsApp() {
    const message = encodeURIComponent("مرحباً، أريد الاستفسار عن المنتجات");
    window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${message}`, '_blank');
}

// ============================================
// CONTACT FUNCTIONS - وظائف التواصل
// ============================================
function callPhone() {
    window.location.href = `tel:${CONFIG.phoneNumber}`;
}

function openLocation() {
    const address = CONFIG.location;
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`, '_blank');
}

function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = this.querySelector('input[type="text"]').value;
        const phone = this.querySelector('input[type="tel"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        const fullMessage = `رسالة جديدة من موقع POWERSUPP:\n\nالاسم: ${name}\nالهاتف: ${phone}\nالبريد: ${email || 'غير محدد'}\n\nالرسالة:\n${message}`;
        
        window.open(`https://wa.me/07800925175${CONFIG.whatsappNumber}?text=${encodeURIComponent(fullMessage)}`, '_blank');
        
        // إظهار رسالة نجاح
        alert('تم إرسال رسالتك بنجاح! سيتم التواصل معك قريباً.');
        
        // إعادة تعيين النموذج
        this.reset();
    });
}

// ============================================
// SCROLL FUNCTIONS - وظائف التمرير
// ============================================
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#home') return;
            
            e.preventDefault();
            scrollToSection(href.substring(1));
        });
    });
}

function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const headerHeight = document.querySelector('header').offsetHeight;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerHeight - 20;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

function scrollToProducts() {
    scrollToSection('products');
}

function scrollToContact() {
    scrollToSection('contact');
}

// ============================================
// EXPORT FUNCTIONS FOR HTML - تصدير الدوال للاستخدام في HTML
// ============================================
window.openWhatsApp = openWhatsApp;
window.buyProduct = buyProduct;
window.showProductDetails = showProductDetails;
window.closeProductModal = closeProductModal;
window.callPhone = callPhone;
window.openLocation = openLocation;
window.scrollToProducts = scrollToProducts;
window.scrollToContact = scrollToContact;