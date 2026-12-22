// Curated zero-purple MIT DESIGN.md presets extracted directly from A7s Builder v1.4.3
const THEMES = [
  {
    slug: "vercel",
    name: "Vercel",
    mode: "light",
    radius: "8px",
    radiusSm: "6px",
    summaryAr: "دقة بالأبيض والأسود مع خط هندسي حاد.",
    summaryEn: "Frontend deployment precision in black and white.",
    light: { bg: "#ffffff", surface: "#fafafa", surface2: "#f1f1f1", fg: "#171717", muted: "#525252", border: "#e5e5e5", primary: "#171717", primaryFg: "#ffffff" },
    dark: { bg: "#0a0a0a", surface: "#141414", surface2: "#1f1f1f", fg: "#fafafa", muted: "#a3a3a3", border: "#262626", primary: "#fafafa", primaryFg: "#0a0a0a" }
  },
  {
    slug: "apple",
    name: "Apple",
    mode: "light",
    radius: "14px",
    radiusSm: "9px",
    summaryAr: "مساحات بيضاء واسعة ووضوح بصري عالٍ.",
    summaryEn: "Premium white space, calm hierarchy, rounded chrome.",
    light: { bg: "#ffffff", surface: "#f5f5f7", surface2: "#ebebef", fg: "#1d1d1f", muted: "#5c5c63", border: "#d9d9df", primary: "#0066cc", primaryFg: "#ffffff" },
    dark: { bg: "#000000", surface: "#141416", surface2: "#1d1d21", fg: "#f5f5f7", muted: "#a1a1a8", border: "#2c2c31", primary: "#2997ff", primaryFg: "#000000" }
  },
  {
    slug: "claude",
    name: "Claude",
    mode: "light",
    radius: "10px",
    radiusSm: "7px",
    summaryAr: "طابع تحريري دافئ بدرجات الطين والورق.",
    summaryEn: "Warm terracotta accent with clean editorial layout.",
    light: { bg: "#faf9f5", surface: "#efe9de", surface2: "#e6dfd2", fg: "#141413", muted: "#57544d", border: "#dcd4c5", primary: "#cc785c", primaryFg: "#ffffff" },
    dark: { bg: "#171614", surface: "#22201d", surface2: "#2c2925", fg: "#f4f1ea", muted: "#b5aea2", border: "#39352f", primary: "#d9896e", primaryFg: "#171614" }
  },
  {
    slug: "airbnb",
    name: "Airbnb",
    mode: "light",
    radius: "16px",
    radiusSm: "10px",
    summaryAr: "واجهة سوق مرنة بلمسة مرجانية دافئة.",
    summaryEn: "Warm coral accent, marketplace clarity, rounded UI.",
    light: { bg: "#ffffff", surface: "#f7f7f7", surface2: "#efefef", fg: "#222222", muted: "#595959", border: "#dddddd", primary: "#ff385c", primaryFg: "#ffffff" },
    dark: { bg: "#111111", surface: "#1b1b1b", surface2: "#262626", fg: "#f7f7f7", muted: "#adadad", border: "#333333", primary: "#ff4d6d", primaryFg: "#ffffff" }
  },
  {
    slug: "supabase",
    name: "Supabase",
    mode: "light",
    radius: "8px",
    radiusSm: "5px",
    summaryAr: "طابع المطورين مع لمسة الزمرد الواضحة.",
    summaryEn: "Code-first developer aesthetic with emerald accent.",
    light: { bg: "#ffffff", surface: "#fafafa", surface2: "#f0f2f1", fg: "#171717", muted: "#525252", border: "#e2e6e4", primary: "#1b8a5a", primaryFg: "#ffffff" },
    dark: { bg: "#121212", surface: "#181818", surface2: "#232323", fg: "#f5f5f5", muted: "#a6a6a6", border: "#2e2e2e", primary: "#3ecf8e", primaryFg: "#0b1912" }
  },
  {
    slug: "wise",
    name: "Wise",
    mode: "light",
    radius: "12px",
    radiusSm: "8px",
    summaryAr: "وضوح مالي بلون أخضر ساطع وتباين قوي.",
    summaryEn: "Fintech clarity with bright green accent.",
    light: { bg: "#ffffff", surface: "#f2f4f0", surface2: "#e8ebe6", fg: "#0e0f0c", muted: "#494d44", border: "#d4d9d0", primary: "#163300", primaryFg: "#9fe870" },
    dark: { bg: "#0e0f0c", surface: "#171a14", surface2: "#21261c", fg: "#f2f4f0", muted: "#a9b0a0", border: "#303629", primary: "#9fe870", primaryFg: "#0e0f0c" }
  },
  {
    slug: "ibm",
    name: "IBM",
    mode: "light",
    radius: "0px",
    radiusSm: "0px",
    summaryAr: "نظام Carbon المؤسسي بحواف حادة 0px تماماً.",
    summaryEn: "Enterprise Carbon geometry with strict 0px corners.",
    light: { bg: "#ffffff", surface: "#f4f4f4", surface2: "#e8e8e8", fg: "#161616", muted: "#525252", border: "#d0d0d0", primary: "#0f62fe", primaryFg: "#ffffff" },
    dark: { bg: "#161616", surface: "#262626", surface2: "#333333", fg: "#f4f4f4", muted: "#c6c6c6", border: "#444444", primary: "#4589ff", primaryFg: "#161616" }
  },
  {
    slug: "clickhouse",
    name: "ClickHouse",
    mode: "dark",
    radius: "6px",
    radiusSm: "4px",
    summaryAr: "داكن تقني لتحليلات البيانات بلمسة صفراء.",
    summaryEn: "Technical dark analytics UI with yellow accent.",
    light: { bg: "#ffffff", surface: "#f5f5f0", surface2: "#ecece2", fg: "#121210", muted: "#525248", border: "#d8d8cc", primary: "#121210", primaryFg: "#faff69" },
    dark: { bg: "#0a0a0a", surface: "#151515", surface2: "#202020", fg: "#ffffff", muted: "#b0b0b0", border: "#2b2b2b", primary: "#faff69", primaryFg: "#0a0a0a" }
  },
  {
    slug: "posthog",
    name: "PostHog",
    mode: "light",
    radius: "8px",
    radiusSm: "6px",
    summaryAr: "ورقي دافئ لتحليلات المنتجات بلمسة عنبرية.",
    summaryEn: "Warm off-white product analytics with amber highlight.",
    light: { bg: "#f4f4ef", surface: "#ffffff", surface2: "#eeefe9", fg: "#23251d", muted: "#575a4e", border: "#d8d9ce", primary: "#d97706", primaryFg: "#ffffff" },
    dark: { bg: "#151712", surface: "#1e201a", surface2: "#282b23", fg: "#f3f4ee", muted: "#aeb2a2", border: "#34382d", primary: "#f7a501", primaryFg: "#151712" }
  },
  {
    slug: "resend",
    name: "Resend",
    mode: "dark",
    radius: "10px",
    radiusSm: "6px",
    summaryAr: "بساطة داكنة فائقة لتطبيقات API والمطورين.",
    summaryEn: "Minimal dark developer UI with sharp contrast.",
    light: { bg: "#ffffff", surface: "#f7f7f9", surface2: "#eeeef2", fg: "#0a0a0c", muted: "#52525c", border: "#e0e0e6", primary: "#0a0a0c", primaryFg: "#fcfdff" },
    dark: { bg: "#000000", surface: "#0a0a0c", surface2: "#16161a", fg: "#fcfdff", muted: "#a1a1aa", border: "#24242a", primary: "#fcfdff", primaryFg: "#000000" }
  }
];

