/* 
================================================================
 AHMED REFAAT ELSAYED - PORTFOLIO JAVASCRIPT
 ================================================================
 Description: Interactive logic, bilingual translations, theme
              switching, animations, scroll reveal, and forms.
================================================================
*/

// -------------------------------------------------------------
// 1. BILINGUAL TRANSLATION DICTIONARY
// -------------------------------------------------------------
const translations = {
    en: {
        // Navigation
        "nav-home": "Home",
        "nav-about": "About",
        "nav-expertise": "Expertise",
        "nav-skills": "Skills",
        "nav-experience": "Experience",
        "nav-edu-certs": "Education",
        "nav-contact": "Contact",

        // Hero
        "hero-welcome": "Welcome to my Portfolio",
        "hero-name": "Ahmed Refaat Elsayed",
        "hero-iam": "I am a specialized",
        "hero-desc": "Accountant with more than five years of professional experience in accounting operations, financial reporting, ERP systems, and administrative support. Dedicated to accuracy, continuous improvement, and helping organizations make informed financial decisions.",
        "btn-contact": "Contact Me",
        "btn-cv": "Download CV",
        "badge-exp": "Years of Exp.",

        // About Me
        "about-subtitle": "My Biography",
        "about-title": "About Me",
        "about-curr-emp-title": "Current Role & Details",
        "about-curr-emp": "Current Employer",
        "about-period": "Employment Period",
        "about-period-val": "June 2022 – Present",
        "about-location": "Location",
        "about-location-val": "Sakaka, Al Jawf, Saudi Arabia",
        "about-email": "Email",
        "about-phone": "Phone",
        "about-philosophy-title": "Core Philosophy",
        "about-philosophy-text": "My professional philosophy centers on absolute accuracy and integrity in all financial operations. I believe in continuous learning to stay ahead in a dynamic regulatory environment, maximizing financial efficiency, and providing clear, data-driven insights that support better business decisions and foster long-term organizational growth.",

        // Core Expertise
        "expertise-subtitle": "What I Do Best",
        "expertise-title": "Core Expertise",
        "exp-title-1": "Financial Reporting",
        "exp-desc-1": "Preparing comprehensive balance sheets, income statements, and cash flow reports that accurately reflect organizational financial positions.",
        "exp-title-2": "Payroll Processing",
        "exp-desc-2": "Managing employee payroll calculations, benefits, social insurance deductions, and compliance with local labor regulations.",
        "exp-title-3": "Microsoft Dynamics ERP",
        "exp-desc-3": "Utilizing and custom managing enterprise resource planning modules to automate and streamline general ledgers and operational records.",
        "exp-title-4": "Financial Documentation",
        "exp-desc-4": "Ensuring precise archiving, matching, and preparation of auditing-ready receipts, journals, and reconciliation files.",
        "exp-title-5": "Administrative Operations",
        "exp-desc-5": "Coordinating office administration duties, procurement logistics, and facilitating inter-departmental communications.",
        "exp-title-6": "Microsoft Office Productivity",
        "exp-desc-6": "Advanced application of spreadsheet systems (Excel formulas, pivots, VLOOKUPs) and database synchronization for financial reporting.",

        // Skills
        "skills-subtitle": "Professional Toolkit",
        "skills-title": "Core Skills",
        "skills-cat-accounting": "Accounting & Finance",
        "skills-cat-erp": "ERP & Software",
        "skills-cat-office": "Microsoft Office",
        "skills-cat-soft": "Professional Skills",
        "tag-fin-rep": "Financial Reporting",
        "tag-gen-led": "General Ledger",
        "tag-payroll": "Payroll",
        "tag-ap": "Accounts Payable",
        "tag-ar": "Accounts Receivable",
        "tag-bank-rec": "Bank Reconciliation",
        "tag-petty": "Petty Cash",
        "tag-admin-ops": "Administrative Operations",
        "tag-ms-dynamics": "Microsoft Dynamics",
        "tag-dentic": "Dentic Medical ERP",
        "tag-excel": "Microsoft Excel (Advanced)",
        "tag-word": "Microsoft Word",
        "tag-outlook": "Microsoft Outlook",
        "tag-powerpoint": "Microsoft PowerPoint",
        "tag-analytic": "Analytical Thinking",
        "tag-detail": "Attention to Detail",
        "tag-time": "Time Management",
        "tag-comm": "Communication",
        "tag-team": "Teamwork",
        "tag-problem": "Problem Solving",

        // Experience
        "experience-subtitle": "Career Path",
        "experience-title": "Work Experience",
        "exp3-date": "June 2023 – Present",
        "exp3-role": "Financial Accountant",
        "exp3-company": "SATC (Al Sebq Al Arabi Trading & Contracting)",
        "exp3-loc": "Saudi Arabia",
        "exp3-bullet-1": "Manage daily accounting operations and prepare general ledger journal entries with extreme attention to detail.",
        "exp3-bullet-2": "Prepare monthly and annual financial statements and reporting packages to help executives assess business performance.",
        "exp3-bullet-3": "Utilize Microsoft Dynamics ERP to coordinate accounts receivable, accounts payable, client balances, and vendor audits.",
        "exp3-bullet-4": "Oversee employee payroll administration, benefits, and deductions compliant with Saudi labor regulations.",
        "exp3-bullet-5": "Perform bank reconciliation processes and audit petty cash disbursements, reducing operational variances.",
        "exp3-bullet-6": "Provide administrative support and ensure structured, audit-ready archiving of financial receipts and invoices.",
        "exp2-date": "June 2022 – June 2023",
        "exp2-role": "Accountant (Transportation Division)",
        "exp2-company": "SATC (Al Sebq Al Arabi Trading & Contracting)",
        "exp2-loc": "Saudi Arabia",
        "exp2-bullet-1": "Manage all procurement operations specifically for the transportation division, ensuring cost efficiency.",
        "exp2-bullet-2": "Utilize Microsoft Dynamics ERP to issue purchase orders, record journal entries, and track logistics expenses.",
        "exp2-bullet-3": "Maintain and reconcile petty cash funds, and audit invoices to ensure complete compliance and audit readiness.",
        "exp2-bullet-4": "Provide comprehensive administrative support and archive financial and operational records for the transport division.",
        "exp2-bullet-5": "Oversee and coordinate logistics, transport schedules, and resource planning for the division.",
        "exp1-date": "January 2021 – June 2022",
        "exp1-role": "Sales Representative",
        "exp1-company": "Tashyeed Al Sharq for Furniture",
        "exp1-loc": "Saudi Arabia",
        "exp1-bullet-1": "Perform field marketing operations for the company to expand market reach and discover new retail opportunities.",
        "exp1-bullet-2": "Prepare price quotations and formal proposals for retail and commercial clients.",
        "exp1-bullet-3": "Establish communication channels, follow up with customers, and resolve potential client issues.",
        "exp1-bullet-4": "Support clients before and after sales, delivering high-quality customer care and securing repeat business.",
        "exp1-bullet-5": "Work under pressure, achieve sales targets, and effectively handle market competition.",
        "exp1-bullet-6": "Persuade, negotiate, showcase product advantages, and professionally address client objections.",
        "exp1-bullet-7": "Prepare detailed sales reports and analyze performance results to optimize sales strategies.",

        // Education & Certifications
        "edu-subtitle": "Degrees & Credentials",
        "edu-title": "Education & Certifications",
        "edu-column-title": "Education",
        "edu-degree": "Bachelor of Commerce",
        "edu-univ": "Faculty of Commerce, Mansoura University",
        "edu-desc": "Specialized in Accounting and Business Finance, receiving strong academic grounding in ledger management, auditing principles, and corporate finance.",
        "lang-column-title": "Languages",
        "lang-arabic": "Arabic",
        "lang-native": "Native",
        "lang-english": "English",
        "lang-proficient": "Good Working Proficiency",
        "certs-column-title": "Professional Certifications",
        "cert-pfa": "Professional Financial Accountant (PFA)",
        "cert-pfa-desc": "Comprehensive certification covering advanced financial accounting, taxation, and budgeting.",
        "cert-excel": "Advanced Microsoft Excel",
        "cert-excel-desc": "Deep dive into logic formulations, lookups, pivots, dashboards, and automated financial templates.",
        "cert-icdl": "ICDL (International Computer Driving License)",
        "cert-icdl-desc": "Validation of essential digital computing, database entry, and word processing skills.",

        // Contact
        "contact-subtitle": "Get in Touch",
        "contact-title": "Contact Me",
        "contact-email-lbl": "Email",
        "contact-phone-lbl": "Phone",
        "contact-whatsapp-lbl": "WhatsApp",
        "contact-linkedin-lbl": "LinkedIn",
        "contact-location-lbl": "Location",
        "contact-location-val": "Sakaka, Al Jawf, Saudi Arabia",
        "form-name": "Your Name",
        "form-email": "Your Email",
        "form-subject": "Subject",
        "form-message": "Message",
        "form-submit": "Send Message",

        // Footer
        "footer-desc": "Professional accountant specialized in financial efficiency and corporate decision support.",
        "footer-copy": "Ahmed Refaat Elsayed. All rights reserved.",

        // Feedback / System
        "feedback-sending": "Sending your message...",
        "feedback-success": "Thank you! Your message was sent successfully.",
        "feedback-error": "Oops! Something went wrong. Please check your network and try again.",
        "cv-alert": "Starting CV generation print view. Please choose 'Save as PDF' to download your CV."
    },
    ar: {
        // Navigation
        "nav-home": "الرئيسية",
        "nav-about": "من أنا",
        "nav-expertise": "مجالات الخبرة",
        "nav-skills": "المهارات",
        "nav-experience": "الخبرة المهنية",
        "nav-edu-certs": "التعليم والشهادات",
        "nav-contact": "اتصل بي",

        // Hero
        "hero-welcome": "مرحباً بكم في موقعي التعريفي",
        "hero-name": "أحمد رفعت السيد",
        "hero-iam": "أنا محاسب متخصص في",
        "hero-desc": "محاسب ذو خبرة مهنية تزيد عن خمس سنوات في العمليات المحاسبية، والتقارير المالية، وأنظمة تخطيط موارد المؤسسات (ERP)، والدعم الإداري. ملتزم بالدقة، والتطوير المستمر، ومساعدة المؤسسات في اتخاذ قرارات مالية مدروسة.",
        "btn-contact": "تواصل معي",
        "btn-cv": "تحميل السيرة الذاتية",
        "badge-exp": "سنوات الخبرة",

        // About Me
        "about-subtitle": "سيرتي الذاتية",
        "about-title": "من أنا",
        "about-curr-emp-title": "الدور الحالي والتفاصيل",
        "about-curr-emp": "صاحب العمل الحالي",
        "about-period": "فترة العمل",
        "about-period-val": "يونيو 2022 – الحاضر",
        "about-location": "الموقع الحالي",
        "about-location-val": "سكاكا، الجوف، المملكة العربية السعودية",
        "about-email": "البريد الإلكتروني",
        "about-phone": "رقم الهاتف",
        "about-philosophy-title": "الفلسفة المهنية الأساسية",
        "about-philosophy-text": "تتمحور فلسفتي المهنية حول الدقة المطلقة والنزاهة في جميع العمليات المالية. أؤمن بالتعلم المستمر للبقاء في الصدارة في بيئة تنظيمية ديناميكية، وتحقيق أقصى قدر من الكفاءة المالية، وتقديم رؤى واضحة قائمة على البيانات تدعم قرارات الأعمال الأفضل وتعزز النمو التنظيمي على المدى الطويل.",

        // Core Expertise
        "expertise-subtitle": "ما أتقنه",
        "expertise-title": "مجالات الخبرة الأساسية",
        "exp-title-1": "إعداد التقارير المالية",
        "exp-desc-1": "إعداد الميزانيات العمومية الشاملة، وقوائم الدخل، وتقارير التدفقات النقدية التي تعكس بدقة المراكز المالية للمؤسسة.",
        "exp-title-2": "معالجة وإعداد الرواتب",
        "exp-desc-2": "إدارة حسابات رواتب الموظفين والمزايا واستقطاعات التأمينات الاجتماعية والامتثال لأنظمة العمل المحلية.",
        "exp-title-3": "نظام مايكروسوفت داينامكس ERP",
        "exp-desc-3": "استخدام وإدارة وحدات تخطيط موارد المؤسسات لأتمتة وتبسيط دفاتر الأستاذ العام والتقارير التشغيلية.",
        "exp-title-4": "التوثيق المالي والأرشفة",
        "exp-desc-4": "ضمان الأرشفة الدقيقة، والمطابقة، وإعداد المقبوضات الدفترية، وقيود اليومية، وملفات تسوية الحسابات الجاهزة للمراجعة.",
        "exp-title-5": "العمليات الإدارية",
        "exp-desc-5": "تنسيق مهام الإدارة المكتبية، ولوجستيات المشتريات، وتسهيل الاتصالات والمراسلات بين الإدارات المختلفة.",
        "exp-title-6": "إنتاجية برامج مايكروسوفت أوفيس",
        "exp-desc-6": "الاستخدام المتقدم لأنظمة الجداول الحسابية (معادلات إكسل، الجداول المحورية، VLOOKUP) ومزامنتها للتقارير المالية.",

        // Skills
        "skills-subtitle": "الأدوات المهنية",
        "skills-title": "المهارات الأساسية",
        "skills-cat-accounting": "المحاسبة والمالية",
        "skills-cat-erp": "أنظمة تخطيط الموارد ERP",
        "skills-cat-office": "مايكروسوفت أوفيس",
        "skills-cat-soft": "المهارات الشخصية",
        "border-radius-sm": "8px",
        "tag-fin-rep": "التقارير المالية",
        "tag-gen-led": "الدفتر العام",
        "tag-payroll": "مسير الرواتب",
        "tag-ap": "الحسابات الدائنة",
        "tag-ar": "الحسابات المدينة",
        "tag-bank-rec": "التسوية المصرفية",
        "tag-petty": "العهدة النقدية",
        "tag-admin-ops": "العمليات الإدارية",
        "tag-ms-dynamics": "مايكروسوفت داينامكس",
        "tag-dentic": "نظام دينتيك الطبي ERP",
        "tag-excel": "مايكروسوفت إكسل (متقدم)",
        "tag-word": "مايكروسوفت وورد",
        "tag-outlook": "مايكروسوفت أوتلوك",
        "tag-powerpoint": "مايكروسوفت باوربوينت",
        "tag-analytic": "التفكير التحليلي",
        "tag-detail": "الاهتمام بالتفاصيل",
        "tag-time": "إدارة الوقت",
        "tag-comm": "التواصل الفعال",
        "tag-team": "العمل الجماعي",
        "tag-problem": "حل المشكلات",

        // Experience
        "experience-subtitle": "المسار المهني",
        "experience-title": "الخبرة العملية",
        "exp3-date": "يونيو 2023 – الحاضر",
        "exp3-role": "محاسب مالي",
        "exp3-company": "السبق العربي للتجارة والمقاولات (SATC)",
        "exp3-loc": "المملكة العربية السعودية",
        "exp3-bullet-1": "إدارة العمليات المحاسبية اليومية وإعداد قيود اليومية لدفتر الأستاذ العام بدقة متناهية.",
        "exp3-bullet-2": "إعداد البيانات المالية الشهرية والسنوية وحزم التقارير لمساعدة الإدارة التنفيذية في تقييم أداء الأعمال.",
        "exp3-bullet-3": "استخدام نظام مايكروسوفت داينامكس ERP لتنسيق الحسابات المدينة والدائنة، ومطابقة حسابات الموردين والعملاء.",
        "exp3-bullet-4": "الإشراف على إدارة رواتب الموظفين ومستحقاتهم واستقطاعاتهم بما يتوافق مع نظام العمل السعودي.",
        "exp3-bullet-5": "إجراء عمليات التسوية البنكية ومراجعة عهد النقدية، مما يقلل الفروقات التشغيلية.",
        "exp3-bullet-6": "تقديم الدعم الإداري الشامل وضمان أرشفة المستندات المالية والوصولات والفواتير لتكون جاهزة لتدقيق الحسابات.",
        "exp2-date": "يونيو 2022 – يونيو 2023",
        "exp2-role": "محاسب (قطاع النقل)",
        "exp2-company": "السبق العربي للتجارة والمقاولات (SATC)",
        "exp2-loc": "المملكة العربية السعودية",
        "exp2-bullet-1": "القيام بأعمال المشتريات الخاصة بقطاع النقل لضمان كفاءة التكاليف وسرعة التوريد.",
        "exp2-bullet-2": "استخدام برنامج مايكروسوفت داينامكس ERP في إعداد أوامر الشراء وتسجيل القيود اليومية الخاصة بقطاع النقل.",
        "exp2-bullet-3": "الإمساك بالعهد النقدية وتسويتها والتدقيق في الفواتير التشغيلية لتكون جاهزة لتدقيق الحسابات والمراجعة.",
        "exp2-bullet-4": "تقديم الدعم الإداري الشامل وضمان أرشفة المستندات المالية والإدارية لدى قطاع النقل بشكل منظم.",
        "exp2-bullet-5": "الإشراف على الأعمال اللوجستية وتخطيط الموارد والتشغيل الخاص بقطاع النقل والمحروقات.",
        "exp1-date": "يناير 2021 – يونيو 2022",
        "exp1-role": "مندوب مبيعات",
        "exp1-company": "شركة تشييد الشرق للأثاث",
        "exp1-loc": "المملكة العربية السعودية",
        "exp1-bullet-1": "القيام بالأعمال التسويقية الميدانية للشركة بهدف زيادة المبيعات وتوسيع قاعدة العملاء.",
        "exp1-bullet-2": "إعداد عروض الأسعار والمقترحات المالية للعملاء التجاريين والأفراد بدقة ومهنية.",
        "exp1-bullet-3": "التواصل ومتابعة العملاء وحل المشاكل المحتملة لبناء علاقات طويلة الأمد وكسب ثقتهم.",
        "exp1-bullet-4": "متابعة العملاء قبل وبعد الشراء وتقديم خدمة ما بعد البيع المميزة لضمان رضاهم.",
        "exp1-bullet-5": "العمل تحت الضغط وتحقيق الأهداف البيعية والتعامل مع المنافسة الشديدة في سوق الأثاث.",
        "exp1-bullet-6": "الإقناع والتفاوض والقدرة على عرض مزايا المنتج بفاعلية والتعامل مع الاعتراضات وتجاوزها.",
        "exp1-bullet-7": "إعداد تقارير المبيعات الدورية وتحليل النتائج التشغيلية لتقديم توصيات لتحسين الأداء البيعي.",

        // Education & Certifications
        "edu-subtitle": "المؤهلات العلمية",
        "edu-title": "التعليم والشهادات",
        "edu-column-title": "التعليم",
        "edu-degree": "بكالوريوس التجارة",
        "edu-univ": "كلية التجارة، جامعة المنصورة",
        "edu-desc": "متخصص في المحاسبة ومالية الأعمال، وحاصل على تأسيس أكاديمي قوي في إدارة الدفاتر، ومبادئ المراجعة، وتمويل الشركات.",
        "lang-column-title": "اللغات",
        "lang-arabic": "العربية",
        "lang-native": "اللغة الأم",
        "lang-english": "الإنجليزية",
        "lang-proficient": "كفاءة عمل جيدة",
        "certs-column-title": "الشهادات المهنية",
        "cert-pfa": "محاسب مالي محترف (PFA)",
        "cert-pfa-desc": "شهادة شاملة تغطي المحاسبة المالية المتقدمة والضرائب وإعداد الميزانيات التقديرية.",
        "cert-excel": "مايكروسوفت إكسل المتقدم",
        "cert-excel-desc": "دراسة متعمقة في المعادلات المنطقية والبحث والمحاور واللوحات البرمجية ونماذج التقارير المالية المؤتمتة.",
        "cert-icdl": "الرخصة الدولية لقيادة الحاسب الآلي (ICDL)",
        "cert-icdl-desc": "إثبات المهارات الأساسية في الحاسوب وإدخال قواعد البيانات ومعالجة النصوص المكتوبة.",

        // Contact
        "contact-subtitle": "اترك رسالة",
        "contact-title": "اتصل بي",
        "contact-email-lbl": "البريد الإلكتروني",
        "contact-phone-lbl": "الهاتف",
        "contact-whatsapp-lbl": "واتساب",
        "contact-linkedin-lbl": "لينكد إن",
        "contact-location-lbl": "الموقع الحالي",
        "contact-location-val": "سكاكا، الجوف، المملكة العربية السعودية",
        "form-name": "الاسم الكامل",
        "form-email": "البريد الإلكتروني",
        "form-subject": "الموضوع",
        "form-message": "الرسالة",
        "form-submit": "إرسال الرسالة",

        // Footer
        "footer-desc": "محاسب محترف متخصص في الكفاءة المالية ودعم القرارات المؤسسية.",
        "footer-copy": "أحمد رفعت السيد. جميع الحقوق محفوظة.",

        // Feedback / System
        "feedback-sending": "جاري إرسال رسالتك...",
        "feedback-success": "شكرًا لك! تم إرسال رسالتك بنجاح.",
        "feedback-error": "عذراً! حدث خطأ ما. يرجى التحقق من الاتصال وإعادة المحاولة.",
        "cv-alert": "بدء عرض تخطيط طباعة السيرة الذاتية. يرجى اختيار 'حفظ بتنسيق PDF' لتنزيل السيرة الذاتية."
    }
};

