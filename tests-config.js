/* ============================================================
   tests-config.js  —  نسخه بازنظم‌شده
   ------------------------------------------------------------
   تغییرات نسبت به نسخه قبلی:
     • دسته «شخصیت‌شناسی»: ۸ آزمون (۲ ردیف × ۴)
       MMPI، ۱۶ عاملی کتل، مزاج‌شناسی، MBTI، NEO، کهن‌بولن، هگزاکو، آیزنک
     • دسته «بالینی و تشخیص»: ۸ آزمون
       SCL-90، BDI-II، BAI، GHQ-28، PSQI، OCI-R، میلون ۳، MMPI
     • دسته «عشق و ازدواج»: ۸ آزمون
       گاتمن، دلبستگی بزرگسال، دلبستگی نوجوان، استرنبرگ، رضایت جنسی،
       سازگاری زناشویی، طرحواره یانگ، پنج زبان عشق
     • دسته «استعدادیابی»: ۷ آزمون
       حافظه وکسلر، هوش هیجانی بار-آن، استعداد کلیفتون، هالند،
       DiSC، هوش گاردنر، هوش هیجانی (MSCEIT)
   ============================================================ */

const TESTS_CONFIG = {

    /* =====================================================
       دسته ۱: آزمون‌های شخصیت‌شناسی  (۸ آزمون — ۲ ردیف)
       رنگ دسته: بنفش #7C6BE3
       ===================================================== */
    personality: [

        /* ---------- ردیف اول ---------- */

        {
            title: "MMPI",
            subtitle: "شناخت ساختار شخصیت",
            url: "https://mmpi.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="10" y="12" width="44" height="40" rx="4" fill="#7C6BE3"/>
                <path d="M14 40l6-12 6 6 6-16 6 8 6-4 6 12" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
                <line x1="14" y1="46" x2="50" y2="46" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity="0.55"/>
            </svg>`
        },
        {
            title: "۱۶ عاملی کتل",
            subtitle: "تحلیل ۱۶ بُعد شخصیت",
            url: "https://cattel.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="22" fill="#7C6BE3"/>
                <g fill="#fff">
                    <rect x="16" y="16" width="5" height="5" rx="1"/>
                    <rect x="25" y="16" width="5" height="5" rx="1"/>
                    <rect x="34" y="16" width="5" height="5" rx="1"/>
                    <rect x="43" y="16" width="5" height="5" rx="1"/>
                    <rect x="16" y="25" width="5" height="5" rx="1"/>
                    <rect x="25" y="25" width="5" height="5" rx="1"/>
                    <rect x="34" y="25" width="5" height="5" rx="1"/>
                    <rect x="43" y="25" width="5" height="5" rx="1"/>
                    <rect x="16" y="34" width="5" height="5" rx="1"/>
                    <rect x="25" y="34" width="5" height="5" rx="1"/>
                    <rect x="34" y="34" width="5" height="5" rx="1"/>
                    <rect x="43" y="34" width="5" height="5" rx="1"/>
                    <rect x="16" y="43" width="5" height="5" rx="1"/>
                    <rect x="25" y="43" width="5" height="5" rx="1"/>
                    <rect x="34" y="43" width="5" height="5" rx="1"/>
                    <rect x="43" y="43" width="5" height="5" rx="1"/>
                </g>
            </svg>`
        },
        {
            title: "مزاج‌شناسی",
            subtitle: "۴ خلط و مزاج",
            url: "https://mazaj.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="22" fill="#7C6BE3"/>
                <path d="M32 10v44M10 32h44" stroke="#fff" stroke-width="2" opacity="0.6"/>
                <circle cx="22" cy="22" r="5" fill="#fff"/>
                <circle cx="42" cy="22" r="5" fill="#fff" opacity="0.82"/>
                <circle cx="22" cy="42" r="5" fill="#fff" opacity="0.65"/>
                <circle cx="42" cy="42" r="5" fill="#fff" opacity="0.48"/>
            </svg>`
        },
        {
            title: "MBTI",
            subtitle: "۱۶ تیپ شخصیتی",
            url: "https://mbti.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="10" y="14" width="44" height="36" rx="6" fill="#7C6BE3"/>
                <rect x="14" y="18" width="36" height="28" rx="3" fill="#fff"/>
                <text x="32" y="40" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#7C6BE3" text-anchor="middle">MBTI</text>
            </svg>`
        },

        /* ---------- ردیف دوم ---------- */

        {
            title: "NEO پنج‌عاملی",
            subtitle: "مدل BIG FIVE",
            url: "https://neo5.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="22" fill="#7C6BE3"/>
                <path d="M32 14l5 11 12 1-9 8 3 12-11-7-11 7 3-12-9-8 12-1z" fill="#fff"/>
            </svg>`
        },
        {
            title: "الگوهای کهن‌بولن",
            subtitle: "سبک‌های دلبستگی پایه",
            url: "https://echolife110.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="22" fill="#7C6BE3"/>
                <circle cx="23" cy="24" r="4.5" fill="#fff"/>
                <path d="M17 38c0-4 3-7 6-7s6 3 6 7v5H17z" fill="#fff"/>
                <circle cx="41" cy="32" r="3.5" fill="#fff" opacity="0.78"/>
                <path d="M36 43c0-3 2-5 5-5s5 2 5 5v3h-10z" fill="#fff" opacity="0.78"/>
                <path d="M30 26c3-2 6-2 9 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.7"/>
            </svg>`
        },
        {
            title: "شخصیت هگزاکو",
            subtitle: "۶ بُعد شخصیت",
            url: "https://hexaco.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 10l19 11v22L32 54 13 43V21z" fill="#7C6BE3"/>
                <path d="M32 18l13 7v14L32 46 19 39V25z" fill="#fff" opacity="0.22"/>
                <path d="M32 10v8M13 21l6 4M51 21l-6 4M13 43l6-4M51 43l-6-4M32 54v-8" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
            </svg>`
        },
        {
            title: "شخصیت آیزنک",
            subtitle: "EPQ-R — ۴ خلق پایه",
            url: "https://epqr.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="22" fill="#7C6BE3"/>
                <path d="M14 32h36M32 14v36" stroke="#fff" stroke-width="2.4"/>
                <circle cx="22" cy="22" r="3" fill="#fff"/>
                <circle cx="42" cy="22" r="3" fill="#fff"/>
                <circle cx="22" cy="42" r="3" fill="#fff"/>
                <circle cx="42" cy="42" r="3" fill="#fff"/>
            </svg>`
        }
    ],

    /* =====================================================
       دسته ۲: آزمون‌های بالینی و تشخیص  (۸ آزمون — ۲ ردیف)
       رنگ دسته: مرجانی #E55A6E
       ===================================================== */
    clinical: [

        /* ---------- ردیف اول ---------- */

        {
            title: "SCL-90",
            subtitle: "۹۰ علامت بالینی",
            url: "https://scl90.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 54s-18-11-18-24c0-7 5-12 11-12 3 0 6 2 7 4 1-2 4-4 7-4 6 0 11 5 11 12 0 13-18 24-18 24z" fill="#E55A6E"/>
                <path d="M22 25l3 3 5-5M22 33l3 3 5-5M22 41l3 3 5-5" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                <path d="M36 25h8M36 33h8M36 41h8" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
            </svg>`
        },
        {
            title: "افسردگی Beck II",
            subtitle: "BDI-II — ۲۱ پرسش",
            url: "https://beck.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 54s-18-11-18-24c0-7 5-12 11-12 3 0 6 2 7 4 1-2 4-4 7-4 6 0 11 5 11 12 0 13-18 24-18 24z" fill="#E55A6E"/>
                <path d="M22 26c-2 0-4 2-4 4M42 26c2 0 4 2 4 4" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
                <path d="M25 38h14" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>
            </svg>`
        },
        {
            title: "اضطراب BAI",
            subtitle: "۲۱ پرسش",
            url: "https://beck.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 54s-18-11-18-24c0-7 5-12 11-12 3 0 6 2 7 4 1-2 4-4 7-4 6 0 11 5 11 12 0 13-18 24-18 24z" fill="#E55A6E"/>
                <path d="M22 24l6 4M42 24l-6 4M28 38l4-3 4 3" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/>
            </svg>`
        },
        {
            title: "سلامت عمومی GHQ-28",
            subtitle: "۲۸ پرسش",
            url: "https://ghq28.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 54s-18-11-18-24c0-7 5-12 11-12 3 0 6 2 7 4 1-2 4-4 7-4 6 0 11 5 11 12 0 13-18 24-18 24z" fill="#E55A6E"/>
                <path d="M32 22v12M32 38v3" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
            </svg>`
        },

        /* ---------- ردیف دوم ---------- */

        {
            title: "کیفیت خواب PSQI",
            subtitle: "۱۹ پرسش",
            url: "https://psqi-oci.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M44 38c-8 0-14-6-14-14 0-3 1-5 2-7-7 1-12 7-12 15 0 8 7 15 15 15 6 0 11-3 13-8-1 0-3 0-4-1z" fill="#E55A6E"/>
                <circle cx="46" cy="22" r="2" fill="#E55A6E"/>
                <circle cx="52" cy="28" r="1.5" fill="#E55A6E"/>
                <circle cx="48" cy="14" r="1.2" fill="#E55A6E" opacity="0.7"/>
            </svg>`
        },
        {
            title: "وسواس OCI-R",
            subtitle: "۱۸ پرسش",
            url: "https://psqi-oci.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 54s-18-11-18-24c0-7 5-12 11-12 3 0 6 2 7 4 1-2 4-4 7-4 6 0 11 5 11 12 0 13-18 24-18 24z" fill="#E55A6E"/>
                <circle cx="32" cy="32" r="9" stroke="#fff" stroke-width="2.5" fill="none"/>
                <circle cx="32" cy="32" r="3" fill="#fff"/>
            </svg>`
        },
        {
            title: "میلون ۳",
            subtitle: "MCMI-III",
            url: "https://milon.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 54s-18-11-18-24c0-7 5-12 11-12 3 0 6 2 7 4 1-2 4-4 7-4 6 0 11 5 11 12 0 13-18 24-18 24z" fill="#E55A6E"/>
                <text x="32" y="40" font-family="Sora, sans-serif" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">III</text>
            </svg>`
        },
        {
            title: "MMPI",
            subtitle: "بازآزمایی بالینی",
            url: "https://mmpi.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="10" y="12" width="44" height="40" rx="4" fill="#E55A6E"/>
                <path d="M14 40l6-12 6 6 6-16 6 8 6-4 6 12" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
                <line x1="14" y1="46" x2="50" y2="46" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity="0.55"/>
            </svg>`
        }
    ],

    /* =====================================================
       دسته ۳: آزمون‌های عشق و ازدواج  (۸ آزمون — ۲ ردیف)
       رنگ دسته: صوری #D6477E
       ===================================================== */
    love: [

        /* ---------- ردیف اول ---------- */

        {
            title: "ارزیابی رابطه گاتمن",
            subtitle: "خانه روابط گاتمن",
            url: "",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 12L8 32l4 4 20-16 20 16 4-4z" fill="#D6477E"/>
                <path d="M18 50V34h28v16" stroke="#fff" stroke-width="2.2" fill="none" stroke-linejoin="round"/>
                <path d="M27 42h10v8H27z" fill="#fff"/>
                <path d="M14 50h36" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
            </svg>`
        },
        {
            title: "سبک دلبستگی بزرگسال",
            subtitle: "AAS — روابط بالغ",
            url: "https://love110.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="22" cy="24" r="5" fill="#D6477E"/>
                <path d="M14 44c0-6 4-10 8-10s8 4 8 10v6H14z" fill="#D6477E"/>
                <circle cx="42" cy="24" r="5" fill="#D6477E"/>
                <path d="M34 44c0-6 4-10 8-10s8 4 8 10v6H34z" fill="#D6477E"/>
                <path d="M28 30c2-2 6-2 8 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
                <circle cx="32" cy="32" r="2" fill="#fff"/>
            </svg>`
        },
        {
            title: "انتظار از ازدواج",
            subtitle: "مؤلفه های پیش از ازدواج",
            url: "https://love110.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="22" cy="22" r="6" fill="#D6477E"/>
                <path d="M12 46c0-7 5-12 10-12s10 5 10 12v6H12z" fill="#D6477E"/>
                <circle cx="44" cy="30" r="4" fill="#D6477E" opacity="0.82"/>
                <path d="M38 48c0-4 3-7 6-7s6 3 6 7v4h-12z" fill="#D6477E" opacity="0.82"/>
                <path d="M30 28c4-3 8-3 12 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
            </svg>`
        },
        {
            title: "مثلث عشق استرنبرگ",
            subtitle: "۳ مؤلفه عشق",
            url: "https://love110.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 12l22 38H10z" fill="#D6477E"/>
                <circle cx="32" cy="20" r="3" fill="#fff"/>
                <circle cx="18" cy="46" r="3" fill="#fff"/>
                <circle cx="46" cy="46" r="3" fill="#fff"/>
                <path d="M32 20L18 46M32 20L46 46M18 46h28" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 2" opacity="0.7"/>
            </svg>`
        },

        /* ---------- ردیف دوم ---------- */

        {
            title: "رضایت جنسی",
            subtitle: "سنجش رضایت زوجین",
            url: "https://love110.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 50s-16-10-16-22c0-6 4-10 9-10 3 0 5 2 7 4 2-2 4-4 7-4 5 0 9 4 9 10 0 12-16 22-16 22z" fill="#D6477E"/>
                <path d="M26 30l4-2 4 2-1 5-3 2-3-2z" fill="#fff"/>
                <path d="M32 22v-3M32 42v-3M22 32h-3M42 32h3" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity="0.8"/>
            </svg>`
        },
        {
            title: "سازگاری زناشویی",
            subtitle: "RDAS — اسپانیر",
            url: "https://love110.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 40s-10-6-10-14c0-4 3-7 7-7 2 0 4 1 5 3M42 40s10-6 10-14c0-4-3-7-7-7-2 0-4 1-5 3" fill="#D6477E"/>
                <path d="M22 40c0 5 4 9 10 9s10-4 10-9" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
            </svg>`
        },
        {
            title: "طرحواره یانگ",
            subtitle: "YSQ — طرحواره‌های ناسازگار",
            url: "https://young.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="22" fill="#D6477E"/>
                <path d="M20 22h10v6c0 2 2 4 4 4h2v8H26v-6c0-2-2-4-4-4h-2z" fill="#fff"/>
                <path d="M40 26h6c0-2-2-4-4-4h-2v-2c0-2 2-4 4-4 2 0 4 2 4 4 2 0 4 2 4 4 0 2-2 4-4 4z" fill="#fff" opacity="0.85"/>
            </svg>`
        },
        {
            title: "پنج زبان عشق",
            subtitle: "چپمن — ۵ زبان",
            url: "https://love110.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="22" fill="#D6477E"/>
                <g fill="#fff">
                    <rect x="14" y="20" width="8" height="6" rx="2"/>
                    <rect x="24" y="30" width="8" height="6" rx="2"/>
                    <rect x="34" y="20" width="8" height="6" rx="2"/>
                    <rect x="42" y="30" width="8" height="6" rx="2"/>
                    <rect x="28" y="40" width="14" height="6" rx="2"/>
                </g>
            </svg>`
       },

        /* ---------- ردیف سوم ---------- */

        {
            title: "رضایت زناشویی",
            subtitle: "سنجش آزمون انریچ",
            url: "https://love110.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 50s-16-10-16-22c0-6 4-10 9-10 3 0 5 2 7 4 2-2 4-4 7-4 5 0 9 4 9 10 0 12-16 22-16 22z" fill="#D6477E"/>
                <path d="M26 30l4-2 4 2-1 5-3 2-3-2z" fill="#fff"/>
                <path d="M32 22v-3M32 42v-3M22 32h-3M42 32h3" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity="0.8"/>
            </svg>`
        },
        {
            title: "سازگاری ازدواج",
            subtitle: "فرم الف-ب دکتر سینگ",
            url: "https://love110.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 40s-10-6-10-14c0-4 3-7 7-7 2 0 4 1 5 3M42 40s10-6 10-14c0-4-3-7-7-7-2 0-4 1-5 3" fill="#D6477E"/>
                <path d="M22 40c0 5 4 9 10 9s10-4 10-9" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
            </svg>`
        }
    ],

    /* =====================================================
       دسته ۴: آزمون‌های استعدادیابی  (۷ آزمون — ۲ ردیف)
       رنگ دسته: طلایی #E0A23A
       ===================================================== */
    talent: [

        /* ---------- ردیف اول ---------- */

        {
            title: "حافظه وکسلر",
            subtitle: "WMS — ارزیابی حافظه",
            url: "https://wechsler.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="22" fill="#E0A23A"/>
                <path d="M22 26c0-4 4-6 8-6s8 2 8 6v10c0 4-4 6-8 6s-8-2-8-6z" fill="#fff"/>
                <path d="M40 26h6v10h-6" stroke="#fff" stroke-width="2" fill="none" stroke-linejoin="round"/>
                <line x1="26" y1="31" x2="34" y2="31" stroke="#E0A23A" stroke-width="2"/>
                <line x1="26" y1="35" x2="32" y2="35" stroke="#E0A23A" stroke-width="2"/>
            </svg>`
        },
        {
            title: "هوش هیجانی بار-آن",
            subtitle: "EQ-i — مدل بار-آن",
            url: "https://baron-gardner.zite.so",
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
            title: "استعداد کلیفتون",
            subtitle: "CliftonStrengths",
            url: "https://clifton.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 12l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1z" fill="#E0A23A"/>
                <circle cx="32" cy="32" r="6" fill="#fff"/>
            </svg>`
        },
        {
            title: "رغبت‌سنج شغلی هالند",
            subtitle: "RIASEC — ۶ تیپ شغلی",
            url: "اhttps://eq-dutch.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="22" fill="#E0A23A"/>
                <g fill="#fff">
                    <polygon points="32,16 36,18 36,22 32,24 28,22 28,18"/>
                    <polygon points="46,24 50,26 50,30 46,32 42,30 42,26"/>
                    <polygon points="46,40 50,42 50,46 46,48 42,46 42,42"/>
                    <polygon points="32,48 36,50 36,54 32,56 28,54 28,50"/>
                    <polygon points="18,40 22,42 22,46 18,48 14,46 14,42"/>
                    <polygon points="18,24 22,26 22,30 18,32 14,30 14,26"/>
                </g>
            </svg>`
        },

        /* ---------- ردیف دوم ---------- */

        {
            title: "تیپ شخصیتی DiSC",
            subtitle: "سبک رفتاری",
            url: "https://disk.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="12" y="12" width="18" height="18" rx="3" fill="#E0A23A"/>
                <rect x="34" y="12" width="18" height="18" rx="9" fill="#E0A23A" opacity="0.78"/>
                <rect x="12" y="34" width="18" height="18" rx="9" fill="#E0A23A" opacity="0.78"/>
                <rect x="34" y="34" width="18" height="18" rx="3" fill="#E0A23A"/>
            </svg>`
        },
        {
            title: "هوش گاردنر",
            subtitle: "هوش‌های چندگانه",
            url: "https://baron-gardner.zite.so",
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
            title: "هوش هیجانی",
            subtitle: "MSCEIT — مایر-سالووی",
            url: "https://eq-dutch.zite.so",
            image: "",
            svg: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="22" fill="#E0A23A"/>
                <path d="M22 26c0-3 3-5 6-5 2-2 5-2 7 0 2-1 5 0 6 3 3 1 3 4 1 6-1 2-3 3-5 3-2 0-3-1-4-2-1 1-2 2-4 2-3 0-5-2-5-4z" fill="#fff"/>
                <path d="M24 38c3 3 13 3 16 0" stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none"/>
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
        if (test.image) {
            return '<img src="' + escapeHtml(test.image) + '" alt="' + escapeHtml(test.title) +
                   '" style="width:100%;height:100%;object-fit:contain;" ' +
                   'onerror="this.style.display=\'none\'; ' +
                   'var p=this.parentElement; p.innerHTML=window._letterSvg(\'' +
                   escapeHtml(test.title).replace(/'/g, "\\'") + '\',\'' + colors.primary + '\');">';
        }
        if (test.svg && test.svg.trim()) {
            return test.svg;
        }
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
        document.addEventListener("click", function (e) {
            var link = e.target.closest('[data-no-url="1"]');
            if (link) {
                e.preventDefault();
                alert("لینک این آزمون هنوز وارد نشده است.\nلطفاً فایل tests-config.js را ویرایش کنید و در فیلد url آن آزمون، لینک را وارد کنید.");
            }
        });
    }

    function init() {
        Object.keys(TESTS_CONFIG).forEach(function (catKey) {
            renderCategory(catKey, TESTS_CONFIG[catKey]);
        });
        setupAnimations();
        setupNoUrlHandler();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