const BLUEPRINTS = [
  {
    id: "media-studio",
    kindAr: "استوديو وسائط AI",
    kindEn: "AI Media Studio",
    nameAr: "استوديو الملصقات والفيديو",
    nameEn: "Poster & 15s Video Studio",
    slug: "ai-media-studio",
    descAr: "أنشئ ملصقاً إعلانياً وفيديو مدته 15 ثانية بتعليق صوتي وترجمة من وصف منتج واحد.",
    descEn: "Create a poster and a narrated, captioned 15-second video from one product description.",
    theme: "vercel",
    modules: ["core", "auth", "commerce", "media", "marketing"]
  },
  {
    id: "creator-offer",
    kindAr: "أداة صناع المحتوى",
    kindEn: "Creator Tool",
    nameAr: "منشئ عروض صناع المحتوى",
    nameEn: "Creator Offer Builder",
    slug: "creator-offer-builder",
    descAr: "توليد عروض أسعار للرعايات، معاينة للعلامة التجارية، وتصدير صفحة HTML مستقلّة جاهزة.",
    descEn: "Compute sponsorship packages, preview the brand view, and export standalone offline HTML.",
    theme: "claude",
    modules: ["core", "marketing", "analytics"]
  },
  {
    id: "reconciliation",
    kindAr: "أداة مالية للمتاجر",
    kindEn: "Store Finance",
    nameAr: "مساعد تسوية مبيعات المتجر",
    nameEn: "Store Reconciliation Assistant",
    slug: "store-reconciliation",
    descAr: "مطابقة الطلبات والرسوم والمبالغ المستردة وإصدار تقرير متعدد الأوراق من ملفات Excel.",
    descEn: "Reconcile orders, gateway fees, and refunds into a clean multi-sheet workbook.",
    theme: "wise",
    modules: ["core", "auth", "sandbox", "admin"]
  },
  {
    id: "saas-starter",
    kindAr: "منصة SaaS كاملة",
    kindEn: "Full-Stack SaaS",
    nameAr: "منصة اشتراكات وذكاء اصطناعي",
    nameEn: "AI SaaS Launchpad",
    slug: "ai-saas-launchpad",
    descAr: "تطبيق اشتراكات متكامل مع تسجيل دخول، سجل رصيد، لوحة إدارة، وواجهة تسويقية متعددة اللغات.",
    descEn: "Subscription app with authentication, credit ledger, admin console, and landing pages.",
    theme: "supabase",
    modules: ["core", "auth", "admin", "commerce", "marketing", "analytics"]
  },
  {
    id: "enterprise-portal",
    kindAr: "بوابة مؤسسية",
    kindEn: "Enterprise Portal",
    nameAr: "بوابة تقارير وتحليلات الفرق",
    nameEn: "Team Analytics Portal",
    slug: "team-analytics-portal",
    descAr: "لوحة تحكم بصلاحيات RBAC ومراجعة سريعة للعمليات وسجلات التدقيق بدون تعقيد.",
    descEn: "RBAC-enabled internal console with audit logs, analytics, and clean data tables.",
    theme: "ibm",
    modules: ["core", "auth", "admin", "analytics"]
  },
  {
    id: "custom",
    kindAr: "تطبيق مخصّص",
    kindEn: "Custom App",
    nameAr: "تطبيقي الجديد",
    nameEn: "My Custom App",
    slug: "my-custom-app",
    descAr: "اكتب فكرتك هنا وسيولّد الاستوديو برومبت التنفيذ وملف المواصفات مباشرة.",
    descEn: "Write your product idea here and export a ready-to-run prompt and blueprint.",
    theme: "apple",
    modules: ["core", "marketing"]
  }
];