// -------------------------------------------------------------
// 2. STATE VARIABLES & SETUP
// -------------------------------------------------------------
let currentLang = localStorage.getItem("portfolio-lang") || "en";
let currentTheme = localStorage.getItem("portfolio-theme") || "dark";

// Typing Text Arrays
const typingRoles = {
    en: ["Accountant", "ERP Specialist", "Financial Analyst", "Admin Coordinator"],
    ar: ["محاسب مالي", "أخصائي أنظمة ERP", "محلل مالي", "منسق إداري"]
};

// -------------------------------------------------------------
// 3. DOM ELEMENTS
// -------------------------------------------------------------
const langToggleBtn = document.getElementById("lang-toggle");
const themeToggleBtn = document.getElementById("theme-toggle");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileNavOverlay = document.getElementById("mobile-nav-overlay");
const navLinks = document.querySelectorAll(".nav-link, .mobile-link");
const typingTextElement = document.getElementById("typing-text");
const experienceCounter = document.getElementById("experience-counter");
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");
const backToTopBtn = document.getElementById("back-to-top");
const cvDownloadBtn = document.getElementById("cv-download-btn");
const header = document.querySelector(".navbar");

// -------------------------------------------------------------
// 4. LANGUAGE SWAP LOGIC
// -------------------------------------------------------------
function updateLanguageUI(lang) {
    currentLang = lang;
    localStorage.setItem("portfolio-lang", lang);
    
    // Set html attributes
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    
    // Translate text of all matching data-i18n tags
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");
        if (translations[lang] && translations[lang][key]) {
            // Check if element is a form field input
            if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
                element.setAttribute("placeholder", translations[lang][key]);
            } else {
                element.innerHTML = translations[lang][key];
            }
        }
    });

    // Update Language Toggle Button Label
    const btnLabel = langToggleBtn.querySelector(".lang-label");
    if (btnLabel) {
        btnLabel.textContent = lang === "en" ? "العربية" : "English";
    }

    // Reset typing animation with new translated terms
    resetTypingAnimation();
}

