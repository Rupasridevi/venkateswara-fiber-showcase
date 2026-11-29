import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "te" | "hi";
export const LANGS: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "te", label: "తెలుగు" },
  { code: "hi", label: "हिन्दी" },
];

const en = {
  nav: { products: "Products", designs: "Designs", about: "About", contact: "Contact" },
  name: "Sri Venkateswara Fiber Sheet Industries",
  tagline: "Manufacturers of Fiber Sheets, Fiber Products & Raw Materials",
  heroText: "Strong, light and weather-proof fiber roofing sheets made in Vijayawada — in every colour, size and profile your roof needs.",
  callNow: "Call now",
  seeDesigns: "See designs",
  productsTitle: "What we make",
  products: [
    { t: "Fiber Roofing Sheets", d: "Corrugated FRP sheets for homes, sheds, shops and factories. Lets daylight in, keeps rain and heat out." },
    { t: "Turbo Air Ventilators", d: "Wind-driven stainless steel roof ventilators that remove hot air without electricity." },
    { t: "Fiber Products & Raw Materials", d: "Fiberglass mat, resin and other raw materials for FRP work and fabrication." },
  ],
  designsTitle: "Sheet designs & colours",
  designsText: "Choose from translucent and solid colours in different profiles.",
  designs: [
    { t: "Translucent Green", d: "Soft natural light, ideal for verandas and parking sheds." },
    { t: "Ocean Blue", d: "Cool shade for shops, terraces and work areas." },
    { t: "Clear White", d: "Maximum daylight for factories and godowns." },
    { t: "Terracotta Orange", d: "Tile-like warm look for homes and roofs." },
  ],
  specsTitle: "Sheet details",
  specs: [
    ["Material", "Fiberglass Reinforced Plastic (FRP)"],
    ["Profiles", "Corrugated, trapezoidal, plain"],
    ["Colours", "Green, blue, white, orange, custom"],
    ["Lengths", "Cut to your required size"],
    ["Uses", "Roofing, skylights, sheds, partitions"],
    ["Benefits", "Rust-free, lightweight, UV & weather resistant"],
  ],
  whyTitle: "Why choose us",
  why: ["Direct from manufacturer", "Custom sizes & colours", "Fair factory prices", "Trusted in Vijayawada"],
  aboutTitle: "About the company",
  aboutText: "Sri Venkateswara Fiber Sheet Industries, run by Bhaskar R, manufactures quality fiber sheets, fiber products and raw materials for homes, shops and industries across Andhra Pradesh.",
  contactTitle: "Contact us",
  owner: "Proprietor",
  phone: "Phone",
  address: "Address",
  addressText: "# 3-1-291/18 C, Near Ramarajyanagar, Substation, Kabela, Vijayawada - 12",
  welcome: "Welcome",
  welcomeText: "Roofing sheets, turbo ventilators, fiber products and raw materials — made in our own unit at Kabela, Vijayawada.",
  enter: "Enter website",
  langLabel: "Language",
  ownerName: "Bhaskar R",
  formTitle: "Send an enquiry",
  formText: "Tell us the size, colour and quantity you need. We reply with a price.",
  formName: "Your name",
  formPhone: "Phone number",
  formEmail: "Email (optional)",
  formMessage: "What do you need?",
  formSend: "Send enquiry",
  formSending: "Sending…",
  formSent: "Thank you. Your enquiry is saved and we will call you.",
  formFailed: "Something went wrong. Please call us or try again.",
  asstTitle: "Ask about fiber sheets",
  asstText: "Sizes, colours, uses and daylight — answered from our own sheet details.",
  asstPlaceholder: "e.g. Which colour gives the most daylight?",
  asstSend: "Ask",
  asstThinking: "Thinking…",
  asstFailed: "I could not answer that just now. Please call us.",
  asstHandoff: "Send my question to the owner",
  asstHandoffSent: "Sent. The owner will call you.",
  asstName: "Your name",
  asstPhone: "Phone",
  rights: "All rights reserved.",
};
type Dict = typeof en;