const MODULES = [
  { id: "core", labelAr: "النواة والتوجيه", labelEn: "Core & Routing", path: "template/src" },
  { id: "auth", labelAr: "المصادقة والحسابات", labelEn: "Auth & Account", path: "docs/03-auth-account" },
  { id: "admin", labelAr: "لوحة الإدارة (RBAC)", labelEn: "Admin Console", path: "docs/04-admin-console" },
  { id: "commerce", labelAr: "المدفوعات والاشتراكات", labelEn: "Commerce & Credits", path: "modules/commerce" },
  { id: "marketing", labelAr: "صفحة الهبوط والمدونة", labelEn: "Marketing & Blog", path: "modules/marketing" },
  { id: "sandbox", labelAr: "بيئة تشغيل معزولة", labelEn: "Sandbox Runner", path: "modules/sandbox" },
  { id: "media", labelAr: "حاويات الوسائط والفيديو", labelEn: "Media Containers", path: "template/media" },
  { id: "analytics", labelAr: "التحليلات والعمليات", labelEn: "Analytics & Ops", path: "docs/analytics-ops" }
];

const I18N = {
  ar: {
    brandSub: "منصة بناء التطبيقات · v1.4.3",
    navStudio: "استوديو البناء",
    navThemes: "الثيمات (10)",
    navArch: "البنية والاستضافة",
    openStartMd: "دليل start.md",
    heroBadge: "مبني على A7s Builder v1.4.3 · رخصة MIT",
    heroTitle: "حوّل فكرة واحدة إلى تطبيق AI متكامل وجاهز للإطلاق",
    heroLead: "اختر نوع التطبيق، طبّق أحد الثيمات العشرة المعتمدة من <code>DESIGN.md</code> بدون لون بنفسجي، حدّد الوحدات ومزودي الذكاء والدفع، ثم انسخ برومبت الوكيل أو حمّل قالب البداية فوراً.",
    ctaStart: "ابدأ بناء تطبيقك",
    ctaGuide: "تصفّح START.md",
    statThemes: "ثيمات DESIGN.md",
    statModules: "وحدات جاهزة",
    statCost: "معاينة محلية فورية",
    mockLaunch: "تشغيل المعاينة",
    studioTitle: "استوديو بناء التطبيقات",
    studioSub: "كل خيار هنا يحدّث المعاينة المباشرة، برومبت الوكيل، ملف المواصفات، وقالب HTML القابل للتحميل في الوقت نفسه.",
    labelBlueprint: "1. اختر نموذج التطبيق",
    labelName: "اسم التطبيق",
    labelSlug: "اسم المستودع (Slug)",
    labelDesc: "وصف الفكرة (سطر أو سطران)",
    labelModules: "2. الوحدات المطلوبة (A7s Modules)",
    labelAi: "مزوّد الذكاء الاصطناعي",
    labelPay: "بوابة الدفع",
    labelDeploy: "هدف الاستضافة",
    tabPrompt: "برومبت الوكيل",
    tabSpec: "app-spec.json",
    tabCli: "أوامر التشغيل",
    tabPreview: "معاينة الصفحة",
    promptHelper: "انسخ هذا السطر وضعه في Claude Code أو Codex أو Antigravity أو Orca:",
    specHelper: "ملف مواصفات JSON منظم لتهيئة المشروع تلقائياً:",
    cliHelper: "شغّل هذه الأوامر بعد فك ضغط A7s Builder v1.4.3:",
    previewHelper: "معاينة حية لملف HTML الذي يمكنك تحميله مباشرة واستضافته على GitHub Pages:",
    btnCopyPrompt: "نسخ البرومبت",
    btnDownloadMd: "تحميل BLUEPRINT.md",
    btnDownloadHtml: "تحميل قالب HTML جاهز",
    btnCopySpec: "نسخ JSON",
    btnDownloadJson: "تحميل app-spec.json",
    btnCopyCli: "نسخ الأوامر",
    themesTitle: "10 ثيمات DESIGN.md خالية من البنفسجي",
    themesSub: "اضغط على أي ثيم لتتغيّر ألوان المنصة، الحواف، والخطوط فوراً — مطابقة للثيمات المعتمدة داخل A7s Builder v1.4.3.",
    archTitle: "الفرق بين GitHub Pages و Cloudflare Workers",
    archSub: "مقارنة واضحة لتعرف ما يعمل مباشرة كموقع ثابت وما يحتاج خلفية Cloudflare.",
    colFeature: "الميزة",
    rowStudio: "منصة بناء التطبيقات وتوليد المواصفات",
    rowThemes: "تبديل ثيمات DESIGN.md ومعاينتها",
    rowStart: "استضافة ملف start.md لوكلاء البرمجة",
    rowDb: "قاعدة بيانات D1 ومصادقة المستخدمين",
    rowPay: "المدفوعات (Stripe / Dodo / Waffo) و Webhooks",
    rowSandbox: "تشغيل الكود والحاويات (Sandbox / Media)",
    yesInstant: "جاهز ومجاني فوراً",
    yesSupported: "مدعوم",
    yesBrowser: "في المتصفح مباشرة",
    yesSsr: "SSR بدون وميض (zero-FOUC)",
    noStatic: "غير متوفر (ثابت فقط)",
    yesIncluded: "مدمج في template/",
    noServer: "يحتاج خادماً",
    yesCommerce: "وحدة modules/commerce",
    yesSandbox: "وحدة modules/sandbox",
    footerNote: "مبني على المصدر المفتوح A7s Builder v1.4.3 (رخصة MIT).",
    upstream: "المستودع الأصلي",
    copied: "تم النسخ إلى الحافظة ✓",
    downloaded: "تم تحميل الملف ✓"
  },
  en: {
    brandSub: "App Builder Platform · v1.4.3",
    navStudio: "Builder Studio",
    navThemes: "Themes (10)",
    navArch: "Architecture",
    openStartMd: "start.md Guide",
    heroBadge: "Powered by A7s Builder v1.4.3 · MIT License",
    heroTitle: "Turn a single idea into a production-ready AI app",
    heroLead: "Pick a blueprint, apply one of the 10 curated zero-purple <code>DESIGN.md</code> themes, select modules and AI/payment providers, then copy the agent prompt or download a ready HTML starter.",
    ctaStart: "Open Builder Studio",
    ctaGuide: "Read START.md",
    statThemes: "DESIGN.md themes",
    statModules: "Ready modules",
    statCost: "Local preview cost",
    mockLaunch: "Launch preview",
    studioTitle: "App Builder Studio",
    studioSub: "Every change updates the live preview, agent prompt, JSON spec, and downloadable starter HTML in real time.",
    labelBlueprint: "1. Choose an app blueprint",
    labelName: "App name",
    labelSlug: "Repository slug",
    labelDesc: "Product description",
    labelModules: "2. Toggle A7s modules",
    labelAi: "AI provider",
    labelPay: "Payment gateway",
    labelDeploy: "Hosting target",
    tabPrompt: "Agent Prompt",
    tabSpec: "app-spec.json",
    tabCli: "CLI Commands",
    tabPreview: "Live Preview",
    promptHelper: "Paste this into Claude Code, Codex, Antigravity, or Orca:",
    specHelper: "Structured JSON specification for automated scaffolding:",
    cliHelper: "Run these commands inside your extracted A7s Builder v1.4.3 folder:",
    previewHelper: "Live preview of the standalone HTML starter ready for GitHub Pages:",
    btnCopyPrompt: "Copy Prompt",
    btnDownloadMd: "Download BLUEPRINT.md",
    btnDownloadHtml: "Download HTML Starter",
    btnCopySpec: "Copy JSON",
    btnDownloadJson: "Download app-spec.json",
    btnCopyCli: "Copy Commands",
    themesTitle: "10 Curated Zero-Purple DESIGN.md Themes",
    themesSub: "Click any preset to morph colors, corners, and surface hierarchy instantly — matching A7s Builder v1.4.3.",
    archTitle: "GitHub Pages vs Cloudflare Workers",
    archSub: "Clear breakdown of what runs as a static site versus full-stack Workers.",
    colFeature: "Capability",
    rowStudio: "App builder UI & spec generator",
    rowThemes: "DESIGN.md theme morphing preview",
    rowStart: "Host start.md for coding agents",
    rowDb: "D1 database & user authentication",
    rowPay: "Payments (Stripe / Dodo / Waffo) & webhooks",
    rowSandbox: "Sandbox execution & media containers",
    yesInstant: "Free & instant",
    yesSupported: "Supported",
    yesBrowser: "Client-side live",
    yesSsr: "SSR zero-FOUC",
    noStatic: "Unavailable (static only)",
    yesIncluded: "Built into template/",
    noServer: "Requires backend",
    yesCommerce: "modules/commerce",
    yesSandbox: "modules/sandbox",
    footerNote: "Built on open-source A7s Builder v1.4.3 (MIT License).",
    upstream: "Upstream repo",
    copied: "Copied to clipboard ✓",
    downloaded: "File downloaded ✓"
  }
};