// -------------------------------------------------------------
// 5. THEME TOGGLER
// -------------------------------------------------------------
function updateThemeUI(theme) {
    currentTheme = theme;
    localStorage.setItem("portfolio-theme", theme);
    
    if (theme === "light") {
        document.body.classList.add("light-theme");
        document.body.classList.remove("dark-theme");
    } else {
        document.body.classList.add("dark-theme");
        document.body.classList.remove("light-theme");
    }
}

// -------------------------------------------------------------
// 6. TYPING EFFECT
// -------------------------------------------------------------
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingTimeout;

function typeAnimation() {
    const roles = typingRoles[currentLang];
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        typingTextElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingTextElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }
    
    let typingSpeed = isDeleting ? 40 : 100;
    
    if (!isDeleting && charIndex === currentRole.length) {
        // Pause at completion
        typingSpeed = 1500;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        // Move to next word
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500;
    }
    
    typingTimeout = setTimeout(typeAnimation, typingSpeed);
}

function resetTypingAnimation() {
    clearTimeout(typingTimeout);
    roleIndex = 0;
    charIndex = 0;
    isDeleting = false;
    typeAnimation();
}

// -------------------------------------------------------------
// 7. INTERSECTION OBSERVER (SCROLL REVEAL & COUNTERS)
// -------------------------------------------------------------
// Reveal elements on Scroll
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("reveal-active");
        }
    });
}, { threshold: 0.15 });