const te: Dict = {
  nav: { products: "ఉత్పత్తులు", designs: "డిజైన్లు", about: "మా గురించి", contact: "సంప్రదించండి" },
  name: "శ్రీ వెంకటేశ్వర ఫైబర్ షీట్ ఇండస్ట్రీస్",
  tagline: "ఫైబర్ షీట్లు, ఫైబర్ ఉత్పత్తులు & ముడి సరుకుల తయారీదారులు",
  heroText: "విజయవాడలో తయారైన బలమైన, తేలికైన, వాతావరణ నిరోధక ఫైబర్ రూఫింగ్ షీట్లు — మీకు కావాల్సిన ప్రతి రంగు, సైజులో.",
  callNow: "ఇప్పుడే కాల్ చేయండి",
  seeDesigns: "డిజైన్లు చూడండి",
  productsTitle: "మా ఉత్పత్తులు",
  products: [
    { t: "ఫైబర్ రూఫింగ్ షీట్లు", d: "ఇళ్ళు, షెడ్లు, షాపులు, ఫ్యాక్టరీల కోసం FRP షీట్లు. వెలుతురు లోపలికి, వర్షం, వేడి బయటికి." },
    { t: "టర్బో ఎయిర్ వెంటిలేటర్లు", d: "కరెంటు లేకుండా గాలితో తిరిగి వేడి గాలిని బయటకు పంపే స్టెయిన్‌లెస్ స్టీల్ వెంటిలేటర్లు." },
    { t: "ఫైబర్ ఉత్పత్తులు & ముడి సరుకులు", d: "FRP పనులకు ఫైబర్‌గ్లాస్ మ్యాట్, రెసిన్ మరియు ఇతర ముడి సరుకులు." },
  ],
  designsTitle: "షీట్ డిజైన్లు & రంగులు",
  designsText: "పారదర్శక మరియు ఘన రంగుల్లో వివిధ ఆకారాలలో ఎంచుకోండి.",
  designs: [
    { t: "పారదర్శక ఆకుపచ్చ", d: "మృదువైన సహజ వెలుతురు, వరండాలు, పార్కింగ్ షెడ్లకు ఉత్తమం." },
    { t: "నీలం", d: "షాపులు, టెర్రస్‌లకు చల్లని నీడ." },
    { t: "తెలుపు", d: "ఫ్యాక్టరీలు, గోడౌన్లకు గరిష్ట వెలుతురు." },
    { t: "టెర్రకోట నారింజ", d: "ఇళ్ళకు పెంకు లాంటి అందమైన రూపం." },
  ],
  specsTitle: "షీట్ వివరాలు",
  specs: [
    ["మెటీరియల్", "ఫైబర్‌గ్లాస్ రీఇన్‌ఫోర్స్‌డ్ ప్లాస్టిక్ (FRP)"],
    ["ఆకారాలు", "ముడతలు, ట్రాపెజాయిడల్, ప్లెయిన్"],
    ["రంగులు", "ఆకుపచ్చ, నీలం, తెలుపు, నారింజ, కావాల్సినవి"],
    ["పొడవు", "మీకు కావాల్సిన సైజులో కట్ చేస్తాం"],
    ["ఉపయోగాలు", "రూఫింగ్, స్కైలైట్లు, షెడ్లు, పార్టిషన్లు"],
    ["లాభాలు", "తుప్పు పట్టదు, తేలిక, ఎండ & వర్షం నిరోధకం"],
  ],
  whyTitle: "మమ్మల్నే ఎందుకు ఎంచుకోవాలి",
  why: ["నేరుగా తయారీదారు నుండి", "కావాల్సిన సైజులు & రంగులు", "న్యాయమైన ధరలు", "విజయవాడలో నమ్మకం"],
  aboutTitle: "సంస్థ గురించి",
  aboutText: "భాస్కర్ ఆర్ నిర్వహిస్తున్న శ్రీ వెంకటేశ్వర ఫైబర్ షీట్ ఇండస్ట్రీస్, ఆంధ్రప్రదేశ్ అంతటా ఇళ్ళు, షాపులు, పరిశ్రమలకు నాణ్యమైన ఫైబర్ షీట్లు, ఉత్పత్తులు, ముడి సరుకులు తయారు చేస్తుంది.",
  contactTitle: "సంప్రదించండి",
  owner: "యజమాని",
  phone: "ఫోన్",
  address: "చిరునామా",
  addressText: "# 3-1-291/18 C, రామరాజ్యనగర్ దగ్గర, సబ్‌స్టేషన్, కబేలా, విజయవాడ - 12",
  welcome: "స్వాగతం",
  welcomeText: "రూఫింగ్ షీట్లు, టర్బో వెంటిలేటర్లు, ఫైబర్ ఉత్పత్తులు మరియు ముడి సరుకులు — విజయవాడలో మా పరీశ్రమలొ తయారౌతునవి.",
  enter: "వెబ్‌సైట్‌లోకి ప్రవేశించండీ",
  langLabel: "భాష",
  ownerName: "భాస్కర్ ఆర్",
  formTitle: "మీ విచారణ పంపండీ",
  formText: "మీకు కావలసిన సైజు, రంగు, పరిమాణం చెప్పండి. ధర చెప్తాం.",
  formName: "మీ పేరు",
  formPhone: "ఫోన్ నంబర్",
  formEmail: "ఈమెయిల్ (ఐచ్ఛికం)",
  formMessage: "మీకేమి కావాలి?",
  formSend: "విచారణ పంపండీ",
  formSending: "పంపుతున్నాం…",
  formSent: "ధన్యవాదాలు. మీ విచారణ భద్రపరచబడింది. మేం ఫోన్ చేస్తాం.",
  formFailed: "ఏదో తప్పు జరగింది. దయచేసి ఫోన్ చేయండీ లేదా మళ్ళీ ప్రయత్నించండీ.",
  asstTitle: "ఫైబర్ షీట్ల గురించి అడగండీ",
  asstText: "సైజులు, రంగులు, ఉపయోగాలు, వెలుతురు — మా షీట్ వివరాల నుండి సమాధానం.",
  asstPlaceholder: "ఉదా: ఏ రంగు ఎక్కువ వెలుతురు ఇస్తుంది?",
  asstSend: "అడగండి",
  asstThinking: "ఆలోచిస్తున్నాం…",
  asstFailed: "ఇప్పుడు సమాధానం ఇవ్వలేకపోయాం. దయచేసి ఫోన్ చేయండి.",
  asstHandoff: "నా ప్రశ్న యజమానికి పంపండి",
  asstHandoffSent: "పంపబడింది. యజమాని ఫోన్ చేస్తారు.",
  asstName: "మీ పేరు",
  asstPhone: "ఫోన్",
  rights: "అన్ని హక్కులు ప్రత్యేకించబడ్డాయి.",
};