const state = {
  lang: "ar",
  mode: "light",
  themeSlug: "vercel",
  blueprintId: "media-studio",
  appName: BLUEPRINTS[0].nameAr,
  appSlug: BLUEPRINTS[0].slug,
  appDesc: BLUEPRINTS[0].descAr,
  modules: new Set(BLUEPRINTS[0].modules),
  aiProvider: "BF16.ai (deepseek-v4.1-flash-uncensored)",
  payProvider: "Waffo Pancake",
  deployTarget: "cloudflare"
};

const $ = (id) => document.getElementById(id);

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getTheme(slug = state.themeSlug) {
  return THEMES.find((t) => t.slug === slug) || THEMES[0];
}

function getBlueprint() {
  return BLUEPRINTS.find((b) => b.id === state.blueprintId) || BLUEPRINTS[0];
}

function getStartMdUrl() {
  const base = window.location.origin + window.location.pathname.replace(/index\.html$/, "");
  return `${base.endsWith("/") ? base : base + "/"}start.md`;
}

function applyThemeTokens() {
  const theme = getTheme();
  const tokens = theme[state.mode] || theme.light;
  const root = document.documentElement;
  root.dataset.theme = theme.slug;
  root.dataset.mode = state.mode;
  root.style.setProperty("--bg", tokens.bg);
  root.style.setProperty("--surface", tokens.surface);
  root.style.setProperty("--surface-2", tokens.surface2);
  root.style.setProperty("--fg", tokens.fg);
  root.style.setProperty("--muted", tokens.muted);
  root.style.setProperty("--border", tokens.border);
  root.style.setProperty("--primary", tokens.primary);
  root.style.setProperty("--primary-fg", tokens.primaryFg);
  root.style.setProperty("--radius", theme.radius);
  root.style.setProperty("--radius-sm", theme.radiusSm);
  $("modeToggle").textContent = state.mode === "light" ? "🌙" : "☀️";
  $("heroThemeBadge").textContent = theme.name;
  $("heroRadiusInfo").textContent = `radius: ${theme.radius}`;
}

