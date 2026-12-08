/* ============================================================
   tests-config.js
   ------------------------------------------------------------
   تنها فایلی که برای مدیریت آزمون‌ها باید ویرایش کنید.

   هر دسته یک آرایه از آزمون‌هاست. برای:

   ✦ افزودن آزمون جدید → یک آبجکت دیگر به انتهای آرایه اضافه کنید
   ✦ حذف آزمون → آبجکت آن را از آرایه پاک کنید
   ✦ جابه‌جایی ترتیب → آبجکت‌ها را در آرایه جابه‌جا کنید
   ✦ تغییر نام یا لینک → مقادیر title / subtitle / url را عوض کنید

   هر آزمون این فیلدها را دارد:
   --------------------------------------
     title    : نام آزمون (روی کارت)
     subtitle : توضیح کوتاه (زیر نام)
     url      : لینک آزمون (در تب جدید باز می‌شود)
                خالی بگذارید = کاربر هشدار می‌بیند
     image    : مسیر فایل تصویری لوگو (مثل "images/tests/mbti.png")
                خالی بگذارید = SVG پیش‌فرض یا حرف اول نام
     svg      : (اختیاری) کد SVG سفارشی برای آیکون
                اگر خالی باشد و image هم خالی باشد، یک دایره
                با حرف اول نام آزمون نمایش داده می‌شود
   --------------------------------------

   مثال ساده‌ترین آزمون ممکن:

       {
           title: "آزمون جدید من",
           subtitle: "توضیح کوتاه",
           url: "https://zait.app/t/xxx",
           image: "",
           svg: ""
       }

   ============================================================ */

