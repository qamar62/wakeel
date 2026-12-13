import { site } from "../site";

// Privacy policy, terms, thank-you page and footer labels, in both languages.
// Review the legal text with your advisor and add the licensed company name and licence number when ready.

export type LegalDoc = { metaTitle: string; title: string; updated: string; intro: string; sections: { h: string; p: string[] }[] };

const contactEn = `Wakeel, Dubai, United Arab Emirates. Email: ${site.email}. WhatsApp: ${site.phoneDisplay}.`;
const contactAr = `وكيل، دبي، الإمارات العربية المتحدة. البريد الإلكتروني: ${site.email}. واتساب: ${site.phoneDisplay}.`;

export const legalEn = {
  privacy: {
    metaTitle: "Privacy policy | Wakeel",
    title: "Privacy policy",
    updated: "Last updated: 13 December 2026",
    intro:
      "This policy explains how Wakeel (\"we\") collects and uses personal data through this website. We follow the UAE Personal Data Protection Law (Federal Decree-Law No. 45 of 2021).",
    sections: [
      {
        h: "What we collect",
        p: [
          "When you send our contact form: your name, company, WhatsApp number, email address (if you give it), industry, the service you are interested in and your message. We also record the page you sent it from and, if you arrived from an ad or a link, the campaign details such as UTM tags or ad click IDs.",
          "When you browse: technical data such as device type, browser and the pages you visit, collected by analytics and advertising tags when they are enabled.",
        ],
      },
      {
        h: "How we use it",
        p: [
          "To reply to your request, arrange the free audit and send proposals; to keep a record of our conversations; to understand which pages and campaigns bring enquiries; and to improve the website. We do not sell your personal data.",
        ],
      },
      {
        h: "Cookies, analytics and advertising",
        p: [
          "We may use Google Analytics, Google Ads and the Meta Pixel to measure visits and the results of our ads. These services set cookies in your browser. You can block or delete cookies in your browser settings and manage ad preferences in your Google and Meta accounts. Your choice of light or dark mode is stored only in your browser.",
        ],
      },
      {
        h: "Who we share it with",
        p: [
          "Only with service providers that help us run the business, such as our email, hosting and enquiry-management providers, under confidentiality and data protection terms, or when the law requires it.",
        ],
      },
      {
        h: "How long we keep it",
        p: [
          "For as long as needed to handle your request and any business relationship that follows, and up to 24 months after our last contact, unless the law requires us to keep it longer.",
        ],
      },
      {
        h: "Your rights",
        p: [
          `You can ask to access, correct or delete your personal data, or object to marketing messages, by emailing ${site.email}. We reply within 30 days.`,
        ],
      },
      { h: "Security", p: ["Data is sent over encrypted connections and stored with access controls."] },
      { h: "Contact", p: [contactEn] },
    ],
  } satisfies LegalDoc,
  terms: {
    metaTitle: "Terms of use | Wakeel",
    title: "Terms of use",
    updated: "Last updated: 13 December 2026",
    intro: "By using this website you agree to these terms.",
    sections: [
      {
        h: "Information on this website",
        p: [
          "The content describes our services in general terms and is not a binding offer. Prices, timelines and scope are agreed for each client in a written quote or contract.",
          "The hours-saved calculator, sample screens and example conversations are illustrations only.",
        ],
      },
      {
        h: "Intellectual property",
        p: [
          "Text, design, logos and code on this website belong to Wakeel unless stated otherwise. Third-party names and trademarks belong to their owners and are mentioned only to describe compatibility.",
        ],
      },
      {
        h: "Liability",
        p: [
          "We work to keep this website accurate and available, but it is provided as is. We are not liable for losses arising from using it or from relying on its general content.",
        ],
      },
      { h: "Links", p: ["Links to other websites are provided for convenience. We are not responsible for their content."] },
      {
        h: "Governing law",
        p: [
          "These terms are governed by the laws of the United Arab Emirates as applied in the Emirate of Dubai, and disputes fall under the jurisdiction of the courts of Dubai.",
        ],
      },
      { h: "Changes", p: ["We may update these terms. The date above shows the current version."] },
      { h: "Contact", p: [contactEn] },
    ],
  } satisfies LegalDoc,
  thanks: {
    metaTitle: "Thank you | Wakeel",
    title: "Thank you. Your request is in.",
    text: "We'll message you on WhatsApp within one business day to arrange your free audit.",
    next: [
      "Keep your phone close: we'll message from our business WhatsApp.",
      "If you can, note the tasks that take your team the most time.",
      "Need us sooner? Message us now and we'll pick it up.",
    ],
    wa: "Message us on WhatsApp",
    back: "Back to the home page",
    waText: "Hi, I just sent a request on the Wakeel website.",
  },
  ui: {
    servicesTitle: "Services",
    companyTitle: "Company",
    contactTitle: "Contact",
    privacy: "Privacy policy",
    terms: "Terms of use",
    home: "Home",
  },
};