function applyLanguage() {
  const dict = I18N[state.lang];
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  $("langToggle").textContent = state.lang === "ar" ? "EN" : "عربي";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (!dict[key]) return;
    if (key === "heroLead") {
      el.innerHTML = dict[key];
    } else {
      el.textContent = dict[key];
    }
  });
  renderBlueprints();
  renderModules();
  renderThemes();
  renderAllOutputs();
}

function renderBlueprints() {
  const grid = $("blueprintGrid");
  grid.innerHTML = BLUEPRINTS.map((b) => {
    const name = state.lang === "ar" ? b.nameAr : b.nameEn;
    const kind = state.lang === "ar" ? b.kindAr : b.kindEn;
    const active = b.id === state.blueprintId ? " active" : "";
    return `<button type="button" class="blueprint-btn${active}" data-bp="${b.id}">
      <strong>${escapeHtml(name)}</strong>
      <small>${escapeHtml(kind)}</small>
    </button>`;
  }).join("");

  grid.querySelectorAll("[data-bp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const bp = BLUEPRINTS.find((x) => x.id === btn.dataset.bp);
      if (!bp) return;
      state.blueprintId = bp.id;
      state.appName = state.lang === "ar" ? bp.nameAr : bp.nameEn;
      state.appSlug = bp.slug;
      state.appDesc = state.lang === "ar" ? bp.descAr : bp.descEn;
      state.themeSlug = bp.theme;
      state.modules = new Set(bp.modules);
      $("appName").value = state.appName;
      $("appSlug").value = state.appSlug;
      $("appDesc").value = state.appDesc;
      applyThemeTokens();
      renderBlueprints();
      renderModules();
      renderThemes();
      renderAllOutputs();
    });
  });
}