// Experience Counter Animation
let counterAnimated = false;
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !counterAnimated) {
            animateExperienceCounter(5); // Target is 5 years of experience
            counterAnimated = true;
        }
    });
}, { threshold: 0.5 });

function animateExperienceCounter(target) {
    let count = 0;
    const speed = 200; // time in ms to finish
    const step = target / (speed / 15);
    
    const interval = setInterval(() => {
        count += step;
        if (count >= target) {
            experienceCounter.textContent = target + "+";
            clearInterval(interval);
        } else {
            experienceCounter.textContent = Math.floor(count);
        }
    }, 15);
}

// Register items for reveal
function initScrollObserver() {
    document.querySelectorAll(".scroll-reveal").forEach(el => {
        revealObserver.observe(el);
    });
    
    if (experienceCounter) {
        counterObserver.observe(experienceCounter);
    }
}

// -------------------------------------------------------------
// 8. INTERACTIVE MENUS & MOBILE NAV
// -------------------------------------------------------------
// Toggle Sticky Navbar
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
    
    // Show back to top button
    if (window.scrollY > 500) {
        backToTopBtn.classList.add("visible");
    } else {
        backToTopBtn.classList.remove("visible");
    }

    // Scroll Spy active navigation state
    updateActiveNavLink();
});

function updateActiveNavLink() {
    let currentSection = "";
    const scrollPosition = window.scrollY + 120; // Offset navbar height
    
    document.querySelectorAll("section").forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
            currentSection = section.getAttribute("id");
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
}