export const legalAr: typeof legalEn = {
  privacy: {
    metaTitle: "سياسة الخصوصية | وكيل",
    title: "سياسة الخصوصية",
    updated: "آخر تحديث: 13 ديسمبر 2026",
    intro:
      "توضح هذه السياسة كيف تجمع وكيل البيانات الشخصية وتستخدمها عبر هذا الموقع. نلتزم بقانون حماية البيانات الشخصية في دولة الإمارات (المرسوم بقانون اتحادي رقم 45 لسنة 2021).",
    sections: [
      {
        h: "البيانات التي نجمعها",
        p: [
          "عند إرسال نموذج التواصل: اسمك والشركة ورقم واتساب والبريد الإلكتروني (إن أضفته) والقطاع والخدمة التي تهمك ورسالتك. ونسجل أيضًا الصفحة التي أرسلت منها، وإذا وصلت عبر إعلان أو رابط، بيانات الحملة مثل وسوم UTM أو معرّفات النقر على الإعلانات.",
          "عند التصفح: بيانات تقنية مثل نوع الجهاز والمتصفح والصفحات التي تزورها، تجمعها أدوات التحليل والإعلانات عند تفعيلها.",
        ],
      },
      {
        h: "كيف نستخدمها",
        p: [
          "للرد على طلبك وترتيب التقييم المجاني وإرسال العروض، وللاحتفاظ بسجل محادثاتنا، ولمعرفة الصفحات والحملات التي تجلب الاستفسارات، ولتحسين الموقع. لا نبيع بياناتك الشخصية.",
        ],
      },
      {
        h: "ملفات تعريف الارتباط والتحليلات والإعلانات",
        p: [
          "قد نستخدم Google Analytics وGoogle Ads وMeta Pixel لقياس الزيارات ونتائج إعلاناتنا، وتضع هذه الخدمات ملفات تعريف ارتباط في متصفحك. يمكنك حظرها أو حذفها من إعدادات المتصفح، وإدارة تفضيلات الإعلانات من حسابك في Google وMeta. ويُحفظ اختيارك للوضع الفاتح أو الداكن في متصفحك فقط.",
        ],
      },
      {
        h: "مع من نشاركها",
        p: [
          "فقط مع مزوّدي الخدمات الذين يساعدوننا في تشغيل أعمالنا، مثل مزوّدي البريد الإلكتروني والاستضافة وإدارة الاستفسارات، وفق شروط السرية وحماية البيانات، أو عندما يفرض القانون ذلك.",
        ],
      },
      {
        h: "مدة الاحتفاظ",
        p: [
          "طوال المدة اللازمة لمعالجة طلبك وأي علاقة عمل تليه، ولمدة تصل إلى 24 شهرًا بعد آخر تواصل، ما لم يفرض القانون مدة أطول.",
        ],
      },
      {
        h: "حقوقك",
        p: [
          `يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها، أو الاعتراض على الرسائل التسويقية، بمراسلتنا على ${site.email}. نرد خلال 30 يومًا.`,
        ],
      },
      { h: "الأمان", p: ["تُرسل البيانات عبر اتصالات مشفّرة وتُحفظ مع ضوابط للوصول."] },
      { h: "التواصل", p: [contactAr] },
    ],
  },
  terms: {
    metaTitle: "شروط الاستخدام | وكيل",
    title: "شروط الاستخدام",
    updated: "آخر تحديث: 13 ديسمبر 2026",
    intro: "باستخدامك هذا الموقع فإنك توافق على هذه الشروط.",
    sections: [
      {
        h: "المعلومات على هذا الموقع",
        p: [
          "يصف المحتوى خدماتنا بشكل عام ولا يُعد عرضًا ملزمًا. تُتفق الأسعار والمدد والنطاق مع كل عميل في عرض سعر أو عقد مكتوب.",
          "حاسبة الساعات الموفّرة والشاشات النموذجية والمحادثات المعروضة أمثلة توضيحية فقط.",
        ],
      },
      {
        h: "الملكية الفكرية",
        p: [
          "النصوص والتصميم والشعارات والكود على هذا الموقع ملك لوكيل ما لم يُذكر خلاف ذلك. أسماء وعلامات الأطراف الأخرى ملك لأصحابها، وتُذكر فقط لوصف التوافق.",
        ],
      },
      {
        h: "المسؤولية",
        p: [
          "نحرص على دقة الموقع وتوفّره، لكنه يُقدَّم كما هو. ولا نتحمل مسؤولية أي خسائر تنتج عن استخدامه أو الاعتماد على محتواه العام.",
        ],
      },
      { h: "الروابط", p: ["الروابط إلى مواقع أخرى للتسهيل فقط، ولسنا مسؤولين عن محتواها."] },
      {
        h: "القانون الحاكم",
        p: ["تخضع هذه الشروط لقوانين دولة الإمارات العربية المتحدة كما تُطبَّق في إمارة دبي، وتختص محاكم دبي بأي نزاع."],
      },
      { h: "التعديلات", p: ["قد نحدّث هذه الشروط، ويوضح التاريخ أعلاه النسخة الحالية."] },
      { h: "التواصل", p: [contactAr] },
    ],
  },
  thanks: {
    metaTitle: "شكرًا لك | وكيل",
    title: "شكرًا لك، وصلنا طلبك.",
    text: "سنراسلك على واتساب خلال يوم عمل واحد لترتيب موعد التقييم المجاني.",
    next: [
      "أبقِ هاتفك قريبًا: سنراسلك من رقم واتساب الأعمال الخاص بنا.",
      "إن أمكن، دوّن المهام التي تستهلك معظم وقت فريقك.",
      "تحتاجنا أسرع؟ راسلنا الآن وسنتابع معك.",
    ],
    wa: "راسلنا على واتساب",
    back: "العودة إلى الصفحة الرئيسية",
    waText: "مرحبًا، أرسلت للتو طلبًا عبر موقع وكيل.",
  },
  ui: {
    servicesTitle: "الخدمات",
    companyTitle: "الشركة",
    contactTitle: "التواصل",
    privacy: "سياسة الخصوصية",
    terms: "شروط الاستخدام",
    home: "الرئيسية",
  },
};