function renderModules() {
  const grid = $("moduleGrid");
  grid.innerHTML = MODULES.map((m) => {
    const checked = state.modules.has(m.id) ? " checked" : "";
    const label = state.lang === "ar" ? m.labelAr : m.labelEn;
    return `<label class="module-check">
      <input type="checkbox" value="${m.id}"${checked} />
      <span><strong>${escapeHtml(label)}</strong><small>${escapeHtml(m.path)}</small></span>
    </label>`;
  }).join("");

  grid.querySelectorAll("input[type='checkbox']").forEach((cb) => {
    cb.addEventListener("change", () => {
      if (cb.checked) state.modules.add(cb.value);
      else state.modules.delete(cb.value);
      renderAllOutputs();
    });
  });
}

function renderThemes() {
  const grid = $("themesGrid");
  grid.innerHTML = THEMES.map((t) => {
    const active = t.slug === state.themeSlug ? " active" : "";
    const summary = state.lang === "ar" ? t.summaryAr : t.summaryEn;
    return `<button type="button" class="theme-card${active}" data-theme-card="${t.slug}">
      <div class="swatches" aria-hidden="true">
        <span class="swatch" style="background:${t.light.bg}"></span>
        <span class="swatch" style="background:${t.light.surface}"></span>
        <span class="swatch" style="background:${t.light.primary}"></span>
        <span class="swatch" style="background:${t.dark.bg}"></span>
      </div>
      <div class="theme-meta">
        <strong>${escapeHtml(t.name)}</strong>
        <code>${escapeHtml(t.radius)}</code>
      </div>
      <p>${escapeHtml(summary)}</p>
    </button>`;
  }).join("");

  grid.querySelectorAll("[data-theme-card]").forEach((card) => {
    card.addEventListener("click", () => {
      state.themeSlug = card.dataset.themeCard;
      const t = getTheme();
      state.mode = t.mode;
      applyThemeTokens();
      renderThemes();
      renderAllOutputs();
      showToast(`${t.name} (${t.radius})`);
    });
  });
}

function buildSpecObject() {
  return {
    generator: "A7s Builder Studio v1.4.3",
    name: state.appName || "my-app",
    slug: state.appSlug || "my-app",
    description: state.appDesc || "",
    language: state.lang,
    theme: {
      preset: state.themeSlug,
      mode: state.mode,
      command: `pnpm run design:use -- ${state.themeSlug}`
    },
    modules: Array.from(state.modules),
    providers: {
      ai: state.aiProvider,
      payments: state.payProvider
    },
    deployment: state.deployTarget,
    guideUrl: getStartMdUrl()
  };
}

function buildPromptText() {
  const mods = Array.from(state.modules).join(", ") || "core";
  const url = getStartMdUrl();
  if (state.lang === "ar") {
    return `اقرأ الدليل ${url} أولاً، ثم أنشئ تطبيق "${state.appName}" (${state.appSlug}):
الوصف: ${state.appDesc}
الثيم (DESIGN.md): ${state.themeSlug} (${state.mode})
الوحدات المطلوبة: ${mods}
مزوّد AI: ${state.aiProvider}
بوابة الدفع: ${state.payProvider}
هدف الاستضافة: ${state.deployTarget === "cloudflare" ? "Cloudflare Workers + D1" : "GitHub Pages (Static)"}
اعرض لي معاينة محلية أولاً بتكلفة $0 قبل أي نشر.`;
  }
  return `Please read ${url} first, then build "${state.appName}" (${state.appSlug}):
Description: ${state.appDesc}
DESIGN.md Theme: ${state.themeSlug} (${state.mode})
Modules: ${mods}
AI Provider: ${state.aiProvider}
Payments: ${state.payProvider}
Hosting Target: ${state.deployTarget === "cloudflare" ? "Cloudflare Workers + D1" : "GitHub Pages (Static)"}
Show me a $0 local preview first before deploying.`;
}

