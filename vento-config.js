/**
 * إعدادات متجر VENTO Store (يعمل مجاناً على GitHub Pages + Supabase)
 * -------------------------------------------------------------------
 * 1) للتشغيل الآمن أونلاين على GitHub Pages مجاناً:
 *    أنشئ مشروعاً مجانياً على https://supabase.com وضع رابط المشروع والمفتاح العام هنا:
 */
window.VENTO_CONFIG = {
  storeName: "VENTO Store",
  waNumber: "201223906656",
  tgToken: "9288837579:AAEJqORelRxv9q3I1DpxTbke3d4XAdaRqoc",
  tgChatId: "1325365113,5229578948",

  // بيانات مشروع Supabase المجاني (للمصادقة الحقيقية وحفظ المنتجات لكل العملاء)
  supabaseUrl: "https://tptwbonxheziaxcjchbm.supabase.co",
  supabaseAnonKey: "sb_publishable_XHAmwQmOp2McYYBECP7LzA_nVUliFD8",
  storageBucket: "vento-products",

  // بيانات المعاينة المحلية فقط (مفرّغة للأمان عند الرفع على GitHub العام لأن المصادقة الآن عبر Supabase)
  localPreviewEmail: "",
  localPreviewPassword: "",

  categories: [
    { id: "hoodies", label: "ملابس · هوديز", shortLabel: "هوديز وجواكت" },
    { id: "tees", label: "ملابس · تيشيرتات", shortLabel: "تيشيرتات" },
    { id: "pants", label: "ملابس · بنطلونات", shortLabel: "بنطلونات" },
    { id: "sneakers", label: "أحذية · سنيكرز", shortLabel: "سنيكرز" },
    { id: "classic", label: "أحذية · كاجوال", shortLabel: "كاجوال وكلاسيك" }
  ]
};