// Mobile Menu toggles
mobileMenuBtn.addEventListener("click", () => {
    mobileMenuBtn.classList.toggle("active");
    mobileNavOverlay.classList.toggle("active");
    document.body.classList.toggle("no-scroll");
});

// Close Mobile Overlay on Link click
document.querySelectorAll(".mobile-link").forEach(link => {
    link.addEventListener("click", () => {
        mobileMenuBtn.classList.remove("active");
        mobileNavOverlay.classList.remove("active");
        document.body.classList.remove("no-scroll");
    });
});

// Back To Top Click
backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// -------------------------------------------------------------
// 9. CLIENT INTERACTIVE HANDLERS (CV & FORM SUBMIT)
// -------------------------------------------------------------
// Form Submitting Mock Animation
contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // UI Elements
    const submitBtn = document.getElementById("form-submit-btn");
    const submitText = submitBtn.querySelector(".btn-text");
    const originalText = submitText.textContent;
    
    // Show feedback state
    formFeedback.className = "form-feedback hidden";
    submitBtn.disabled = true;
    submitText.textContent = translations[currentLang]["feedback-sending"];
    
    // Simulate API Post latency
    setTimeout(() => {
        submitBtn.disabled = false;
        submitText.textContent = originalText;
        
        // Output confirmation
        formFeedback.textContent = translations[currentLang]["feedback-success"];
        formFeedback.className = "form-feedback success";
        
        // Reset fields
        contactForm.reset();
        
        // Clear message after 5 seconds
        setTimeout(() => {
            formFeedback.className = "form-feedback hidden";
        }, 5000);
    }, 1500);
});

// Dynamic print CV layout print action fallback
cvDownloadBtn.addEventListener("click", (e) => {
    e.preventDefault();
    alert(translations[currentLang]["cv-alert"]);
    window.print();
});

// Update Copyright Date automatically
const yrSpan = document.getElementById("copyright-year");
if (yrSpan) {
    yrSpan.textContent = new Date().getFullYear();
}

// -------------------------------------------------------------
// 10. INITIALIZATION
// -------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    // Initialise UI configurations from stored state
    updateThemeUI(currentTheme);
    updateLanguageUI(currentLang);
    initScrollObserver();
    
    // Set Language Switcher Trigger
    langToggleBtn.addEventListener("click", () => {
        const nextLang = currentLang === "en" ? "ar" : "en";
        updateLanguageUI(nextLang);
    });

    // Set Theme Switcher Trigger
    themeToggleBtn.addEventListener("click", () => {
        const nextTheme = currentTheme === "dark" ? "light" : "dark";
        updateThemeUI(nextTheme);
    });
});