function buildCliText() {
  const slug = state.appSlug || "my-app";
  const themeCmd = `pnpm run design:use -- ${state.themeSlug}`;
  const deployCmd = state.deployTarget === "cloudflare"
    ? "pnpm run deploy:check\npnpm run deploy"
    : "# Static export ready for GitHub Pages (upload the generated index.html)";
  return `# 1. Scaffold from A7s Builder v1.4.3
node scripts/create.mjs ${slug}
cd ${slug}

# 2. Install & apply DESIGN.md preset
pnpm install --frozen-lockfile
${themeCmd}

# 3. Preview locally ($0)
pnpm dev

# 4. Deploy
${deployCmd}`;
}

function buildBlueprintMarkdown() {
  const spec = buildSpecObject();
  return `# ${spec.name}

> Generated by A7s Builder Studio (based on A7s Builder v1.4.3, MIT).

- **Slug:** \`${spec.slug}\`
- **Theme:** \`${spec.theme.preset}\` (${spec.theme.mode})
- **Modules:** ${spec.modules.map((m) => `\`${m}\``).join(", ") || "`core`"}
- **AI Provider:** ${spec.providers.ai}
- **Payments:** ${spec.providers.payments}
- **Hosting:** ${spec.deployment}

## Description
${spec.description}

## Agent Prompt
\`\`\`text
${buildPromptText()}
\`\`\`

## CLI Commands
\`\`\`sh
${buildCliText()}
\`\`\`
`;
}

function buildStandaloneStarterHtml() {
  const theme = getTheme();
  const tokens = theme[state.mode] || theme.light;
  const dir = state.lang === "ar" ? "rtl" : "ltr";
  const mods = Array.from(state.modules);
  const chips = mods.map((m) => `<span class="chip">${escapeHtml(m)}</span>`).join("");
  const startLabel = state.lang === "ar" ? "ابدأ الآن" : "Get Started";
  const featTitle = state.lang === "ar" ? "الوحدات المفعّلة" : "Enabled Modules";
  const foot = state.lang === "ar"
    ? `تم التوليد عبر A7s Builder Studio · ثيم ${theme.name}`
    : `Generated with A7s Builder Studio · ${theme.name} theme`;

  return `<!doctype html>
<html lang="${state.lang}" dir="${dir}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(state.appName)}</title>
  <style>
    :root { --bg:${tokens.bg}; --surface:${tokens.surface}; --fg:${tokens.fg}; --muted:${tokens.muted}; --border:${tokens.border}; --primary:${tokens.primary}; --primary-fg:${tokens.primaryFg}; --radius:${theme.radius}; }
    * { box-sizing: border-box; }
    body { margin:0; font-family:system-ui,-apple-system,"Noto Sans Arabic",sans-serif; background:var(--bg); color:var(--fg); line-height:1.6; }
    .wrap { width:min(920px, 100% - 2rem); margin:0 auto; padding:2.5rem 0; }
    header { display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid var(--border); padding-bottom:1rem; margin-bottom:2.5rem; }
    .badge { font-size:.75rem; font-family:ui-monospace,monospace; padding:.2rem .55rem; border:1px solid var(--border); border-radius:var(--radius); color:var(--muted); }
    h1 { font-size:clamp(1.7rem,4vw,2.6rem); margin:0 0 .75rem; line-height:1.25; }
    p { color:var(--muted); max-width:60ch; }
    .cta { display:inline-block; margin-top:1rem; padding:.7rem 1.25rem; background:var(--primary); color:var(--primary-fg); border-radius:var(--radius); text-decoration:none; font-weight:700; }
    .card { margin-top:2.2rem; padding:1.25rem; background:var(--surface); border:1px solid var(--border); border-radius:var(--radius); }
    .chips { display:flex; flex-wrap:wrap; gap:.45rem; margin-top:.6rem; }
    .chip { padding:.22rem .6rem; background:var(--bg); border:1px solid var(--border); border-radius:var(--radius); font-size:.82rem; font-family:ui-monospace,monospace; }
    footer { margin-top:2.5rem; padding-top:1rem; border-top:1px solid var(--border); font-size:.82rem; color:var(--muted); }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <strong>${escapeHtml(state.appName)}</strong>
      <span class="badge">${escapeHtml(theme.slug)} · ${escapeHtml(theme.radius)}</span>
    </header>
    <main>
      <h1>${escapeHtml(state.appName)}</h1>
      <p>${escapeHtml(state.appDesc)}</p>
      <a class="cta" href="#modules">${startLabel}</a>
      <section class="card" id="modules">
        <strong>${featTitle}</strong>
        <div class="chips">${chips}</div>
      </section>
    </main>
    <footer>${escapeHtml(foot)}</footer>
  </div>
</body>
</html>`;
}