const TESTS_CONFIG = {

    /* =====================================================
       دسته ۱: آزمون‌های شخصیت‌شناسی
       ===================================================== */
    personality: [
        {
            title: "آزمون MBTI",
            subtitle: "۱۶ تیپ شخصیتی",
            url: "",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="10" y="14" width="44" height="36" rx="6" fill="#7C6BE3"/>
                <rect x="14" y="18" width="36" height="28" rx="3" fill="#fff"/>
                <text x="32" y="40" font-family="Sora, sans-serif" font-size="14" font-weight="700" fill="#7C6BE3" text-anchor="middle">MBTI</text>
            </svg>`
        },
        {
            title: "آزمون NEO پنج عاملی",
            subtitle: "مدل BIG FIVE",
            url: "",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="22" fill="#7C6BE3"/>
                <path d="M14 32l8 8 28-28" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            </svg>`
        },
        {
            title: "آزمون انیاگرام",
            subtitle: "۹ نوع شخصیت",
            url: "",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="22" fill="none" stroke="#7C6BE3" stroke-width="2"/>
                <g stroke="#7C6BE3" stroke-width="2">
                    <line x1="32" y1="10" x2="32" y2="54"/>
                    <line x1="13" y1="21" x2="51" y2="43"/>
                    <line x1="13" y1="43" x2="51" y2="21"/>
                    <line x1="32" y1="10" x2="51" y2="43"/>
                    <line x1="51" y1="43" x2="13" y2="43"/>
                    <line x1="13" y1="43" x2="32" y2="10"/>
                </g>
            </svg>`
        },
        {
            title: "آزمون DiSC",
            subtitle: "سبک رفتاری",
            url: "",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="12" y="12" width="18" height="18" rx="3" fill="#7C6BE3"/>
                <rect x="34" y="12" width="18" height="18" rx="9" fill="#9B8AF0"/>
                <rect x="12" y="34" width="18" height="18" rx="9" fill="#9B8AF0"/>
                <rect x="34" y="34" width="18" height="18" rx="3" fill="#7C6BE3"/>
            </svg>`
        }
    ],

    /* =====================================================
       دسته ۲: آزمون‌های بالینی و تشخیص
       ===================================================== */
    clinical: [
        {
            title: "افسردگی بک (BDI-II)",
            subtitle: "۲۱ پرسش",
            url: "",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 54s-18-11-18-24c0-7 5-12 11-12 3 0 6 2 7 4 1-2 4-4 7-4 6 0 11 5 11 12 0 13-18 24-18 24z" fill="#E55A6E"/>
                <path d="M22 26c-2 0-4 2-4 4M42 26c2 0 4 2 4 4" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
                <path d="M25 36h14" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            title: "اضطراب بک (BAI)",
            subtitle: "۲۱ پرسش",
            url: "",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 54s-18-11-18-24c0-7 5-12 11-12 3 0 6 2 7 4 1-2 4-4 7-4 6 0 11 5 11 12 0 13-18 24-18 24z" fill="#E55A6E"/>
                <path d="M22 24l6 4M42 24l-6 4M28 36l4-3 4 3" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/>
            </svg>`
        },
        {
            title: "وسواس (OCI-R)",
            subtitle: "۱۸ پرسش",
            url: "",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 54s-18-11-18-24c0-7 5-12 11-12 3 0 6 2 7 4 1-2 4-4 7-4 6 0 11 5 11 12 0 13-18 24-18 24z" fill="#E55A6E"/>
                <circle cx="32" cy="32" r="9" stroke="#fff" stroke-width="2.5" fill="none"/>
                <circle cx="32" cy="32" r="3" fill="#fff"/>
            </svg>`
        },
        {
            title: "سلامت عمومی (GHQ-28)",
            subtitle: "۲۸ پرسش",
            url: "",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 54s-18-11-18-24c0-7 5-12 11-12 3 0 6 2 7 4 1-2 4-4 7-4 6 0 11 5 11 12 0 13-18 24-18 24z" fill="#E55A6E"/>
                <path d="M32 22v12M32 38v2" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
            </svg>`
        },
        {
            title: "کیفیت خواب (PSQI)",
            subtitle: "۱۹ پرسش",
            url: "",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M44 38c-8 0-14-6-14-14 0-3 1-5 2-7-7 1-12 7-12 15 0 8 7 15 15 15 6 0 11-3 13-8-1 0-3 0-4-1z" fill="#E55A6E"/>
                <circle cx="46" cy="22" r="2" fill="#E55A6E"/>
                <circle cx="52" cy="28" r="1.5" fill="#E55A6E"/>
            </svg>`
        }
    ],

    /* =====================================================
       دسته ۳: آزمون‌های عشق و ازدواج
       ===================================================== */
    love: [
        {
            title: "رضایت زناشویی ENRICH",
            subtitle: "۴۷ پرسش",
            url: "",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 52s-16-10-16-21c0-6 4-10 9-10 3 0 5 2 7 4 2-2 4-4 7-4 5 0 9 4 9 10 0 11-16 21-16 21z" fill="#D6477E"/>
                <path d="M22 28h20M22 33h20M26 38h12" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            title: "سبک دلبستگی",
            subtitle: "روابط عاطفی",
            url: "",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 52s-16-10-16-21c0-6 4-10 9-10 3 0 5 2 7 4 2-2 4-4 7-4 5 0 9 4 9 10 0 11-16 21-16 21z" fill="#D6477E"/>
                <path d="M25 28l7 6 7-6" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            </svg>`
        },
        {
            title: "سازگاری زناشایی (DAS)",
            subtitle: "اسپانیر",
            url: "",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 40s-10-6-10-14c0-4 3-7 7-7 2 0 4 1 5 3M42 40s10-6 10-14c0-4-3-7-7-7-2 0-4 1-5 3" fill="#D6477E"/>
                <path d="M22 40c0 5 4 9 10 9s10-4 10-9" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
            </svg>`
        },
        {
            title: "مقیاس تعهد زوجین",
            subtitle: "روابط بلندمدت",
            url: "",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="22" fill="#D6477E"/>
                <path d="M22 32h20M32 22v20" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
                <circle cx="32" cy="32" r="8" fill="none" stroke="#fff" stroke-width="2"/>
            </svg>`
        }
    ],

    /* =====================================================
       دسته ۴: آزمون‌های استعدادیابی
       ===================================================== */
    talent: [
        {
            title: "هوش هیجانی",
            subtitle: "برادبری-گریوز",
            url: "",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="22" fill="#E0A23A"/>
                <circle cx="25" cy="28" r="2.5" fill="#fff"/>
                <circle cx="39" cy="28" r="2.5" fill="#fff"/>
                <path d="M22 38c3 4 17 4 20 0" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/>
                <path d="M32 10v-6M32 60v-6M10 32h-6M60 32h-6" stroke="#E0A23A" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            title: "تاب‌آوری (CD-RISC)",
            subtitle: "کانر-دیویدسن",
            url: "",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 54s-18-11-18-24c0-7 5-12 11-12 3 0 6 2 7 4 1-2 4-4 7-4 6 0 11 5 11 12 0 13-18 24-18 24z" fill="#E0A23A"/>
                <path d="M20 30c4-2 8-2 12 2s8 4 12 2" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none"/>
            </svg>`
        },
        {
            title: "هوش‌های چندگانه",
            subtitle: "گاردنر",
            url: "",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="22" fill="#E0A23A"/>
                <g fill="#fff">
                    <circle cx="32" cy="18" r="3"/>
                    <circle cx="46" cy="32" r="3"/>
                    <circle cx="32" cy="46" r="3"/>
                    <circle cx="18" cy="32" r="3"/>
                    <circle cx="42" cy="22" r="2.5"/>
                    <circle cx="42" cy="42" r="2.5"/>
                    <circle cx="22" cy="42" r="2.5"/>
                    <circle cx="22" cy="22" r="2.5"/>
                </g>
            </svg>`
        },
        {
            title: "استعداد کلفتون",
            subtitle: "StrengthsFinder",
            url: "",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 12l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1z" fill="#E0A23A"/>
                <circle cx="32" cy="32" r="6" fill="#fff"/>
            </svg>`
        }
    ]
};


