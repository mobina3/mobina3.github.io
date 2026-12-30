/* =====================================================================
   همه‌ی متن‌ها، لینک‌ها و عکس‌های سایت اینجاست.
   All texts, links and images live here. Edit this file only.
   fa = فارسی ، en = English
   ===================================================================== */
window.CONTENT = {
  name: "Mobina",
  email: "you@example.com",                 // ایمیل خودت
  photo: "assets/mobinaspic.jpg",           // مثلا: "assets/photo.jpg"
  mascot: "assets/mascot.svg",              // آدمک / لوگوی خودت

  /* لوگوها: وقتی فایل داشتی، آدرسش را در img بنویس */
  logos: [
    { fa: "یوتیوب", en: "YouTube", img: "assets/logos/tecnews.png", url: "" },
    { fa: "سایت ۱", en: "Site 1", img: "assets/logos/faracoach.png", url: "" },
    { fa: "سایت ۲", en: "Site 2", img: "assets/logos/golesina.png", url: "" },
    { fa: "سایت ۳", en: "Site 3", img: "assets/logos/golegandom.png", url: "" },
    { fa: "سایت ۳", en: "Site 3", img: "assets/logos/rahgostar.png", url: "" },
    { fa: "سایت ۳", en: "Site 3", img: "assets/logos/aryajosh.png", url: "" },
    { fa: "سایت ۳", en: "Site 3", img: "assets/logos/solarix.png", url: "" },
    { fa: "سایت ۳", en: "Site 3", img: "assets/logos/pershianmobile.png", url: "" },
    { fa: "سایت ۳", en: "Site 3", img: "assets/logos/724service.png", url: "" },
    { fa: "سایت ۳", en: "Site 3", img: "assets/logos/nasimsalamat.png", url: "" },
    { fa: "سایت ۳", en: "Site 3", img: "assets/logos/hafezca.png", url: "" },
    { fa: "سایت ۳", en: "Site 3", img: "assets/logos/aradtahvie.png", url: "" },
    { fa: "سایت ۳", en: "Site 3", img: "assets/logos/yanizmarket.png", url: "" },
    { fa: "سایت ۳", en: "Site 3", img: "assets/logos/smartfx.png", url: "" },
    { fa: "سایت ۳", en: "Site 3", img: "assets/logos/yadacademy.png", url: "" },
    { fa: "سایت ۳", en: "Site 3", img: "assets/logos/adlak.png", url: "" },
  ],

  /* نمونه‌های هر سایت در samples هستند. لینک واقعی هر نمونه را بین دو گیومه بگذار.
     برای حذف یک دکمه، کل خط همان دکمه را فقط از samples همان سایت پاک کن.
     خطی که بماند و لینک آن خالی باشد، دکمه را غیرفعال نشان می‌دهد.
     حوزهٔ هر سایت را در tag فارسی و انگلیسی همان سایت بنویس. */
  sites: [
    {
      image: "assets/projects/sitegandom.png", url: "https://gollegandom.com/",
      samples: { blog: "https://gollegandom.com/best-mens-perfumes/", product: "https://gollegandom.com/product/bio-star-diamund-deodorant-spray-for-men/" },
      fa: { name: "گل گندم", tag: "آرایشی و بهداشتی", text: "اینجا بنویس برای این سایت چه محتوایی نوشتی و نقشت چی بود." },
      en: { name: "gollegandom", tag: "Beauty & personal care", text: "Describe the content you wrote for this site and your role." },

    },
    {
      image: "assets/projects/adlakp.png", url: "https://adllak.com/", samples: { blog: "https://adllak.com/legal/lawyer/real-estate-lawyer/renting-without-written-contract/", blog: "https://adllak.com/legal/%d8%ad%da%a9%d9%85-%d8%ac%d9%84%d8%a8-%d8%b3%db%8c%d8%a7%d8%b1/" },
      fa: { name: "عدلاک", tag: "حقوقی", text: "اینجا بنویس برای این سایت چه محتوایی نوشتی و نقشت چی بود." },
      en: { name: "adlakp", tag: "Legal Services", text: "Describe the content you wrote for this site and your role." },

    },
    {
      image: "assets/projects/faracoachi.png", url: "https://faracoach.com/", samples: { landing: "https://faracoach.com/who-is-the-coach/", blog: "https://faracoach.com/okr-vs-kpi/" },
      fa: { name: "فراکوچ", tag: "کوچینگ", text: "اینجا بنویس برای این سایت چه محتوایی نوشتی و نقشت چی بود." },
      en: { name: "faracoach", tag: "	Coaching Services", text: "Describe the content you wrote for this site and your role." },

    },
    {
      image: "assets/projects/golesinna.png", url: "https://golesina.com/", samples: { landing: "https://golesina.com/shahriar-flower-shop/", blog: "https://golesina.com/blog/orchid-symbolism/", blog: "https://golesina.com/blog/medical-office-opening-gifts/" },
      fa: { name: "گل سینا", tag: "گل‌فروشی آنلاین", text: "اینجا بنویس برای این سایت چه محتوایی نوشتی و نقشت چی بود." },
      en: { name: "golesinna", tag: "	Online Florist", text: "Describe the content you wrote for this site and your role." },

    },
    {
      image: "assets/projects/solarix.png", url: "https://solarexsys.com/", samples: { landing: "https://solarexsys.com/silicone-roof-coating-new-hampshire/", blog: "https://solarexsys.com/silicone-roof-coating-iowa/" },
      fa: { name: "سولاریکس", tag: "	 پوشش‌های محافظ و عایق سقف ساختمان در آمریکا", text: "اینجا بنویس برای این سایت چه محتوایی نوشتی و نقشت چی بود." },
      en: { name: "solarix", tag: "	Roof Coating & Insulation", text: "Describe the content you wrote for this site and your role." },

    },
    {
      image: "assets/projects/smartfxac.png", url: "https://smartfxac.com/", samples: { landing: "", category: "", blog: "" },
      fa: { name: "اسمارت اف ایکس", tag: "بازارهای مالی و بررسی خدمات مالی", text: "اینجا بنویس برای این سایت چه محتوایی نوشتی و نقشت چی بود." },
      en: { name: "Sixth site", tag: "Financial Markets", text: "Describe the content you wrote for this site and your role." },

    },
    {
      image: "assets/projects/raahgostar.png", url: "https://raahgostar.com/", samples: { landing: "", category: "", blog: "" },
      fa: { name: "ره گستر", tag: "تجهیزات و ماشین‌آلات معدنی", text: "اینجا بنویس برای این سایت چه محتوایی نوشتی و نقشت چی بود." },
      en: { name: "raahgostar", tag: "Mining Equipment & Machinery", text: "Describe the content you wrote for this site and your role." },

    },
    {
      image: "assets/projects/sarafyhafezca.png", url: "https://sarafyhafez.ca/", samples: { landing: "", category: "", blog: "" },
      fa: { name: "صرافی حافظ", tag: "صرافی", text: "اینجا بنویس برای این سایت چه محتوایی نوشتی و نقشت چی بود." },
      en: { name: "sarafyhafezca", tag: "	Currency Exchange", text: "Describe the content you wrote for this site and your role." },

    },
    {
      image: "assets/projects/niksadrasanat.png", url: "https://niksadrasanat.com/", samples: { landing: "", category: "", blog: "" },
      fa: { name: "نیک صدراصنعت", tag: "تجهیزات و قطعات صنعتی", text: "اینجا بنویس برای این سایت چه محتوایی نوشتی و نقشت چی بود." },
      en: { name: "niksadrasanat", tag: "Industrial Equipment & Components", text: "Describe the content you wrote for this site and your role." },

    },
    {
      image: "assets/projects/persianfix.png", url: "https://persianfix.com/", samples: { landing: "", category: "", blog: "" },
      fa: { name: "پرشین فیکس", tag: "تعمیرات موبایل", text: "اینجا بنویس برای این سایت چه محتوایی نوشتی و نقشت چی بود." },
      en: { name: "persianfix", tag: "Mobile Phone Repair Services", text: "Describe the content you wrote for this site and your role." },

    },
    {
      image: "assets/projects/nasimphysio.png", url: "https://nasimphysio.com/", samples: { landing: "", category: "", blog: "" },
      fa: { name: "نسیم سلامت", tag: "فیزیوتراپی", text: "اینجا بنویس برای این سایت چه محتوایی نوشتی و نقشت چی بود." },
      en: { name: "nasimsalamat", tag: "	Physiotherapy", text: "Describe the content you wrote for this site and your role." },

    },
    {
      image: "assets/projects/yanizmarket.png", url: "https://yanizmarket.com/", samples: { landing: "", category: "", blog: "" },
      fa: { name: "یانیز مارکت", tag: "	فروشگاه اینترنتی", text: "اینجا بنویس برای این سایت چه محتوایی نوشتی و نقشت چی بود." },
      en: { name: "yanizmarket", tag: "	E-commerce", text: "Describe the content you wrote for this site and your role." },

    },

  ],

  /* بخش «این Mob است»: مراحل کارت */
  steps: [
    {
      image: "assets/steps/step-1.svg",
      fa: { title: "تحقیق کلمه‌ی کلیدی", text: "اول می‌فهمم مردم دقیقاً چی جستجو می‌کنن و پشت هر جستجو چه نیازی هست." },
      en: { title: "Keyword research", text: "First I find out what people actually search for and what they need." }
    },
    {
      image: "assets/steps/step-2.svg",
      fa: { title: "ساختار محتوا", text: "تیترها و ترتیب مطلب رو می‌چینم تا خواننده زود به جوابش برسه." },
      en: { title: "Content structure", text: "I plan headings and order so readers reach their answer quickly." }
    },
    {
      image: "assets/steps/step-3.svg",
      fa: { title: "نوشتن", text: "متنی می‌نویسم که روون خونده بشه و حرف اضافه نداشته باشه." },
      en: { title: "Writing", text: "I write copy that reads smoothly and skips the filler." }
    },
    {
      image: "assets/steps/step-4.svg",
      fa: { title: "سئوی داخلی و بازبینی", text: "لینک‌ها، عنوان و توضیحات رو تنظیم می‌کنم و متن رو دوباره چک می‌کنم." },
      en: { title: "On-page SEO and review", text: "I tune links, titles and descriptions, then review the piece again." }
    }
  ],

  socials: [
    { fa: "تلگرام", en: "Telegram", url: "" },
    { fa: "لینکدین", en: "LinkedIn", url: "" },
    { fa: "اینستاگرام", en: "Instagram", url: "" }
  ],

  /* متن‌های ثابت */
  text: {
    fa: {
      title: "Mobina | نویسنده‌ی محتوا",
      navSites: "سایت‌ها", navProcess: "روش کار", navContact: "تماس",
      hello: "سلام، من مبینام",
      role: "نویسنده‌ی محتوا با اصول سئو و تولیدکننده‌ی محتوا",
      intro: "محتوایی می‌سازم که پیدا بشه و تا آخر خونده بشه.",
      logosTitle: "سایت هایی که براشون محتوا نوشتم",
      photoHint: "جای عکس تو",
      sitesTitle: "چند تا از نمونه کارهام با لینک مستقیم",
      sitesLead: "",
      visit: "دیدن سایت", soon: "لینک به‌زودی",
      sample: { landing: "نمونه محتوای لندینگ", category: "نمونه محتوای دسته‌بندی", blog: "نمونه محتوای بلاگ", product: "نمونه محتوای محصول" },
      cta: "کارهام رو ببین",
      thisIs: "این Mob است.",
      thisLead: "یک مطلب از ایده تا صفحه‌ی اول گوگل چه مسیری رو می‌ره؟ من این‌طوری جلو می‌برمش.",
      factRole: "نقش", factRoleV: "محتوای سئو",
      factSince: "شروع کار", factSinceV: "سالِ شروع",
      factTools: "ابزارها", factToolsV: "ابزارهای تو",
      contactTitle: "بیا با هم کار کنیم",
      contactLead: "برای همکاری پیام بده.",
      copy: "کپی ایمیل", copied: "کپی شد"
    },
    en: {
      title: "Mob | Content writer",
      navSites: "Sites", navProcess: "Process", navContact: "Contact",
      hello: "Hi, I'm Mob",
      role: "SEO content writer and content producer",
      intro: "I make content that gets found and gets read to the end.",
      logosTitle: "Places I've worked with",
      photoHint: "Your photo here",
      sitesTitle: "Sites I've written for",
      sitesLead: "Hover or tap one to open it.",
      visit: "Visit site", soon: "Link coming soon",
      sample: { landing: "Landing sample", category: "Category sample", blog: "Blog sample", product: "Product content" },
      cta: "See how I work",
      thisIs: "This is Mob.",
      thisLead: "How does an article get from an idea to the first page of Google? This is how I take it there.",
      factRole: "Role", factRoleV: "SEO content",
      factSince: "Since", factSinceV: "Start year",
      factTools: "Tools", factToolsV: "Your tools",
      contactTitle: "Let's work together",
      contactLead: "Send me a message.",
      copy: "Copy email", copied: "Copied"
    }
  }
};