function renderAllOutputs() {
  const bp = getBlueprint();
  $("heroAppKind").textContent = state.lang === "ar" ? bp.kindAr : bp.kindEn;
  $("heroAppName").textContent = state.appName || (state.lang === "ar" ? bp.nameAr : bp.nameEn);
  $("heroAppDesc").textContent = state.appDesc || "";
  $("heroPreviewUrl").textContent = `${state.appSlug || "myapp"}.a7s.build`;
  $("heroModuleChips").innerHTML = Array.from(state.modules)
    .map((m) => `<span class="chip">${escapeHtml(m)}</span>`)
    .join("");

  $("promptOutput").textContent = buildPromptText();
  $("specOutput").textContent = JSON.stringify(buildSpecObject(), null, 2);
  $("cliOutput").textContent = buildCliText();
  $("livePreviewFrame").srcdoc = buildStandaloneStarterHtml();
}

let toastTimer;
function showToast(msg) {
  const el = $("toast");
  el.textContent = msg;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.textContent = ""; }, 2600);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(I18N[state.lang].copied);
  } catch {
    showToast(text.slice(0, 48) + "…");
  }
}

function downloadFile(filename, content, type = "text/plain;charset=utf-8") {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast(`${I18N[state.lang].downloaded} (${filename})`);
}

function bindEvents() {
  $("appName").value = state.appName;
  $("appSlug").value = state.appSlug;
  $("appDesc").value = state.appDesc;

  $("appName").addEventListener("input", (e) => {
    state.appName = e.target.value;
    renderAllOutputs();
  });
  $("appSlug").addEventListener("input", (e) => {
    state.appSlug = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "");
    e.target.value = state.appSlug;
    renderAllOutputs();
  });
  $("appDesc").addEventListener("input", (e) => {
    state.appDesc = e.target.value;
    renderAllOutputs();
  });
  $("aiProvider").addEventListener("change", (e) => {
    state.aiProvider = e.target.value;
    renderAllOutputs();
  });
  $("payProvider").addEventListener("change", (e) => {
    state.payProvider = e.target.value;
    renderAllOutputs();
  });
  $("deployTarget").addEventListener("change", (e) => {
    state.deployTarget = e.target.value;
    renderAllOutputs();
  });

  $("langToggle").addEventListener("click", () => {
    state.lang = state.lang === "ar" ? "en" : "ar";
    const bp = getBlueprint();
    if (state.appName === bp.nameAr || state.appName === bp.nameEn) {
      state.appName = state.lang === "ar" ? bp.nameAr : bp.nameEn;
      $("appName").value = state.appName;
    }
    if (state.appDesc === bp.descAr || state.appDesc === bp.descEn) {
      state.appDesc = state.lang === "ar" ? bp.descAr : bp.descEn;
      $("appDesc").value = state.appDesc;
    }
    applyLanguage();
  });

  $("modeToggle").addEventListener("click", () => {
    state.mode = state.mode === "light" ? "dark" : "light";
    applyThemeTokens();
    renderAllOutputs();
  });

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      document.querySelectorAll(".tab-content").forEach((c) => c.classList.add("hidden"));
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      $(`tab-${tab.dataset.tab}`).classList.remove("hidden");
    });
  });

  $("copyPrompt").addEventListener("click", () => copyText(buildPromptText()));
  $("copySpec").addEventListener("click", () => copyText(JSON.stringify(buildSpecObject(), null, 2)));
  $("copyCli").addEventListener("click", () => copyText(buildCliText()));
  $("downloadBlueprint").addEventListener("click", () =>
    downloadFile(`${state.appSlug || "app"}-BLUEPRINT.md`, buildBlueprintMarkdown(), "text/markdown;charset=utf-8")
  );
  $("downloadSpec").addEventListener("click", () =>
    downloadFile("app-spec.json", JSON.stringify(buildSpecObject(), null, 2), "application/json;charset=utf-8")
  );
  $("downloadStarter").addEventListener("click", () =>
    downloadFile(`${state.appSlug || "app"}-index.html`, buildStandaloneStarterHtml(), "text/html;charset=utf-8")
  );
}

applyThemeTokens();
bindEvents();
applyLanguage();