const hi: Dict = {
  nav: { products: "उत्पाद", designs: "डिज़ाइन", about: "हमारे बारे में", contact: "संपर्क" },
  name: "श्री वेंकटेश्वर फाइबर शीट इंडस्ट्रीज़",
  tagline: "फाइबर शीट, फाइबर उत्पाद और कच्चे माल के निर्माता",
  heroText: "विजयवाड़ा में बनी मज़बूत, हल्की और मौसम-रोधी फाइबर रूफिंग शीट — हर रंग और साइज़ में।",
  callNow: "अभी कॉल करें",
  seeDesigns: "डिज़ाइन देखें",
  productsTitle: "हमारे उत्पाद",
  products: [
    { t: "फाइबर रूफिंग शीट", d: "घर, शेड, दुकान और फैक्ट्री के लिए FRP शीट। रोशनी अंदर, बारिश और गर्मी बाहर।" },
    { t: "टर्बो एयर वेंटिलेटर", d: "बिना बिजली के हवा से चलने वाले स्टेनलेस स्टील वेंटिलेटर।" },
    { t: "फाइबर उत्पाद और कच्चा माल", d: "FRP काम के लिए फाइबरग्लास मैट, रेज़िन और अन्य कच्चा माल।" },
  ],
  designsTitle: "शीट डिज़ाइन और रंग",
  designsText: "पारदर्शी और ठोस रंगों में अलग-अलग प्रोफ़ाइल चुनें।",
  designs: [
    { t: "पारदर्शी हरा", d: "प्राकृतिक रोशनी, बरामदे और पार्किंग शेड के लिए।" },
    { t: "नीला", d: "दुकानों और छतों के लिए ठंडी छाया।" },
    { t: "सफ़ेद", d: "फैक्ट्री और गोदाम के लिए अधिकतम रोशनी।" },
    { t: "टेराकोटा नारंगी", d: "घरों के लिए टाइल जैसा सुंदर रूप।" },
  ],
  specsTitle: "शीट विवरण",
  specs: [
    ["सामग्री", "फाइबरग्लास रीइन्फोर्स्ड प्लास्टिक (FRP)"],
    ["प्रोफ़ाइल", "कोरुगेटेड, ट्रेपेज़ॉइडल, प्लेन"],
    ["रंग", "हरा, नीला, सफ़ेद, नारंगी, मनचाहा"],
    ["लंबाई", "आपके साइज़ में कटिंग"],
    ["उपयोग", "छत, स्काईलाइट, शेड, पार्टीशन"],
    ["फ़ायदे", "जंग-रहित, हल्की, धूप और मौसम रोधी"],
  ],
  whyTitle: "हमें क्यों चुनें",
  why: ["सीधे निर्माता से", "मनचाहे साइज़ और रंग", "उचित फैक्ट्री दाम", "विजयवाड़ा में भरोसेमंद"],
  aboutTitle: "कंपनी के बारे में",
  aboutText: "भास्कर आर द्वारा संचालित श्री वेंकटेश्वर फाइबर शीट इंडस्ट्रीज़ पूरे आंध्र प्रदेश में घरों, दुकानों और उद्योगों के लिए गुणवत्तापूर्ण फाइबर शीट, उत्पाद और कच्चा माल बनाती है।",
  contactTitle: "संपर्क करें",
  owner: "प्रोप्राइटर",
  phone: "फ़ोन",
  address: "पता",
  addressText: "# 3-1-291/18 C, रामराज्यनगर के पास, सबस्टेशन, कबेला, विजयवाड़ा - 12",
  welcome: "स्वागत है",
  welcomeText: "रूफिंग शीट, टर्बो वेंटिलेटर, फाइबर उत्पाद और कच्चा माल — वजयवडा़ के कबेल में हमारई इकाई में बनते हैं।",
  enter: "वेबसाइट पर जाएँ",
  langLabel: "भाषा",
  ownerName: "भास्कर आर",
  formTitle: "अपनी पूछताछ भेजें",
  formText: "आपको चाहिए वाला साइज़, रंग और मात्रा बताइए। हम दाम बताएँगे।",
  formName: "आपका नाम",
  formPhone: "फ़ोन नंबर",
  formEmail: "ईमेल (ज़रूरी नहीं)",
  formMessage: "आपको क्या चाहिए?",
  formSend: "पूछताछ भेजें",
  formSending: "भेज रहे हैं…",
  formSent: "धन्यवाद। आपकी पूछताछ सहेजी गई है। हम आपको फ़ोन करेंगे।",
  formFailed: "कुछ गड़बड़ हुई। कृपया फ़ोन करें या दोबारा कोशिश करें।",
  asstTitle: "फाइबर शीट के बारे में पूछें",
  asstText: "साइज़, रंग, उपयोग और रौशनी — हमारे अपने शीट विवरण से जवाब।",
  asstPlaceholder: "जैसे: कौन सा रंग सबसे ज़्यादा रौशनी देता है?",
  asstSend: "पूछें",
  asstThinking: "सोच रहे हैं…",
  asstFailed: "अभी जवाब नहीं दे सके। कृपया फ़ोन करें।",
  asstHandoff: "मेरा सवाल मालिक को भेजें",
  asstHandoffSent: "भेज दिया गया। मालिक आपको फ़ोन करेँगे।",
  asstName: "आपका नाम",
  asstPhone: "फ़ोन",
  rights: "सर्वाधिकार सुरक्षित।",
};

export const dictionaries: Record<Lang, Dict> = { en, te, hi };

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: Dict }>({
  lang: "en",
  setLang: () => {},
  t: en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "te" || saved === "hi" || saved === "en") setLangState(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
  };
  return <Ctx.Provider value={{ lang, setLang, t: dictionaries[lang] }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);
