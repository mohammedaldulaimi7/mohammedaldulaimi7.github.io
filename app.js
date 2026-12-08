/* It's Time to Pray — bilingual landing page (AR/EN) */
(function () {
  "use strict";

  var dict = {
    ar: {
      pageTitle: "حان الآن وقت الصلاة — مواقيت صلاة دقيقة",
      pageDesc: "تطبيق مجاني يحسب مواقيت الصلاة بدقة، يرنّ بالأذان في وقته، ويعرض التقويم الهجري والأذكار. يعمل على أندرويد وويندوز ودون إنترنت وبكل اللغتين.",
      appName: "حان الآن وقت الصلاة",
      navFeatures: "المزايا",
      navScreens: "اللقطات",
      navDownload: "التحميل",
      navPrivacy: "سياسة الخصوصية",
      heroTitle: "مواقيت صلاة دقيقة أينما كنت",
      heroSub: "تطبيق مجاني لأندرويد وويندوز — أذان في وقته، تقويم هجري، وأذكار. يعمل دون إنترنت وبكامل اللغتين العربية والإنجليزية.",
      btnAndroid: "تحميل لأندرويد (APK)",
      btnWindows: "تحميل لويندوز (MSIX)",
      badgeFree: "مجاني تمامًا",
      badgeOffline: "يعمل دون إنترنت",
      badgeLangs: "عربي وإنجليزي",
      featuresTitle: "كل ما تحتاجه لصلاة في وقتها",
      f1t: "مواقيت دقيقة",
      f1d: "حسابات فلكية موثّقة مع Aladhan و15 طريقة حساب مختلفة تناسب كل البلدان.",
      f2t: "أذان في وقته",
      f2d: "إشعار لكل صلاة على حدة بصوت أو اهتزاز، يستمر حتى لو كان التطبيق مغلقًا.",
      f3t: "موقعك تلقائيًا",
      f3d: "تحديد موقعك بالـ GPS عالي الدقة أو اختيار مدينتك من عشرات آلاف المدن.",
      f4t: "تقويم هجري",
      f4d: "التاريخ الهجري مع إمكانية التعديل اليدوي وحساب المناسبات تلقائيًا.",
      f5t: "أذكار ومناسبات",
      f5d: "أذكار الصباح والمساء وقائمة المناسبات والذكر اليومي في مكان واحد.",
      f6t: "إمكانية الوصول",
      f6d: "دعم كامل لقارئ الشاشة واتجاه تلقائي RTL/LTR ودعم كامل للعربية والإنجليزية.",
      shotsTitle: "لقطات من التطبيق",
      shot1cap: "الصفحة الرئيسية",
      shot2cap: "إعدادات الموقع ودقة تحديد الموقع",
      shot1alt: "لقطة من الصفحة الرئيسية",
      shot2alt: "لقطة من إعدادات الموقع",
      downloadTitle: "حمّل التطبيق",
      downloadSub: "مجانًا وبلا إعلانات",
      androidTitle: "أندرويد",
      androidDesc: "ملف APK — أندرويد 6.0 فأحدث",
      androidBtn: "تنزيل APK ‏(35 م.ب)",
      windowsTitle: "ويندوز",
      windowsDesc: "حزمة MSIX — ويندوز 10 بناء 19041 فأحدث",
      windowsBtn: "تنزيل MSIX ‏(119 م.ب)",
      windowsCertBtn: "تحميل الشهادة (780 بايت)",
      windowsHelpTitle: "قبل التثبيت: ثقّ بالشهادة أولًا (3 خطوات)",
      windowsStep1: "حمّل ملف الشهادة ItsTimeToPray.cer من الزر أعلاه.",
      windowsStep2: "نقرة يمين على الملف ← «تثبيت الشهادة...» ← اختر «الحاسوب المحلي» ← التالي ← فعّل «وضع جميع الشهادات في المخزن التالي» ← تصفح ← اختر «الأشخاص الموثوقون» ← إنهاء، ونعم عند طلب الإدارة.",
      windowsStep3: "افتح ملف الحزمة ItsTimeToPray.msix واضغط «تثبيت» — لن يظهر أي تحذير بعدها.",
      windowsNote: "قد تحتاج إلى تثبيت الشهادة المرفقة أولًا",
      footerText: "صُنع بحب للمسلمين · حان الآن وقت الصلاة",
      footerCopy: "© 2026 محمد الدليمي — جميع الحقوق محفوظة · مرخّض برخصة MIT"
    },
    en: {
      pageTitle: "It's Time to Pray — Accurate prayer times",
      pageDesc: "Free app calculating accurate prayer times, adhan on time, Hijri calendar and athkar. Works on Android and Windows, fully offline, in Arabic and English.",
      appName: "It's Time to Pray",
      navFeatures: "Features",
      navScreens: "Screenshots",
      navDownload: "Download",
      navPrivacy: "Privacy Policy",
      heroTitle: "Accurate prayer times wherever you are",
      heroSub: "A free app for Android and Windows — adhan on time, Hijri calendar, and athkar. Works offline, fully in Arabic and English.",
      btnAndroid: "Download for Android (APK)",
      btnWindows: "Download for Windows (MSIX)",
      badgeFree: "Completely free",
      badgeOffline: "Works offline",
      badgeLangs: "Arabic & English",
      featuresTitle: "Everything you need to pray on time",
      f1t: "Accurate times",
      f1d: "Astronomical calculations verified with Aladhan and 15 calculation methods for every region.",
      f2t: "Adhan on time",
      f2d: "A notification for each prayer with sound or vibration — even when the app is closed.",
      f3t: "Automatic location",
      f3d: "High-accuracy GPS positioning, or pick your city from tens of thousands of cities.",
      f4t: "Hijri calendar",
      f4d: "The Hijri date with manual adjustment and automatic occasions.",
      f5t: "Athkar & occasions",
      f5d: "Morning and evening athkar, occasions list, and daily dhikr in one place.",
      f6t: "Accessibility",
      f6d: "Full screen-reader support, automatic RTL/LTR, and complete Arabic and English.",
      shotsTitle: "Screenshots",
      shot1cap: "Home screen",
      shot2cap: "Location settings and GPS accuracy",
      shot1alt: "Screenshot of the home screen",
      shot2alt: "Screenshot of the location settings",
      downloadTitle: "Download the app",
      downloadSub: "Free and ad-free",
      androidTitle: "Android",
      androidDesc: "APK file — Android 6.0 and newer",
      androidBtn: "Download APK (35 MB)",
      windowsTitle: "Windows",
      windowsDesc: "MSIX package — Windows 10 build 19041 and newer",
      windowsBtn: "Download MSIX (119 MB)",
      windowsCertBtn: "Download the certificate (780 bytes)",
      windowsHelpTitle: "Before installing: trust the certificate first (3 steps)",
      windowsStep1: "Download the certificate file ItsTimeToPray.cer from the button above.",
      windowsStep2: "Right-click the file → Install Certificate… → Local Machine → Next → choose “Place all certificates in the following store” → Browse → Trusted People → Finish, and Yes on the admin prompt.",
      windowsStep3: "Open the package file ItsTimeToPray.msix and click Install — no warning will appear after that.",
      windowsNote: "You may need to install the included certificate first",
      footerText: "Made with love for Muslims · It's Time to Pray",
      footerCopy: "© 2026 Mohammed Aldulaimi — All rights reserved · Licensed under MIT"
    }
  };

  function applyLang(lang) {
    var d = dict[lang];
    if (!d) { return; }
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === "ar") ? "rtl" : "ltr";
    document.title = d.pageTitle;

    var meta = document.querySelector('meta[name="description"]');
    if (meta) { meta.setAttribute("content", d.pageDesc); }

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (d[key]) { nodes[i].textContent = d[key]; }
    }

    var alts = document.querySelectorAll("[data-i18n-alt]");
    for (var j = 0; j < alts.length; j++) {
      var akey = alts[j].getAttribute("data-i18n-alt");
      if (d[akey]) { alts[j].setAttribute("alt", d[akey]); }
    }

    var toggle = document.getElementById("lang-toggle");
    if (toggle) { toggle.textContent = (lang === "ar") ? "English" : "العربية"; }

    try { localStorage.setItem("lang", lang); } catch (e) { /* private mode */ }
  }

  function initialLang() {
    var stored = null;
    try { stored = localStorage.getItem("lang"); } catch (e) { /* ignore */ }
    if (stored && dict[stored]) { return stored; }
    var nav = (navigator.language || "ar").toLowerCase();
    return nav.indexOf("en") === 0 ? "en" : "ar"; /* default Arabic */
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(initialLang());
    var toggle = document.getElementById("lang-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        applyLang(document.documentElement.lang === "ar" ? "en" : "ar");
      });
    }
  });
})();