/* ============================================================
   از اینجا به بعد چیزی را تغییر ندهید
   این کد به‌صورت خودکار کارت‌های آزمون را از روی کانفیگ بالا
   می‌سازد و در صفحه قرار می‌دهد.
   ============================================================ */
(function () {
    "use strict";

    // رنگ هر دسته (برای placeholder پیش‌فرض)
    var CATEGORY_COLORS = {
        personality: { primary: "#7C6BE3", bg: "#F4F1FC" },
        clinical:    { primary: "#E55A6E", bg: "#FCEFF2" },
        love:        { primary: "#D6477E", bg: "#FDEFF4" },
        talent:      { primary: "#E0A23A", bg: "#FCF4E6" }
    };

    function escapeHtml(str) {
        if (!str) return "";
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function buildImageHtml(test, colors) {
        // ۱) اگر تصویر فایل داده شده
        if (test.image) {
            return '<img src="' + escapeHtml(test.image) + '" alt="' + escapeHtml(test.title) +
                   '" style="width:100%;height:100%;object-fit:contain;" ' +
                   'onerror="this.style.display=\'none\'; ' +
                   'var p=this.parentElement; p.innerHTML=window._letterSvg(\'' +
                   escapeHtml(test.title).replace(/'/g, "\\'") + '\',\'' + colors.primary + '\');">';
        }
        // ۲) اگر SVG سفارشی داده شده
        if (test.svg && test.svg.trim()) {
            return test.svg;
        }
        // ۳) placeholder پیش‌فرض: دایره با حرف اول
        return letterSvg(test.title, colors.primary);
    }

    function letterSvg(title, color) {
        var letter = (title || "?").trim().charAt(0) || "?";
        return '<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">' +
               '<circle cx="32" cy="32" r="22" fill="' + color + '"/>' +
               '<text x="32" y="40" font-size="24" font-weight="bold" fill="#fff" ' +
               'text-anchor="middle" font-family="Sora, sans-serif">' +
               letter + '</text></svg>';
    }
    // برای استفاده در onerror
    window._letterSvg = letterSvg;

    function buildCardHtml(test, index, colors) {
        var delay = ((index % 4) * 0.1).toFixed(1);
        var url = (test.url && test.url.trim()) ? test.url.trim() : "#";
        var hasUrl = url !== "#";

        var attrs = 'href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer" ' +
                    'class="test-card test-card-anim" ' +
                    'style="transition-delay:' + delay + 's"';
        if (!hasUrl) {
            attrs += ' data-no-url="1"';
        }

        return '<div class="col-6 col-md-4 col-lg-3">' +
                   '<a ' + attrs + '>' +
                       '<div class="test-card-image">' + buildImageHtml(test, colors) + '</div>' +
                       '<h3 class="test-card-title">' + escapeHtml(test.title || "") + '</h3>' +
                       '<p class="test-card-subtitle">' + escapeHtml(test.subtitle || "") +
                           '<i class="fa-solid fa-arrow-up-right-from-square test-card-external-icon"></i>' +
                       '</p>' +
                   '</a>' +
               '</div>';
    }

    function renderCategory(catKey, tests) {
        var section = document.querySelector('[data-category="' + catKey + '"]');
        if (!section) return;
        var container = section.querySelector("[data-tests-container]");
        if (!container) return;

        var colors = CATEGORY_COLORS[catKey] || CATEGORY_COLORS.personality;
        var html = "";
        tests.forEach(function (test, index) {
            html += buildCardHtml(test, index, colors);
        });
        container.innerHTML = html;
    }

    function setupAnimations() {
        // fade-in با IntersectionObserver (بدون وابستگی به WOW)
        var cards = document.querySelectorAll(".test-card-anim");
        if (!("IntersectionObserver" in window)) {
            cards.forEach(function (c) { c.classList.add("is-visible"); });
            return;
        }
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
        cards.forEach(function (c) { observer.observe(c); });
    }

    function setupNoUrlHandler() {
        // روی کارت‌هایی که لینک ندارند، کلیک = هشدار
        document.addEventListener("click", function (e) {
            var link = e.target.closest('[data-no-url="1"]');
            if (link) {
                e.preventDefault();
                alert("لینک این آزمون هنوز وارد نشده است.\nلطفاً فایل tests-config.js را ویرایش کنید و در فیلد url آن آزمون، لینک را وارد کنید.");
            }
        });
    }

    function init() {
        // رندر همه دسته‌ها
        Object.keys(TESTS_CONFIG).forEach(function (catKey) {
            renderCategory(catKey, TESTS_CONFIG[catKey]);
        });
        // راه‌اندازی انیمیشن و هندلر
        setupAnimations();
        setupNoUrlHandler();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
