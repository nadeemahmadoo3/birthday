// Data for the 25 Days of Wishes Countdown
// Each category contains a list of 15 distinct, emotional wishes.

import rawWishes from '@/generated_wishes.json';

export interface WishData {
    title: string;
    quote: string;
    wishes: string[]; // List of 15 wishes
}

// Map the raw JSON array to the structured WishData format with titles and quotes
const RAW_DATA = rawWishes as Record<string, string[]>;

export const CATEGORY_KEYS = [
  "خود اعتمادی اور شخصیت",
  "والدین کا فخر",
  "تعلیمی کامیابی",
  "خوشی اور مسکراہٹ",
  "صحت و تندرستی",
  "قلبی سکون",
  "مہم جوئی کا وقت",
  "بھائی/کزن کا پیار",
  "خواب کی نوکری",
  "مالی آزادی",
  "روحانی ترقی",
  "تخلیقی صلاحیت",
  "طاقت و ہمت",
  "مہربانی",
  "قہقہے اور ہنسی",
  "سٹائل اور انداز",
  "بڑے خواب",
  "کوئی خوف نہیں",
  "حکمت و دانائی",
  "خالص جادو",
  "بے ساختگی",
  "شکر گزاری",
  "سکون و آرام",
  "لوگوں سے دوری — صرف اچھے دوست",
  "سالگرہ کا جشن"
];

// Helper to get metadata for each category
function getMetadata(key: string) {
    switch(key) {
        case "خود اعتمادی اور شخصیت": return { title: "اپنی ذات کا جشن", quote: "خود سے محبت زندگی کے سب سے خوبصورت سفر کا آغاز ہے۔" };
        case "والدین کا فخر": return { title: "عزت اور دعائیں", quote: "والدین کی دعائیں زندگی کا سب سے قیمتی اثاثہ ہیں۔" };
        case "تعلیمی کامیابی": return { title: "روشن دماغ", quote: "تعلیم ایک روشن مستقبل کی کنجی ہے۔" };
        case "خوشی اور مسکراہٹ": return { title: "بے پناہ خوشیاں", quote: "خوشی شکر گزاری کی سب سے خوبصورت شکل ہے۔" };
        case "صحت و تندرستی": return { title: "طاقت اور تندرستی", quote: "بہترین صحت ایک خوبصورت زندگی کی بنیاد ہے۔" };
        case "قلبی سکون": return { title: "اندرونی سکون", quote: "سکون اندر سے آتا ہے، اسے باہر مت تلاش کریں۔" };
        case "مہم جوئی کا وقت": return { title: "شوقِ سفر", quote: "زندگی ایک خوبصورت مہم جوئی کا نام ہے۔" };
        case "بھائی/کزن کا پیار": return { title: "پیار کے رشتے", quote: "ایک سچا دوست اور بھائی زندگی کا سب سے بڑا تحفہ ہے۔" };
        case "خواب کی نوکری": return { title: "کامیاب کیریئر", quote: "اپنی پسند کا کام چنو، اور تمہیں زندگی بھر کام نہیں کرنا پڑے گا۔" };
        case "مالی آزادی": return { title: "خوشحالی کا سفر", quote: "دولت زندگی کو مکمل طور پر محسوس کرنے کی آزادی ہے۔" };
        case "روحانی ترقی": return { title: "روحانی تعلق", quote: "ہم انسانی روپ میں ایک روحانی سفر پر ہیں۔" };
        case "تخلیقی صلاحیت": return { title: "تخلیق کا شوق", quote: "تخلیقی صلاحیت دراصل ذہانت کی مسکراہٹ ہے۔" };
        case "طاقت و ہمت": return { title: "حوصلہ افزائی", quote: "مضبوط ارادے ہر ناممکن کو ممکن بنا دیتے ہیں۔" };
        case "مہربانی": return { title: "نرم دل", quote: "جہاں تمہیں کچھ بھی بننے کا اختیار ہو، وہاں مہربان بنو۔" };
        case "قہقہے اور ہنسی": return { title: "روح کی غذا", quote: "ہنسی زندگی کی الجھنوں کے لیے بہترین دوا ہے۔" };
        case "سٹائل اور انداز": return { title: "شاندار انداز", quote: "آپ کا انداز بغیر بولے یہ بتا دیتا ہے کہ آپ کون ہیں۔" };
        case "بڑے خواب": return { title: "لامحدود مقاصد", quote: "اگر تمہارے خواب تمہیں خوفزدہ نہیں کرتے تو وہ ابھی چھوٹے ہیں۔" };
        case "کوئی خوف نہیں": return { title: "نڈر بنو", quote: "ہر کامیابی خوف کے اس پار ہے۔" };
        case "حکمت و دانائی": return { title: "سمجھداری اور شعور", quote: "عقل و حکمت کا آغاز حیرت سے ہوتا ہے۔" };
        case "خالص جادو": return { title: "خوبصورت معجزے", quote: "جو جادو پر یقین نہیں رکھتے انہیں وہ کبھی نہیں ملتا۔" };
        case "بے ساختگی": return { title: "لمحوں میں جینا", quote: "جب آپ کچھ اور منصوبہ بنا رہے ہوتے ہیں، تو زندگی ہو رہی ہوتی ہے۔" };
        case "شکر گزاری": return { title: "شکر گزار دل", quote: "شکر گزاری ہماری موجودہ نعمتوں کو کافی بنا دیتی ہے۔" };
        case "سکون و آرام": return { title: "پرسکون لمحات", quote: "آرام اور سکون کامیابی کے لیے اتنا ہی ضروری ہے جتنا کہ محنت۔" };
        case "لوگوں سے دوری — صرف اچھے دوست": return { title: "اپنی قدر پہچانو", quote: "اپنی قسمت خود لکھو اور منفی لوگوں سے دور رہو۔" };
        case "سالگرہ کا جشن": return { title: "خوشی کا دن", quote: "اپنی زندگی کو مسکراہٹوں سے گنو، آنسوؤں سے نہیں۔" };
        default: return { title: key, quote: "نیک تمنائیں" };
    }
}

// Construct the final WISHES_DATA object
export const WISHES_DATA: Record<string, WishData> = {};

CATEGORY_KEYS.forEach(key => {
    const meta = getMetadata(key);
    WISHES_DATA[key] = {
        title: meta.title,
        quote: meta.quote,
        // Fallback to empty array if key missing in JSON
        wishes: RAW_DATA[key] || ["Wishes loading..."]
    };
});
