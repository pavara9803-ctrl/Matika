// ============================================================
// data/updates/corrections.js — "නිවැරදි කළ කරුණු" (යාවත්කාලීන සටහන්)
//
//   ඇප් එකේ තොරතුරු නිවැරදි කළ සෑම අවස්ථාවකම මෙහි අලුත් සටහනක් ඉහළින් (මුලින්ම) එක් කරන්න.
//   එවිට පරිශීලකයාට ඇප් එක යාවත්කාලීන වූ පසු "නිවැරදි කළ කරුණු" දැනුම්දීමක් පෙනී,
//   updates.html පිටුවේ කුමක් නිවැරදි කළාදැයි බැලිය හැක.
//
//   ව්‍යුහය (අලුත්ම සටහන මුලින්):
//   {
//     id:    'YYYY-MM-DD' හෝ 'YYYY-MM-DD-2'   // අද්විතීය; අලුත් සටහනකට අලුත් id එකක් (මෙය වෙනස් වූ විට පමණක් දැනුම්දීම පෙන්වයි)
//     date:  'YYYY-MM-DD',
//     title: { si: '…', en: '…', my: '…', zh: '…', 'zh-Hant': '…' },   // si අනිවාර්යයි; අනෙක් භාෂා නැත්නම් English / සිංහල පෙන්වයි
//     items: [ {
//       areas:  ['tika'],               // tika | duka | suttanta | sabbattika | paramattha  (පෙරහන් බොත්තම් සඳහා)
//       where:  ['තික මාතිකා', '01. කුසල ත්‍රිකය', 'කුසලා ධම්මා', 'අභිධෙය්‍යාර්ථ විස්තරය'],  // ස්ථානය — සිංහල කොටස් (භාෂා මාරුවෙන් ස්වයංක්‍රීයව පරිවර්තනය වේ)
//       what:   { si: 'කුමක් නිවැරදි කළාද', en: '…', my: '…', zh: '…', 'zh-Hant': '…' },
//       before: 'පෙර තිබූ පාඨය (අවශ්‍ය නම්, කෙටි කර)',
//       after:  'දැන් ඇති නිවැරදි පාඨය',
//       link:   'matika/tika-matika.html?t=0&p=0&open=abhidheya'   // අදාළ පදයට කෙලින්ම යාමට (අවශ්‍ය නම්)
//     } ]
//   }
//
//   සබැඳි (link) ක්‍රමය — තික පිටුව: ?t=<තික අංකය 0 සිට>&p=<පද අංකය 0 සිට>&open=<nirukthi|abhidheya|sangraha|vishesha>
//
//   සටහනක් එක් කළ පසු:  node tools/generate-precache.js   (offline cache නැවත ජනනය)
// ============================================================
window.MATIKA_UPDATES = [
  {
    id: '2026-12-13-2',
    date: '2026-12-13',
    title: {
      si: 'ඉංග්‍රීසි පරිවර්තනය — චිත්තවීථි පද විවරණ ඡේද',
      en: 'English translation — word-explanation paragraphs in the citta-vīthi section',
      my: 'အင်္ဂလိပ်ဘာသာပြန် — စိတ်ဝီထိ အပိုင်းရှိ ပုဒ်ဖွင့်ဆိုချက် စာပိုဒ်များ',
      zh: '英文译文 — 心路部分的词义解说段落',
      'zh-Hant': '英文譯文 — 心路部分的詞義解說段落'
    },
    items: [
      {
        areas: ['paramattha'],
        where: ['සතර පරමාර්ථ', 'චිත්තවීථි'],
        what: {
          si: 'ඉංග්‍රීසි භාෂාව තෝරාගත් විට චිත්තවීථි කොටසේ පද විවරණ ඡේද 17ක් (සම්පටිච්ඡන, සන්තීරණ, වොත්ථපන, ජවන, තදාරම්මණ, පරිකර්ම, උපචාර, අනුලෝම, ගෝත්‍රභූ, අභිඥා ආදිය) සිංහලෙන්ම පෙනුණි. දැන් ඒවා ඉංග්‍රීසියෙන් පෙනේ.',
          en: 'With English selected, 17 word-explanation paragraphs in the citta-vīthi section (receiving, investigating, determining, javana, registration, preparation, access, conformity, change-of-lineage, direct knowledges etc.) were shown in Sinhala. They are now shown in English.',
          my: 'အင်္ဂလိပ်ဘာသာ ရွေးထားသောအခါ စိတ်ဝီထိ အပိုင်းရှိ ပုဒ်ဖွင့်ဆိုချက် စာပိုဒ် ၁၇ ပိုဒ် (သမ္ပဋိစ္ဆန၊ သန္တီရဏ၊ ဝုဋ္ဌော၊ ဇော၊ တဒါရုံ၊ ပရိကမ္မ၊ ဥပစာ၊ အနုလုံ၊ ဂေါတြဘူ၊ အဘိညာဉ် စသည်) ကို သီဟိုဠ်ဘာသာဖြင့်သာ ပြသခဲ့သည်။ ယခု အင်္ဂလိပ်ဘာသာဖြင့် ပြသပြီ။',
          zh: '选择英文时，心路部分的 17 段词义解说（领受、推度、确定、速行、彼所缘、遍作、近行、随顺、种姓、神通等）仍以僧伽罗文显示；现已以英文显示。',
          'zh-Hant': '選擇英文時，心路部分的 17 段詞義解說（領受、推度、確定、速行、彼所緣、遍作、近行、隨順、種姓、神通等）仍以僧伽羅文顯示；現已以英文顯示。'
        },
        link: 'paramattha/citta.html#sec-vithi'
      }
    ]
  },
  {
    id: '2026-12-13',
    date: '2026-12-13',
    title: {
      si: 'චීන පරිවර්තන — ධාතු 18 අතර “රූප ධාතුව” සඳහා පදය',
      en: 'Chinese translations — the term for rūpa-dhātu among the 18 elements',
      my: 'တရုတ်ဘာသာပြန်များ — ဓာတ် ၁၈ ပါးထဲရှိ ရူပဓာတ်အတွက် ဝေါဟာရ',
      zh: '中文译文 — 十八界中“色界”（rūpa-dhātu）的译名',
      'zh-Hant': '中文譯文 — 十八界中「色界」（rūpa-dhātu）的譯名'
    },
    items: [
      {
        areas: ['tika', 'duka', 'suttanta', 'sabbattika'],
        where: ['ධාතු වශයෙන්'],
        what: {
          si: 'ධාතු 18 අතර “රූප ධාතුව” (වර්ණ රූපය) චීන පරිවර්තනවල “色界” ලෙස තිබුණි. එම පදයෙන් සාමාන්‍යයෙන් රූප ලෝකය (රූපාවචර) අදහස් වන නිසා “色所缘界 / 色所緣界” ලෙස වෙනස් කළා.',
          en: 'Among the 18 elements, rūpa-dhātu (the visible-form element) was rendered “色界” in Chinese. As that term usually means the fine-material realm (rūpāvacara), it was changed to “色所缘界 / 色所緣界”.',
          my: 'ဓာတ် ၁၈ ပါးထဲရှိ ရူပဓာတ် (ရူပါရုံ) ကို တရုတ်ဘာသာဖြင့် “色界” ဟု ပြန်ဆိုထားသည်။ ထိုဝေါဟာရသည် များသောအားဖြင့် ရူပဘုံ (ရူပါဝစရ) ကို ဆိုလိုသဖြင့် “色所缘界 / 色所緣界” ဟု ပြောင်းလဲပြီ။',
          zh: '十八界中的 rūpa-dhātu（色所缘）在中文中曾译为“色界”。由于该词通常指色界天（rūpāvacara），现改为“色所缘界”。',
          'zh-Hant': '十八界中的 rūpa-dhātu（色所緣）在中文中曾譯為「色界」。由於該詞通常指色界天（rūpāvacara），現改為「色所緣界」。'
        },
        before: '色界（rūpa-dhātu）',
        after: '色所缘界（rūpa-dhātu）'
      }
    ]
  },
{
id: '2026-12-12',
date: '2026-12-12',
title: {
si: 'චිත්තවීථි — ඍද්ධිවිධ අභිඥාවේ අරමුණු වර්ග ගණන',
en: 'Citta-vīthi — the number of kinds of object of the psychic-power direct knowledge',
my: 'စိတ်ဝီထိ — ဣဒ္ဓိဝိဓ အဘိညာဉ်၏ အာရုံအမျိုးအစား အရေအတွက်',
zh: '心路 — 神变通所缘种类的数目',
'zh-Hant': '心路 — 神變通所緣種類的數目'
},
items: [
{
areas: ['paramattha'],
where: ['සතර පරමාර්ථ', 'චිත්තවීථි'],
what: {
si: 'ඍද්ධිවිධ අභිඥාව ගන්නා අරමුණු “වර්ග සයක්” ලෙස සඳහන් වී තිබුණත් ලැයිස්තුවේ ඇත්තේ කාමාවචර, මහද්ගත, අතීත, ප්‍රත්‍යුත්පන්න, අනාගත යන වර්ග පහ පමණි (පොතේද එසේමය). “වර්ග පසකට” ලෙස නිවැරදි කළා. පරිවර්තනවල ගණන ගැළපීමට එක් කර තිබූ “(අජ්ඣත්ත/බහිද්ධ)” කොටසද ඉවත් කළා.',
en: 'The objects taken by the psychic-power direct knowledge were said to be of “six kinds”, but only five are listed — sense-sphere, sublime, past, present and future (so also in the book). Corrected to “five kinds”. The “(and internal/external)” added in the translations to make up the number was also removed.',
my: 'ဣဒ္ဓိဝိဓ အဘိညာဉ် ယူသော အာရုံတို့ကို “ခြောက်မျိုး” ဟု ဆိုထားသော်လည်း ကာမ၊ မဟဂ္ဂုတ်၊ အတီတ၊ ပစ္စုပ္ပန်၊ အနာဂတ ဟူ၍ ငါးမျိုးသာ ဖော်ပြထားသည် (စာအုပ်၌လည်း ထိုနည်းတူ)။ “ငါးမျိုး” ဟု ပြင်ဆင်ပြီ။ ဘာသာပြန်များတွင် အရေအတွက် ကိုက်ညီစေရန် ထည့်ထားသော “(အဇ္ဈတ္တ/ဗဟိဒ္ဓ)” ကိုလည်း ဖယ်ရှားပြီ။',
zh: '神变通所取的所缘原说为“六种”，但只列出欲界、广大、过去、现在、未来五种（书中亦然）。已更正为“五种”。译文中为凑足数目而加入的“（以及内／外）”也已删除。',
'zh-Hant': '神變通所取的所緣原說為「六種」，但只列出欲界、廣大、過去、現在、未來五種（書中亦然）。已更正為「五種」。譯文中為湊足數目而加入的「（以及內／外）」也已刪除。'
},
before: 'කාමාවචර, මහද්ගත, අතීත, ප්‍රත්‍යුත්පන්න, අනාගත වන වර්ග සයකට අයත් අරමුණු',
after: 'කාමාවචර, මහද්ගත, අතීත, ප්‍රත්‍යුත්පන්න, අනාගත වන වර්ග පසකට අයත් අරමුණු',
link: 'paramattha/citta.html#sec-vithi'
}
]
},
  {
    id: '2026-12-12-3',
    date: '2026-12-12',
    title: {"si": "සුත්තන්ත මාතිකා — අනෙකුත් භාෂා පරිවර්තන දෝෂ නිවැරදි කිරීම", "en": "Suttanta Mātikā — translation errors in the other languages corrected", "my": "သုတ္တန္တ မာတိကာ — အခြားဘာသာ ဘာသာပြန် အမှားများ ပြင်ဆင်ခြင်း", "zh": "经教论母 — 更正其他语言的译文错误", "zh-Hant": "經教論母 — 更正其他語言的譯文錯誤"},
    items: [
      {
        areas: ["suttanta"],
        where: ["සුත්තන්ත මාතිකා"],
        what: {"si": "මද්දව පදයේ “කාය මුදුතා - චිත්ත මුදුතා චෛතසික දෙක” යන්න සියලු භාෂාවල “සංසිඳීම” (tranquillity / 轻安, එනම් පස්සද්ධි) ලෙස වැරදියට පරිවර්තනය වී තිබුණි. එය “මෘදු බව” (softness) ලෙස නිවැරදි කළා.", "en": "In the maddava term, “the two cetasikas kāyamudutā and cittamudutā” had been translated in every language as tranquillity (轻安, which is passaddhi). It now reads softness of the mental body and of the mind.", "my": "မဒ္ဒဝ ပုဒ်ရှိ ကာယမုဒုတာ၊ စိတ္တမုဒုတာ စေတသိက် နှစ်ပါးကို ငြိမ်းအေးခြင်း (ပဿဒ္ဓိ) ဟု မှားယွင်းစွာ ဘာသာပြန်ထားခဲ့သည်ကို နူးညံ့ခြင်း ဟု ပြင်ဆင်ခဲ့သည်။", "zh": "柔和（maddava）一词中“身柔软与心柔软两个心所”在各语言中都被误译为“轻安”（即 passaddhi），现改为身柔软与心柔软。", "zh-Hant": "柔和（maddava）一詞中「身柔軟與心柔軟兩個心所」在各語言中都被誤譯為「輕安」（即 passaddhi），現改為身柔軟與心柔軟。"},
        before: "The two cetasikas: tranquillity (softness) of body and of mind.",
        after: "The two cetasikas kāyamudutā and cittamudutā (softness of the mental body and of the mind).",
        link: "matika/suttanta-matika.html?d=23&p=1"
      },
      {
        areas: ["suttanta"],
        where: ["සුත්තන්ත මාතිකා"],
        what: {"si": "ඉංග්‍රීසි, බුරුම සහ චීන පරිවර්තනවල තවත් දෝෂ 50 කට ආසන්න ප්‍රමාණයක් නිවැරදි කළා: “ශීලාදී ගුණයෙන් උසස් උතුමන්” (ආර්යයන් නොවේ), මාර්ග ඵල ඥාන (“දෙක” නොවේ), මනෝමය ඍද්ධිය, කිත්තිම නාම, පඤ්ඤත්තිපථා, විමුත්ති, චීන පද (知罪善巧, 是处善巧, 戒本, 经教, 有见, 和蔼, 戒思). පරිවර්තනය නොවූ “දත්ත නොමැත.” හා “N පද” පණිවුඩ ද පරිවර්තනය කළා.", "en": "About 50 more errors fixed in the English, Burmese and Chinese: persons superior in virtue (not noble ones), the path and fruition knowledges (not “two”), mind-made psychic power, kittima names, paññattipathā, vimutti, and Chinese terms (知罪善巧, 是处善巧, 戒本, 经教, 有见, 和蔼, 戒思). The untranslated “No data.” and “N terms” labels are now translated.", "my": "အင်္ဂလိပ်၊ မြန်မာနှင့် တရုတ် ဘာသာပြန်များရှိ အမှား ၅၀ ခန့်နှင့် ဘာသာမပြန်ရသေးသော “ဒေတာ မရှိပါ” နှင့် “ပုဒ် N ခု” စာသားများကို ပြင်ဆင်ခဲ့သည်။", "zh": "另修正英文、缅文与中文约 50 处错误：德行等方面卓越的上位者（非圣者）、道智与果智（非“两种智”）、意所成神变智、假立名、paññattipathā、vimutti，以及中文术语（知罪善巧、是处善巧、戒本、经教、有见、和蔼、戒思）。并译出“无数据。”与“N 个术语”。", "zh-Hant": "另修正英文、緬文與中文約 50 處錯誤：德行等方面卓越的上位者（非聖者）、道智與果智（非「兩種智」）、意所成神變智、假立名、paññattipathā、vimutti，以及中文術語（知罪善巧、是處善巧、戒本、經教、有見、和藹、戒思）。並譯出「無數據。」與「N 個術語」。"},
        before: "The two knowledges of path and fruition",
        after: "The path and fruition knowledges"
      },
      {
        areas: ["suttanta"],
        where: ["සුත්තන්ත මාතිකා"],
        what: {"si": "සිංහල මූලයේ පාළි මුද්‍රණ දෝෂ දෙකක් නිවැරදි කළා: “උචචතෙ” → “උච්චතෙ”, “සමෙථො” → “සමථො”.", "en": "Two Pali typos in the Sinhala source fixed: “ucacate” → “uccate” and “sametho” → “samatho”.", "my": "စင်္ဟလ မူရင်းရှိ ပါဠိ စာလုံးပေါင်း အမှား နှစ်ခု (uccate, samatho) ကို ပြင်ဆင်ခဲ့သည်။", "zh": "更正僧伽罗文原文中的两处巴利拼写错误：ucacate → uccate，sametho → samatho。", "zh-Hant": "更正僧伽羅文原文中的兩處巴利拼寫錯誤：ucacate → uccate，sametho → samatho。"},
        before: "උචචතෙ‘ති",
        after: "උච්චතෙ‘ති"
      }
    ]
  },
  {
    id: '2026-12-12-2',
    date: '2026-12-12',
    title: {"si": "දුක මාතිකා — අනෙකුත් භාෂා පරිවර්තන දෝෂ සහ පිට්ඨි දුකයේ ගණන් තුනක් නිවැරදි කිරීම", "en": "Duka Mātikā — translation errors in the other languages and three Piṭṭhi Duka counts corrected", "my": "ဒုက မာတိကာ — အခြားဘာသာ ဘာသာပြန် အမှားများနှင့် ပိဋ္ဌိဒုက အရေအတွက် သုံးခု ပြင်ဆင်ခြင်း", "zh": "二法论母 — 更正其他语言的译文错误及背面二法中的三个数目", "zh-Hant": "二法論母 — 更正其他語言的譯文錯誤及背面二法中的三個數目"},
    items: [
      {
        areas: ["duka"],
        where: ["දුක මාතිකා"],
        what: {"si": "මිශ්‍රක දුකවල විස්තරය (“X දුකයෙහි Y දුකයාගේ Z පදය බහා සකස් වන මිශ්‍රක දුක”) ඉංග්‍රීසි, බුරුම සහ චීන පරිවර්තනවල වැරදි ලෙස, එනම් දුකයන් මාරු වී තිබුණි. සිංහලයේ අර්ථයට ගැළපෙන සේ සියලු මිශ්‍රක දුක (ස්ථාන 65 ක් පමණ) නිවැරදි කළා.", "en": "The description of each mixed duka (“formed by inserting term Z of duka Y into duka X”) had the dukas the wrong way round in the English, Burmese and Chinese. All mixed dukas (about 65 places) now follow the Sinhala.", "my": "ရောနှောဒုက တစ်ခုစီ၏ ဖော်ပြချက်တွင် ဒုကများ ပြောင်းပြန်ဖြစ်နေခဲ့သည်။ ရောနှောဒုက အားလုံး (နေရာ ၆၅ ခုခန့်) ကို စင်္ဟလစာအတိုင်း ပြင်ဆင်ခဲ့သည်။", "zh": "英文、缅文与中文对每个混合二法的说明（“将第 Y 个二法的第 Z 项置入第 X 个二法而成”）把二法的先后弄反了；现已依僧伽罗文更正全部混合二法（约 65 处）。", "zh-Hant": "英文、緬文與中文對每個混合二法的說明（「將第 Y 個二法的第 Z 項置入第 X 個二法而成」）把二法的先後弄反了；現已依僧伽羅文更正全部混合二法（約 65 處）。"},
        before: "A mixed duka formed by taking the second term of the second duka of the first.",
        after: "A mixed duka formed by inserting the second term of the second duka into the first duka."
      },
      {
        areas: ["duka"],
        where: ["දුක මාතිකා", "01. හේතු ගොච්ඡකය", "08. නීවරණ ගොච්ඡකය"],
        what: {"si": "චීන පරිවර්තනයේ අහේතුක සිත් 18 හි ස්වරූපාර්ථයේ මෝහය වැරදි ලෙස තිබුණි; එය “ඡන්දය හැර චෛතසික 12 ද, මෝහ මූල සිත් දෙකේ මෝහය ද” ලෙස නිවැරදි කළා. බුරුම පරිවර්තනයේ නීවරණ වර්ජිත චෛතසික 46 ලෙස තිබූ ගණන සිංහලයේ මෙන් 44 ලෙස නිවැරදි කළා.", "en": "In the Chinese, the essential meaning for the 18 rootless cittas had the delusion wrong; it now reads “the 12 cetasikas other than desire, and the delusion in the two delusion-rooted cittas”. In the Burmese, the count of cetasikas excluding the hindrances read 46; it is now 44, as in the Sinhala.", "my": "တရုတ်ဘာသာပြန်တွင် အဟိတ်စိတ် ၁၈ ပါး၏ မောဟ ဖော်ပြချက် မှားနေခဲ့သည်ကို ပြင်ဆင်ခဲ့သည်။ နီဝရဏ ကြဉ်သော စေတသိက် ၄၆ ပါးကို စင်္ဟလစာအတိုင်း ၄၄ ပါးဟု ပြင်ဆင်ခဲ့သည်။", "zh": "中文中 18 个无因心的自性义把痴写错了，现改为“除欲之外的 12 个心所、两个痴根心中的痴”。缅文中除盖之外的心所数目原作 46，现依僧伽罗文改为 44。", "zh-Hant": "中文中 18 個無因心的自性義把癡寫錯了，現改為「除欲之外的 12 個心所、兩個癡根心中的癡」。緬文中除蓋之外的心所數目原作 46，現依僧伽羅文改為 44。"},
        before: "စေတသိက် ၄၆ ပါး",
        after: "စေတသိက် ၄၄ ပါး"
      },
      {
        areas: ["duka"],
        where: ["දුක මාතිකා"],
        what: {"si": "චීන පරිවර්තනයේ පද: චිත්තසමුට්ඨාන “心所生” වෙනුවට “心等起”, උපාදින්න “被执取” වෙනුවට “执受”, ස්වරූපාර්ථ “究竟义” වෙනුවට “自性义”, නීවරණ හා කායගන්ථ නම්, ඒකුප්පාද, අඤ්ඤසමාන චෛතසික. ඉංග්‍රීසියේ කලින් සොයාගත් දෝෂ 50 කට ආසන්න ප්‍රමාණයක් ද නිවැරදි කළා. පරිවර්තනය නොවූ “දුක N” ගණන, මිශ්‍රක දුක ශීර්ෂය සහ “ස්වරූපාර්ථය ඇතුළත් කර නැත” පණිවුඩය ද පරිවර්තනය කළා.", "en": "Chinese terms corrected: cittasamuṭṭhāna 心等起 (not 心所生), upādinna 执受 (not 被执取), svarūpārtha 自性义 (not 究竟义), hindrance and bodily-tie names, ekuppāda and the aññasamāna cetasikas. About 50 earlier English Duka errors are also fixed, and the untranslated “Duka N” count, mixed-duka heading and “Essential meaning not yet added” message are now translated.", "my": "တရုတ် ဝေါဟာရများ၊ အင်္ဂလိပ် အမှား ၅၀ ခန့်နှင့် ဘာသာမပြန်ရသေးသော ခေါင်းစဉ်များကို ပြင်ဆင်ခဲ့သည်။", "zh": "更正中文术语：心等起（原作心所生）、执受（原作被执取）、自性义（原作究竟义）、盖与身系的名称、同生（ekuppāda）及通他心所。另修正约 50 处英文错误，并译出“二法 N”计数、混合二法标题及“尚未录入自性义”提示。", "zh-Hant": "更正中文術語：心等起（原作心所生）、執受（原作被執取）、自性義（原作究竟義）、蓋與身繫的名稱、同生（ekuppāda）及通他心所。另修正約 50 處英文錯誤，並譯出「二法 N」計數、混合二法標題及「尚未錄入自性義」提示。"},
        before: "心所生之法",
        after: "心等起之法"
      },
      {
        areas: ["duka"],
        where: ["දුක මාතිකා", "13. පිට්ඨි දුකය"],
        what: {"si": "සිංහල මූලයේ ම ගණන් තුනක් එම පදයේ ම අභිධෙය්‍ය ලැයිස්තුවට හා ගණනට පටහැනි විය: අවිතර්ක සිත් “සැට” → “සැටසය” (66), විතර්ක වර්ජිත චෛතසික “තෙතිස්” → “සත්තිස්” (37), විතර්ක විචාර වර්ජිත චෛතසික “තෙතිස්” → “සතිස්” (36). පරිවර්තන ද ඒ අනුව නිවැරදි කළා.", "en": "Three counts in the Sinhala source itself contradicted the term’s own denotation list and count: avitakka cittas “60” → 66, cetasikas excluding vitakka “33” → 37, and cetasikas excluding vitakka and vicāra “33” → 36. The translations now match.", "my": "စင်္ဟလ မူရင်းရှိ အရေအတွက် သုံးခုကို ပြင်ဆင်ခဲ့သည်- အဝိတက်စိတ် ၆၀ → ၆၆၊ ဝိတက် ကြဉ်သော စေတသိက် ၃၃ → ၃၇၊ ဝိတက် ဝိစာရ ကြဉ်သော စေတသိက် ၃၃ → ၃၆။", "zh": "僧伽罗文原文中有三个数目与该词本身的所指义列表及计数相矛盾：无寻心“60”→ 66，除寻之外的心所“33”→ 37，除寻、伺之外的心所“33”→ 36。译文亦已相应更正。", "zh-Hant": "僧伽羅文原文中有三個數目與該詞本身的所指義列表及計數相矛盾：無尋心「60」→ 66，除尋之外的心所「33」→ 37，除尋、伺之外的心所「33」→ 36。譯文亦已相應更正。"},
        before: "අවිතර්ක සිත් සැට දෙනා ද, විතර්ක වර්ජිත තෙතිස් චෛතසික",
        after: "අවිතර්ක සිත් සැටසය දෙනා ද, විතර්ක වර්ජිත සත්තිස් චෛතසික",
        link: "matika/duka-matika.html?g=13&d=5&k=1"
      }
    ]
  },
  {
    id: '2026-12-12-1',
    date: '2026-12-12',
    title: {"si": "තික මාතිකා — අනෙකුත් භාෂා පරිවර්තන දෝෂ නිවැරදි කිරීම", "en": "Tika Mātikā — translation errors in the other languages corrected", "my": "တိက မာတိကာ — အခြားဘာသာ ဘာသာပြန် အမှားများ ပြင်ဆင်ခြင်း", "zh": "三法论母 — 更正其他语言的译文错误", "zh-Hant": "三法論母 — 更正其他語言的譯文錯誤"},
    items: [
      {
        areas: ["tika"],
        where: ["තික මාතිකා", "22. සනිදස්සන ත්‍රිකය", "අනිදස්සනසප්පටිඝා ධම්මා"],
        what: {"si": "“දැකිය හැකි භාවය යන ආරම්මණ ශක්තිය නැත්තා වූ” යන්න රූපාරම්මණයට අයත් ලෙස ඉංග්‍රීසි, බුරුම සහ චීන පරිවර්තනවල තිබුණි. සිංහලයේ මෙන් එය සෙසු රූප 27 ට අයත් ලෙස නිවැරදි කළා.", "en": "The English, Burmese and Chinese said the visible-form object lacks the object-power of being visible. As in the Sinhala, it is now the remaining 27 rūpas that lack it.", "my": "မြင်နိုင်သော အာရုံစွမ်း မရှိခြင်းကို ရူပါရုံနှင့် ဆက်စပ်ထားခဲ့သည်။ စင်္ဟလစာအတိုင်း ကျန်သော ရုပ် ၂၇ ပါးနှင့် ဆက်စပ်အောင် ပြင်ဆင်ခဲ့သည်။", "zh": "英文、缅文与中文曾把“缺乏可见之所缘力”说成是色所缘的性质；现已依僧伽罗文改为其余 27 种色的性质。", "zh-Hant": "英文、緬文與中文曾把「缺乏可見之所緣力」說成是色所緣的性質；現已依僧伽羅文改為其餘 27 種色的性質。"},
        before: "the 27 rūpas other than the visible-form object, which lacks the object-power of being visible",
        after: "the remaining 27 rūpas, which (unlike the visible-form object) lack the object-power of being visible",
        link: "matika/tika-matika.html?t=21&p=1&open=abhidheya"
      },
      {
        areas: ["tika"],
        where: ["තික මාතිකා", "01. කුසල ත්‍රිකය", "කුසලා ධම්මා"],
        what: {"si": "කුස නම් ප්‍රඥාවෙන් “ගත යුතු, පැවැත්විය යුතු” යන්න කෙලෙස්වලට අයත් ලෙස පරිවර්තනවල තිබුණි. ලියාලිය යුත්තේ කෙලෙස් ද, ගත යුත්තේ හා පැවැත්විය යුත්තේ කුසල ධර්ම ද බව නිවැරදි කළා.", "en": "The translations said the defilements are to be taken up and maintained by wisdom. Now only the wearing away applies to the defilements; the kusala states are what is taken up and maintained.", "my": "ကိလေသာများကို ယူအပ်၊ ဆောင်ရွက်အပ်သည်ဟု ဖြစ်နေခဲ့သည်။ ယခု ယူအပ်၊ ဆောင်ရွက်အပ်သည်မှာ ကုသိုလ်တရားများဖြစ်ကြောင်း ပြင်ဆင်ခဲ့သည်။", "zh": "译文曾说烦恼应由慧所取、所持；现已改为：烦恼应被磨灭，而善法应由此慧所取、所持行。", "zh-Hant": "譯文曾說煩惱應由慧所取、所持；現已改為：煩惱應被磨滅，而善法應由此慧所取、所持行。"},
        before: "the defilements are to be worn away, taken up and maintained by that wisdom",
        after: "the defilements are to be worn away by that wisdom, and these states are to be taken up and maintained by it",
        link: "matika/tika-matika.html?t=0&p=0&open=nirukthi"
      },
      {
        areas: ["tika"],
        where: ["තික මාතිකා", "06. විතර්ක ත්‍රිකය", "16. මග්ගාරම්මණ ත්‍රිකය", "15. මිච්ඡත්ත ත්‍රිකය"],
        what: {"si": "තවත් අර්ථ දෝෂ: සම්ප්‍රයෝගය “සහජාත” ලෙස පැහැදිලි කර තිබීම (06), “මාර්ගය ප්‍රත්‍ය අර්ථයෙන් හේතු වේ” යන්න පෙරළී තිබීම (16), උපපජ්ජවේදනීය කර්මය “subsequently-effective” ලෙස තිබීම (15).", "en": "Other meaning errors: sampayoga was glossed with the words for sahajāta (06); “the path is a cause in the sense of a condition” was reversed (16); upapajjavedanīya kamma read as “subsequently-effective” (15).", "my": "အခြား အနက်အမှားများ (၀၆၊ ၁၆၊ ၁၅) ကို ပြင်ဆင်ခဲ့သည်။", "zh": "其他意义错误：相应（sampayoga）曾以“俱生”解释（06）；“道以缘之义为其因”曾被颠倒（16）。", "zh-Hant": "其他意義錯誤：相應（sampayoga）曾以「俱生」解釋（06）；「道以緣之義為其因」曾被顛倒（16）。"},
        before: "sampayoga — that is, by arising together and so on",
        after: "sampayoga — that is, by way of same arising (ekuppāda) and so on",
        link: "matika/tika-matika.html?t=5&p=0"
      },
      {
        areas: ["tika"],
        where: ["තික මාතිකා"],
        what: {"si": "චීන පරිවර්තනයේ වචන දෝෂ: විසිට්ඨ “殊胜” (උසස්) ලෙස තිබීම, සංකිලෙසික “能杂染” ලෙස තිබීම, “නිවැරදි අර්ථ දැක්වීම” මාතෘකාව, නික්ෂේප කාණ්ඩය, මච්ඡරිය “අත් නොහැරීම”, සහ ඉංග්‍රීසියේ පරිවර්තනය නොකළ ප්‍රත්‍යුප්පන්න මාතෘකා.", "en": "Word errors, mostly in the Chinese: visiṭṭha as “excellent”, saṃkilesika as “able to defile”, the heading “Correct definition”, the Nikkhepa-kaṇḍa, macchariya “not left out”; and untranslated paccuppanna headings in the English.", "my": "တရုတ်နှင့် အင်္ဂလိပ် စကားလုံး အမှားအချို့ကို ပြင်ဆင်ခဲ့သည်။", "zh": "中文用词错误：visiṭṭha 误作“殊胜”、saṃkilesika 误作“能杂染”、“正确的释义”标题、《法集论·概说品》、悭“不略去”等。", "zh-Hant": "中文用詞錯誤：visiṭṭha 誤作「殊勝」、saṃkilesika 誤作「能雜染」、「正確的釋義」標題、《法集論·概說品》、慳「不略去」等。"},
        before: "杂染且能杂染之法",
        after: "杂染且可杂染之法"
      }
    ]
  },
  {
    id: '2026-12-11-11',
    date: '2026-12-11',
    title: {
      si: 'අනෙකුත් භාෂා පරිවර්තන — රූප, චෛතසික සහ චීන පාරිභාෂික පදවල ඉතිරි දෝෂ නිවැරදි කිරීම',
      en: 'Other-language translations — remaining errors in rūpa, cetasika and Chinese terminology corrected',
      my: 'အခြားဘာသာ ဘာသာပြန်များ — ရုပ်၊ စေတသိက်နှင့် တရုတ်ဝေါဟာရများရှိ ကျန်ရှိသော အမှားများ ပြင်ဆင်ခြင်း',
      zh: '其他语言译文 — 更正色、心所及中文术语中的其余错误',
      'zh-Hant': '其他語言譯文 — 更正色、心所及中文術語中的其餘錯誤'
    },
    items: [
      {
        areas: ['paramattha'],
        where: ['සතර පරමාර්ථ'],
        what: {
          si: 'රූප කොටස: කර්මජ රූප උත්පාද ක්ෂණයෙහි පමණක් උපදින බව මුළු මතයම “ඇතැම් ආචාර්යවරු කියති” ලෙස; ඉරියව් — ගමන හැර සෙසු සිටුම්, හිඳුම්, නිදුම්; හදය වස්තු නිරුක්තිය — අර්ථ හෝ අනර්ථ හදත් ද පුරත් ද; පාළි “mahāvikārāni bhūtāni” නිවැරදි කළා.',
          en: 'Rūpa section: the whole view that kamma-born rūpas arise only at the arising moment is now attributed to “some teachers”; postures — standing, sitting and lying down apart from walking; the etymology of the heart-base — bringing about and accomplishing what is beneficial or harmful; Pāli “mahāvikārāni bhūtāni” corrected.',
          my: 'ရုပ်အပိုင်း — ကမ္မဇရုပ်သည် ဥပ္ပါဒ်ခဏ၌သာ ဖြစ်သည်ဟူသော အယူတစ်ခုလုံးကို “အချို့ဆရာများ ဆိုကြသည်” ဟု ပြင်ဆင်ပြီ။ ဣရိယာပုထ် — လမ်းလျှောက်ခြင်းမှတပါး ရပ်ခြင်း၊ ထိုင်ခြင်း၊ အိပ်ခြင်း။ ဟဒယဝတ္ထု ဝစနတ္ထ — အကျိုး သို့မဟုတ် အကျိုးမဲ့ကို ပြုလုပ်၏၊ ပြည့်စုံစေ၏။ ပါဠိ “mahāvikārāni bhūtāni” ပြင်ဆင်ပြီ။',
          zh: '色部分：“业生色只在生起刹那生起”的整个观点现归于“有些老师说”；威仪——除行之外的住、坐、卧；心所依处的词义——造作并成就有益或有害之事；巴利“mahāvikārāni bhūtāni”已更正。',
          'zh-Hant': '色部分：「業生色只在生起剎那生起」的整個觀點現歸於「有些老師說」；威儀——除行之外的住、坐、臥；心所依處的詞義——造作並成就有益或有害之事；巴利「mahāvikārāni bhūtāni」已更正。'
        },
        link: 'paramattha/rupa.html'
      },
      {
        areas: ['paramattha', 'tika', 'duka'],
        where: ['සතර පරමාර්ථ'],
        what: {
          si: 'චීන පරිවර්තනවල: උපාදින්න/අනුපාදින්න “取 / 非取 / 所取” → “执受 / 非执受”; 入流/不还/一来 මාර්ග-ඵල → 须陀洹/阿那含/斯陀含; රූපවීථිය 色路; ථීනය 不适业; ඕජා 营养素; 限定色, 非成就色; චෛතසික උපරිම ගණනේ වාක්‍යය, ඩෝල (බෙර) උපමාව, ඉතිරි ඉංග්‍රීසි වරහන් ඉවත් කිරීම.',
          en: 'In the Chinese translations: upādinna/anupādinna “取 / 非取 / 所取” → “执受 / 非执受”; 入流/不还/一来 paths and fruits → 须陀洹/阿那含/斯陀含; rūpa-vīthi 色路; thīna 不适业; ojā 营养素; 限定色, 非成就色; the cetasika maximum-count sentence, the drum simile, and leftover English brackets removed.',
          my: 'တရုတ်ဘာသာပြန်များတွင် — ဥပါဒိန္န/အနုပါဒိန္န “取 / 非取 / 所取” → “执受 / 非执受”; 入流/不还/一来 မဂ်ဖိုလ် → 须陀洹/阿那含/斯陀含; ရူပဝီထိ 色路; ထိန 不适业; ဩဇာ 营养素; 限定色, 非成就色; စေတသိက် အများဆုံးအရေအတွက် ဝါကျ၊ စည်ဥပမာ နှင့် ကျန်နေသော အင်္ဂလိပ်ကွင်းများကို ပြင်ဆင်ပြီ။',
          zh: '中文译文：upādinna/anupādinna“取／非取／所取”→“执受／非执受”；入流/不还/一来道果→须陀洹/阿那含/斯陀含；色路；thīna 不适业；ojā 营养素；限定色、非成就色；并更正心所最大数目的句子、击鼓譬喻，删除残留的英文括注。',
          'zh-Hant': '中文譯文：upādinna/anupādinna「取／非取／所取」→「執受／非執受」；入流/不還/一來道果→須陀洹/阿那含/斯陀含；色路；thīna 不適業；ojā 營養素；限定色、非成就色；並更正心所最大數目的句子、擊鼓譬喻，刪除殘留的英文括注。'
        },
        before: '取 / 非取 · 入流果 · 色心路 · 不堪任 · 限制色 · 非完成色',
        after: '执受 / 非执受 · 须陀洹果 · 色路 · 不适业 · 限定色 · 非成就色',
        link: 'paramattha/rupa.html'
      }
    ]
  },
  {
    id: '2026-12-11-10',
    date: '2026-12-11',
    title: {
      si: 'චීන පරිවර්තන — පාරිභාෂික පද ඒකාකාර කිරීම සහ එකම පාඨයට වෙනස් පරිවර්තන තිබූ තැන් නිවැරදි කිරීම',
      en: 'Chinese translations — technical terms made consistent, and texts with conflicting translations unified',
      my: 'တရုတ်ဘာသာပြန်များ — ဝေါဟာရများကို တစ်ပုံစံတည်း ပြုလုပ်ခြင်းနှင့် တူညီသောစာသားအတွက် ကွဲပြားသော ဘာသာပြန်များကို ညှိခြင်း',
      zh: '中文译文 — 统一术语，并统一同一文本的不同译法',
      'zh-Hant': '中文譯文 — 統一術語，並統一同一文本的不同譯法'
    },
    items: [
      {
        areas: ['tika', 'duka', 'suttanta', 'sabbattika', 'paramattha'],
        where: ['සතර පරමාර්ථ'],
        what: {
          si: 'චීන පරිවර්තනවල දෝස (ද්වේෂ) “嗔” සහ “瞋” ලෙසද, විපාක “果报” සහ “异熟” ලෙසද මිශ්‍රව තිබුණි. දැන් සෑම තැනම “瞋” සහ “异熟/異熟” ලෙස ඒකාකාරයි (කර්ම-ඵල අර්ථයෙන් ඇති “果报” එලෙසම). සාම්ප්‍රදායික චීන ගොනුවල සරල අකුරු (舍→捨, 若幹→若干, 一只→一隻) සහ චිත්ත සිතියමේ ඉතිරිව තිබූ ඉංග්‍රීසි වරහන්ද නිවැරදි කළා.',
          en: 'In the Chinese translations dosa appeared as both “嗔” and “瞋”, and vipāka as both “果报” and “异熟”. They are now uniformly “瞋” and “异熟/異熟” (“果报” kept where it means the fruit of kamma). Simplified characters in Traditional Chinese (舍→捨, 若幹→若干, 一只→一隻) and leftover English brackets in the citta map were also fixed.',
          my: 'တရုတ်ဘာသာပြန်များတွင် ဒေါသကို “嗔” နှင့် “瞋” နှစ်မျိုး၊ ဝိပါကကို “果报” နှင့် “异熟” နှစ်မျိုး ရောနှော သုံးခဲ့သည်။ ယခု “瞋” နှင့် “异熟/異熟” ဟု တစ်ပုံစံတည်း ဖြစ်ပြီ (ကံ၏အကျိုး အဓိပ္ပာယ်ရှိ “果报” ကို ထားရှိသည်)။ ရိုးရာတရုတ်ရှိ ရိုးရှင်းစာလုံးများ (舍→捨, 若幹→若干, 一只→一隻) နှင့် စိတ်မြေပုံရှိ ကျန်နေသော အင်္ဂလိပ်ကွင်းများကိုလည်း ပြင်ဆင်ပြီ။',
          zh: '中文译文中 dosa 曾混用“嗔”与“瞋”，vipāka 曾混用“果报”与“异熟”；现统一为“瞋”与“异熟”（表示业之果的“果报”保留）。另更正繁体中的简体字（舍→捨、若幹→若干、一只→一隻）以及心图中残留的英文括注。',
          'zh-Hant': '中文譯文中 dosa 曾混用「嗔」與「瞋」，vipāka 曾混用「果報」與「異熟」；現統一為「瞋」與「異熟」（表示業之果的「果報」保留）。另更正繁體中的簡體字（舍→捨、若幹→若干、一只→一隻）以及心圖中殘留的英文括注。'
        },
        before: '嗔 / 果报 (vipāka)',
        after: '瞋 / 异熟 (vipāka)',
        link: 'paramattha/citta.html'
      },
      {
        areas: ['tika', 'duka', 'suttanta', 'sabbattika', 'paramattha'],
        where: ['සතර පරමාර්ථ'],
        what: {
          si: 'එකම සිංහල පාඨයට ගොනු කිහිපයක වෙනස් පරිවර්තන තිබූ නිසා අහඹු ලෙස එකක් පෙනුණි (බුරුම, චීන). දැන් එක් පාඨයකට එක් පරිවර්තනයක් පමණි, ඉලක්ක භාෂාවේ අකුරින් ඇති අනුවාදයට ප්‍රමුඛත්වය දී.',
          en: 'Some Sinhala texts had different translations in different files, so a random one was shown (Burmese, Chinese). Each text now has a single translation, preferring the version written in the target script.',
          my: 'စာသားအချို့တွင် ဖိုင်အလိုက် ဘာသာပြန် ကွဲပြားနေသဖြင့် ကျပန်းတစ်ခု ပြသခဲ့သည် (မြန်မာ၊ တရုတ်)။ ယခု စာသားတစ်ခုလျှင် ဘာသာပြန်တစ်ခုသာ ရှိပြီး ပစ်မှတ်ဘာသာ၏ အက္ခရာဖြင့် ရေးသားသော ဗားရှင်းကို ဦးစားပေးသည်။',
          zh: '部分僧伽罗文文本在不同文件中有不同译文，因而随机显示其中之一（缅文、中文）。现每个文本只有一个译文，并优先采用以目标语言文字书写的版本。',
          'zh-Hant': '部分僧伽羅文文本在不同文件中有不同譯文，因而隨機顯示其中之一（緬文、中文）。現每個文本只有一個譯文，並優先採用以目標語言文字書寫的版本。'
        }
      }
    ]
  },
  {
    id: '2026-12-11-9',
    date: '2026-12-11',
    title: {
      si: 'අනෙකුත් භාෂා පරිවර්තන — සතර පරමාර්ථ (චිත්ත, චෛතසික, රූප, නිර්වාණ) පිටුවල දෝෂ නිවැරදි කිරීම',
      en: 'Other-language translations — errors on the Four Ultimate Realities pages (citta, cetasika, rūpa, Nibbāna) corrected',
      my: 'အခြားဘာသာ ဘာသာပြန်များ — ပရမတ္ထ လေးပါး (စိတ်၊ စေတသိက်၊ ရုပ်၊ နိဗ္ဗာန်) စာမျက်နှာများရှိ အမှားများကို ပြင်ဆင်ခြင်း',
      zh: '其他语言译文 — 更正四种究竟法（心、心所、色、涅槃）页面中的错误',
      'zh-Hant': '其他語言譯文 — 更正四種究竟法（心、心所、色、涅槃）頁面中的錯誤'
    },
    items: [
      {
        areas: ['paramattha'],
        where: ['සතර පරමාර්ථ'],
        what: {
          si: 'චිත්ත සිතියම: සසංඛාරික සිත් 9 චීන පරිවර්තනයේ “无行心” (අසංඛාරික) ලෙසද බුරුමයේ “အသင်္ခါရိက” ලෙසද තිබුණි; “有行心” / “သသင်္ခါရိက” ලෙස නිවැරදි කළා. චීන මාතෘකාවල ඉංග්‍රීසි වරහන් ඉවත් කළා; හේතු “因（Root）” → “根（mūla）”; කැපී තිබූ චීන ඡේදයක් සම්පූර්ණ කළා.',
          en: 'Citta map: the 9 sasaṅkhārika cittas were given as “无行心” (asaṅkhārika) in Chinese and “အသင်္ခါရိက” in Burmese; corrected to “有行心” / “သသင်္ခါရိက”. English in brackets was removed from the Chinese titles; root “因（Root）” → “根（mūla）”; a truncated Chinese paragraph was completed.',
          my: 'စိတ်မြေပုံ — သသင်္ခါရိက စိတ် ၉ ပါးကို တရုတ်ဘာသာတွင် “无行心” (အသင်္ခါရိက) ဟုလည်းကောင်း၊ မြန်မာဘာသာတွင် “အသင်္ခါရိက” ဟုလည်းကောင်း ဖော်ပြထားခဲ့သည်။ “有行心” / “သသင်္ခါရိက” ဟု ပြင်ဆင်ခဲ့သည်။ တရုတ်ခေါင်းစဉ်များမှ အင်္ဂလိပ်ကွင်းများကို ဖယ်ရှား၊ ဟေတု “因（Root）” → “根（mūla）”၊ ဖြတ်တောက်ခံရသော တရုတ်စာပိုဒ်တစ်ခုကို ပြည့်စုံစေခဲ့သည်။',
          zh: '心图：9 个有行心在中文中曾作“无行心”，在缅文中曾作“အသင်္ခါရိက”；现已更正为“有行心” / “သသင်္ခါရိက”。已删除中文标题中的英文括注；根“因（Root）”→“根（mūla）”；补全一处被截断的中文段落。',
          'zh-Hant': '心圖：9 個有行心在中文中曾作「無行心」，在緬文中曾作「အသင်္ခါရိက」；現已更正為「有行心」 / 「သသင်္ခါရိက」。已刪除中文標題中的英文括註；根「因（Root）」→「根（mūla）」；補全一處被截斷的中文段落。'
        },
        before: '无行心 / အသင်္ခါရိက',
        after: '有行心 / သသင်္ခါရိက',
        link: 'paramattha/citta.html'
      },
      {
        areas: ['paramattha'],
        where: ['සතර පරමාර්ථ'],
        what: {
          si: 'රූප සිතියම: රස රූපය ලක්ඛණාදි චතුක්කයේ “රස” (කෘත්‍යය) සමඟ පටලැවී “Function / 作用” ලෙස පෙනුණි; රූපයේ නම “රසය” ලෙසද, අනිප්ඵන්න කාණ්ඩය “ලක්ඛණ රූප” ලෙසද වෙන් කළා. බුරුම “රූප 78” → 28; නිප්ඵන්න “有形所造色” → “成就色”; “ඵලයෙන්” නොව “ප්‍රත්‍යයෙන්” සකස් වූ; රූප ගාථාවේ පරිවර්තනය නිවැරදි කළා.',
          en: 'Rūpa map: the taste rūpa (rasa) was confused with “rasa” (function) of the four defining characteristics and shown as “Function / 作用”; the rūpa is now named “රසය” and the anipphanna group “ලක්ඛණ රූප”. Burmese “78 rūpas” → 28; nipphanna “有形所造色” → “成就色”; produced by kamma etc. and conditions (not “by cause and result”); the translation of the rūpa verse was corrected.',
          my: 'ရုပ်မြေပုံ — ရသရုပ်ကို လက္ခဏာစသော စတုက္က၏ “ရသ” (ကိစ္စ) နှင့် ရောထွေးကာ “Function / 作用” ဟု ပြသခဲ့သည်။ ရုပ်အမည်ကို “රසය” ဟုလည်းကောင်း၊ အနိပ္ဖန္န အုပ်စုကို “ලක්ඛණ රූප” ဟုလည်းကောင်း ခွဲခြားခဲ့သည်။ “ရုပ် ၇၈ ပါး” → ၂၈၊ နိပ္ဖန္န “有形所造色” → “成就色”၊ ရုပ်ဂါထာ ဘာသာပြန်ကို ပြင်ဆင်ခဲ့သည်။',
          zh: '色图：味色曾与相等四法中的“作用”（rasa）混淆而显示为“Function / 作用”；现将该色命名为“රසය”，并将非成就色组命名为“ලක්ඛණ රූප”。缅文“78 种色”→ 28；成就色“有形所造色”→“成就色”；“由因与果”→“由因与缘”；色偈的译文亦已更正。',
          'zh-Hant': '色圖：味色曾與相等四法中的「作用」（rasa）混淆而顯示為「Function / 作用」；現將該色命名為「රසය」，並將非成就色組命名為「ලක්ඛණ රූප」。緬文「78 種色」→ 28；成就色「有形所造色」→「成就色」；「由因與果」→「由因與緣」；色偈的譯文亦已更正。'
        },
        before: 'Function / 作用 · ရုပ်ခုနစ်ဆယ့်ရှစ်ပါး · 有形所造色',
        after: 'Taste / 味 · ၂၈ · 成就色',
        link: 'paramattha/rupa.html'
      },
      {
        areas: ['paramattha'],
        where: ['සතර පරමාර්ථ'],
        what: {
          si: 'චෛතසික: මුදිතා “喜” → “随喜”; මායා සහ සාඨෙය්‍ය චීන පදවල (谄/诳) මාරුව නිවැරදි කළා; “心所…” ද්විත්ව අර්ථය සහ චෛතසික සිතියමේ සෙවුම් / ප්‍රතිඵල පාඨ පරිවර්තනය කළා.',
          en: 'Cetasikas: muditā “喜” → “随喜”; the swap of the Chinese terms for māyā and sāṭheyya (谄/诳) was corrected; the double meaning of “心所…” was fixed and the search / result texts of the cetasika map are now translated.',
          my: 'စေတသိက် — မုဒိတာ “喜” → “随喜”၊ မာယာနှင့် သာဌေယျ တရုတ်ဝေါဟာရ (谄/诳) လွဲမှားမှုကို ပြင်ဆင်ခဲ့သည်။ စေတသိက်မြေပုံ၏ ရှာဖွေမှု / ရလဒ် စာသားများကို ဘာသာပြန်ခဲ့သည်။',
          zh: '心所：muditā“喜”→“随喜”；已更正 māyā 与 sāṭheyya 中文用词（谄/诳）的互换，现为诳（māyā）、谄（sāṭheyya）；修正“心所…”的歧义，并翻译心所图的搜索 / 结果文字。',
          'zh-Hant': '心所：muditā「喜」→「隨喜」；已更正 māyā 與 sāṭheyya 中文用詞（諂/誑）的互換，現為誑（māyā）、諂（sāṭheyya）；修正「心所…」的歧義，並翻譯心所圖的搜尋 / 結果文字。'
        },
        link: 'paramattha/caitasika.html'
      },
      {
        areas: ['paramattha'],
        where: ['නිබ්බාන'],
        what: {
          si: 'සඋපාදිසේස / අනුපාදිසේස නිර්වාණය: “උපාදි” යනු ස්කන්ධ යි (උපාදානය නොවේ); චීන පරිවර්තනය නිවැරදි කළා. වේදනා 89 / 121 පිළිබඳ වාක්‍යයද නිවැරදි කළා.',
          en: 'Sa-upādisesa / anupādisesa Nibbāna: “upādi” means the aggregates (not clinging, upādāna); the Chinese translation was corrected. The sentence on feeling in the 89 / 121 cittas was also corrected.',
          my: 'သဥပါဒိသေသ / အနုပါဒိသေသ နိဗ္ဗာန် — “ဥပါဒိ” သည် ခန္ဓာများ ဖြစ်သည် (ဥပါဒါန် မဟုတ်)။ တရုတ်ဘာသာပြန်ကို ပြင်ဆင်ခဲ့သည်။ စိတ် ၈၉ / ၁၂၁ ရှိ ဝေဒနာဆိုင်ရာ ဝါကျကိုလည်း ပြင်ဆင်ခဲ့သည်။',
          zh: '有余依 / 无余依涅槃：“upādi”指诸蕴（非取 upādāna）；中文译文已更正。关于 89 / 121 心中受的句子亦已更正。',
          'zh-Hant': '有餘依 / 無餘依涅槃：「upādi」指諸蘊（非取 upādāna）；中文譯文已更正。關於 89 / 121 心中受的句子亦已更正。'
        },
        link: 'paramattha/nibbana.html'
      }
    ]
  },
  {
    id: '2026-12-11-8',
    date: '2026-12-11',
    title: {"si": "අනෙකුත් භාෂා පරිවර්තන — නැවත පරීක්ෂාවේ ඉතිරි වූ දෝෂ නිවැරදි කිරීම", "en": "Other-language translations — errors left after the re-check corrected", "my": "အခြားဘာသာ ဘာသာပြန်များ — ပြန်လည်စစ်ဆေးချက်မှ ကျန်ရှိသော အမှားများ ပြင်ဆင်ခြင်း", "zh": "其他语言译文 — 更正复查后剩余的错误", "zh-Hant": "其他語言譯文 — 更正複查後剩餘的錯誤"},
    items: [
      {
        areas: ["paramattha"],
        where: ["චෛතසික", "විරති 3"],
        what: {"si": "කාමාවචර කුසලයේ විරති ඡේදය පරිවර්තනවල කැපී තිබුණි. අවසන් වාක්‍ය තුන (කේලාම් කීමෙන් වැළකෙන විට බොරු කීමෙන් වැළකීමක් නොවීම, එක වරකට එක් විරතියක් පමණක් යෙදීම, රූපාවචර අරූපාවචර සිත්වල විරති නොයෙදීම) එක් කළා.", "en": "The paragraph on the abstinences in sense-sphere wholesome citta was cut short in the translations. The last three sentences (abstaining from malicious speech is not abstaining from lying; only one abstinence occurs at a time; the abstinences do not occur in fine-material and immaterial cittas) were added.", "my": "ကာမာဝစရကုသိုလ်ရှိ ဝိရတိ စာပိုဒ်သည် ဘာသာပြန်များတွင် ပြတ်တောက်နေခဲ့သည်။ နောက်ဆုံး ဝါကျသုံးကြောင်းကို ထည့်သွင်းခဲ့သည်။", "zh": "欲界善心中关于离心所的段落在译文中被截断，现已补上最后三句（远离两舌时并非远离妄语；一次只有一个离心所；色界、无色界心中没有离心所）。", "zh-Hant": "欲界善心中關於離心所的段落在譯文中被截斷，現已補上最後三句（遠離兩舌時並非遠離妄語；一次只有一個離心所；色界、無色界心中沒有離心所）。"},
        before: "…one abstains from lying only, not from malicious speech and the rest.",
        after: "… For this reason, in sense-sphere wholesome citta only one abstinence cetasika occurs at a time, never two or three. …"
      },
      {
        areas: ["paramattha"],
        where: ["රූප"],
        what: {"si": "සම්භාර චක්ඛු පාඨයේ “සම්භව, සණ්ඨාන” වෙනුවට “saññāṇa” ලෙස තිබූ අතර සම්භාර 13ක් පමණක් පෙනුණි. සම්භාර 14 සහ සසම්භාර 44 නිවැරදිව දැක්වූවා.", "en": "The sasambhāra-cakkhu sentence had “saññāṇa” in place of “sambhava, saṇṭhāna” and listed only 13 constituents. It now gives the 14 constituents and the 44 with their constituents.", "my": "သသမ္ဘာရ စက္ခု စာသားတွင် “သမ္ဘဝ၊ သဏ္ဌာန” အစား “သညာဏ” ဟု ရှိခဲ့ပြီး သမ္ဘာရ ၁၃ ပါးသာ ပါခဲ့သည်။ ယခု သမ္ဘာရ ၁၄ ပါးနှင့် သသမ္ဘာရ ၄၄ ပါးကို ဖော်ပြထားသည်။", "zh": "有资具眼一句曾以“saññāṇa”代替“sambhava、saṇṭhāna”，只列出 13 种构成要素；现已列出 14 种构成要素及连同构成要素的 44 种。", "zh-Hant": "有資具眼一句曾以「saññāṇa」代替「sambhava、saṇṭhāna」，只列出 13 種構成要素；現已列出 14 種構成要素及連同構成要素的 44 種。"},
        before: "… colour, odour, taste and ojā, saññāṇa, life, sex …",
        after: "… colour, odour, taste, ojā, sambhava, saṇṭhāna (shape), life, sex …; in detail … forty-four (44)."
      },
      {
        areas: ["tika"],
        where: ["තික මාතිකා", "භාවනාය පහාතබ්බහෙතුකා"],
        what: {"si": "උද්ධච්ච සහගත සිතෙහි මෝහය ඉංග්‍රීසි, චීන සහ බුරුම පරිවර්තනවල ඇතුළත් දෙයක් ලෙස ගණන් කර තිබුණි. සිංහලයේ මෙන් එය හැරිය යුතු දේ අතරට ගත්තා.", "en": "The translations counted the moha in the restlessness citta as included. As in the Sinhala, it is now among the excluded items.", "my": "ဥဒ္ဓစ္စစိတ်ရှိ မောဟကို ဘာသာပြန်များတွင် ပါဝင်သည်ဟု ရေတွက်ခဲ့သည်။ စင်္ဟလစာအတိုင်း ယခု ချန်လှပ်ရမည့်အရာများထဲသို့ ထည့်ထားသည်။", "zh": "译文曾把掉举心中的痴算作包含在内；现已依僧伽罗文把它列入应除去的部分。", "zh-Hant": "譯文曾把掉舉心中的癡算作包含在內；現已依僧伽羅文把它列入應除去的部分。"},
        before: "together with the restlessness citta, the moha in the restlessness citta, and the 21 cetasikas excluding diṭṭhi",
        after: "together with the restlessness citta and the 21 cetasikas excluding the moha in the restlessness citta, diṭṭhi",
        link: "matika/tika-matika.html?t=8&p=1"
      },
      {
        areas: ["tika"],
        where: ["තික මාතිකා", "අප්පමාණාරම්මණා"],
        what: {"si": "“අප්‍රමාණ ධර්ම” (ලෝකෝත්තර) සහ අප්පමඤ්ඤා චෛතසික යන දෙකටම එකම වචනය යොදා තිබුණි. ඉංග්‍රීසි සහ චීන පාඨවල දෙක වෙන් කර දැක්වූවා.", "en": "The same word was used both for the immeasurable (appamāṇa) dhammas and for the illimitable (appamaññā) cetasikas. The English and Chinese now tell the two apart.", "my": "အပ္ပမာဏ ဓမ္မများနှင့် အပ္ပမညာ စေတသိက်များအတွက် အင်္ဂလိပ်နှင့် တရုတ်တွင် စကားလုံးတစ်ခုတည်း သုံးခဲ့သည်။ ယခု ခွဲခြားထားသည်။", "zh": "无量法（appamāṇa）与无量心所（appamaññā）曾用同一个词；现已在英文与中文中加以区分。", "zh-Hant": "無量法（appamāṇa）與無量心所（appamaññā）曾用同一個詞；現已在英文與中文中加以區分。"},
        before: "Cittas that take the illimitable as object … (excluding the illimitables)",
        after: "Cittas that take the immeasurable (appamāṇa) dhammas as object … (excluding the illimitables, appamaññā)",
        link: "matika/tika-matika.html?t=12&p=2"
      },
      {
        areas: ["tika"],
        where: ["තික මාතිකා"],
        what: {"si": "ත්‍රික කිහිපයක ඉංග්‍රීසි/චීන දෝෂ: ද්විපඤ්ච විඤ්ඤාණ සිත් 10 “යුගල 10” ලෙස තිබීම (06), ත්‍රික පද තුනෙන්ම අත්හැරීම “එක් පදයකින්” ලෙස තිබීම (19), සිංහලයේ නැති “විස්තාර ක්‍රමය සලකා” යන කොටස (07).", "en": "Errors in a few triplets (English/Chinese): the 10 cittas of the two sets of five-sense consciousness read as “10 pairs” (06); excluded from all three terms read as excluded from “the term” (19); “the detailed method is considered” was added though the Sinhala does not say it (07).", "my": "တိက အချို့ရှိ အင်္ဂလိပ်/တရုတ် အမှားများကို ပြင်ဆင်ခဲ့သည် (၀၆၊ ၁၉၊ ၀၇)။", "zh": "几个三法中的英文/中文错误：（06）双五识 10 心误作“10 对”；（19）从三个术语中都被除去误作从“此术语”除去；（07）多出僧伽罗文没有的“取详细的方式”。", "zh-Hant": "幾個三法中的英文／中文錯誤：（06）雙五識 10 心誤作「10 對」；（19）從三個術語中都被除去誤作從「此術語」除去；（07）多出僧伽羅文沒有的「取詳細的方式」。"},
        before: "excluding the 10 pairs of five-sense consciousness",
        after: "excluding the 10 cittas of the two sets of five-sense consciousness",
        link: "matika/tika-matika.html?t=5&p=0"
      },
      {
        areas: ["suttanta"],
        where: ["සුත්තන්ත මාතිකා"],
        what: {"si": "පාපමිත්‍ර යනු පවිටු මිතුරන් ඇති තැනැත්තා බව (“නරක මිතුරා” ලෙස තිබුණි), සහ “ම සති චෛතසිකය” (එයම) “ද” ලෙස තිබූ තැන් නිවැරදි කළා.", "en": "pāpamitta now reads “one who has bad friends” (it said “a bad friend”), and “the mindfulness cetasika itself” replaces “too”.", "my": "pāpamitta နှင့် “သတိစေတသိက်ပင်” ဟူသော အင်္ဂလိပ်/တရုတ် စာသားများကို ပြင်ဆင်ခဲ့သည်။", "zh": "pāpamitta 改为“有恶友者”（原作“恶友”），“念心所也是”改为“即念心所本身”。", "zh-Hant": "pāpamitta 改為「有惡友者」（原作「惡友」），「念心所也是」改為「即念心所本身」。"},
        before: "is a bad friend (pāpamitta)",
        after: "is called pāpamitta (one who has bad friends)"
      },
      {
        areas: ["paramattha"],
        where: ["රූප", "චිත්තවීථි", "නිබ්බාන"],
        what: {"si": "පරමාර්ථ පිටුවල ඉංග්‍රීසි/චීන දෝෂ: ඇසේ සීමාවේ “ඇතුළ මත්ථලුඞ්ගයෙන්” නැතිවීම සහ සිංහලයේ නැති කොටසක්; “එතෙක් ද?” “ඇයි?” ලෙස තිබීම සහ සිත් 46 ගණන නැතිවීම; වීථි (1+3) සහ ජීවිත කාලය චිත්තක්ෂණ 17 ඇති රූප 22; රුප්පන අර්ථයේ “ශීතාදි වචන ගැනීමේ බලයෙන්”; අනුප්පාද නිරෝධ; කෙසඟක පමණවත් දුර.", "en": "English/Chinese errors on the Paramattha pages: the inner boundary of the eye (the brain) was missing and an extra phrase added; “Is that all?” read as “Why so?” and the count of 46 cittas was missing; the (1+3) vīthis and the 22 rūpas that last seventeen mind-moments; ruppana “by force of the mention of cold and heat”; anuppāda-nirodha; “even a hair-tip’s breadth away”.", "my": "ပရမတ္ထ စာမျက်နှာများရှိ အင်္ဂလိပ်/တရုတ် အမှားများကို ပြင်ဆင်ခဲ့သည်။", "zh": "胜义各页中的英文/中文错误：眼的内界（脑）缺失并多出一句；“仅此而已吗？”误作“为何如此？”且缺少 46 心之数；（1+3）心路及寿命为十七心刹那的 22 色；ruppana 的“由于提及寒热等”；不生之灭；“哪怕只有一根发梢那么远”。", "zh-Hant": "勝義各頁中的英文／中文錯誤：眼的內界（腦）缺失並多出一句；「僅此而已嗎？」誤作「為何如此？」且缺少 46 心之數；（1+3）心路及壽命為十七心剎那的 22 色；ruppana 的「由於提及寒熱等」；不生之滅；「哪怕只有一根髮梢那麼遠」。"},
        before: "Why so? All the cittas that arise in those planes do not produce rūpa.",
        after: "Is that all? None of the forty-six cittas that arise in those planes produce rūpa."
      }
    ]
  },
  {
    id: '2026-12-11-7',
    date: '2026-12-11',
    title: {
      si: 'අනෙකුත් භාෂා පරිවර්තන — පරීක්ෂාවේ ඉතිරි වූ අර්ථ දෝෂ සහ අමතර වාක්‍යයක් නිවැරදි කිරීම',
      en: 'Other-language translations — remaining errors of meaning from the review and an extra sentence corrected',
      my: 'အခြားဘာသာ ဘာသာပြန်များ — စစ်ဆေးချက်မှ ကျန်ရှိသော အဓိပ္ပာယ် အမှားများနှင့် ပိုလျှံသော ဝါကျတစ်ကြောင်းကို ပြင်ဆင်ခြင်း',
      zh: '其他语言译文 — 更正审查中剩余的意义错误及一处多余的句子',
      'zh-Hant': '其他語言譯文 — 更正審查中剩餘的意義錯誤及一處多餘的句子'
    },
    items: [
      {
        areas: ['tika'],
        where: ['තික මාතිකා', 'විශේෂ කරුණු'],
        what: {
          si: 'උපාදින්න ත්‍රිකයේ ත්‍රිකමුක්ත පාඨය: පරිවර්තනවල “උපාදින්න සහ උපාදානිය ඉන් පිටත ධර්මයක් නැත” ලෙස තිබුණි; සිංහලයෙන් කියන්නේ “උපාදින්න වූත් අනුපාදානිය වූත්” ධර්ම කොටසක් නැති බවයි.',
          en: 'Triplet-free note of the Upādinna triplet: the translations said “there is no dhamma outside upādinna and anupādāniya”; the Sinhala says there is no class of dhammas that is “both upādinna and anupādāniya”.',
          my: 'ဥပါဒိန္န တိက၏ တိကမုတ္တ စာသား — ဘာသာပြန်များတွင် “ဥပါဒိန္န၊ ဥပါဒါနိယ အပြင်ဘက်တွင် ဓမ္မ မရှိ” ဟု ဖော်ပြထားခဲ့သည်။ စင်္ဟလစာက “ဥပါဒိန္န ဖြစ်လျက် အနုပါဒါနိယ ဖြစ်သော” ဓမ္မအမျိုးအစား မရှိကြောင်း ဆိုသည်။',
          zh: '被取三法的离三法说明：译文曾作“在被取与非可取之外没有法”；僧伽罗文所说的是没有“既是被取又是非可取”的法。',
          'zh-Hant': '被取三法的離三法說明：譯文曾作「在被取與非可取之外沒有法」；僧伽羅文所說的是沒有「既是被取又是非可取」的法。'
        },
        before: 'Since there is no special dhamma outside upādinna and anupādāniya',
        after: 'Since there is no class of dhammas that is upādinna-anupādāniya (both clung-to and not conducive to clinging)',
        link: 'matika/tika-matika.html?t=3&p=2&open=vishesha'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', 'විශේෂ කරුණු'],
        what: {
          si: 'උප්පන්න ත්‍රිකයේ ත්‍රිකමුක්ත පාඨය: අතීත සිත් 89, චෛතසික 52, රූප 28 ත්‍රික පද තුනට “ඇතුළත් නිසා” ත්‍රිකමුක්ත නොවන ලෙස පරිවර්තනය වී තිබුණි; සිංහලයෙන් කියන්නේ ඒවා පද තුනට ඇතුළත් නොවුණත් ඒ හේතුවෙන් ත්‍රිකමුක්ත ලෙස නොගත යුතු බවයි.',
          en: 'Triplet-free note of the Uppanna triplet: the translations said the 89 past cittas, 52 cetasikas and 28 rūpas are not triplet-free “because they are not excluded” from the three terms; the Sinhala says that although they are not included in the three terms, they should not on that account be taken as triplet-free.',
          my: 'ဥပ္ပန္န တိက၏ တိကမုတ္တ စာသား — အတီတ စိတ် ၈၉၊ စေတသိက် ၅၂၊ ရုပ် ၂၈ တို့သည် ပုဒ်သုံးခုမှ “မချန်လှပ်ထားသောကြောင့်” တိကမုတ္တ မဟုတ်ဟု ဘာသာပြန်ထားခဲ့သည်။ စင်္ဟလစာက ၎င်းတို့သည် ပုဒ်သုံးခုတွင် မပါဝင်သော်လည်း ထိုအကြောင်းကြောင့် တိကမုတ္တအဖြစ် မယူရဟု ဆိုသည်။',
          zh: '已生三法的离三法说明：译文曾说过去的 89 心、52 心所与 28 色“因为没有被排除在三个术语之外”而不是离三法；僧伽罗文所说的是，它们虽然不包含在三个术语之中，但不应因此被取为离三法。',
          'zh-Hant': '已生三法的離三法說明：譯文曾說過去的 89 心、52 心所與 28 色「因為沒有被排除在三個術語之外」而不是離三法；僧伽羅文所說的是，它們雖然不包含在三個術語之中，但不應因此被取為離三法。'
        },
        before: 'should not be taken as a triplet-free term, since they are not excluded from the three terms of this triplet',
        after: 'Although … are not included in the three terms of this triplet, they should not on that account be taken as a triplet-free term',
        link: 'matika/tika-matika.html?t=16&p=0&open=vishesha'
      },
      {
        areas: ['paramattha'],
        where: ['සතර පරමාර්ථ'],
        what: {
          si: 'චිත්ත වීථි කොටසේ මූලාශ්‍ර සටහනේ සිංහලයේ නැති “(සම්පූර්ණ පාඨය දැනට සිංහලයෙන් පමණි)” යන වාක්‍යය ඉංග්‍රීසි, බුරුම සහ චීන පරිවර්තනවලින් ඉවත් කළා; චීන අකුරු “藉由” → “借由” (සරල), “游移” → “遊移” (සාම්ප්‍රදායික).',
          en: 'In the source note of the citta-vīthi section, the sentence “(The full text is currently available in Sinhala only.)”, which is not in the Sinhala, was removed from the English, Burmese and Chinese translations; Chinese characters “藉由” → “借由” (Simplified) and “游移” → “遊移” (Traditional).',
          my: 'စိတ္တဝီထိ အပိုင်း၏ မူရင်းမှတ်စုတွင် စင်္ဟလစာ၌ မပါသော “(စာသားအပြည့်အစုံကို ယခုအခါ စင်ဟာလ ဘာသာဖြင့်သာ ရရှိနိုင်သည်။)” ဟူသော ဝါကျကို အင်္ဂလိပ်၊ မြန်မာနှင့် တရုတ် ဘာသာပြန်များမှ ဖယ်ရှားခဲ့သည်။ တရုတ်အက္ခရာ “藉由” → “借由” (ရိုးရှင်း)၊ “游移” → “遊移” (ရိုးရာ)။',
          zh: '心路部分的来源说明中，僧伽罗文所无的“（全文目前仅有僧伽罗文。）”一句已从英文、缅文与中文译文中删除；中文字“藉由”→“借由”（简体）、“游移”→“遊移”（繁体）。',
          'zh-Hant': '心路部分的來源說明中，僧伽羅文所無的「（全文目前僅有僧伽羅文。）」一句已從英文、緬文與中文譯文中刪除；中文字「藉由」→「借由」（簡體）、「游移」→「遊移」（繁體）。'
        },
        before: '(The full text is currently available in Sinhala only.)',
        link: 'paramattha/citta.html#sec-vithi'
      }
    ]
  },
  {
    id: '2026-12-11-6',
    date: '2026-12-11',
    title: {
      si: 'සූත්‍රාන්තික දුක — ආර්ය සත්‍ය, සප්පදේස/නිප්පදේස සහ වෙනත් පදවලින් පිටපත් වූ අර්ථ නිවැරදි කිරීම',
      en: 'Suttanta dukas — noble truths, sappadesa/nippadesa and meanings copied from other terms corrected',
      my: 'သုတ္တန္တဒုက — အရိယသစ္စာ၊ သပ္ပဒေသ/နိပ္ပဒေသ နှင့် အခြားပုဒ်များမှ ကူးယူမိသော အဓိပ္ပါယ်များကို ပြင်ဆင်ခြင်း',
      zh: '经教二法 — 更正圣谛、有分/无分以及从其他术语误抄的释义',
      'zh-Hant': '經教二法 — 更正聖諦、有分/無分以及從其他術語誤抄的釋義'
    },
    items: [
      {
        areas: ['suttanta'],
        where: ['සුත්තන්ත මාතිකා'],
        what: {
          si: 'අවිජ්ජා, දිට්ඨි දුකවල පද 8, අහිරික සහ අනොත්තප්ප "සමුදය සත්‍යය" ලෙස තිබුණි. සමුදය සත්‍යය ලෝභය පමණක් බැවින් (පොතේ ආසව ගොච්ඡකයේ "දිට්ඨි මෝහ දෙක දුක්ඛසත්‍යයකි, ලෝභය සමුදය සත්‍යයකි") මේවා දුක්ඛ සත්‍යය ලෙස නිවැරදි කළා.',
          en: 'Avijjā, the 8 terms of the diṭṭhi dukas, ahirika and anottappa were given as the truth of origin. Since only lobha is the truth of origin (the book itself says in the āsava gocchaka: "diṭṭhi and moha are the truth of suffering, lobha is the truth of origin"), they are now given as the truth of suffering.',
          my: 'အဝိဇ္ဇာ၊ ဒိဋ္ဌိဒုကများ၏ ပုဒ် ၈ ပုဒ်၊ အဟိရိက နှင့် အနောတ္တပ္ပ တို့ကို သမုဒယသစ္စာ ဟု ဖော်ပြထားခဲ့သည်။ လောဘ တစ်ခုတည်းသာ သမုဒယသစ္စာ ဖြစ်သဖြင့် ဒုက္ခသစ္စာ ဟု ပြင်ဆင်ခဲ့သည်။',
          zh: '无明、诸见二法的 8 个术语、无惭与无愧曾被列为集谛。由于只有贪是集谛（书中漏二法自己也说“邪见与痴为苦谛，贪为集谛”），现改为苦谛。',
          'zh-Hant': '無明、諸見二法的 8 個術語、無慚與無愧曾被列為集諦。由於只有貪是集諦（書中漏二法自己也說「邪見與癡為苦諦，貪為集諦」），現改為苦諦。'
        },
        before: 'ආර්ය සත්‍ය සමුදය සත්‍යයකි',
        after: 'ආර්ය සත්‍ය දුක්ඛ සත්‍යයකි',
        link: 'matika/suttanta-matika.html?d=9&p=0'
      },
      {
        areas: ['suttanta'],
        where: ['සුත්තන්ත මාතිකා'],
        what: {
          si: 'හිරි, ඔත්තප්ප "මාර්ග සත්‍යය" ලෙස තිබුණි. ඒවා මාර්ගාංග නොවන බැවින් ලෞකික සිත්හි ඒවා දුක්ඛ සත්‍යය ද, ලෝකෝත්තර සිත්හි ඒවා සත්‍ය විනිර්මුක්ත ද ලෙස නිවැරදි කළා.',
          en: 'Hiri and ottappa were given as the truth of the path. As they are not path factors, those in mundane cittas are now given as the truth of suffering, and those in supramundane cittas as free from the truths.',
          my: 'ဟိရီ၊ ဩတ္တပ္ပ တို့ကို မဂ္ဂသစ္စာ ဟု ဖော်ပြထားခဲ့သည်။ မဂ္ဂင် မဟုတ်သဖြင့် လောကီစိတ်၌ ရှိသောတို့ကို ဒုက္ခသစ္စာ၊ လောကုတ္တရာစိတ်၌ ရှိသောတို့ကို သစ္စာမှ လွတ်သည် ဟု ပြင်ဆင်ခဲ့သည်။',
          zh: '惭与愧曾被列为道谛。因其并非道支，现改为：世间心中的属苦谛，出世间心中的不摄于谛。',
          'zh-Hant': '慚與愧曾被列為道諦。因其並非道支，現改為：世間心中的屬苦諦，出世間心中的不攝於諦。'
        },
        before: 'ආර්ය සත්‍ය මාර්ග සත්‍යයකි',
        after: 'ආර්ය සත්‍ය දුක්ඛ සත්‍යයකි (ලෝකෝත්තර සිත්හි යෙදෙන ඒවා සත්‍ය විනිර්මුක්ත ය)',
        link: 'matika/suttanta-matika.html?d=15&p=0'
      },
      {
        areas: ['suttanta'],
        where: ['සුත්තන්ත මාතිකා'],
        what: {
          si: 'සති, සම්පජඤ්ඤ, සමථ, විපස්සනා, පග්ගාහ, අවික්ඛෙප පද "නිප්පදේස දුකයකි" ලෙස තිබුණි. පොත අනුව නිප්පදේස වන්නේ අධිවචන, නිරුත්ති, පඤ්ඤත්ති, නාමරූප යන දුක 4 පමණි; එබැවින් "සප්පදේස" ලෙස නිවැරදි කළා. පග්ගාහ දුකය "සර්වලබ්ධ" නොව "ආදිලබ්ධ" ලෙසද නිවැරදි කළා.',
          en: 'The terms sati, sampajañña, samatha, vipassanā, paggāha and avikkhepa were called nippadesa dukas. According to the book only the adhivacana, nirutti, paññatti and nāmarūpa dukas are nippadesa, so they are now sappadesa. The paggāha duka is also corrected from "all-obtained name" to "first-obtained name".',
          my: 'သတိ၊ သမ္ပဇည၊ သမထ၊ ဝိပဿနာ၊ ပဂ္ဂါဟ၊ အဝိက္ခေပ ပုဒ်များကို နိပ္ပဒေသဒုက ဟု ဖော်ပြထားခဲ့သည်။ စာအုပ်အရ အဓိဝစန၊ နိရုတ္တိ၊ ပညတ္တိ၊ နာမရူပ ဒုက ၄ ခုသာ နိပ္ပဒေသ ဖြစ်သဖြင့် သပ္ပဒေသ ဟု ပြင်ဆင်ခဲ့သည်။ ပဂ္ဂါဟဒုကကိုလည်း ပဌမဂ္ဂဟဏဖြင့် အမည်ရသော ဒုက ဟု ပြင်ဆင်ခဲ့သည်။',
          zh: '念、正知、止、观、策励、不散乱等术语曾被称为无分二法。依书中所说，只有增语、词、施设、名色四个二法是无分的，故改为有分。策励二法也由“以全取之名”改为“以首得之名”。',
          'zh-Hant': '念、正知、止、觀、策勵、不散亂等術語曾被稱為無分二法。依書中所說，只有增語、詞、施設、名色四個二法是無分的，故改為有分。策勵二法也由「以全取之名」改為「以首得之名」。'
        },
        before: 'සර්වලබ්ධ නාම දුකයකි, නිප්පදේස දුකයකි.',
        after: 'සර්වලබ්ධ නාම දුකයකි, සප්පදේස දුකයකි. / ආදිලබ්ධ නාම දුකයකි, සප්පදේස දුකයකි.',
        link: 'matika/suttanta-matika.html?d=29&p=0'
      },
      {
        areas: ['suttanta'],
        where: ['සුත්තන්ත මාතිකා'],
        what: {
          si: 'වෙනත් පදවලින් පිටපත් වී තිබූ අර්ථ පොතට අනුව නිවැරදි කළා: අහිරික පදයට අනොත්තප්ප අර්ථය, දිට්ඨිවිසුද්ධි ඛො පන පදයට යථාදිට්ඨිස්ස පධාන අර්ථය හා නිරුක්තිය, දිට්ඨිසම්පදා පදයට සීලසම්පදා අර්ථය තිබුණි. භවතණ්හා පදයේ විශේෂ සටහනේ තිබූ අවිජ්ජා නිරුක්තිය සහ ඛන්ති පදයේ විශේෂ සටහනේ තිබූ සොරච්ච ස්වරූපාර්ථය ඉවත් කළා.',
          en: 'Meanings copied from other terms were corrected according to the book: ahirika had the meaning of anottappa, diṭṭhivisuddhi kho pana had the meaning and etymology of yathādiṭṭhissa padhāna, and diṭṭhisampadā had the meaning of sīlasampadā. The avijjā etymology in the special note of bhavataṇhā and the soracca essential meaning in the special note of khanti were removed.',
          my: 'အခြားပုဒ်များမှ ကူးယူမိသော အဓိပ္ပါယ်များကို စာအုပ်အတိုင်း ပြင်ဆင်ခဲ့သည် — အဟိရိက၊ ဒိဋ္ဌိဝိသုဒ္ဓိ၊ ဒိဋ္ဌိသမ္ပဒါ ပုဒ်များ။ ဘဝတဏှာ၏ အထူးမှတ်ချက်ရှိ အဝိဇ္ဇာ နိရုတ္တိ နှင့် ခန္တိ၏ အထူးမှတ်ချက်ရှိ သောရစ္စ သရူပတ္ထကို ဖယ်ရှားခဲ့သည်။',
          zh: '依书更正了从其他术语误抄的释义：无惭曾用无愧的释义，见清净曾用如见精勤的释义与词源，见具足曾用戒具足的释义。并删除了有爱特别注记中的无明词源，以及忍辱特别注记中的柔和之自性义。',
          'zh-Hant': '依書更正了從其他術語誤抄的釋義：無慚曾用無愧的釋義，見清淨曾用如見精勤的釋義與詞源，見具足曾用戒具足的釋義。並刪除了有愛特別註記中的無明詞源，以及忍辱特別註記中的柔和之自性義。'
        },
        before: 'පාපයෙහි බිය නොවීම ලක්ෂණ කොට ඇත්තා වූ අනොත්තප්ප නම් වූ ධර්මයක් ඇත්තේය.',
        after: 'කාය වාග් මනෝ දුශ්චරිතා දී පාපයෙහි ලජ්ජා නොවීම ලක්ෂණ කොට ඇත්තා වූ අහිරික නම් වූ ධර්මයක් ඇත්තේය.',
        link: 'matika/suttanta-matika.html?d=14&p=0'
      }
    ]
  },
  {
    id: '2026-12-11-5',
    date: '2026-12-11',
    title: {
      si: 'අනෙකුත් භාෂා පරිවර්තන — අර්ථ දෝෂ නිවැරදි කිරීම (ඉංග්‍රීසි, බුරුම, චීන)',
      en: 'Other-language translations — errors of meaning corrected (English, Burmese, Chinese)',
      my: 'အခြားဘာသာ ဘာသာပြန်များ — အဓိပ္ပာယ် အမှားများကို ပြင်ဆင်ခြင်း (အင်္ဂလိပ်၊ မြန်မာ၊ တရုတ်)',
      zh: '其他语言译文 — 更正意义错误（英文、缅文、中文）',
      'zh-Hant': '其他語言譯文 — 更正意義錯誤（英文、緬文、中文）'
    },
    items: [
      {
        areas: ['duka', 'paramattha'],
        where: ['දුක මාතිකා', 'සතර පරමාර්ථ'],
        what: {
          si: 'පරිවර්තනවල අර්ථ දෝෂ නිවැරදි කළා: “සුඛ වේදනා තෙසැට” යනු සුඛ වේදනා 63 යි (සිත් 63 නොවේ); “සප්තදශකය” යනු දශක සත යි (රූප 17 ක කලාපයක් නොවේ); “වස්තු පරිශ්‍රය දුරු කරයි” (කය වෙහෙසීම නොවේ); සංසේදජ යෝනිය — කුණු මස්, කුණු මිනී, කුණු බොජුන්, ගම්දොර ගවරවල.',
          en: 'Errors of meaning in the translations were corrected: “the sixty-three sukha vedanā” are 63 pleasant feelings (not 63 cittas); “sattadasaka” is seven decads (not a seventeen-rūpa group); “the base removes the danger (parissaya)” (not bodily exhaustion); saṃsedaja birth — in rotten meat, rotten corpses, rotten food and the drains and pits at village gates.',
          my: 'ဘာသာပြန်များရှိ အဓိပ္ပာယ် အမှားများကို ပြင်ဆင်ခဲ့သည် — “သုခဝေဒနာ ၆၃” သည် သုခဝေဒနာ ၆၃ ဖြစ်သည် (စိတ် ၆၃ မဟုတ်)၊ “သတ္တဒသက” သည် ဒသက ၇ ခု ဖြစ်သည် (ရုပ် ၁၇ ပါး အုပ်စု မဟုတ်)၊ “ဝတ္ထုသည် ဘေးရန် (ပရိဿယ) ကို ပယ်သည်” (ကိုယ်ပင်ပန်းခြင်း မဟုတ်)၊ သံသေဒဇ ယောနိ — ပုပ်သောအသား၊ ပုပ်သောအလောင်း၊ ပုပ်သောအစာနှင့် ရွာတံခါးဝရှိ မြောင်းကျင်းများ၌။',
          zh: '已更正译文中的意义错误：“六十三乐受”是 63 种乐受（非 63 心）；“七十法聚”应为七个十法聚（非十七色聚）；“依处除去危难（parissaya）”（非身体疲劳）；湿生 — 生于腐肉、腐尸、腐食以及村门的沟渠坑洼中。',
          'zh-Hant': '已更正譯文中的意義錯誤：「六十三樂受」是 63 種樂受（非 63 心）；「七十法聚」應為七個十法聚（非十七色聚）；「依處除去危難（parissaya）」（非身體疲勞）；濕生 — 生於腐肉、腐屍、腐食以及村門的溝渠坑窪中。'
        },
        before: 'the 63 pleasant-feeling cittas / the septendecad (seventeen-rūpa group) / exhaustion of the body',
        after: 'the 63 pleasant feelings (sukha vedanā) / the seven decads (sattadasaka) / danger (parissaya)'
      },
      {
        areas: ['duka', 'tika'],
        where: ['දුක මාතිකා', 'තික මාතිකා'],
        what: {
          si: 'දුක සහ තික පරිවර්තනවල අර්ථ දෝෂ නිවැරදි කළා: ආසව / සංයෝජන / ගන්ථ ගොච්ඡකවල “බහා” යනු ඇතුළු කොට යන්නයි (ඉවත් කොට නොවේ); “ඒකාන්තයෙන් ප්‍රහාණය නොවන” අර්ථය; “ධර්ම ඡන්දය” (කුසල ඡන්දය නොවේ); “සෙක්ඛා” — ශික්ෂාත්‍රයෙහි ඇත්තා වූ ධර්ම (පුද්ගලයන් නොවේ).',
          en: 'Errors of meaning in the Duka and Tika translations were corrected: in the āsava / saṃyojana / gantha gocchakas “bahā” means inserting (not dropping); the sense of “not invariably abandoned”; “dhamma-chanda” (will, desire — not wholesome desire); “sekkhā” — states that are in the three trainings (not persons).',
          my: 'ဒုကနှင့် တိက ဘာသာပြန်များရှိ အဓိပ္ပာယ် အမှားများကို ပြင်ဆင်ခဲ့သည် — အာသဝ / သံယောဇဉ် / ဂန္ထ ဂေါစ္ဆကများရှိ “ဗဟာ” သည် ထည့်သွင်း၍ ဟု အဓိပ္ပာယ်ရသည် (ဖယ်ရှား၍ မဟုတ်)၊ “ဧကန်ပယ်အပ်သည် မဟုတ်သော” အဓိပ္ပာယ်၊ “ဓမ္မစ္ဆန္ဒ” (ကုသလစ္ဆန္ဒ မဟုတ်)၊ “သေက္ခ” — သိက္ခာသုံးပါး၌ ရှိသော တရားများ (ပုဂ္ဂိုလ်များ မဟုတ်)။',
          zh: '已更正二法与三法译文中的意义错误：漏 / 结 / 系组中的“bahā”意为插入（非删去）；“非必然被断除”之义；“法欲”（非善欲）；“有学” — 处于三学之法（非人）。',
          'zh-Hant': '已更正二法與三法譯文中的意義錯誤：漏 / 結 / 繫組中的「bahā」意為插入（非刪去）；「非必然被斷除」之義；「法欲」（非善欲）；「有學」 — 處於三學之法（非人）。'
        },
        before: 'dropping the second term / those who are in the three trainings',
        after: 'inserting the second term / that which is in the three trainings'
      },
      {
        areas: ['suttanta'],
        where: ['සුත්තන්ත මාතිකා'],
        what: {
          si: 'සුත්තන්ත පරිවර්තනවල අර්ථ දෝෂ නිවැරදි කළා: අඹ ඇටයෙන් හට නොගන්නේ “දඹ ගස” යි (තල් ගස නොවේ); “සාර්ථක” යනු අර්ථවත් බව යි (සුදුසු බව නොවේ).',
          en: 'Errors of meaning in the Suttanta translations were corrected: what does not arise from a mango seed is a “rose-apple (jambu) tree” (not a palm tree); “sātthaka” means purposefulness (not suitability).',
          my: 'သုတ္တန္တ ဘာသာပြန်များရှိ အဓိပ္ပာယ် အမှားများကို ပြင်ဆင်ခဲ့သည် — သရက်စေ့မှ မပေါ်နိုင်သည်မှာ “သပြေပင် (ဇမ္ဗူ)” ဖြစ်သည် (ထန်းပင် မဟုတ်)၊ “သာတ္ထက” သည် အကျိုးရှိခြင်း ဖြစ်သည် (သင့်လျော်ခြင်း မဟုတ်)။',
          zh: '已更正经教译文中的意义错误：不从芒果核生出的是“阎浮树”（非棕榈树）；“sātthaka”意为有益（非适宜）。',
          'zh-Hant': '已更正經教譯文中的意義錯誤：不從芒果核生出的是「閻浮樹」（非棕櫚樹）；「sātthaka」意為有益（非適宜）。'
        },
        before: 'a palm tree does not arise from a mango seed / suitability (sātthaka)',
        after: 'a rose-apple (jambu) tree does not arise from a mango seed / purposefulness (sātthaka)',
        link: 'matika/suttanta-matika.html?d=22&p=1'
      },
      {
        areas: ['paramattha'],
        where: ['සතර පරමාර්ථ'],
        what: {
          si: 'වීථි කොටසේ “නානාබද්ධ” යනු නොයෙක් තැන බැඳුණු යන්නයි (අන් අය සමඟ නොවේ); සෝතාපන්න විස්තරයේ “හෙනපහර” (කුණාටුව නොවේ). මුල් පිටුවේ සබ්බත්තික විස්තරයට අමතරව එක් වී තිබූ “පද අර්ථ” කොටසද ඉවත් කළා.',
          en: 'In the vīthi section “nānābaddha” means bound in various places (not with others), and in the stream-enterer passage it is a “lightning strike” (not a storm). The extra “word meanings” added to the Sabbattika description on the home page was also removed.',
          my: 'ဝီထိ အပိုင်းတွင် “နာနာဗဒ္ဓ” သည် နေရာအမျိုးမျိုး၌ ချည်နှောင်ထားသော ဟု အဓိပ္ပာယ်ရသည် (အခြားသူများနှင့် မဟုတ်)၊ သောတာပန် ဖော်ပြချက်တွင် “မိုးကြိုးပစ်ခြင်း” (မုန်တိုင်း မဟုတ်)။ ပင်မစာမျက်နှာရှိ သဗ္ဗတ္ထိက ဖော်ပြချက်တွင် ပိုလျှံနေသော “ပုဒ်အဓိပ္ပာယ်” ကိုလည်း ဖယ်ရှားခဲ့သည်။',
          zh: '路心部分中的“nānābaddha”意为系于各处（非与他人）；预流者一段中为“雷击”（非暴风）。首页一切三法说明中多出的“词义”亦已删除。',
          'zh-Hant': '路心部分中的「nānābaddha」意為繫於各處（非與他人）；預流者一段中為「雷擊」（非暴風）。首頁一切三法說明中多出的「詞義」亦已刪除。'
        },
        before: 'nānābaddha: with others / storm',
        after: 'nānābaddha: in various places / lightning strike',
        link: 'paramattha/citta.html#sec-vithi'
      }
    ]
  },
  {
    id: '2026-12-11-4',
    date: '2026-12-11',
    title: {
      si: 'අනෙකුත් භාෂා පරිවර්තන — බුරුම සංඛ්‍යා, ඉංග්‍රීසියෙන් තිබූ චීන නිරුක්ති හැඳින්වීම්, චීන අකුරු ක්‍රමය සහ අඩකින් කැපුණු ඡේද නිවැරදි කිරීම',
      en: 'Other-language translations — Burmese numbers, Chinese etymology introductions left in English, Chinese script form and truncated paragraphs corrected',
      my: 'အခြားဘာသာ ဘာသာပြန်များ — မြန်မာ ကိန်းဂဏန်းများ၊ အင်္ဂလိပ်ဖြင့် ကျန်နေသော တရုတ် နိရုတ္တိ နိဒါန်းများ၊ တရုတ်အက္ခရာပုံစံနှင့် တစ်ဝက်တစ်ပျက် ဖြတ်တောက်ခံရသော စာပိုဒ်များကို ပြင်ဆင်ခြင်း',
      zh: '其他语言译文 — 更正缅文数字、仍为英文的中文词源导言、中文字体以及被截断的段落',
      'zh-Hant': '其他語言譯文 — 更正緬文數字、仍為英文的中文詞源導言、中文字體以及被截斷的段落'
    },
    items: [
      {
        areas: ['suttanta'],
        where: ['සුත්තන්ත මාතිකා', 'සත්‍ය වශයෙන්'],
        what: {
          si: 'බුරුම පරිවර්තනයේ සොරච්ච සහ සීලවිසුද්ධි පදවල “චෛතසික සතිස” (36) 37 ලෙස තිබුණි; 36 ලෙස නිවැරදි කළා.',
          en: 'In the Burmese translation of soracca and sīlavisuddhi, “the thirty-six cetasikas” (36) had been given as 37; corrected to 36.',
          my: 'သောရစ္စနှင့် သီလဝိသုဒ္ဓိ ပုဒ်များ၏ မြန်မာဘာသာပြန်တွင် “စေတသိက် သုံးဆယ့်ခြောက်” (၃၆) ကို ၃၇ ဟု ဖော်ပြထားခဲ့သည်။ ၃၆ ဟု ပြင်ဆင်ခဲ့သည်။',
          zh: '缅文译文中柔和与戒清净两词的“三十六心所”（36）曾译为 37，现已更正为 36。',
          'zh-Hant': '緬文譯文中柔和與戒清淨兩詞的「三十六心所」（36）曾譯為 37，現已更正為 36。'
        },
        before: 'စေတသိက် ၃၇',
        after: 'စေတသိက် ၃၆',
        link: 'matika/suttanta-matika.html?d=24&p=1'
      },
      {
        areas: ['suttanta'],
        where: ['සුත්තන්ත මාතිකා'],
        what: {
          si: 'චීන (සරල සහ සාම්ප්‍රදායික) දසුනේ ඉංග්‍රීසියෙන්ම පෙනුණු සුත්තන්ත නිරුක්ති හැඳින්වීම් 118 ක් චීන භාෂාවට පරිවර්තනය කළා.',
          en: 'In the Chinese (Simplified and Traditional) view, 118 Suttanta etymology introductions that were still shown in English are now translated into Chinese.',
          my: 'တရုတ် (ရိုးရှင်းနှင့် ရိုးရာ) မြင်ကွင်းတွင် အင်္ဂလိပ်ဖြင့်သာ ပေါ်နေခဲ့သော သုတ္တန္တ နိရုတ္တိ နိဒါန်း ၁၁၈ ခုကို တရုတ်ဘာသာသို့ ပြန်ဆိုခဲ့သည်။',
          zh: '中文（简体与繁体）界面中仍以英文显示的 118 条经教词源导言现已译成中文。',
          'zh-Hant': '中文（簡體與繁體）介面中仍以英文顯示的 118 條經教詞源導言現已譯成中文。'
        },
        link: 'matika/suttanta-matika.html?d=0&p=0'
      },
      {
        areas: ['tika', 'duka'],
        where: ['තික මාතිකා', 'දුක මාතිකා'],
        what: {
          si: 'සරල චීන දසුනේ සාම්ප්‍රදායික චීන අකුරින් තිබූ තික සහ ගොච්ඡක මාතෘකා 28 ක් සරල අකුරු බවට පත් කළා.',
          en: 'In the Simplified Chinese view, 28 Tika and Gocchaka titles that were written in Traditional characters are now in Simplified characters.',
          my: 'ရိုးရှင်းသော တရုတ် မြင်ကွင်းတွင် ရိုးရာ တရုတ်အက္ခရာဖြင့် ရေးထားခဲ့သော တိက နှင့် ဂေါစ္ဆက ခေါင်းစဉ် ၂၈ ခုကို ရိုးရှင်းသော အက္ခရာသို့ ပြောင်းခဲ့သည်။',
          zh: '简体中文界面中以繁体字书写的 28 个三法与组标题现已改为简体字。',
          'zh-Hant': '簡體中文介面中以繁體字書寫的 28 個三法與組標題現已改為簡體字。'
        },
        before: '03. 異熟三法（Vipāka Tika）',
        after: '03. 异熟三法（Vipāka Tika）',
        link: 'matika/tika-matika.html?t=2&p=0'
      },
      {
        areas: ['paramattha', 'suttanta'],
        where: ['සතර පරමාර්ථ', 'සුත්තන්ත මාතිකා'],
        what: {
          si: 'චීන පරිවර්තනයේ අඩකින් කැපී තිබූ ඡේද සම්පූර්ණ කළා: කබලීකාරාහාරය (ස්ථාන 2), “චිත්තය යනු දැනීම ය”, මහාභූත උපමාව සහ “පණ්ඩිත” පදයේ දෙවන / තෙවන ක්‍රම. මහාභූත උපමාවේ “(b)” “(a)” ලෙසද (ඉංග්‍රීසියේද) නිවැරදි කළා.',
          en: 'Paragraphs cut off halfway in the Chinese translation were completed: kabaḷīkārāhāra (2 places), “citta is knowing”, the simile of the great elements and the second / third methods of the word “paṇḍita”. In the great-elements simile “(b)” was corrected to “(a)” (also in English).',
          my: 'တရုတ်ဘာသာပြန်တွင် တစ်ဝက်တွင် ဖြတ်တောက်ခံရသော စာပိုဒ်များကို ပြည့်စုံစေခဲ့သည် — ကဗဠီကာရာဟာရ (နေရာ ၂ ခု)၊ “စိတ်ဟူသည် သိခြင်း”၊ မဟာဘူတ ဥပမာနှင့် “ပဏ္ဍိတ” ပုဒ်၏ ဒုတိယ / တတိယ နည်း။ မဟာဘူတ ဥပမာတွင် “(b)” ကို “(a)” ဟု (အင်္ဂလိပ်တွင်လည်း) ပြင်ဆင်ခဲ့သည်။',
          zh: '中文译文中被截断一半的段落已补全：段食（2 处）、“心即是了知”、大种譬喻以及“智者”一词的第二 / 第三方法。大种譬喻中的“(b)”已更正为“(a)”（英文亦同）。',
          'zh-Hant': '中文譯文中被截斷一半的段落已補全：段食（2 處）、「心即是了知」、大種譬喻以及「智者」一詞的第二 / 第三方法。大種譬喻中的「(b)」已更正為「(a)」（英文亦同）。'
        },
        before: '(b) …',
        after: '(a) …',
        link: 'paramattha/rupa.html'
      },
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', 'අභිධෙය්‍යාර්ථ විස්තරය'],
        what: {
          si: 'පිට්ඨි දුකයේ (ගොච්ඡක 13) චීන පරිවර්තනයේ නොතිබූ “සෝවාන් මාර්ගයෙන් නිරවශේෂව ප්‍රහාණය වන දිට්ඨිගත සම්පයුත්ත සිත් සතර” යන වාක්‍යය පරිවර්තනය කර එක් කළා.',
          en: 'The sentence “the four diṭṭhigata-sampayutta cittas abandoned without remainder by the stream-entry path”, missing from the Chinese translation of the Piṭṭhi Duka (Gocchaka 13), has been translated and added.',
          my: 'ပိဋ္ဌိဒုက (ဂေါစ္ဆက ၁၃) ၏ တရုတ်ဘာသာပြန်တွင် မပါရှိခဲ့သော “သောတာပတ္တိမဂ်ဖြင့် အကြွင်းမဲ့ ပယ်သတ်အပ်သော ဒိဋ္ဌိဂတသမ္ပယုတ် စိတ် ၄ ပါး” ဟူသော ဝါကျကို ဘာသာပြန်၍ ထည့်သွင်းခဲ့သည်။',
          zh: '背面二法（第 13 组）中文译文所缺的句子“以预流道无余断除的四个邪见相应心”已译出并补入。',
          'zh-Hant': '背面二法（第 13 組）中文譯文所缺的句子「以預流道無餘斷除的四個邪見相應心」已譯出並補入。'
        },
        after: '以预流道无余断除的四个邪见相应心。',
        link: 'matika/duka-matika.html?g=13&d=2&k=1'
      }
    ]
  },
  {
    id: '2026-12-11-3',
    date: '2026-12-11',
    title: {
      si: 'සුත්තන්ත මාතිකා — පාලි ශීර්ෂ, පොතෙන් පිටපත් වූ දෝෂ, අභිධෙය්‍ය ගණන් සහ ස්කන්ධ/ආයතන/ධාතු/සත්‍ය වගු නිවැරදි කිරීම',
      en: 'Suttanta mātikā — Pali headings, errors copied from the book, denotation counts and the aggregate/base/element/truth tables corrected',
      my: 'သုတ္တန္တ မာတိကာ — ပါဠိခေါင်းစဉ်များ၊ စာအုပ်မှ ကူးယူမိသော အမှားများ၊ အဘိဓေယျ အရေအတွက်များနှင့် ခန္ဓာ/အာယတန/ဓာတ်/သစ္စာ ဇယားများကို ပြင်ဆင်ခြင်း',
      zh: '经教论母 — 更正巴利标题、从书中抄录的错误、所指义数目以及蕴/处/界/谛表',
      'zh-Hant': '經教論母 — 更正巴利標題、從書中抄錄的錯誤、所指義數目以及蘊/處/界/諦表'
    },
    items: [
      {
        areas: ['suttanta'],
        where: ['සුත්තන්ත මාතිකා'],
        what: {
          si: 'මූල පාලියේ නැති “…ධම්මාති” හි “ති” දුක 1–7 ශීර්ෂවලින් ඉවත් කළා; “සංවෙජනියෙසු” “සංවෙජනීයෙසු” ලෙසද, “විජ්ජා දුක” “විජ්ජා දුකය” ලෙසද නිවැරදි කළා.',
          en: 'The final “ti” of “…dhammāti”, which is not in the root Pali, was removed from the headings of dyads 1–7; “saṃvejaniyesu” was corrected to “saṃvejanīyesu” and “vijjā duka” to “vijjā dukaya”.',
          my: 'မူလပါဠိတွင် မပါရှိသော “…ဓမ္မာတိ” ၏ “တိ” ကို ဒုက ၁–၇ ခေါင်းစဉ်များမှ ဖယ်ရှားခဲ့သည်။ “သံဝေဇနိယေသု” ကို “သံဝေဇနီယေသု” ဟုလည်းကောင်း၊ “ဝိဇ္ဇာ ဒုက” ကို “ဝိဇ္ဇာ ဒုကယ” ဟုလည်းကောင်း ပြင်ဆင်ခဲ့သည်။',
          zh: '已从第 1–7 二法的标题中删去根本巴利所无的“…dhammāti”之“ti”；并将“saṃvejaniyesu”更正为“saṃvejanīyesu”，“vijjā duka”更正为“vijjā dukaya”。',
          'zh-Hant': '已從第 1–7 二法的標題中刪去根本巴利所無的「…dhammāti」之「ti」；並將「saṃvejaniyesu」更正為「saṃvejanīyesu」，「vijjā duka」更正為「vijjā dukaya」。'
        },
        before: 'විජ්ජාභාගිනො ධම්මා - අවිජ්ජාභාගිනො ධම්මාති',
        after: 'විජ්ජාභාගිනො ධම්මා - අවිජ්ජාභාගිනො ධම්මා',
        link: 'matika/suttanta-matika.html?d=0&p=0'
      },
      {
        areas: ['suttanta'],
        where: ['සුත්තන්ත මාතිකා'],
        what: {
          si: 'පොතෙන් පිටපත් වූ දෝෂ නිවැරදි කළා: තෙවන වරට ගමන ඇරඹීම “අනාගාමී මාර්ගය” (සකෘදාගාමී නොවේ); “ලැබිය යුතු කාය සුචරිතාදිය”; ක්ෂාන්තිය “අද්වේෂය”; පටිච්චසමුප්පාද කුසලතාවෙන් “දොළොස් ආයතන සහ” ඉවත් කළා; “ඥාන සම්ප්‍රයුක්ත සිත් අට” (සතර නොවේ); “පටිවාන / අප්පටිවාන” අර්ථය; සංවේග දුකයේ දුකමුක්ත පාඨය.',
          en: 'Errors copied from the book were corrected: setting out the third time is the “anāgāmi path” (not sakadāgāmi); “bodily good conduct etc. that should be obtained”; patience is “non-hatred” (adosa); “the twelve bases and” was removed from skill in dependent origination; “eight knowledge-associated cittas” (not four); the meaning of “paṭivāna / appaṭivāna”; and the text outside the dyad for saṃvega.',
          my: 'စာအုပ်မှ ကူးယူမိသော အမှားများကို ပြင်ဆင်ခဲ့သည် — တတိယအကြိမ် ခရီးစခြင်းသည် “အနာဂါမိမဂ်” (သကဒါဂါမိ မဟုတ်)၊ “ရသင့်သော ကာယသုစရိုက် စသည်”၊ ခန္တီသည် “အဒေါသ”၊ ပဋိစ္စသမုပ္ပါဒကုသလတာမှ “အာယတန ၁၂ ပါးနှင့်” ကို ဖယ်ရှား၊ “ဉာဏသမ္ပယုတ် စိတ် ၈ ပါး” (၄ ပါး မဟုတ်)၊ “ပဋိဝါန / အပ္ပဋိဝါန” အဓိပ္ပာယ်နှင့် သံဝေဂ ဒုက၏ ဒုကမုတ္တ စာသား။',
          zh: '已更正从书中抄录的错误：第三次启程为“不还道”（非一来道）；“应得的身善行等”；忍为“无嗔”；从缘起善巧中删去“十二处与”；“八个智相应心”（非四个）；“paṭivāna / appaṭivāna”的意义；以及悚惧二法的离二法文句。',
          'zh-Hant': '已更正從書中抄錄的錯誤：第三次啟程為「不還道」（非一來道）；「應得的身善行等」；忍為「無瞋」；從緣起善巧中刪去「十二處與」；「八個智相應心」（非四個）；「paṭivāna / appaṭivāna」的意義；以及悚懼二法的離二法文句。'
        },
        before: 'තෙවන වරට ගමන ඇරඹීම මෙන් සකෘදාගාමී මාර්ගය / අධිවාසනා ක්ෂාන්තිය ඇති ද්වේෂය / ඥාන සම්ප්‍රයුක්ත සිත් සතර',
        after: 'තෙවන වරට ගමන ඇරඹීම මෙන් අනාගාමී මාර්ගය / අධිවාසනා ක්ෂාන්තිය ඇති අද්වේෂය / ඥාන සම්ප්‍රයුක්ත සිත් අට',
        link: 'matika/suttanta-matika.html?d=24&p=0'
      },
      {
        areas: ['suttanta'],
        where: ['සුත්තන්ත මාතිකා', 'අභිධෙය්‍යාර්ථ විස්තරය'],
        what: {
          si: 'සංඛ්‍යා වචනය වෙන් වී වැරදුණු අභිධෙය්‍ය අයිතම ගණන් නිවැරදි කළා: මෝහය / විචිකිච්ඡා වර්ජිත චෛතසික 24 → 26; “ම සති / ම ප්‍රඥා චෛතසිකය” → “එක ම …”; “කුශල් සිත් එක් 20” → “කුශල් සිත් 21”; “කුශල් සිත් විස්සෙහි” → “එක් විස්සෙහි”.',
          en: 'Denotation item counts that had gone wrong because the number word was split off were corrected: cetasikas excluding moha / vicikicchā 24 → 26; “ma sati / ma paññā cetasika” → “the one sati / paññā cetasika”; “kusala cittas ek 20” → “21 kusala cittas”; “in the twenty kusala cittas” → “in the twenty-one”.',
          my: 'ကိန်းဂဏန်းစကားလုံး ခွဲထွက်သွားသဖြင့် မှားယွင်းခဲ့သော အဘိဓေယျ အရေအတွက်များကို ပြင်ဆင်ခဲ့သည် — မောဟ / ဝိစိကိစ္ဆာ ကြဉ်သော စေတသိက် ၂၄ → ၂၆၊ “မ သတိ / မ ပညာ စေတသိက်” → “တစ်ခုတည်းသော …”၊ “ကုသိုလ်စိတ် ဧက် ၂၀” → “ကုသိုလ်စိတ် ၂၁”၊ “ကုသိုလ်စိတ် နှစ်ဆယ်၌” → “နှစ်ဆယ့်တစ်၌”။',
          zh: '已更正因数字词被拆开而出错的所指义项目数目：除痴 / 除疑的心所 24 → 26；“ma 念 / ma 慧心所” → “唯一的念 / 慧心所”；“善心 ek 20” → “21 个善心”；“于二十善心” → “于二十一善心”。',
          'zh-Hant': '已更正因數字詞被拆開而出錯的所指義項目數目：除痴 / 除疑的心所 24 → 26；「ma 念 / ma 慧心所」 → 「唯一的念 / 慧心所」；「善心 ek 20」 → 「21 個善心」；「於二十善心」 → 「於二十一善心」。'
        },
        before: 'විචිකිච්ඡා වර්ජිත චෛතසික 24 / ම සති චෛතසිකය 1 / කුශල් සිත් එක් 20',
        after: 'විචිකිච්ඡා වර්ජිත චෛතසික 26 / එක ම සති චෛතසිකය / කුශල් සිත් 21',
        link: 'matika/suttanta-matika.html?d=0&p=1'
      },
      {
        areas: ['suttanta'],
        where: ['සුත්තන්ත මාතිකා', 'ස්කන්ධ වශයෙන්', 'සත්‍ය වශයෙන්'],
        what: {
          si: 'ස්කන්ධ, ආයතන, ධාතු සහ සත්‍ය වගු නිවැරදි කළා: ලෝකෝත්තර ධර්ම දුක්ඛ සත්‍යයෙන් ඉවත් කළා (කුසල් සිත් 21 → ලෞකික කුසල් සිත් 17; ප්‍රඥා චෛතසික 14 → 10; වීර්ය චෛතසික ලෞකික කොටස පමණි); ලෞකික පමණක් වූ පදවල මාර්ග සත්‍යය ඉවත් කළා; ලෝභය දුක්ඛ සත්‍යයෙන් ඉවත් කළා; සොරච්ච (සංඛාර 34, චෛතසික 36), විජ්ජාභාගී (සංඛාර 33), අවිජ්ජාභාගී (චෛතසික 26); අධිවචන / නිරුත්ති / පඤ්ඤත්ති “වචී විඤ්ඤත්ති සහිත වචී ශබ්දය” (සද්දායතනය සහ ධම්මායතනය); සීලවිසුද්ධි (ලෝකෝත්තර සිත් 8 + චෛතසික 36, නිර්වාණය නැත); ඛයෙ / අනුප්පාදෙ ඤාණ — ඵල ඥානය සත්‍ය විනිර්මුක්ත.',
          en: 'The aggregate, base, element and truth tables were corrected: supramundane states were removed from the truth of suffering (kusala cittas 21 → mundane kusala cittas 17; paññā cetasikas 14 → 10; vīriya cetasikas only the mundane part); the path truth was removed from terms that are mundane only; lobha was removed from the truth of suffering; soracca (saṅkhāra 34, cetasikas 36), vijjābhāgī (saṅkhāra 33), avijjābhāgī (cetasikas 26); adhivacana / nirutti / paññatti are “vocal sound with vocal intimation” (sound base and mind-object base); sīlavisuddhi (8 supramundane cittas + 36 cetasikas, without Nibbāna); khaye / anuppāde ñāṇa — fruition knowledge is outside the truths.',
          my: 'ခန္ဓာ၊ အာယတန၊ ဓာတ်နှင့် သစ္စာ ဇယားများကို ပြင်ဆင်ခဲ့သည် — လောကုတ္တရာတရားများကို ဒုက္ခသစ္စာမှ ဖယ်ရှား (ကုသိုလ်စိတ် ၂၁ → လောကီကုသိုလ်စိတ် ၁၇၊ ပညာစေတသိက် ၁၄ → ၁၀၊ ဝီရိယစေတသိက် လောကီအပိုင်းသာ)၊ လောကီသာဖြစ်သော ပုဒ်များမှ မဂ္ဂသစ္စာကို ဖယ်ရှား၊ လောဘကို ဒုက္ခသစ္စာမှ ဖယ်ရှား၊ သောရစ္စ (သင်္ခါရ ၃၄၊ စေတသိက် ၃၆)၊ ဝိဇ္ဇာဘာဂီ (သင်္ခါရ ၃၃)၊ အဝိဇ္ဇာဘာဂီ (စေတသိက် ၂၆)၊ အဓိဝစန / နိရုတ္တိ / ပညတ္တိ — “ဝစီဝိညတ်နှင့်တကွသော ဝစီသဒ္ဒ” (သဒ္ဒါယတနနှင့် ဓမ္မာယတန)၊ သီလဝိသုဒ္ဓိ (လောကုတ္တရာစိတ် ၈ + စေတသိက် ၃၆၊ နိဗ္ဗာန် မပါ)၊ ခယေ / အနုပ္ပါဒေ ဉာဏ — ဖိုလ်ဉာဏ်သည် သစ္စာမှ လွတ်သည်။',
          zh: '已更正蕴、处、界、谛表：将出世间法从苦谛中删去（善心 21 → 世间善心 17；慧心所 14 → 10；精进心所仅取世间部分）；从仅属世间的术语中删去道谛；从苦谛中删去贪；柔和（行 34、心所 36）、明分（行 33）、无明分（心所 26）；增语 / 词 / 施设为“具语表的语声”（声处与法处）；戒清净（8 出世间心 + 36 心所，不含涅槃）；尽智 / 无生智 — 果智不属四谛。',
          'zh-Hant': '已更正蘊、處、界、諦表：將出世間法從苦諦中刪去（善心 21 → 世間善心 17；慧心所 14 → 10；精進心所僅取世間部分）；從僅屬世間的術語中刪去道諦；從苦諦中刪去貪；柔和（行 34、心所 36）、明分（行 33）、無明分（心所 26）；增語 / 詞 / 施設為「具語表的語聲」（聲處與法處）；戒清淨（8 出世間心 + 36 心所，不含涅槃）；盡智 / 無生智 — 果智不屬四諦。'
        },
        before: 'දුක්ඛ සත්‍යය: කුසල් සිත් 21 + චෛතසික 38 / වචී විඤ්ඤත්ති රූපය',
        after: 'දුක්ඛ සත්‍යය: ලෞකික කුසල් සිත් 17 + චෛතසික 38 / වචී විඤ්ඤත්ති සහිත වචී ශබ්දය',
        link: 'matika/suttanta-matika.html?d=36&p=0'
      }
    ]
  },
  {
    id: '2026-12-11-2',
    date: '2026-12-11',
    title: {
      si: 'ඉංග්‍රීසි පරිවර්තනය — වැරදි සංඛ්‍යා, රෝම අකුරින් තිබූ සිංහල සහ පරිවර්තනය නොවූ නිර්වාණ ඡේද නිවැරදි කිරීම',
      en: 'English translation — wrong numbers, Sinhala left in Roman letters and untranslated Nibbāna paragraphs corrected',
      my: 'အင်္ဂလိပ်ဘာသာပြန် — မှားယွင်းသော ကိန်းဂဏန်းများ၊ ရောမအက္ခရာဖြင့် ကျန်ရှိနေသော စင်္ဟလစာများနှင့် ဘာသာမပြန်ရသေးသော နိဗ္ဗာန်စာပိုဒ်များကို ပြင်ဆင်ခြင်း',
      zh: '英文翻译 — 更正错误数字、以罗马字残留的僧伽罗文以及未翻译的涅槃段落',
      'zh-Hant': '英文翻譯 — 更正錯誤數字、以羅馬字殘留的僧伽羅文以及未翻譯的涅槃段落'
    },
    items: [
      {
        areas: ['tika', 'duka', 'suttanta'],
        where: ['තික මාතිකා', 'දුක මාතිකා', 'සුත්තන්ත මාතිකා'],
        what: {
          si: 'පරිවර්තනවල සංඛ්‍යා සිංහලයට නොගැළපුණු තැන් නිවැරදි කළා: “සමවිසි / සමවිස්ස” (20) 24 ලෙස, “සතිස” (36) 37 ලෙස, “සවිස්ස” (26) 24 ලෙස තිබුණි.',
          en: 'Numbers in the translations that did not match the Sinhala were corrected: “සමවිසි / සමවිස්ස” (20) had been given as 24, “සතිස” (36) as 37 and “සවිස්ස” (26) as 24.',
          my: 'ဘာသာပြန်များတွင် စင်္ဟလနှင့် မကိုက်ညီသော ကိန်းဂဏန်းများကို ပြင်ဆင်ခဲ့သည် — “සමවිසි / සමවිස්ස” (၂၀) ကို ၂၄၊ “සතිස” (၃၆) ကို ၃၇၊ “සවිස්ස” (၂၆) ကို ၂၄ ဟု ဖော်ပြထားခဲ့သည်။',
          zh: '译文中与僧伽罗文不符的数字已更正：“සමවිසි / සමවිස්ස”（20）曾译为 24，“සතිස”（36）曾译为 37，“සවිස්ස”（26）曾译为 24。',
          'zh-Hant': '譯文中與僧伽羅文不符的數字已更正：「සමවිසි / සමවිස්ස」（20）曾譯為 24，「සතිස」（36）曾譯為 37，「සවිස්ස」（26）曾譯為 24。'
        },
        before: 'the 24 associated cetasikas excluding diṭṭhi / the 37 cetasikas associated with them / the 24 cetasikas excluding vicikicchā',
        after: 'the 20 associated cetasikas excluding diṭṭhi / the 36 cetasikas associated with them / the 26 cetasikas excluding vicikicchā'
      },
      {
        areas: ['tika', 'duka', 'suttanta'],
        where: ['තික මාතිකා', 'දුක මාතිකා', 'සුත්තන්ත මාතිකා'],
        what: {
          si: 'ඉංග්‍රීසි දසුනේ ඉංග්‍රීසියට පරිවර්තනය නොකර රෝම අකුරින් පමණක් ලියා තිබූ සිංහල පාඨ 19 ක් (උදා: “පළමු / දෙවන / තෙවන ක්‍රමය”, “නාස්තික දෘෂ්ටිය”, “සත්වැනි ජවනය”) ඉංග්‍රීසියට පරිවර්තනය කළා.',
          en: 'In the English view, 19 Sinhala texts that had only been written in Roman letters (for example “first / second / third method”, “nihilistic view”, “the seventh javana”) are now translated into English.',
          my: 'အင်္ဂလိပ်မြင်ကွင်းတွင် ရောမအက္ခရာဖြင့်သာ ရေးထားခဲ့သော စင်္ဟလစာ ၁၉ ခု (ဥပမာ “ပထမ / ဒုတိယ / တတိယ နည်း”၊ “နတ္ထိကဒိဋ္ဌိ”၊ “သတ္တမဇောသည်”) ကို အင်္ဂလိပ်ဘာသာသို့ ပြန်ဆိုခဲ့သည်။',
          zh: '英文界面中 19 处仅以罗马字书写的僧伽罗文（例如“第一 / 第二 / 第三方法”、“断见”、“第七速行”）现已译成英文。',
          'zh-Hant': '英文介面中 19 處僅以羅馬字書寫的僧伽羅文（例如「第一 / 第二 / 第三方法」、「斷見」、「第七速行」）現已譯成英文。'
        },
        before: 'maggahetuka (paḷamu kramaya) / nāstika drusṭiya / satvāni javanaya',
        after: 'maggahetuka (first method) / Nihilistic view (natthika-diṭṭhi) / The seventh javana'
      },
      {
        areas: ['paramattha'],
        where: ['නිබ්බාන'],
        what: {
          si: 'නිර්වාණ පිටුවේ ඡේද 6 ක් ඉංග්‍රීසි (සහ අනෙක් භාෂා) දසුනේ සිංහලෙන්ම පෙනුණි. ඒවායේ පරිවර්තන පැරණි සිංහල පාඨයකට බැඳී තිබූ නිසා නිවැරදි සිංහල පාඨයට බැඳ, “මඟනුවණැසින්” යන්න ද “eye of path-knowledge” ලෙස නිවැරදි කළා.',
          en: 'Six paragraphs of the Nibbāna page were still shown in Sinhala in the English (and other-language) view, because their translations were tied to an older Sinhala text. They are now tied to the corrected Sinhala, and “මඟනුවණැසින්” is now rendered “with the eye of path-knowledge”.',
          my: 'နိဗ္ဗာန်စာမျက်နှာရှိ စာပိုဒ် ၆ ခုသည် ဘာသာပြန်များ စင်္ဟလစာဟောင်းနှင့် ချိတ်ထားသဖြင့် အင်္ဂလိပ် (နှင့် အခြားဘာသာ) မြင်ကွင်းတွင် စင်္ဟလဖြင့်သာ ပေါ်နေခဲ့သည်။ ယခု မှန်ကန်သော စင်္ဟလစာနှင့် ချိတ်ပြီး “မဂ်ဉာဏ်မျက်စိ” ဟုလည်း ပြင်ဆင်ခဲ့သည်။',
          zh: '涅槃页面中有 6 个段落在英文（及其他语言）界面中仍显示僧伽罗文，因为其译文对应的是旧的僧伽罗文本。现已改为对应更正后的僧伽罗文，并将“මඟනුවණැසින්”译为“道智之眼”。',
          'zh-Hant': '涅槃頁面中有 6 個段落在英文（及其他語言）介面中仍顯示僧伽羅文，因為其譯文對應的是舊的僧伽羅文本。現已改為對應更正後的僧伽羅文，並將「මඟනුවණැසින්」譯為「道智之眼」。'
        },
        link: 'paramattha/nibbana.html'
      }
    ]
  },
  {
    id: '2026-12-11-1',
    date: '2026-12-11',
    title: {
      si: 'දුක මාතිකා — ඉංග්‍රීසි දසුනේ රෝම අකුරින් තිබූ සිංහල නම් 57 ඉංග්‍රීසියට පරිවර්තනය කිරීම',
      en: 'Duka mātikā — 57 Sinhala labels shown in Roman letters in the English view are now translated',
      my: 'ဒုကမာတိကာ — အင်္ဂလိပ်ဘာသာ မြင်ကွင်းတွင် ရောမအက္ခရာဖြင့် ပြထားသော စင်္ဟလ အမည် ၅၇ ခုကို ဘာသာပြန်ဆိုခြင်း',
      zh: '双法论母 — 英文界面中以罗马字显示的 57 个僧伽罗文名称现已译出',
      'zh-Hant': '雙法論母 — 英文介面中以羅馬字顯示的 57 個僧伽羅文名稱現已譯出'
    },
    items: [
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', 'ගොච්ඡක 13 ම', 'අභිධෙය්‍යාර්ථ විස්තරය'],
        what: {
          si: 'ඉංග්‍රීසි පරිවර්තනයේ අභිධෙය්‍යාර්ථ ලැයිස්තුවල නම් 57 ක් (උදා: “ඉතිරි සිත්”, “දිට්ඨිගත විප්පයුත්ත සිත්”, “චිත්තජ රූප”, “කිලෙස ධර්ම”) සිංහල වචනවල රෝමීකරණයක් පමණක් ලෙස තිබුණි; ඒවා ඉංග්‍රීසියට පරිවර්තනය කළා.',
          en: 'In the English translation, 57 labels in the denotation lists (for example “ඉතිරි සිත්”, “දිට්ඨිගත විප්පයුත්ත සිත්”, “චිත්තජ රූප”, “කිලෙස ධර්ම”) had only been transliterated from Sinhala; they are now translated into English.',
          my: 'အင်္ဂလိပ်ဘာသာပြန်ရှိ အဘိဓေယျတ္ထ စာရင်းများတွင် အမည် ၅၇ ခု (ဥပမာ “ඉතිරි සිත්”, “දිට්ඨිගත විප්පයුත්ත සිත්”, “චිත්තජ රූප”, “කිලෙස ධර්ම”) ကို စင်္ဟလစကားလုံးများ၏ ရောမအက္ခရာ ပြောင်းရေးမှုသာ ရှိခဲ့သည်။ ယခု အင်္ဂလိပ်ဘာသာသို့ ပြန်ဆိုထားသည်။',
          zh: '英文译文的所指义列表中有 57 个名称（例如“ඉතිරි සිත්”“දිට්ඨිගත විප්පයුත්ත සිත්”“චිත්තජ රූප”“කිලෙස ධර්ම”）只是僧伽罗文的罗马字转写，现已译为英文。',
          'zh-Hant': '英文譯文的所指義列表中有 57 個名稱（例如「ඉතිරි සිත්」「දිට්ඨිගත විප්පයුත්ත සිත්」「චිත්තජ රූප」「කිලෙස ධර්ම」）只是僧伽羅文的羅馬字轉寫，現已譯為英文。'
        },
        before: 'itiri sit; diṭṭhigata viprayukta sit; cittaja rūpa; kilesa dharma; dvesa mūla sit; pīti sahagata sit',
        after: 'Remaining cittas; Cittas dissociated from wrong view; Citta-born rūpas; Defilement (kilesa) dhammas; Dosa-rooted cittas; Cittas accompanied by joy',
        link: 'matika/duka-matika.html?g=12&d=4&k=1'
      }
    ]
  },
  {
    id: '2026-12-09-10',
    date: '2026-12-09',
    title: {
      si: 'නිබ්බාන පිටුව — ඉතිවුත්තක ගාථාව සහ නිවනට පැමිණෙන අවස්ථා පහ එක් කිරීම',
      en: 'Nibbāna page — Itivuttaka verse and the five occasions of attaining Nibbāna added',
      my: 'နိဗ္ဗာန စာမျက်နှာ — ဣတိဝုတ်ဂါထာနှင့် နိဗ္ဗာန်သို့ ရောက်ရှိသော အကြိမ် ငါးကြိမ် ထည့်သွင်းခြင်း',
      zh: '涅槃页面 — 新增《如是语》偈与证入涅槃的五个阶段',
      'zh-Hant': '涅槃頁面 — 新增《如是語》偈與證入涅槃的五個階段'
    },
    items: [
      {
        type: 'add',
        areas: ['paramattha'],
        where: ['නිබ්බාන', 'ප්‍රභේද', 'ඉතිවුත්තක ගාථාව — නිර්වාණ ධාතු දෙක'],
        what: {
          si: 'නිර්වාණ ධාතු දෙක දැක්වෙන ඉතිවුත්තක ගාථාව (නිබ්බානධාතු සූත්‍රය) මූල පාළිය සහ සිංහල අර්ථය සමඟ එක් කළා.',
          en: 'The Itivuttaka verse on the two Nibbāna elements (Nibbānadhātu Sutta) was added, with the original Pāli and its meaning.',
          my: 'နိဗ္ဗာန်ဓာတ် နှစ်ပါးကို ပြသော ဣတိဝုတ်ဂါထာ (နိဗ္ဗာနဓာတုသုတ်) ကို မူလ ပါဠိနှင့် အဓိပ္ပာယ်ဖြင့် ထည့်သွင်းထားသည်။',
          zh: '新增阐明两种涅槃界的《如是语》偈（涅槃界经），附巴利原文及其含义。',
          'zh-Hant': '新增闡明兩種涅槃界的《如是語》偈（涅槃界經），附巴利原文及其含義。'
        },
        after: 'දුවෙ ඉමා චක්ඛුමතා පකාසිතා, නිබ්බානධාතූ අනිස්සිතෙන තාදිනා; එකා හි ධාතු ඉධ දිට්ඨධම්මිකා, සඋපාදිසෙසා භවනෙත්තිසඞ්ඛයා; අනුපාදිසෙසා පන සම්පරායිකා, යම්හි නිරුජ්ඣන්ති භවානි සබ්බසො.',
        link: 'paramattha/nibbana.html'
      },
      {
        type: 'add',
        areas: ['paramattha'],
        where: ['නිබ්බාන', 'ප්‍රභේද', 'නිවනට පැමිණෙන අවස්ථා පහ'],
        what: {
          si: 'රේරුකානේ චන්දවිමල හිමියන්ගේ “චතුරාර්‍ය්‍ය සත්‍යය” අනුව, නිවනට පැමිණෙන අවස්ථා පහ (සෝවාන්, සකෘදාගාමී, අනාගාමී, රහත්, පිරිනිවීම) සහ සෝපාදිශේෂ / අනුපාදිශේෂ නිර්වාණ විභාගය එක් කළා.',
          en: 'Following Ven. Rerukāne Chandavimala’s “Caturārya Satya”, the five occasions of attaining Nibbāna (stream-entry, once-returning, non-returning, arahantship, final passing away) and the sopādisesa / anupādisesa distinction were added.',
          my: 'ရေရုကာနေ စန္ဒဝိမလ မထေရ်၏ “စတုရာရိယသစ္စာ” အတိုင်း နိဗ္ဗာန်သို့ ရောက်ရှိသော အကြိမ် ငါးကြိမ် (သောတာပန်၊ သကဒါဂါမ်၊ အနာဂါမ်၊ ရဟန္တာ၊ ပရိနိဗ္ဗာန်) နှင့် သဥပါဒိသေသ / အနုပါဒိသေသ ခွဲခြားမှုကို ထည့်သွင်းထားသည်။',
          zh: '依勒鲁卡内·禅达维摩罗长老的《四圣谛》，新增证入涅槃的五个阶段（入流、一来、不还、阿罗汉、般涅槃）以及有余依 / 无余依涅槃的区分。',
          'zh-Hant': '依勒魯卡內·禪達維摩羅長老的《四聖諦》，新增證入涅槃的五個階段（入流、一來、不還、阿羅漢、般涅槃）以及有餘依 / 無餘依涅槃的區分。'
        },
        after: 'එක් එක් පුද්ගලයකුට දුඃඛස්කන්ධය නිරුද්ධ වනුයේ … එක් වරක දී නො ව පස් වරක දී ය: 1. සෝවාන් වන කල්හි … 5. පිරිනිවන් පාන කල්හි.',
        link: 'paramattha/nibbana.html'
      }
    ]
  },
  {
    id: '2026-12-09-9',
    date: '2026-12-09',
    title: {
      si: 'නිබ්බාන පරමාර්ථ පිටුව — සෝපාදිශේෂ / අනුපාදිශේෂ, සුඛ ලේබල්, නිරුක්ති පාළිය සහ අක්ෂර වින්‍යාසය නිවැරදි කිරීම',
      en: 'Nibbāna paramattha page — corrections to sopādisesa / anupādisesa, the happiness labels, the etymology Pāli and spelling',
      my: 'နိဗ္ဗာန ပရမတ် စာမျက်နှာ — သဥပါဒိသေသ / အနုပါဒိသေသ၊ သုခ အညွှန်းများ၊ နိရုတ္တိ ပါဠိနှင့် စာလုံးပေါင်း ပြင်ဆင်ချက်များ',
      zh: '涅槃究竟法页面 — 有余依 / 无余依、乐的标签、词源巴利文与拼写的订正',
      'zh-Hant': '涅槃究竟法頁面 — 有餘依 / 無餘依、樂的標籤、詞源巴利文與拼寫的訂正'
    },
    items: [
      {
        areas: ['paramattha'],
        where: ['නිබ්බාන', 'නිර්වාණ ධාතු දෙක'],
        what: {
          si: '“සෝපදිශේෂ / අනුපදිශේෂ / උපදි” → “සෝපාදිශේෂ / අනුපාදිශේෂ / උපාදි” ලෙස නිවැරදි කළා (උපාදි = තෘෂ්ණාදීන් විසින් ගන්නා ලද ස්කන්ධ පඤ්චකය).',
          en: 'The spellings “sopadiśeṣa / anupadiśeṣa / upadi” were corrected to “sopādiśeṣa / anupādiśeṣa / upādi” (upādi = the five aggregates grasped by craving etc.).',
          my: '“သောပဒိသေသ / အနုပဒိသေသ / ဥပဒိ” ကို “သောပါဒိသေသ / အနုပါဒိသေသ / ဥပါဒိ” ဟု ပြင်ဆင်ထားသည် (ဥပါဒိ = တဏှာ စသည်တို့ စွဲယူအပ်သော ခန္ဓာငါးပါး)။',
          zh: '“sopadiśeṣa / anupadiśeṣa / upadi”的拼写已更正为“sopādiśeṣa / anupādiśeṣa / upādi”（有余依 / 无余依；依 = 被爱等所执取的五蕴）。',
          'zh-Hant': '「sopadiśeṣa / anupadiśeṣa / upadi」的拼寫已更正為「sopādiśeṣa / anupādiśeṣa / upādi」（有餘依 / 無餘依；依 = 被愛等所執取的五蘊）。'
        },
        before: 'සෝපදිශේෂ නිර්වාණ ධාතු … අනුපදිශේෂ නිර්වාණ ධාතු … උපදි යනු තෘෂ්ණා',
        after: 'සෝපාදිශේෂ නිර්වාණ ධාතු … අනුපාදිශේෂ නිර්වාණ ධාතු … උපාදි යනු තෘෂ්ණා',
        link: 'paramattha/nibbana.html'
      },
      {
        areas: ['paramattha'],
        where: ['නිබ්බාන', 'සැපය සහ දුක'],
        what: {
          si: '“ලෞකික සුඛ / ලෝකෝත්තර සුඛ” ලේබල් “කාම සුඛ / අවේදයිත සුඛ” ලෙස නිවැරදි කළා. විමුක්ති සුඛය ලෝකෝත්තර පමණක් නොවේ — හිසරදයෙන් මිදීම ද විමුක්ති සුඛයකි.',
          en: 'The labels “mundane happiness / supramundane happiness” were corrected to “sensual happiness (kāma-sukha) / unfelt happiness (avedayita-sukha)”. The happiness of release is not only supramundane — release from a headache is also a happiness of release.',
          my: '“လောကီ သုခ / လောကုတ္တရာ သုခ” အညွှန်းများကို “ကာမသုခ / အဝေဒယိတသုခ” ဟု ပြင်ဆင်ထားသည်။ ဝိမုတ္တိသုခသည် လောကုတ္တရာသာ မဟုတ်ပါ — ခေါင်းကိုက်ခြင်းမှ လွတ်ခြင်းသည်လည်း ဝိမုတ္တိသုခ ဖြစ်သည်။',
          zh: '“世间乐 / 出世间乐”的标签已更正为“欲乐（kāma-sukha）/ 非受之乐（avedayita-sukha）”。解脱乐不仅是出世间的——从头痛中解脱也是一种解脱乐。',
          'zh-Hant': '「世間樂 / 出世間樂」的標籤已更正為「欲樂（kāma-sukha）/ 非受之樂（avedayita-sukha）」。解脫樂不僅是出世間的——從頭痛中解脫也是一種解脫樂。'
        },
        before: 'ලෞකික සුඛ … ලෝකෝත්තර සුඛ',
        after: 'කාම සුඛ … අවේදයිත සුඛ',
        link: 'paramattha/nibbana.html'
      },
      {
        areas: ['paramattha'],
        where: ['නිබ්බාන', 'නිරුක්ති / උද්ධෘත'],
        what: {
          si: 'නිරුක්ති පාළිය “එකස්මින්ති විසයෙ එව” → “එතස්මින්ති විසයෙ එව” ලෙස නිවැරදි කළා; “…කොති නිබ්බානං” පාඨයේ මූලාශ්‍රය “(අභි.සං)” → “(විභාවිනී ටීකා)”.',
          en: 'The etymology Pāli “ekasminti visaye eva” was corrected to “etasminti visaye eva”, and the source of the passage “…koti nibbānaṃ” was corrected from “(Abhidhammatthasaṅgaha)” to “(Vibhāvinī-ṭīkā)”.',
          my: 'နိရုတ္တိ ပါဠိ “ဧကသ္မိန္တိ ဝိသယေ ဧဝ” ကို “ဧတသ္မိန္တိ ဝိသယေ ဧဝ” ဟု ပြင်ဆင်ပြီး “…ကောတိ နိဗ္ဗာနံ” စာပိုဒ်၏ မူရင်းကို “(အဘိ.သံ)” မှ “(ဝိဘာဝိနီ ဋီကာ)” သို့ ပြင်ဆင်ထားသည်။',
          zh: '词源巴利文“ekasminti visaye eva”已更正为“etasminti visaye eva”；“…koti nibbānaṃ”一段的出处由“（摄阿毗达摩义论）”更正为“（Vibhāvinī 复注）”。',
          'zh-Hant': '詞源巴利文「ekasminti visaye eva」已更正為「etasminti visaye eva」；「…koti nibbānaṃ」一段的出處由「（攝阿毗達摩義論）」更正為「（Vibhāvinī 複註）」。'
        },
        before: 'එකස්මින්ති විසයෙ එව … (අභි.සං)',
        after: 'එතස්මින්ති විසයෙ එව … (විභාවිනී ටීකා)',
        link: 'paramattha/nibbana.html'
      },
      {
        areas: ['paramattha'],
        where: ['නිබ්බාන'],
        what: {
          si: 'අක්ෂර වින්‍යාසය නිවැරදි කළා: ගුෂ්කතර්ක → ශුෂ්කතර්ක, අනෙක → අනේක, ප්‍රත්‍ය සමවාය → ප්‍රත්‍යය සමවාය, යොද → යොදා, ගැහෙයි → හැඟෙයි, මහතුවණැසින් → මඟනුවණැසින්.',
          en: 'Sinhala spellings were corrected: “dry reasoning” (śuṣkatarka), “many” (aneka), “concurrence of conditions”, “having applied”, “is felt”, and “with the eye of path-knowledge”.',
          my: 'သီဟိုဠ် စာလုံးပေါင်းများကို ပြင်ဆင်ထားသည်- “ခြောက်သွေ့သော တွေးခေါ်မှု”၊ “များစွာသော”၊ “အကြောင်းတရားများ စုဝေးခြင်း”၊ “ခံစားရသည်”၊ “မဂ်ဉာဏ်မျက်စိဖြင့်”။',
          zh: '僧伽罗文拼写已更正：“干枯的推理”、“众多”、“缘的和合”、“使用”、“感到”、“以道智之眼”。',
          'zh-Hant': '僧伽羅文拼寫已更正：「乾枯的推理」、「眾多」、「緣的和合」、「使用」、「感到」、「以道智之眼」。'
        },
        before: 'ගුෂ්කතර්ක … වෙන ත් අනෙක … ප්‍රත්‍ය සමවායයෙකින් … යොද ගත් … ගැහෙයි … මහතුවණැසින්',
        after: 'ශුෂ්කතර්ක … වෙනත් අනේක … ප්‍රත්‍යය සමවායයෙකින් … යොදා ගත් … හැඟෙයි … මඟනුවණැසින්',
        link: 'paramattha/nibbana.html'
      }
    ]
  },
  {
    id: '2026-12-09-8',
    date: '2026-12-09',
    title: {
      si: 'චෛතසික සංග්‍රහ කාඩ්පත් ලේබල් සහ රූප පිටුවේ උද්ධෘතයක මූලාශ්‍රය නිවැරදි කිරීම',
      en: 'Cetasika combination card labels and the source of a quotation on the rūpa page corrected',
      my: 'စေတသိက် သင်္ဂဟ ကတ်ပြား အညွှန်းများနှင့် ရုပ် စာမျက်နှာရှိ ကိုးကားချက်တစ်ခု၏ မူရင်း ပြင်ဆင်ချက်',
      zh: '心所摄法卡片标签及色页面一则引文出处的订正',
      'zh-Hant': '心所攝法卡片標籤及色頁面一則引文出處的訂正'
    },
    items: [
      {
        areas: ['paramattha'],
        where: ['චෛතසික', 'කාමසෝභන සංග්‍රහ'],
        what: {
          si: 'කාමසෝභන සිත් කාඩ්පත් 12 හි “උපරිමය 38 / 35 / 33” ලේබල් “යෙදිය හැකි චෛතසික …” ලෙස නිවැරදි කළා. එය එම සිත් කොටසට යෙදිය හැකි චෛතසික මුළු ගණනයි; එක් සිතක එකවර උපරිමය නොවේ (උදා: මහාකුසල ප්‍රථම සිතට එකවර උපරිමය 34 යි).',
          en: 'On the 12 sense-sphere beautiful citta cards, the labels “Maximum 38 / 35 / 33” were corrected to “Cetasikas that can occur …”. This is the total that can occur in that group of cittas, not the maximum at one time (e.g. the maximum at one time in the first great wholesome citta is 34).',
          my: 'ကာမသောဘဏစိတ် ကတ်ပြား ၁၂ ခုရှိ “အများဆုံး ၃၈ / ၃၅ / ၃၃” အညွှန်းများကို “ယှဉ်နိုင်သော စေတသိက် …” ဟု ပြင်ဆင်ထားသည်။ ၎င်းမှာ ထိုစိတ်အုပ်စု၌ ယှဉ်နိုင်သော စေတသိက် စုစုပေါင်း ဖြစ်ပြီး တစ်ပြိုင်နက် အများဆုံး မဟုတ်ပါ (ဥပမာ- ပထမ မဟာကုသိုလ်စိတ်၌ တစ်ပြိုင်နက် အများဆုံး ၃၄ ပါး)။',
          zh: '十二张欲界美心卡片上的“最多 38 / 35 / 33”标签已更正为“可相应的心所……”。这是该组心中可相应心所的总数，并非一心同时的最多数目（例如第一大善心同时最多为34个）。',
          'zh-Hant': '十二張欲界美心卡片上的「最多 38 / 35 / 33」標籤已更正為「可相應的心所……」。這是該組心中可相應心所的總數，並非一心同時的最多數目（例如第一大善心同時最多為34個）。'
        },
        before: 'උපරිමය 38 … උපරිමය (38 - විරති 3) = 35 … උපරිමය (38 - විරති 3 - අප්පමඤ්ඤා 2) = 33',
        after: 'යෙදිය හැකි චෛතසික 38 … යෙදිය හැකි චෛතසික (38 - විරති 3) = 35 … යෙදිය හැකි චෛතසික (38 - විරති 3 - අප්පමඤ්ඤා 2) = 33',
        link: 'paramattha/caitasika.html'
      },
      {
        areas: ['paramattha'],
        where: ['රූප', '“රුප්පතීති රූපං …” උද්ධෘතය'],
        what: {
          si: '“රුප්පතීති රූපං, සීතුණ්හාදි…” පාඨයේ මූලාශ්‍රය “(අභි.සං)” → “(විභාවිනී ටීකා)” ලෙස නිවැරදි කළා.',
          en: 'The source of the passage “ruppatīti rūpaṃ, sītuṇhādi…” was corrected from “(Abhidhammatthasaṅgaha)” to “(Vibhāvinī-ṭīkā)”.',
          my: '“ရုပ္ပတီတိ ရူပံ၊ သီတုဏှာဒိ…” စာပိုဒ်၏ မူရင်းကို “(အဘိ.သံ)” မှ “(ဝိဘာဝိနီ ဋီကာ)” သို့ ပြင်ဆင်ထားသည်။',
          zh: '“ruppatīti rūpaṃ, sītuṇhādi…”一段的出处已由“（摄阿毗达摩义论）”更正为“（Vibhāvinī 复注）”。',
          'zh-Hant': '「ruppatīti rūpaṃ, sītuṇhādi…」一段的出處已由「（攝阿毗達摩義論）」更正為「（Vibhāvinī 複註）」。'
        },
        before: '(අභි.සං)',
        after: '(විභාවිනී ටීකා)',
        link: 'paramattha/rupa.html'
      }
    ]
  },
  {
    id: '2026-12-09-7',
    date: '2026-12-09',
    title: {
      si: 'රූප පරමාර්ථ පිටුව — සමුට්ඨාන ගණන්, කලාප, ලක්ඛණාදි චතුක්කය සහ පොතේ පාඨයේ පාළිය නිවැරදි කිරීම',
      en: 'Rūpa paramattha page — corrections to the origin counts, kalāpas, the lakkhaṇādi tetrad and the Pāli of the book text',
      my: 'ရုပ် ပရမတ် စာမျက်နှာ — သမုဋ္ဌာန် အရေအတွက်၊ ကလာပ်၊ လက္ခဏာဒိ စတုက္ကနှင့် စာအုပ်စာသား၏ ပါဠိ ပြင်ဆင်ချက်များ',
      zh: '色究竟法页面 — 等起数目、色聚、相等四法及书中文字的巴利文订正',
      'zh-Hant': '色究竟法頁面 — 等起數目、色聚、相等四法及書中文字的巴利文訂正'
    },
    items: [
      {
        areas: ['paramattha'],
        where: ['රූප', 'පාඩම් සාරාංශ', 'සමුට්ඨාන'],
        what: {
          si: 'සමුට්ඨාන අනුව රූප ගණන් නිවැරදි කළා: කර්මජ 20 → 18, චිත්තජ 17 → 15, උතුජ 15 → 13, ආහාරජ 14 → 12 (ලක්ෂණ රූප නොගෙන).',
          en: 'The numbers of rūpa by origin were corrected: kamma-born 20 → 18, mind-born 17 → 15, temperature-born 15 → 13, nutriment-born 14 → 12 (excluding the characteristic rūpas).',
          my: 'သမုဋ္ဌာန်အလိုက် ရုပ်အရေအတွက်ကို ပြင်ဆင်ထားသည်- ကမ္မဇ ၂၀ → ၁၈၊ စိတ္တဇ ၁၇ → ၁၅၊ ဥတုဇ ၁၅ → ၁၃၊ အာဟာရဇ ၁၄ → ၁၂ (လက္ခဏရုပ်များ မပါ)။',
          zh: '依等起而分的色法数目已更正：业生 20 → 18，心生 17 → 15，时节生 15 → 13，食生 14 → 12（不计相色）。',
          'zh-Hant': '依等起而分的色法數目已更正：業生 20 → 18，心生 17 → 15，時節生 15 → 13，食生 14 → 12（不計相色）。'
        },
        before: 'කර්මජ රූප 20 … චිත්තජ රූප 17 … උතුජ රූප 15 … ආහාරජ රූප 14',
        after: 'කර්මජ රූප 18 … චිත්තජ රූප 15 … උතුජ රූප 13 … ආහාරජ රූප 12',
        link: 'paramattha/rupa.html'
      },
      {
        areas: ['paramattha'],
        where: ['රූප', 'පාඩම 9', 'රූප කලාප'],
        what: {
          si: 'කර්මජ කලාප 9 ලැයිස්තුවේ “භාව දසක, ජීවිත නවක, ජීවිත දසකය” → “ඉත්ථිභාව දසක, පුම්භාව දසක, ජීවිත නවක” ලෙස නිවැරදි කළා; “ලහුතාදි ද්වාදසක” → “ලහුතාදෙකාදසක”; පොතේ දෙවරක් මුද්‍රිත ඡේදය එක් වරක් පමණක් තැබුවා.',
          en: 'In the list of 9 kamma-born kalāpas, “sex decad, life nonad, life decad” was corrected to “female-sex decad, male-sex decad, life nonad”; “lahutādi dodecad” → “lahutādi undecad”; a paragraph printed twice in the book is now shown once.',
          my: 'ကမ္မဇ ကလာပ် ၉ မျိုး စာရင်းတွင် “ဘာဝဒသက၊ ဇီဝိတနဝက၊ ဇီဝိတဒသက” ကို “ဣတ္ထိဘာဝဒသက၊ ပုမ္ဘာဝဒသက၊ ဇီဝိတနဝက” ဟု ပြင်ဆင်ပြီး “လဟုတာဒိ ဒွါဒသက” ကို “လဟုတာဒေကာဒသက” ဟု ပြင်ဆင်ထားသည်။ နှစ်ကြိမ် ပါနေသော စာပိုဒ်ကို တစ်ကြိမ်သာ ထားသည်။',
          zh: '九种业生色聚的列表中，“性十法聚、命九法聚、命十法聚”已更正为“女性十法聚、男性十法聚、命九法聚”；“轻快等十二法聚”更正为“轻快等十一法聚”；书中重复印刷的段落现只保留一次。',
          'zh-Hant': '九種業生色聚的列表中，「性十法聚、命九法聚、命十法聚」已更正為「女性十法聚、男性十法聚、命九法聚」；「輕快等十二法聚」更正為「輕快等十一法聚」；書中重複印刷的段落現只保留一次。'
        },
        before: '7. භාව දසක (ස්ත්‍රී හෝ පුරුෂ) 8. ජීවිත නවක 9. ජීවිත දසකය … ලහුතාදි ද්වාදසක',
        after: '7. ඉත්ථිභාව දසක 8. පුම්භාව දසක 9. ජීවිත නවක … ලහුතාදෙකාදසක',
        link: 'paramattha/rupa.html'
      },
      {
        areas: ['paramattha'],
        where: ['රූප', 'පාඩම් සාරාංශ', 'ප්‍රසාද / විෂය රූප'],
        what: {
          si: 'චක්ඛු, සෝත, ඝාණ, කාය ප්‍රසාද හා හදය වත්ථුවේ විස්තර (සසම්භාර චක්ඛුව, කන් බිල, නාසිකා බිලයේ එළු කුරයක සටහන, කාය ප්‍රසාදය, ලෙය ඇසුරු) සහ ශබ්ද/රස අර්ථ (සංයොගජ, ධ්වන්‍යාත්මක, කටුක = සැර, කසාය = කහට, ඵල ගන්ධ) නිවැරදි කළා.',
          en: 'The descriptions of the eye, ear, nose and body sensitivities and the heart-base, and the meanings of sound and taste terms (saṃyogaja, katuka = pungent, kasāya = astringent, fruit odour) were corrected.',
          my: 'စက္ခု၊ သောတ၊ ဃာန၊ ကာယ ပသာဒနှင့် ဟဒယဝတ္ထု၏ ဖော်ပြချက်များနှင့် အသံ/အရသာ ဝေါဟာရ အဓိပ္ပာယ်များ (သံယောဂဇ၊ ကဋုက = စပ်၊ ကသာယ = ဖန်) ကို ပြင်ဆင်ထားသည်။',
          zh: '眼、耳、鼻、身净色及心所依处的说明，以及声与味用语的含义（结合声、辛 = 辣、涩 = 涩味、果香）已更正。',
          'zh-Hant': '眼、耳、鼻、身淨色及心所依處的說明，以及聲與味用語的含義（結合聲、辛 = 辣、澀 = 澀味、果香）已更正。'
        },
        before: 'කන් වළලු ඇතුළෙහි … සංඝොසජ … කටුක (කහට) … කසාය (හොදි) … අඩ පතක් පමණ සෙල ඇසුරු',
        after: 'කන් බිල ඇතුළෙහි … සංයොගජ … කටුක (සැර) … කසාය (කහට) … අඩ පතක් පමණ ලෙය ඇසුරු',
        link: 'paramattha/rupa.html'
      },
      {
        areas: ['paramattha'],
        where: ['රූප', 'ලක්ඛණාදි චතුක්කය'],
        what: {
          si: 'විසුද්ධිමග්ග / අට්ඨසාලිනී පාළිය අනුව ලක්ඛණාදි චතුක්කය නිවැරදි කළා: පග්ඝරණලක්ඛණා, මද්දවානුප්පදාන, ආවිඤ්ඡනරස, …කම්මජභූතපදට්ඨාන.',
          en: 'The characteristic-function-manifestation-proximate cause tetrad was corrected according to the Visuddhimagga / Aṭṭhasālinī: paggharaṇa-lakkhaṇā, maddavānuppadāna, āviñchana-rasa, …kammaja-bhūta-padaṭṭhāna.',
          my: 'ဝိသုဒ္ဓိမဂ် / အဋ္ဌသာလိနီ ပါဠိအတိုင်း လက္ခဏာဒိ စတုက္ကကို ပြင်ဆင်ထားသည်- ပဂ္ဃရဏလက္ခဏာ၊ မဒ္ဒဝါနုပ္ပဒါန၊ အာဝိဉ္ဆနရသ၊ …ကမ္မဇဘူတပဒဋ္ဌာန။',
          zh: '依《清净道论》/《殊胜义》订正相、作用、现起、足处四法：paggharaṇa-lakkhaṇā、maddavānuppadāna、āviñchana-rasa、…kammaja-bhūta-padaṭṭhāna。',
          'zh-Hant': '依《清淨道論》/《殊勝義》訂正相、作用、現起、足處四法：paggharaṇa-lakkhaṇā、maddavānuppadāna、āviñchana-rasa、…kammaja-bhūta-padaṭṭhāna。'
        },
        before: 'පඝරණලක්ඛණා … මද්දවානුප්පාදාන … ආවිඤ්ජනරස … කාමතානිදානකම්මභූතපදට්ඨාන',
        after: 'පග්ඝරණලක්ඛණා … මද්දවානුප්පදාන … ආවිඤ්ඡනරස … කාමතානිදානකම්මජභූතපදට්ඨාන',
        link: 'paramattha/rupa.html'
      },
      {
        areas: ['paramattha'],
        where: ['රූප', 'පොතේ පූර්ණ පාඨය (පාඩම් 1-12)'],
        what: {
          si: 'අකුරු පරිවර්තන දෝෂ (හඳඩ → හඬ, අජ්ක්ධත්ත → අජ්ඣත්ත, දේස → දෝස, සුබ්‍රම → සුඛුම ආදිය), පොතේ මුද්‍රණ දෝෂ සහ ගාථා/පාළි උද්ධෘත (ධම්මසඞ්ගණී, අභිධම්මත්ථසඞ්ගහ, පට්ඨාන, සුත්ත) මූල පාළියට අනුව නිවැරදි කළා.',
          en: 'Character-conversion errors, printing errors in the book, and the verses and Pāli quotations (Dhammasaṅgaṇī, Abhidhammatthasaṅgaha, Paṭṭhāna, suttas) were corrected according to the original Pāli.',
          my: 'အက္ခရာ ပြောင်းလဲမှု အမှားများ၊ စာအုပ်ရှိ ပုံနှိပ်အမှားများနှင့် ဂါထာ/ပါဠိ ကိုးကားချက်များ (ဓမ္မသင်္ဂဏီ၊ အဘိဓမ္မတ္ထသင်္ဂဟ၊ ပဋ္ဌာန်း၊ သုတ်) ကို မူလ ပါဠိအတိုင်း ပြင်ဆင်ထားသည်။',
          zh: '字符转换错误、书中的印刷错误，以及偈颂和巴利引文（《法集论》、《摄阿毗达摩义论》、《发趣论》、经）已依原典巴利文更正。',
          'zh-Hant': '字元轉換錯誤、書中的印刷錯誤，以及偈頌和巴利引文（《法集論》、《攝阿毗達摩義論》、《發趣論》、經）已依原典巴利文更正。'
        },
        before: 'අනිපඵන්නා දසචෙති අට්ඨවීසතිවිධං භවෙ … ඇසිය යුතු හඳඩ ය … ඕලාරික රූප සුබ්‍රම රූප',
        after: 'අනිප්ඵන්නා දස චෙති අට්ඨවීසවිධං භවෙ … ඇසිය යුතු හඬ ය … ඕලාරික රූප සුඛුම රූප',
        link: 'paramattha/rupa.html'
      }
    ]
  },
  {
    id: '2026-12-09-6',
    date: '2026-12-09',
    title: {
      si: 'චෛතසික පිටුව — සම්ප්‍රයෝග / සංග්‍රහ නය කොටස් නිවැරදි කිරීම',
      en: 'Cetasika page — corrections to the association / combination sections',
      my: 'စေတသိက် စာမျက်နှာ — သမ္ပယောဂ / သင်္ဂဟ နည်း အပိုင်းများ ပြင်ဆင်ချက်',
      zh: '心所页面 — 相应法 / 摄法部分的订正',
      'zh-Hant': '心所頁面 — 相應法 / 攝法部分的訂正'
    },
    items: [
      {
        areas: ['paramattha'],
        where: ['චෛතසික', 'සංග්‍රහ නය'],
        what: {
          si: '“උපරිම යෙදෙන චෛතසික 38 / 27 …” → “යෙදිය හැකි චෛතසික …” ලෙස නිවැරදි කළා. 38, 27 ආදිය ඒ කොටසේ යෙදිය හැකි චෛතසික මුළු ගණනයි; එකවර උපරිමය කාම කුසලයේ 34 ක් ද අකුසල සිතක 22 ක් ද වේ.',
          en: '“Maximum cetasikas occurring: 38 / 27 …” was corrected to “cetasikas that can occur …”. 38, 27 etc. are the total numbers of cetasikas that can occur in that group; the maximum at one time is 34 in sense-sphere wholesome cittas and 22 in an unwholesome citta.',
          my: '“အများဆုံး ယှဉ်သော စေတသိက် ၃၈ / ၂၇ …” ကို “ယှဉ်နိုင်သော စေတသိက် …” ဟု ပြင်ဆင်ထားသည်။ ၃၈၊ ၂၇ စသည်မှာ ထိုအုပ်စု၌ ယှဉ်နိုင်သော စေတသိက် စုစုပေါင်း ဖြစ်ပြီး တစ်ပြိုင်နက် အများဆုံးမှာ ကာမကုသိုလ်၌ ၃၄ ပါး၊ အကုသိုလ်စိတ်၌ ၂၂ ပါး ဖြစ်သည်။',
          zh: '“最多相应的心所38 / 27……”已更正为“可相应的心所……”。38、27等是该组中可相应心所的总数；同时出现的最多数目，欲界善心为34个，不善心为22个。',
          'zh-Hant': '「最多相應的心所38 / 27……」已更正為「可相應的心所……」。38、27等是該組中可相應心所的總數；同時出現的最多數目，欲界善心為34個，不善心為22個。'
        },
        before: 'උපරිම යෙදෙන චෛතසික 38',
        after: 'යෙදිය හැකි චෛතසික 38',
        link: 'paramattha/caitasika.html'
      },
      {
        areas: ['paramattha'],
        where: ['චෛතසික', 'විරති 3'],
        what: {
          si: 'විරති තුන “සම්පත්ත, සමාදාන, සමුච්ඡේද විරති” ලෙස දක්වා තිබුණි; විරති 3 නම් සම්මා වාචා, සම්මා කම්මන්ත, සම්මා ආජීව ය. සම්පත්ත, සමාදාන, සමුච්ඡේද යනු ඒ එක එකක ආකාර තුනයි.',
          en: 'The three abstinences had been listed as “sampatta, samādāna and samuccheda virati”; the three abstinences are right speech, right action and right livelihood — sampatta, samādāna and samuccheda are the three modes of each.',
          my: 'ဝိရတိ ၃ ပါးကို “သမ္ပတ္တ၊ သမာဒါန၊ သမုစ္ဆေဒ ဝိရတိ” ဟု ဖော်ပြထားခဲ့သည်။ ဝိရတိ ၃ ပါးမှာ သမ္မာဝါစာ၊ သမ္မာကမ္မန္တ၊ သမ္မာအာဇီဝ ဖြစ်ပြီး သမ္ပတ္တ၊ သမာဒါန၊ သမုစ္ဆေဒ တို့မှာ ၎င်းတို့တစ်ပါးစီ၏ အမျိုးအစား ၃ မျိုး ဖြစ်သည်။',
          zh: '三离曾被列为“遇缘离、受持离、断除离”；三离应为正语、正业、正命，遇缘、受持、断除是每一离的三种方式。',
          'zh-Hant': '三離曾被列為「遇緣離、受持離、斷除離」；三離應為正語、正業、正命，遇緣、受持、斷除是每一離的三種方式。'
        },
        before: 'සම්පත්ත විරති, සමාදාන විරති, සමුච්ඡේද විරති',
        after: 'සම්මා වාචා, සම්මා කම්මන්ත, සම්මා ආජීව (මේ එක එකක් සම්පත්ත, සමාදාන, සමුච්ඡේද වශයෙන් තුන් ආකාර වේ)',
        link: 'paramattha/caitasika.html'
      },
      {
        areas: ['paramattha'],
        where: ['චෛතසික', 'අකුසල අසාධාරණ 10'],
        what: {
          si: 'ථීන, මිද්ධ යෙදෙන්නේ සසංඛාරික සිත්වල බව දැක්වීමට “(සසංඛාරික)” එකතු කළා.',
          en: '“(prompted)” was added to show that thīna and middha occur in prompted cittas.',
          my: 'ထိနနှင့် မိဒ္ဓသည် သသင်္ခါရိကစိတ်တို့၌ ဖြစ်ကြောင်း ပြရန် “(သသင်္ခါရိက)” ကို ထည့်သွင်းထားသည်။',
          zh: '加上“（有行）”，以表明昏沉与睡眠出现于有行心中。',
          'zh-Hant': '加上「（有行）」，以表明昏沉與睡眠出現於有行心中。'
        },
        before: 'ථීන, මිද්ධ; විචිකිච්ඡා (මෝහ මූල)',
        after: 'ථීන, මිද්ධ (සසංඛාරික); විචිකිච්ඡා (මෝහ මූල)',
        link: 'paramattha/caitasika.html'
      },
      {
        areas: ['paramattha'],
        where: ['චෛතසික'],
        what: {
          si: 'අක්ෂර වින්‍යාසය නිවැරදි කළා: “කාමසෝහන” → “කාමසෝභන”, “යෙදන බැවින්” → “යෙදෙන බැවින්”, “සැල පක්ෂවලට” → “සැම පක්ෂවලට”.',
          en: 'Sinhala spellings were corrected: “kāmasobhana”, “because it occurs”, “to all sides”.',
          my: 'သီဟိုဠ် စာလုံးပေါင်းများကို ပြင်ဆင်ထားသည်- “ကာမသောဘဏ”၊ “ယှဉ်သောကြောင့်”၊ “အပိုင်းအားလုံးသို့”။',
          zh: '僧伽罗文拼写已更正：“欲界美心”、“因为相应”、“于一切方面”。',
          'zh-Hant': '僧伽羅文拼寫已更正：「欲界美心」、「因為相應」、「於一切方面」。'
        },
        before: 'කාමසෝහන … සැල පක්ෂවලට … යෙදන බැවින්',
        after: 'කාමසෝභන … සැම පක්ෂවලට … යෙදෙන බැවින්',
        link: 'paramattha/caitasika.html'
      }
    ]
  },
  {
    id: '2026-12-09-5',
    date: '2026-12-09',
    title: {
      si: 'චෛතසික පිටුව (පාඩම් 7-13) — කැඩී ගිය ලැයිස්තු නැවත සැකසීම සහ පාඨ නිවැරදි කිරීම',
      en: 'Cetasika page (lessons 7-13) — broken lists restored and text corrected',
      my: 'စေတသိက် စာမျက်နှာ (သင်ခန်းစာ ၇-၁၃) — ပြတ်နေသော စာရင်းများ ပြန်လည်စီစဉ်ခြင်းနှင့် စာသား ပြင်ဆင်ချက်များ',
      zh: '心所页面（第7-13课）— 修复断裂的列表并订正文字',
      'zh-Hant': '心所頁面（第7-13課）— 修復斷裂的列表並訂正文字'
    },
    items: [
      {
        areas: ['paramattha'],
        where: ['චෛතසික', 'පාඩම් 7, 8, 9', 'ප්‍රශ්න'],
        what: {
          si: 'පේළි කෑලි වෙන් වී, අග කොටස් ඉහළට ගොස් තිබූ ප්‍රශ්න ලැයිස්තු මූලාශ්‍රය අනුව සම්පූර්ණ ප්‍රශ්න ලෙස නැවත සැකසුවා.',
          en: 'The question lists, whose lines had been split with their endings displaced upward, were restored as complete questions according to the source.',
          my: 'စာကြောင်းများ ပြတ်ပြီး အဆုံးပိုင်းများ အပေါ်သို့ ရောက်နေသော မေးခွန်းစာရင်းများကို မူရင်းအတိုင်း ပြည့်စုံသော မေးခွန်းများအဖြစ် ပြန်လည်စီစဉ်ထားသည်။',
          zh: '问题列表的行曾被拆断、句尾被移到上方，现已依原文恢复为完整的问题。',
          'zh-Hant': '問題列表的行曾被拆斷、句尾被移到上方，現已依原文恢復為完整的問題。'
        },
        before: 'ද? … නොයෙදෙන්නේ කුමක් නිසා ද? … 1. විතර්කය යෙදෙන සිත් කොතෙක් ද? නො යෙදෙන සිත්',
        after: '1. විතර්කය යෙදෙන සිත් කොතෙක් ද? නො යෙදෙන සිත් කොතෙක් ද? විචාරාදිය ගැනත් එසේ සොයනු.',
        link: 'paramattha/caitasika.html'
      },
      {
        areas: ['paramattha'],
        where: ['චෛතසික', 'පාඩම 10', 'අකුසල් සිත් 12 හි චෛතසික සංග්‍රහය'],
        what: {
          si: 'කොටස් දෙකට කැඩී තිබූ අකුසල් සිත් 12 හි චෛතසික සංග්‍රහය (අංක 1-12) නැවත සම්පූර්ණ කළා; “අකුශලය සාධාරණ” → “අකුශල සාධාරණ”.',
          en: 'The cetasika combinations of the 12 unwholesome cittas (nos. 1-12), which had been split into two parts, were restored in full.',
          my: 'အပိုင်းနှစ်ပိုင်း ပြတ်နေသော အကုသိုလ်စိတ် ၁၂ ပါး၏ စေတသိက် သင်္ဂဟ (အမှတ် ၁-၁၂) ကို ပြည့်စုံစွာ ပြန်လည်စီစဉ်ထားသည်။',
          zh: '曾被拆成两部分的十二不善心的心所组合（第1-12条）已完整恢复。',
          'zh-Hant': '曾被拆成兩部分的十二不善心的心所組合（第1-12條）已完整恢復。'
        },
        before: '1. ලෝභමූලයේ පළමු වන චිත්තයෙහි අන්‍යසමාන චෛතසික (… අග කොටස් වෙනම ඡේදවල)',
        after: '1. ලෝභමූලයේ පළමු වන චිත්තයෙහි අන්‍යසමාන චෛතසික දහතුනය, අකුශල සාධාරණ සතරය, ලෝභය ය, දිට්ඨිය ය යන චෛතසික දහනවය යෙදේ.',
        link: 'paramattha/caitasika.html'
      },
      {
        areas: ['paramattha'],
        where: ['චෛතසික', 'පාඩම 7'],
        what: {
          si: 'සංඛ්‍යාව නිවැරදි කළා: “ඉතිරි සිත් හැර නවයෙහි යෙදේ” → “ඉතිරි සිත් හැට නවයෙහි (69) යෙදේ”.',
          en: 'The number was corrected: “occurs in the remaining … nine cittas” → “occurs in the remaining sixty-nine (69) cittas”.',
          my: 'အရေအတွက်ကို ပြင်ဆင်ထားသည်- “ကျန်စိတ် ကိုးပါး” → “ကျန်စိတ် ခြောက်ဆယ့်ကိုးပါး (၆၉)”။',
          zh: '数目已更正：“出现于其余……九个心” → “出现于其余六十九个（69）心”。',
          'zh-Hant': '數目已更正：「出現於其餘……九個心」 → 「出現於其餘六十九個（69）心」。'
        },
        before: 'ඉතිරි සිත් හැර නවයෙහි යෙදේ',
        after: 'ඉතිරි සිත් හැට නවයෙහි යෙදේ',
        link: 'paramattha/caitasika.html'
      },
      {
        areas: ['paramattha'],
        where: ['චෛතසික', 'පාඩම් 9, 12, 13'],
        what: {
          si: 'අක්ෂර වින්‍යාසය නිවැරදි කළා: “පිදුම ං්කිරීම්” → “පිදුම් කිරීම්”, “තිරි දෙතිස / ඉතිර තිස් හතර” → “ඉතිරි …”, “යෙදෙනේනේ” → “යෙදෙන්නේ”, “මහද්ගත” → “මහග්ගත”.',
          en: 'Sinhala spellings were corrected (“offerings”, “the remaining thirty-two / thirty-four”, “occurs”), and “mahadgata” → “mahaggata”.',
          my: 'သီဟိုဠ် စာလုံးပေါင်းများကို ပြင်ဆင်ပြီး “မဟဒ္ဂတ” → “မဟဂ္ဂုတ်” ဟု ပြင်ဆင်ထားသည်။',
          zh: '僧伽罗文拼写已更正（“供养”、“其余三十二 / 三十四”、“出现”），并将 “mahadgata” 更正为 “mahaggata（广大）”。',
          'zh-Hant': '僧伽羅文拼寫已更正（「供養」、「其餘三十二 / 三十四」、「出現」），並將 「mahadgata」 更正為 「mahaggata（廣大）」。'
        },
        before: 'පිදුම ං්කිරීම් … තිරි දෙතිස … ඉතිර තිස් හතර … යෙදෙනේනේ … මහද්ගත සිත්වල',
        after: 'පිදුම් කිරීම් … ඉතිරි දෙතිස … ඉතිරි තිස් හතර … යෙදෙන්නේ … මහග්ගත සිත්වල',
        link: 'paramattha/caitasika.html'
      }
    ]
  },
  {
    id: '2026-12-09-4',
    date: '2026-12-09',
    title: {
      si: 'චෛතසික පිටුව (පාඩම් 1-6) — අක්ෂර වින්‍යාසය සහ උද්ධරණ ලකුණු නිවැරදි කිරීම',
      en: 'Cetasika page (lessons 1-6) — corrections to spelling and quotation marks',
      my: 'စေတသိက် စာမျက်နှာ (သင်ခန်းစာ ၁-၆) — စာလုံးပေါင်းနှင့် ကိုးကားအမှတ်အသား ပြင်ဆင်ချက်များ',
      zh: '心所页面（第1-6课）— 拼写与引号的订正',
      'zh-Hant': '心所頁面（第1-6課）— 拼寫與引號的訂正'
    },
    items: [
      {
        areas: ['paramattha'],
        where: ['චෛතසික', 'පාඩම් 1-6'],
        what: {
          si: 'පිටුව පුරා “ප්‍රකර්ණක චෛතසික” → “ප්‍රකීර්ණක චෛතසික” ලෙස නිවැරදි කළා.',
          en: 'Throughout the page, the spelling of “prakīrṇaka (particular) cetasikas” was corrected.',
          my: 'စာမျက်နှာတစ်လျှောက် “ပကိဏ္ဏက စေတသိက်” ၏ သီဟိုဠ် စာလုံးပေါင်းကို ပြင်ဆင်ထားသည်။',
          zh: '全页“杂心所（prakīrṇaka）”的僧伽罗文拼写已更正。',
          'zh-Hant': '全頁「雜心所（prakīrṇaka）」的僧伽羅文拼寫已更正。'
        },
        before: 'ප්‍රකර්ණක චෛතසික',
        after: 'ප්‍රකීර්ණක චෛතසික',
        link: 'paramattha/caitasika.html'
      },
      {
        areas: ['paramattha'],
        where: ['චෛතසික', 'පාඩම් 1-6', 'මෝහය / මනසිකාරය'],
        what: {
          si: 'නැවත යෙදුණු වචන ඉවත් කළා: “මෝ මෝහය” → “මෝහය”, “නැවත නැවත නැවතත්” → “නැවත නැවතත්”.',
          en: 'Repeated words were removed: “mo moha” → “moha”, “again again again” → “again and again”.',
          my: 'ထပ်နေသော စကားလုံးများကို ဖယ်ရှားထားသည်- “မော မောဟ” → “မောဟ”၊ “ထပ်ခါ ထပ်ခါ ထပ်ခါ” → “ထပ်ခါထပ်ခါ”။',
          zh: '删除了重复的词语：“痴 痴” → “痴”，“一再一再” → “一再”。',
          'zh-Hant': '刪除了重複的詞語：「癡 癡」 → 「癡」，「一再一再」 → 「一再」。'
        },
        before: 'මෝ මෝහය ඇසෙහි … නැවත නැවත නැවතත් ඉපද',
        after: 'මෝහය ඇසෙහි … නැවත නැවතත් ඉපද',
        link: 'paramattha/caitasika.html'
      },
      {
        areas: ['paramattha'],
        where: ['චෛතසික', 'පාඩම් 1-6', 'අකුසල චෛතසික / විතක්කය'],
        what: {
          si: 'උද්ධරණ ලකුණු නිවැරදි කළා: අකුසල චෛතසික ලැයිස්තුවේ නොවැසූ “ ඉවත් කර, විතක්කයේ උද්ධරණයට ආරම්භක “ එකතු කළා.',
          en: 'Quotation marks were corrected: an unclosed “ was removed from the list of unwholesome cetasikas, and the opening “ was added to the quotation under vitakka.',
          my: 'ကိုးကားအမှတ်အသားများကို ပြင်ဆင်ထားသည်- အကုသိုလ်စေတသိက် စာရင်းမှ မပိတ်ထားသော “ ကို ဖယ်ရှားပြီး ဝိတက်၏ ကိုးကားချက်တွင် အဖွင့် “ ကို ထည့်သွင်းထားသည်။',
          zh: '引号已更正：删除不善心所列表中未闭合的“，并为寻的引文加上起始的“。',
          'zh-Hant': '引號已更正：刪除不善心所列表中未閉合的「“」，並為尋的引文加上起始的「“」。'
        },
        before: '“මෝහය, අහිරිකය, අනොත්තප්පය … කිරීමට ය. එතෙක් සිත නො පැමිණි',
        after: 'මෝහය, අහිරිකය, අනොත්තප්පය … කිරීමට ය. “එතෙක් සිත නො පැමිණි',
        link: 'paramattha/caitasika.html'
      },
      {
        areas: ['paramattha'],
        where: ['චෛතසික', 'පාඩම් 1-6'],
        what: {
          si: 'අක්ෂර වින්‍යාසය නිවැරදි කළා: “ඵරුෂ වචන” → “පරුෂ වචන”, “රත්රන්” → “රත්‍රන්”, “විශේෂයේ ධ්‍යානාදි” → “විශේෂයෙන් ධ්‍යානාදි”.',
          en: 'Sinhala spellings were corrected: “harsh speech” (paruṣa vacana), “gold” (ratran), and “especially (viśeṣayen) jhāna etc.”.',
          my: 'သီဟိုဠ် စာလုံးပေါင်းများကို ပြင်ဆင်ထားသည်- “ကြမ်းတမ်းသော စကား”၊ “ရွှေ”၊ “အထူးသဖြင့် ဈာန် စသည်”။',
          zh: '僧伽罗文拼写已更正：“粗恶语”、“黄金”、“尤其是禅那等”。',
          'zh-Hant': '僧伽羅文拼寫已更正：「粗惡語」、「黃金」、「尤其是禪那等」。'
        },
        before: 'ඵරුෂ වචන … රත්රන් ඔරොත්තු … විශේෂයේ ධ්‍යානාදි',
        after: 'පරුෂ වචන … රත්‍රන් ඔරොත්තු … විශේෂයෙන් ධ්‍යානාදි',
        link: 'paramattha/caitasika.html'
      }
    ]
  },
  {
    id: '2026-12-09-3',
    date: '2026-12-09',
    title: {
      si: 'රූප පිටුව — “විත්ත” → “චිත්ත”, “විත්තර රූප” → “චිත්තජ රූප”',
      en: 'Rūpa page — “vitta” → “citta”, “vittara rūpa” → “cittaja rūpa”',
      my: 'ရုပ် စာမျက်နှာ — “ဝိတ္တ” → “စိတ္တ”၊ “ဝိတ္တရ ရုပ်” → “စိတ္တဇ ရုပ်”',
      zh: '色页面 — “vitta” → “citta”，“vittara rūpa” → “cittaja rūpa”',
      'zh-Hant': '色頁面 — 「vitta」 → 「citta」，「vittara rūpa」 → 「cittaja rūpa」'
    },
    items: [
      {
        areas: ['paramattha'],
        where: ['රූප', 'ජීවිත නවකය'],
        what: {
          si: 'ජීවිත නවකය ලැබෙන තැන් පිළිබඳ සටහනේ “විත්ත සමුට්ඨාන” → “චිත්ත සමුට්ඨාන” ලෙස අක්ෂර වින්‍යාසය නිවැරදි කළා.',
          en: 'In the note on where the vital nonad occurs, the spelling “vitta-samuṭṭhāna” was corrected to “citta-samuṭṭhāna”.',
          my: 'ဇီဝိတ နဝက ရရှိရာ မှတ်ချက်တွင် “ဝိတ္တ သမုဋ္ဌာန” ကို “စိတ္တ သမုဋ္ဌာန” ဟု စာလုံးပေါင်း ပြင်ဆင်ထားသည်။',
          zh: '关于命九法聚出现之处的说明中，“vitta 等起” 的拼写已更正为 “citta（心）等起”。',
          'zh-Hant': '關於命九法聚出現之處的說明中，「vitta 等起」 的拼寫已更正為 「citta（心）等起」。'
        },
        before: 'ප්‍රවෘත්ති කාලයෙහි විත්ත සමුට්ඨාන කලාපයේ ද ලැබේ.',
        after: 'ප්‍රවෘත්ති කාලයෙහි චිත්ත සමුට්ඨාන කලාපයේ ද ලැබේ.',
        link: 'paramattha/rupa.html'
      },
      {
        areas: ['paramattha'],
        where: ['රූප', 'අසඤ්ඤසත්තයන්'],
        what: {
          si: 'අසඤ්ඤසත්තයන්ට නොලැබෙන රූප අතර “සියලු විත්තර රූප” → “සියලු චිත්තජ රූප” (සිතින් හටගන්නා රූප) ලෙස නිවැරදි කළා.',
          en: 'Among the rūpas not obtained by non-percipient beings, “all vittara rūpas” was corrected to “all cittaja rūpas” (mind-born matter).',
          my: 'အသညသတ်တို့ မရသော ရုပ်များအနက် “ဝိတ္တရ ရုပ်အားလုံး” ကို “စိတ္တဇ ရုပ်အားလုံး” (စိတ်ကြောင့်ဖြစ်သော ရုပ်) ဟု ပြင်ဆင်ထားသည်။',
          zh: '在无想有情所不得的色法中，“一切 vittara 色” 已更正为 “一切心生色（cittaja）”。',
          'zh-Hant': '在無想有情所不得的色法中，「一切 vittara 色」 已更正為 「一切心生色（cittaja）」。'
        },
        before: '• සියලු විත්තර රූප',
        after: '• සියලු චිත්තජ රූප',
        link: 'paramattha/rupa.html'
      }
    ]
  },
  {
    id: '2026-12-09-2',
    date: '2026-12-09',
    title: {
      si: 'තික මාතිකා — 16. මග්ගාරම්මණ ත්‍රිකය: “විත්ත” → “චිත්ත” අක්ෂර වින්‍යාසය',
      en: 'Tika mātikā — 16. Maggārammaṇa triplet: spelling “vitta” → “citta”',
      my: 'တိက မာတိကာ — ၁၆။ မဂ္ဂါရမ္မဏ တိက- စာလုံးပေါင်း “ဝိတ္တ” → “စိတ္တ”',
      zh: '三法论母 — 16. 道所缘三法：拼写 “vitta” → “citta”',
      'zh-Hant': '三法論母 — 16. 道所緣三法：拼寫 「vitta」 → 「citta」'
    },
    items: [
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '16. මග්ගාරම්මණ ත්‍රිකය', 'මග්ගාධිපතිනො ධම්මා'],
        what: {
          si: 'මග්ගාධිපති සිත් 12 ගණනේ “සතර මාර්ග විත්ත 4” → “සතර මාර්ග චිත්ත 4” ලෙස අක්ෂර වින්‍යාසය නිවැරදි කළා.',
          en: 'Among the 12 maggādhipati cittas, the spelling “four path vitta” was corrected to “four path citta”.',
          my: 'မဂ္ဂါဓိပတိ စိတ် ၁၂ ပါးတွင် “မဂ် ဝိတ္တ ၄” ကို “မဂ် စိတ္တ ၄” ဟု စာလုံးပေါင်း ပြင်ဆင်ထားသည်။',
          zh: '在12个道增上心中，“四道 vitta” 的拼写已更正为 “四道 citta”。',
          'zh-Hant': '在12個道增上心中，「四道 vitta」 的拼寫已更正為 「四道 citta」。'
        },
        before: 'සතර මාර්ග විත්ත 4',
        after: 'සතර මාර්ග චිත්ත 4',
        link: 'matika/tika-matika.html?t=15&p=2&open=nirukthi'
      }
    ]
  },
  {
    id: '2026-12-09-1',
    date: '2026-12-09',
    title: {
      si: 'චිත්ත පරමාර්ථ පිටුව — අභිධර්ම චන්ද්‍රිකාව අනුව පාඨ, ගාථා සහ අක්ෂර වින්‍යාසය නිවැරදි කිරීම',
      en: 'Citta paramattha page — corrections to text, verses and spelling according to the Abhidharma Candrikā',
      my: 'စိတ် ပရမတ် စာမျက်နှာ — အဘိဓမ္မ စန္ဒြိကာအတိုင်း စာသား၊ ဂါထာနှင့် စာလုံးပေါင်း ပြင်ဆင်ချက်များ',
      zh: '心究竟法页面 — 依《阿毗达摩月光》订正文字、偈颂与拼写',
      'zh-Hant': '心究竟法頁面 — 依《阿毗達摩月光》訂正文字、偈頌與拼寫'
    },
    items: [
      {
        areas: ['paramattha'],
        where: ['සිත්', 'චිත්ත පරමාර්ථය'],
        what: {
          si: 'පිටුව පුරා “වාතුර්භූමක” → “චාතුර්භූමක” ලෙසත්, “විත්ත(ය)” → “චිත්ත(ය)” ලෙසත් අක්ෂර වින්‍යාසය නිවැරදි කළා.',
          en: 'Spelling corrected throughout the page: “vāturbhūmaka” → “cāturbhūmaka” and “vitta(ya)” → “citta(ya)”.',
          my: 'စာမျက်နှာတစ်လျှောက် စာလုံးပေါင်းကို ပြင်ဆင်ထားသည်- “ဝါတုရ္ဘူမက” → “စာတုရ္ဘူမက”၊ “ဝိတ္တ” → “စိတ္တ”။',
          zh: '全页拼写已更正：“vāturbhūmaka” → “cāturbhūmaka”，“vitta(ya)” → “citta(ya)”。',
          'zh-Hant': '全頁拼寫已更正：「vāturbhūmaka」 → 「cāturbhūmaka」，「vitta(ya)」 → 「citta(ya)」。'
        },
        before: 'වාතුර්භූමක … විත්ත',
        after: 'චාතුර්භූමක … චිත්ත',
        link: 'paramattha/citta.html'
      },
      {
        areas: ['paramattha'],
        where: ['සිත්', 'අකුසල සිත්', 'ලෝභ මූල සිත්'],
        what: {
          si: 'ලෝභ මූල සිත්වල විස්තරය නිවැරදි කළා: “මෙයින් මට විපාක” → “මෙයින් මතු විපාක”; “යුහුසුලු / ශීඝ්‍ර” → “තියුණු / තීක්ෂණ”; “ලාමක වැ” → “ලා හෙළා”.',
          en: 'The description of the greed-rooted cittas was corrected: “no result for me” → “no result hereafter”; “brisk / quick” mind → “keen” mind; “in a base manner” → “casually, without care”.',
          my: 'လောဘမူ စိတ်တို့၏ ဖော်ပြချက်ကို ပြင်ဆင်ထားသည်- “ငါ့အတွက် အကျိုးမရှိ” → “နောင်အကျိုးမရှိ”၊ “သွက်လက်သော” → “ထက်မြက်သော” စိတ်၊ “ယုတ်ညံ့သော ပုံစံဖြင့်” → “ပေါ့ပေါ့ဆဆ”။',
          zh: '贪根心的说明已更正：“不会给我带来果报” → “此后不会带来果报”；心“敏捷” → “锐利”；“以低劣的方式” → “漫不经心地”。',
          'zh-Hant': '貪根心的說明已更正：「不會給我帶來果報」 → 「此後不會帶來果報」；心「敏捷」 → 「銳利」；「以低劣的方式」 → 「漫不經心地」。'
        },
        before: 'මෙයින් මට විපාක නොලැබේ … ස්වභාවයෙන්ම යුහුසුලු වූ සිතින් … මිථ්‍යාදෘෂ්ටික වැ ලාමක වැ',
        after: 'මෙයින් මතු විපාක නොලැබේ … ස්වභාවයෙන් ම තියුණු වූ සිතින් … මිථ්‍යාදෘෂ්ටික වැ ලා හෙළා',
        link: 'paramattha/citta.html#sec-groups'
      },
      {
        areas: ['paramattha'],
        where: ['සිත්', 'අකුසල සිත්', 'දෝස මූල සිත්'],
        what: {
          si: 'පටිඝයේ ස්වභාවය “වෛරීභාව” → “චණ්ඩිකම” ලෙස නිවැරදි කර, පළමු දෝස මූල සිතේ නමට “පටිඝ” එකතු කළා (“සහජයෙන් ම” → “සැහැසි වැ ම”).',
          en: 'The nature of paṭigha was corrected from “enmity” to “ferocity”, and “paṭigha” was added to the name of the first hatred-rooted citta (“spontaneously” → “rashly”).',
          my: 'ပဋိဃ၏ သဘောကို “ရန်ငြိုးဖွဲ့ခြင်း” မှ “ကြမ်းတမ်းခြင်း” သို့ ပြင်ဆင်ပြီး ပထမ ဒေါသမူ စိတ်၏ အမည်တွင် “ပဋိဃ” ကို ထည့်သွင်းထားသည်။',
          zh: '瞋（paṭigha）的性质由“怨恨”更正为“凶暴”，并在第一个瞋根心的名称中加入“瞋（paṭigha）”（“自发地” → “鲁莽地”）。',
          'zh-Hant': '瞋（paṭigha）的性質由「怨恨」更正為「兇暴」，並在第一個瞋根心的名稱中加入「瞋（paṭigha）」（「自發地」 → 「魯莽地」）。'
        },
        before: 'පටිඝය වෛරීභාව ස්වභාව කොට … සහජයෙන් ම කෙරේ ද ඔහුට දෝමනස්ස සහගත සම්පයුත්ත',
        after: 'පටිඝය චණ්ඩිකම ස්වභාව කොට … සැහැසි වැ ම කෙරේ ද ඔහුට දෝමනස්ස සහගත පටිඝ සම්පයුත්ත',
        link: 'paramattha/citta.html#sec-groups'
      },
      {
        areas: ['paramattha'],
        where: ['සිත්', 'අකුසල සිත්', 'මෝහ මූල සිත්'],
        what: {
          si: 'විචිකිච්ඡාවේ අටතැන (බුද්ධ, ධර්ම, සංඝ, ශික්ෂා, පූර්වාන්ත, අපරාන්ත, පූර්වාන්තාපරාන්ත, පටිච්චසමුප්පාද) නිවැරදි කළා; “යොදන” → “යෙදෙන”; “උද්ධච්ච සිත” කොටසේ නැවත දැක්වූ පාඨය වෙනුවට උද්ධච්ච සිතේ විස්තරය යෙදුවා.',
          en: 'The eight bases of doubt (Buddha, Dhamma, Saṅgha, training, the past, the future, past and future, dependent origination) were corrected; the repeated text under “restlessness citta” was replaced with the actual description of the restlessness citta.',
          my: 'ဝိစိကိစ္ဆာ၏ ဌာန ၈ ပါး (ဗုဒ္ဓ၊ ဓမ္မ၊ သံဃ၊ သိက္ခာ၊ ပုဗ္ဗန္တ၊ အပရန္တ၊ ပုဗ္ဗန္တာပရန္တ၊ ပဋိစ္စသမုပ္ပါဒ်) ကို ပြင်ဆင်ပြီး “ဥဒ္ဓစ္စစိတ်” အပိုင်းရှိ ထပ်နေသော စာသားကို ဥဒ္ဓစ္စစိတ်၏ ဖော်ပြချက်ဖြင့် အစားထိုးထားသည်။',
          zh: '疑的八处（佛、法、僧、学、前际、后际、前后际、缘起）已更正；“掉举心”一节中重复的文字已改为掉举心本身的说明。',
          'zh-Hant': '疑的八處（佛、法、僧、學、前際、後際、前後際、緣起）已更正；「掉舉心」一節中重複的文字已改為掉舉心本身的說明。'
        },
        before: 'බුද්ධ, ධර්ම, සංඝ, ශික්ෂා, පූර්වාපර, කර්ම-කර්මඵල, පටිසන්ධි යන අටතැන … මේ සිත් දෙක එකම මෝහ හේතුක …',
        after: 'බුද්ධ, ධර්ම, සංඝ, ශික්ෂා, පූර්වාන්ත, අපරාන්ත, පූර්වාන්තාපරාන්ත, පටිච්චසමුප්පාද යන අටතැන … දෙවන චිත්තයෙහි ද උපේක්ෂා ලක්ෂණය පෙර කී සේ ම ය. …',
        link: 'paramattha/citta.html#sec-groups'
      },
      {
        areas: ['paramattha'],
        where: ['සිත්', 'අහේතුක සිත් / කාම කුසල සිත්'],
        what: {
          si: 'අහේතුක කොටසේ “විභාග” → “විපාක”, “මෙන්න” → “මෙන්” ලෙස නිවැරදි කළා; කාම කුසල් සිත් සාරාංශය නිවැරදි කළා: විපාක සිත් 16 = සහේතුක 8 + අහේතුක 8 (සහේතුක විපාක ප්‍රතිසන්ධි, භවාංග, තදාලම්බන, චුති වශයෙන් පවතී).',
          en: 'In the rootless section “classification” → “results”; the summary of sense-sphere wholesome cittas was corrected: their results are 16 cittas = 8 rooted + 8 rootless (the rooted results occur as rebirth-linking, bhavaṅga, registration and death).',
          my: 'အဟိတ်အပိုင်းတွင် “ခွဲခြားမှု” → “ဝိပါက်” ဟု ပြင်ဆင်ပြီး ကာမာဝစရ ကုသိုလ်စိတ် အကျဉ်းချုပ်ကို ပြင်ဆင်ထားသည်- ဝိပါက်စိတ် ၁၆ ပါး = သဟိတ် ၈ + အဟိတ် ၈။',
          zh: '无因部分中“分类” → “果报”；欲界善心摘要已更正：其异熟心共16个 = 有因8 + 无因8（有因异熟以结生、有分、彼所缘、死的方式生起）。',
          'zh-Hant': '無因部分中「分類」 → 「果報」；欲界善心摘要已更正：其異熟心共16個 = 有因8 + 無因8（有因異熟以結生、有分、彼所緣、死的方式生起）。'
        },
        before: 'මේ සිත් 8 කුසල් සිත් වන අතර ඒවා විපාක හා ක්‍රියා සිත් ලෙසට ද පවතී. … විපාක සිත් 8 ක් ලැබේ.',
        after: 'මේ කුසල් සිත් 8 ට ආකාරයෙන් සමාන වූ සහේතුක විපාක සිත් 8 ක් හා සහේතුක ක්‍රියා සිත් 8 ක් ද ඇත. කාමාවචර කුසලයන්ගේ විපාක සිත් 16 කි: සහේතුක 8 ක්, අහේතුක 8 කි. …',
        link: 'paramattha/citta.html#sec-groups'
      },
      {
        areas: ['paramattha'],
        where: ['සිත්', 'අරූපාවචර සිත්'],
        what: {
          si: 'අරූප සිත්වල අරමුණු පැහැදිලි කළා: ආකිඤ්චඤ්ඤායතනයේ අරමුණ “ප්‍රථම අරූප විඤ්ඤාණයේ නැති බව (නත්ථිභාවය)” ලෙසත්, නේවසඤ්ඤානාසඤ්ඤායතනය “ඕලාරික සංඥාව නැති, සූක්ෂ්ම සංඥා මාත්‍රයක් ඇති” තත්ත්වයක් ලෙසත්.',
          en: 'The objects of the immaterial cittas were clarified: the object of nothingness is the absence (natthibhāva) of the first immaterial consciousness, and neither-perception-nor-non-perception is a state where gross perception is absent and only subtle perception remains.',
          my: 'အရူပစိတ်တို့၏ အာရုံကို ရှင်းလင်းထားသည်- အာကိဉ္စညာယတန၏ အာရုံမှာ ပထမ အရူပဝိညာဏ်၏ မရှိခြင်း (နတ္ထိဘာဝ) ဖြစ်ပြီး နေဝသညာနာသညာယတနမှာ ကြမ်းတမ်းသော သညာမရှိဘဲ သိမ်မွေ့သော သညာမျှသာ ကျန်သော အခြေအနေ ဖြစ်သည်။',
          zh: '无色心的所缘已作澄清：无所有处的所缘是第一无色识的不存在（natthibhāva）；非想非非想处是粗显之想已无、仅余微细之想的状态。',
          'zh-Hant': '無色心的所緣已作澄清：無所有處的所緣是第一無色識的不存在（natthibhāva）；非想非非想處是粗顯之想已無、僅餘微細之想的狀態。'
        },
        before: 'පළමු විඤ්ඤාණයේ කිසිවක් නැති බව … සංඥාව නොපවත්නා තරම් අතිශය සියුම් වූ තත්ත්වයකට පත්වේ',
        after: 'ප්‍රථම අරූප විඤ්ඤාණයේ නැති බව (නත්ථිභාවය) … ඕලාරික සංඥාව නැති, සූක්ෂ්ම සංඥා මාත්‍රයක් පමණක් ඇති තත්ත්වයකට පත්වේ',
        link: 'paramattha/citta.html#sec-groups'
      },
      {
        areas: ['paramattha'],
        where: ['සිත්', 'ලෝකෝත්තර සිත්', 'සකදාගාමී පස් දෙනා'],
        what: {
          si: 'සකදාගාමී පස් දෙනාගේ විස්තරයේ “මෙබඳි / එබඳි” → “මෙහි දී / එහි දී”, “පිරිනිවන්නා” → “පිරිනිවෙන්නා”, “පමාද” → “ප්‍රමාද” ලෙස නිවැරදි කළා.',
          en: 'In the description of the five kinds of once-returners, “such” was corrected to “here / there”, and the spellings of “attains final nibbāna” and “delay” were corrected.',
          my: 'သကဒါဂါမီ ငါးဦး၏ ဖော်ပြချက်တွင် “ဤကဲ့သို့” ကို “ဤနေရာ၌ / ထိုနေရာ၌” ဟု ပြင်ဆင်ပြီး စာလုံးပေါင်းများကို ပြင်ဆင်ထားသည်။',
          zh: '五种一来者的说明中，“这样的 / 那样的”已更正为“在此 / 在彼”，并更正了“般涅槃者”与“延迟”的拼写。',
          'zh-Hant': '五種一來者的說明中，「這樣的 / 那樣的」已更正為「在此 / 在彼」，並更正了「般涅槃者」與「延遲」的拼寫。'
        },
        before: 'මෙබඳි සකෘදාගාමි … එබඳි ම රහත් … රහත්වැ පිරිනිවන්නා ය … හෝ පමාද වැ',
        after: 'මෙහි දී සකෘදාගාමි … එහිදී ම රහත් … රහත්වැ පිරිනිවෙන්නා ය … හෝ ප්‍රමාද වැ',
        link: 'paramattha/citta.html#sec-groups'
      },
      {
        areas: ['paramattha'],
        where: ['සිත්', 'අභිධම්මත්ථසඞ්ගහ ගාථා'],
        what: {
          si: 'ගාථාවල පාළිය නිවැරදි කළා: “පාපාහෙතුකමුත්තානි”, “අථෙකනවුතීපි”, “ක්‍රියා” (ZWJ), “භෙදෙන / භෙදා”, “තං පඤ්චදසධා භවෙ”, “පුන ද්වාදසධා”.',
          en: 'The Pāli of the verses was corrected: “pāpāhetukamuttāni”, “athekanavutīpi”, “bhedena / bhedā”, “taṃ pañcadasadhā bhave”, “puna dvādasadhā”.',
          my: 'ဂါထာ ပါဠိကို ပြင်ဆင်ထားသည်- “ပါပါဟေတုကမုတ္တာနိ”၊ “အထေကနဝုတီပိ”၊ “ဘေဒေန / ဘေဒါ”၊ “တံ ပဉ္စဒသဓာ ဘဝေ”၊ “ပုန ဒွါဒသဓာ”။',
          zh: '偈颂的巴利文已更正：“pāpāhetukamuttāni”、“athekanavutīpi”、“bhedena / bhedā”、“taṃ pañcadasadhā bhave”、“puna dvādasadhā”。',
          'zh-Hant': '偈頌的巴利文已更正：「pāpāhetukamuttāni」、「athekanavutīpi」、「bhedena / bhedā」、「taṃ pañcadasadhā bhave」、「puna dvādasadhā」。'
        },
        before: 'පාපාහෙතූක මුත්තානි … අථෙකනවුතිපි වා … ක්‍රියා භේදා - පඤ්චදස විධං භවේ … ක්‍රියා භේදා - පුනද්වාදසධා',
        after: 'පාපාහෙතුකමුත්තානි … අථෙකනවුතීපි වා … ක්‍රියා භෙදා - තං පඤ්චදසධා භවෙ … ක්‍රියා භෙදා - පුන ද්වාදසධා',
        link: 'paramattha/citta.html'
      }
    ]
  },
  {
    id: '2026-12-08-16',
    date: '2026-12-08',
    title: {
      si: 'රූප පිටුව — නිබ්බාන ගාථාවේ පාළිය නිවැරදි කිරීම',
      en: 'Rūpa page — correction to the Pāli of the nibbāna verse',
      my: 'ရုပ် စာမျက်နှာ — နိဗ္ဗာန ဂါထာ ပါဠိ ပြင်ဆင်ချက်',
      zh: '色页面 — 涅槃偈颂巴利文的订正',
      'zh-Hant': '色頁面 — 涅槃偈頌巴利文的訂正'
    },
    items: [
      {
        areas: ['paramattha'],
        where: ['රූප', 'පාඩම 12', 'නිබ්බාන ගාථාව'],
        what: {
          si: 'අභිධම්මත්ථසඞ්ගහයේ නිබ්බාන ගාථාවේ පාළිය නිවැරදි කළා: “නිබ්බාණමිති” → “නිබ්බානමිති”, “වාණමුත්තා” → “වානමුත්තා” (තෘෂ්ණාවෙන් මිදුණු), “ම හසයො” → “මහෙසයො”.',
          en: 'The Pāli of the nibbāna verse from the Abhidhammatthasaṅgaha was corrected: “nibbāṇamiti” → “nibbānamiti”, “vāṇamuttā” → “vānamuttā” (freed from craving), “ma hasayo” → “mahesayo”.',
          my: 'အဘိဓမ္မတ္ထသင်္ဂဟ၏ နိဗ္ဗာန ဂါထာ ပါဠိကို ပြင်ဆင်ထားသည်- “နိဗ္ဗာဏမိတိ” → “နိဗ္ဗာနမိတိ”၊ “ဝါဏမုတ္တာ” → “ဝါနမုတ္တာ” (တဏှာမှ လွတ်သော)၊ “မ ဟသယော” → “မဟေသယော”။',
          zh: '《摄阿毗达摩义论》涅槃偈颂的巴利文已更正：“nibbāṇamiti” → “nibbānamiti”，“vāṇamuttā” → “vānamuttā”（离爱者），“ma hasayo” → “mahesayo”。',
          'zh-Hant': '《攝阿毗達摩義論》涅槃偈頌的巴利文已更正：「nibbāṇamiti」 → 「nibbānamiti」，「vāṇamuttā」 → 「vānamuttā」（離愛者），「ma hasayo」 → 「mahesayo」。'
        },
        before: 'නිබ්බාණමිති භාසන්ති වාණමුත්තා ම හසයො',
        after: 'නිබ්බානමිති භාසන්ති වානමුත්තා මහෙසයො',
        link: 'paramattha/rupa.html'
      }
    ]
  },
  {
    id: '2026-12-08-15',
    date: '2026-12-08',
    title: {
      si: 'සතර පරමාර්ථ පිටුව — අභිධම්මත්ථසඞ්ගහ ගාථාවේ පාළිය සහ සිංහල අක්ෂර වින්‍යාසය නිවැරදි කිරීම',
      en: 'Four paramattha page — corrections to the Pāli of the Abhidhammatthasaṅgaha verse and Sinhala spelling',
      my: 'ပရမတ္ထ လေးပါး စာမျက်နှာ — အဘိဓမ္မတ္ထသင်္ဂဟ ဂါထာ ပါဠိ နှင့် သီဟိုဠ် စာလုံးပေါင်း ပြင်ဆင်ချက်',
      zh: '四种究竟法页面 — 《摄阿毗达摩义论》偈颂巴利文及僧伽罗语拼写的订正',
      'zh-Hant': '四種究竟法頁面 — 《攝阿毗達摩義論》偈頌巴利文及僧伽羅語拼寫的訂正'
    },
    items: [
      {
        areas: ['paramattha'],
        where: ['සතර පරමාර්ථ', 'අභිධම්මත්ථසඞ්ගහ ගාථාව'],
        what: {
          si: 'ගාථාවේ පාළිය නිවැරදි කළා: “චතූධා” → “චතුධා”, “නිබ්බාණමිති” → “නිබ්බානමිති”.',
          en: 'The Pāli of the verse was corrected: “catūdhā” → “catudhā”, “nibbāṇamiti” → “nibbānamiti”.',
          my: 'ဂါထာ ပါဠိကို ပြင်ဆင်ထားသည်- “စတူဓာ” → “စတုဓာ”၊ “နိဗ္ဗာဏမိတိ” → “နိဗ္ဗာနမိတိ”။',
          zh: '偈颂的巴利文已更正：“catūdhā” → “catudhā”，“nibbāṇamiti” → “nibbānamiti”。',
          'zh-Hant': '偈頌的巴利文已更正：「catūdhā」 → 「catudhā」，「nibbāṇamiti」 → 「nibbānamiti」。'
        },
        before: 'තත්ථ වුත්තාභිධම්මත්ථා - චතූධා පරමත්ථතො · චිත්තං චෙතසිකං රූපං - නිබ්බාණමිති සබ්බථා',
        after: 'තත්ථ වුත්තාභිධම්මත්ථා - චතුධා පරමත්ථතො · චිත්තං චෙතසිකං රූපං - නිබ්බානමිති සබ්බථා',
        link: 'paramattha/index.html'
      },
      {
        areas: ['paramattha'],
        where: ['සතර පරමාර්ථ'],
        what: {
          si: 'සිංහල අක්ෂර වින්‍යාසය නිවැරදි කළා: “සිතය කියනුයේ” → “සිත යයි කියනුයේ” (සිත් පිටුවේද), “ලොකොත්තර” → “ලෝකෝත්තර”, “නැමති” → “නැමැති” (රූප පිටුවේද).',
          en: 'Sinhala spellings were corrected on this page (and the same phrases on the citta and rūpa pages).',
          my: 'ဤစာမျက်နှာရှိ သီဟိုဠ် စာလုံးပေါင်းများကို ပြင်ဆင်ထားသည် (စိတ် နှင့် ရုပ် စာမျက်နှာများရှိ တူညီသော စကားစုများလည်း)။',
          zh: '已更正本页的僧伽罗语拼写（心与色页面中相同的语句亦一并更正）。',
          'zh-Hant': '已更正本頁的僧伽羅語拼寫（心與色頁面中相同的語句亦一併更正）。'
        },
        before: 'සිතය කියනුයේ ද එයට ය · ලොකොත්තර මාර්ගය වඩා · වර්ණ ධාතුව නැමති එක් රූපයක්',
        after: 'සිත යයි කියනුයේ ද එයට ය · ලෝකෝත්තර මාර්ගය වඩා · වර්ණ ධාතුව නැමැති එක් රූපයක්',
        link: 'paramattha/index.html'
      }
    ]
  },
  {
    id: '2026-12-08-14',
    date: '2026-12-08',
    title: {
      si: 'තික මාතිකා 15–16 — මිච්ඡත්ත ත්‍රිකයේ පාළිය සහ මග්ගාරම්මණ ත්‍රිකයේ මාර්ගාංග ගණන නිවැරදි කිරීම',
      en: 'Tika mātikā 15–16 — corrections to the Pāli of the micchatta triplet and the path-factor count in the maggārammaṇa triplet',
      my: 'တိကမာတိကာ ၁၅–၁၆ — မိစ္ဆတ္တ တိက ပါဠိ နှင့် မဂ္ဂါရမ္မဏ တိက မဂ္ဂင်အရေအတွက် ပြင်ဆင်ချက်',
      zh: '三法论母 15–16 — 邪性三法的巴利文及道所缘三法的道支数目订正',
      'zh-Hant': '三法論母 15–16 — 邪性三法的巴利文及道所緣三法的道支數目訂正'
    },
    items: [
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '15. මිච්ඡත්ත ත්‍රිකය', 'මිච්ඡත්තනියතා ධම්මා', 'නිරුක්ති'],
        what: {
          si: 'පාළි වචන නිවැරදි කළා: පතිබාහෙන්තෙනාපි / පතිබාහිතං / පතිබාහිතො → පටිබාහ… (පටිබාහති), සහ “ආදිවිපරිතප්පවත්තිතො” → “ආදි විපරීතප්පවත්තිතො” (අට්ඨසාලිනී අනුව).',
          en: 'Pāli words were corrected: patibāhentenāpi / patibāhitaṃ / patibāhito → paṭibāh… (paṭibāhati), and “ādiviparitappavattito” → “ādi viparītappavattito” (as in the Aṭṭhasālinī).',
          my: 'ပါဠိ စကားလုံးများ ပြင်ဆင်ထားသည်- ပတိဗာဟ… → ပဋိဗာဟ… (ပဋိဗာဟတိ)၊ “အာဒိဝိပရိတပ္ပဝတ္တိတော” → “အာဒိ ဝိပရီတပ္ပဝတ္တိတော” (အဋ္ဌသာလိနီ အတိုင်း)။',
          zh: '已更正巴利词：patibāh… → paṭibāh…（paṭibāhati），以及“ādiviparitappavattito” → “ādi viparītappavattito”（依《殊胜义论》）。',
          'zh-Hant': '已更正巴利詞：patibāh… → paṭibāh…（paṭibāhati），以及「ādiviparitappavattito」 → 「ādi viparītappavattito」（依《殊勝義論》）。'
        },
        before: 'පතිබාහෙන්තෙනාපි … ආදිවිපරිතප්පවත්තිතො',
        after: 'පටිබාහෙන්තෙනාපි … ආදි විපරීතප්පවත්තිතො',
        link: 'matika/tika-matika.html?t=14&p=0&open=nirukthi'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '16. මග්ගාරම්මණ ත්‍රිකය', 'මග්ගහෙතුකා / මග්ගාධිපතිනො ධම්මා', 'සත්‍ය'],
        what: {
          si: 'මාර්ග සත්‍යයේ මාර්ගාංග ගණන “8” → “(8 හෝ 7 බැගින්)” ලෙස නිවැරදි කළා (ප්‍රථමධ්‍යාන මාර්ගයේ 8, අනෙක් මාර්ගවල 7).',
          en: 'The number of path factors in the truth of the path was corrected from “8” to “(8 or 7 each)” — 8 in the first-jhāna path, 7 in the others.',
          my: 'မဂ္ဂသစ္စာရှိ မဂ္ဂင် အရေအတွက်ကို “၈” မှ “(၈ ပါး သို့မဟုတ် ၇ ပါးစီ)” ဟု ပြင်ဆင်ထားသည် — ပဌမဈာန်မဂ်၌ ၈ ပါး၊ အခြားမဂ်များ၌ ၇ ပါး။',
          zh: '道谛中的道支数目由“8”更正为“（各 8 或 7 个）”——初禅道为 8，其余道为 7。',
          'zh-Hant': '道諦中的道支數目由「8」更正為「（各 8 或 7 個）」——初禪道為 8，其餘道為 7。'
        },
        before: 'සතර මාර්ග චිත්තයේ මාර්ගාංග 8',
        after: 'සතර මාර්ග චිත්තයේ මාර්ගාංග (8 හෝ 7 බැගින්)',
        link: 'matika/tika-matika.html?t=15&p=1'
      }
    ]
  },
  {
    id: '2026-12-08-13',
    date: '2026-12-08',
    title: {
      si: 'තික මාතිකා — 13. පරිත්තාරම්මණ ත්‍රිකය: සත්‍ය සහ ධාතු අගයන්ට සිත් / චෛතසික ගණන් එක් කිරීම',
      en: 'Tika mātikā — 13. Parittārammaṇa triplet: citta and cetasika counts added to the truth and element values',
      my: 'တိကမာတိကာ — ၁၃။ ပရိတ္တာရမ္မဏ တိက: သစ္စာ နှင့် ဓာတ် တန်ဖိုးများတွင် စိတ် / စေတသိက် အရေအတွက် ထည့်ခြင်း',
      zh: '三法论母 — 13. 小所缘三法：在谛与界的数值中补上心与心所的数目',
      'zh-Hant': '三法論母 — 13. 小所緣三法：在諦與界的數值中補上心與心所的數目'
    },
    items: [
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '13. පරිත්තාරම්මණ ත්‍රිකය', 'පරිත්තාරම්මණා ධම්මා', 'සත්‍ය'],
        what: {
          si: 'දුක්ඛ සත්‍යයට ගණන් එක් කළා: ලෞකික පරිත්තාරම්මණ සිත් 56 + ලෝභය වර්ජිත චෛතසික 49.',
          en: 'Counts were added to the truth of suffering: the 56 mundane parittārammaṇa cittas + 49 cetasikas excluding lobha.',
          my: 'ဒုက္ခသစ္စာတွင် အရေအတွက် ထည့်ထားသည်- လောကီ ပရိတ္တာရမ္မဏစိတ် ၅၆ ပါး + လောဘမပါသော စေတသိက် ၄၉ ပါး။',
          zh: '苦谛中补上数目：56 个世间缘小所缘心＋除贪之外的 49 个心所。',
          'zh-Hant': '苦諦中補上數目：56 個世間緣小所緣心＋除貪之外的 49 個心所。'
        },
        before: 'ලෞකික පරිත්තාරම්මණ සිත් + ලෝභය වර්ජිත චෛතසික',
        after: 'ලෞකික පරිත්තාරම්මණ සිත් 56 + ලෝභය වර්ජිත චෛතසික 49',
        link: 'matika/tika-matika.html?t=12&p=0'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '13. පරිත්තාරම්මණ ත්‍රිකය', 'පරිත්තාරම්මණා ධම්මා', 'ධාතු'],
        what: {
          si: 'මනෝවිඤ්ඤාණ ධාතුවට සිත් ගණන එක් කළා: ඉතිරි පරිත්තාරම්මණ සිත් 43 (56 − ද්විපඤ්චවිඤ්ඤාණ 10 − මනෝධාතු 3).',
          en: 'The citta count was added to the mind-consciousness element: the remaining 43 parittārammaṇa cittas (56 − the 10 sense-consciousnesses − the 3 mind-element cittas).',
          my: 'မနောဝိညာဏဓာတ်တွင် စိတ်အရေအတွက် ထည့်ထားသည်- ကျန် ပရိတ္တာရမ္မဏစိတ် ၄၃ ပါး (၅၆ − ဒွိပဉ္စဝိညာဏ် ၁၀ − မနောဓာတ် ၃)။',
          zh: '意识界中补上心数：其余 43 个缘小所缘心（56 − 双五识 10 − 意界 3）。',
          'zh-Hant': '意識界中補上心數：其餘 43 個緣小所緣心（56 − 雙五識 10 − 意界 3）。'
        },
        before: 'ඉතිරි පරිත්තාරම්මණ සිත්',
        after: 'ඉතිරි පරිත්තාරම්මණ සිත් 43',
        link: 'matika/tika-matika.html?t=12&p=0'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '13. පරිත්තාරම්මණ ත්‍රිකය', 'මහග්ගතාරම්මණා ධම්මා', 'සත්‍ය'],
        what: {
          si: 'දුක්ඛ සත්‍යයට ගණන් එක් කළා: ලෞකික මහග්ගතාරම්මණ සිත් 37 + ලෝභය වර්ජිත චෛතසික 46.',
          en: 'Counts were added to the truth of suffering: the 37 mundane mahaggatārammaṇa cittas + 46 cetasikas excluding lobha.',
          my: 'ဒုက္ခသစ္စာတွင် အရေအတွက် ထည့်ထားသည်- လောကီ မဟဂ္ဂတာရမ္မဏစိတ် ၃၇ ပါး + လောဘမပါသော စေတသိက် ၄၆ ပါး။',
          zh: '苦谛中补上数目：37 个世间缘广大所缘心＋除贪之外的 46 个心所。',
          'zh-Hant': '苦諦中補上數目：37 個世間緣廣大所緣心＋除貪之外的 46 個心所。'
        },
        before: 'ලෞකික මහග්ගතාරම්මණ සිත් + ලෝභය වර්ජිත චෛතසික',
        after: 'ලෞකික මහග්ගතාරම්මණ සිත් 37 + ලෝභය වර්ජිත චෛතසික 46',
        link: 'matika/tika-matika.html?t=12&p=1'
      }
    ]
  },
  {
    id: '2026-12-08-12',
    date: '2026-12-08',
    title: {
      si: 'තික මාතිකා — 10. ආචයගාමී ත්‍රිකය: “ආචය” නිරුක්තියේ පාළිය නිවැරදි කිරීම',
      en: 'Tika mātikā — 10. Ācayagāmi triplet: correction to the Pāli of the “ācaya” etymology',
      my: 'တိကမာတိကာ — ၁၀။ အာစယဂါမိ တိက: “အာစယ” နိရုတ္တိ ပါဠိ ပြင်ဆင်ချက်',
      zh: '三法论母 — 10. 积集三法：“积集”词源巴利文的订正',
      'zh-Hant': '三法論母 — 10. 積集三法：「積集」詞源巴利文的訂正'
    },
    items: [
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '10. ආචයගාමී ත්‍රිකය', 'ආචයගාමිනො ධම්මා', 'නිරුක්ති'],
        what: {
          si: '“ආචය” පදයේ නිරුක්තියේ පාළිය “ආචයතීති” → “ආචීයතීති” ලෙස නිවැරදි කළා (කර්ම ක්ලේශයන් විසින් රැස් කරනු ලබන බැවින් — ආ + √චි, කර්මකාරක “චීයති”). අට්ඨසාලිනී මූලාශ්‍ර පාඨයේද “ආචියතීති” → “ආචීයතීති” ලෙස නිවැරදි කළා.',
          en: 'The Pāli in the etymology of “ācaya” was corrected from “ācayatīti” to “ācīyatīti” (because it is accumulated by kamma and defilements — ā + √ci, passive “cīyati”). In the Aṭṭhasālinī source text “āciyatīti” was likewise corrected to “ācīyatīti”.',
          my: '“အာစယ” ၏ နိရုတ္တိ ပါဠိကို “အာစယတီတိ” မှ “အာစီယတီတိ” ဟု ပြင်ဆင်ထားသည် (ကံ နှင့် ကိလေသာတို့က စုဆောင်းအပ်သောကြောင့် — အာ + √စိ၊ ကမ္မဝါစက “စီယတိ”)။ အဋ္ဌသာလိနီ မူရင်းပါဠိ၌လည်း “အာစိယတီတိ” ကို “အာစီယတီတိ” ဟု ပြင်ဆင်ထားသည်။',
          zh: '“积集”（ācaya）词源中的巴利文由“ācayatīti”更正为“ācīyatīti”（因为由业与烦恼所积集——ā + √ci，被动态“cīyati”）。《殊胜义论》原文中的“āciyatīti”亦更正为“ācīyatīti”。',
          'zh-Hant': '「積集」（ācaya）詞源中的巴利文由「ācayatīti」更正為「ācīyatīti」（因為由業與煩惱所積集——ā + √ci，被動態「cīyati」）。《殊勝義論》原文中的「āciyatīti」亦更正為「ācīyatīti」。'
        },
        before: 'ආචයතීති = ආචයො',
        after: 'ආචීයතීති = ආචයො',
        link: 'matika/tika-matika.html?t=9&p=0&open=nirukthi'
      }
    ]
  },
  {
    id: '2026-12-08-11',
    date: '2026-12-08',
    title: {
      si: 'තික මාතිකා 09–11 — අසෙක්ඛ පදයේ අර්හත් ඵලය පිළිබඳ විග්‍රහය සහ අක්ෂර වින්‍යාසය නිවැරදි කිරීම',
      en: 'Tika mātikā 09–11 — correction to the explanation of arahant fruition under “asekkhā”, and spelling',
      my: 'တိကမာတိကာ ၀၉–၁၁ — “အသေက္ခာ” ပုဒ်ရှိ အရဟတ္တဖိုလ် ရှင်းလင်းချက် နှင့် စာလုံးပေါင်း ပြင်ဆင်ချက်',
      zh: '三法论母 09–11 — “无学”中阿罗汉果之解释及拼写的订正',
      'zh-Hant': '三法論母 09–11 — 「無學」中阿羅漢果之解釋及拼寫的訂正'
    },
    items: [
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '11. සෙක්ඛ ත්‍රිකය', 'අසෙක්ඛා ධම්මා', 'නිරුක්ති'],
        what: {
          si: 'ඵල සිත විපාකයක් මිස විපාක දෙන ධර්මයක් නොවන බැවින්, අර්හත් ඵලය “විපාක ගෙන දෙන්නා වූ” යන්න “අර්හත් මාර්ගයේ විපාකය වූ (විපාක නොදෙන)” ලෙස නිවැරදි කළා.',
          en: 'A fruition citta is a result, not something that gives results; so the description of arahant fruition as “giving result” was corrected to “the result of the arahant path, which does not itself give results”.',
          my: 'ဖိုလ်စိတ်သည် ဝိပါက်ဖြစ်ပြီး အကျိုးပေးသော ဓမ္မ မဟုတ်သောကြောင့် အရဟတ္တဖိုလ်ကို “အကျိုးပေးသော” ဟု ဆိုထားသည်ကို “အရဟတ္တမဂ်၏ အကျိုးဖြစ်သော (ကိုယ်တိုင် အကျိုးမပေးသော)” ဟု ပြင်ဆင်ထားသည်။',
          zh: '果心是果报，而非给予果报之法；因此将阿罗汉果“给予果报”的描述更正为“阿罗汉道之果报、本身不再给予果报”。',
          'zh-Hant': '果心是果報，而非給予果報之法；因此將阿羅漢果「給予果報」的描述更正為「阿羅漢道之果報、本身不再給予果報」。'
        },
        before: 'අර්හත් ඵලය විපාක ගෙන දෙන්නා වූ විපාක ධර්මයක් වීම',
        after: 'අර්හත් ඵලය අර්හත් මාර්ගයේ විපාකය වූ (විපාක නොදෙන) විපාක ධර්මයක් වීම',
        link: 'matika/tika-matika.html?t=10&p=1&open=nirukthi'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '08–11 ත්‍රික'],
        what: {
          si: 'අක්ෂර වින්‍යාසය නිවැරදි කළා: විප්පයුක්ත → විප්පයුත්ත (පාළි), සැළකූ → සැලකූ, ධ්‍යානංග → ධ්‍යානාංග. (මෙම අක්ෂර නිවැරදි කිරීම් ඇප් එකේ අනෙක් පිටුවලද යෙදුණා.)',
          en: 'Spellings were corrected: vippayutta (Pāli), “considered”, jhāna factors (dhyānāṅga). (These spelling fixes were applied across the other pages of the app as well.)',
          my: 'စာလုံးပေါင်းများ (ဝိပ္ပယုတ္တ (ပါဠိ)၊ “ဆင်ခြင်သော”၊ ဈာန်အင်္ဂါ) ကို ပြင်ဆင်ထားသည်။ (ဤပြင်ဆင်ချက်များကို အက်ပ်၏ အခြားစာမျက်နှာများတွင်လည်း ပြုလုပ်ထားသည်။)',
          zh: '已更正拼写：vippayutta（巴利）、“考虑”、禅支。（这些拼写订正也同样应用于应用的其他页面。）',
          'zh-Hant': '已更正拼寫：vippayutta（巴利）、「考慮」、禪支。（這些拼寫訂正也同樣應用於應用的其他頁面。）'
        },
        before: 'විප්පයුක්ත, සැළකූ, ධ්‍යානංග',
        after: 'විප්පයුත්ත, සැලකූ, ධ්‍යානාංග',
        link: 'matika/tika-matika.html?t=7&p=0'
      }
    ]
  },
  {
    id: '2026-12-08-10',
    date: '2026-12-08',
    title: {
      si: 'තික මාතිකා 06–08 — විතර්ක සහ ප්‍රීති ත්‍රිකවල කුඩා දෝෂ සහ අක්ෂර වින්‍යාසය නිවැරදි කිරීම',
      en: 'Tika mātikā 06–08 — minor corrections in the vitakka and pīti triplets, and spelling',
      my: 'တိကမာတိကာ ၀၆–၀၈ — ဝိတက်တိက နှင့် ပီတိတိက ရှိ အမှားငယ်များ နှင့် စာလုံးပေါင်း ပြင်ဆင်ချက်',
      zh: '三法论母 06–08 — 寻三法与喜三法中的小错误及拼写订正',
      'zh-Hant': '三法論母 06–08 — 尋三法與喜三法中的小錯誤及拼寫訂正'
    },
    items: [
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '06. විතර්ක ත්‍රිකය', 'අවිතක්කවිචාරමත්තා ධම්මා'],
        what: {
          si: 'වාක්‍යය නිවැරදි කළා: “සවිතර්ක සවිචාර සිත් 55 හි යෙදෙන විතර්ක”.',
          en: 'The phrase was corrected to “the vitakka occurring in the 55 cittas with vitakka and vicāra”.',
          my: '“သဝိတက် သဝိစာရ စိတ် ၅၅ ပါး၌ ဖြစ်သော ဝိတက်” ဟု ဝါကျကို ပြင်ဆင်ထားသည်။',
          zh: '语句更正为“在 55 个有寻有伺心中生起的寻”。',
          'zh-Hant': '語句更正為「在 55 個有尋有伺心中生起的尋」。'
        },
        before: 'සවිතර්ක සවිචාර සිත් 55 යෙදෙන විතර්ක',
        after: 'සවිතර්ක සවිචාර සිත් 55 හි යෙදෙන විතර්ක',
        link: 'matika/tika-matika.html?t=5&p=1&open=nirukthi'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '07. ප්‍රීති ත්‍රිකය', 'උපෙක්ඛාසහගතා ධම්මා', 'සංග්‍රහ'],
        what: {
          si: 'සත්‍ය සංග්‍රහයේ සත්‍යයෙන් මිදුණු චිත්තෝත්පාද ගණන් එක් කළා: ඉතිරි මාර්ග චිත්තෝත්පාද 26 + උපේක්ෂා සහගත ඵල චිත්තෝත්පාද 33.',
          en: 'The counts of the citta-arisings outside the Truths were added: the remaining 26 path citta-arisings + the 33 equanimity-accompanied fruition citta-arisings.',
          my: 'သစ္စာမှ လွတ်သော စိတ္တုပ္ပါဒ် အရေအတွက်များ ထည့်ထားသည်- ကျန်မဂ်စိတ္တုပ္ပါဒ် ၂၆ + ဥပေက္ခာသဟဂုတ် ဖိုလ်စိတ္တုပ္ပါဒ် ၃၃။',
          zh: '补上谛外心心所聚的数目：其余 26 个道心心所聚＋33 个与舍俱的果心心所聚。',
          'zh-Hant': '補上諦外心心所聚的數目：其餘 26 個道心心所聚＋33 個與舍俱的果心心所聚。'
        },
        before: 'ඉතිරි මාර්ග චිත්තෝත්පාද + උපේක්ෂා සහගත ඵල චිත්තෝත්පාද',
        after: 'ඉතිරි මාර්ග චිත්තෝත්පාද 26 + උපේක්ෂා සහගත ඵල චිත්තෝත්පාද 33',
        link: 'matika/tika-matika.html?t=6&p=2&open=sangraha'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '07. ප්‍රීති ත්‍රිකය', 'උපෙක්ඛාසහගතා ධම්මා', 'විශේෂ සටහන්'],
        what: {
          si: '“නිප්‍රීතික සුඛ, සප්‍රීතික සුඛ” යනු සුඛ වර්ග දෙකක් බැවින් “ප්‍රීති වර්ග දෙක” → “සුඛ වර්ග දෙක” ලෙස නිවැරදි කළා. සුඛ සහගත කායවිඤ්ඤාණ සිත එකක් පමණක් බැවින් “සිත්වල” → “සිතෙහි” ලෙස නිවැරදි කළා.',
          en: '“Sukha without pīti” and “sukha with pīti” are two kinds of sukha, so “two kinds of pīti” was corrected to “two kinds of sukha”. As there is only one pleasure-accompanied body-consciousness citta, the plural was corrected to the singular.',
          my: '“နိပ္ပီတိက သုခ၊ သပ္ပီတိက သုခ” သည် သုခ အမျိုးအစား ၂ မျိုး ဖြစ်သောကြောင့် “ပီတိ ၂ မျိုး” ကို “သုခ ၂ မျိုး” ဟု ပြင်ဆင်ထားသည်။ သုခသဟဂုတ် ကာယဝိညာဏစိတ်သည် ၁ ခုသာ ဖြစ်သောကြောင့် အများကိန်းကို အနည်းကိန်း ဖြစ်အောင် ပြင်ထားသည်။',
          zh: '“无喜之乐、有喜之乐”是两种乐，故“两种喜”更正为“两种乐”。与乐俱的身识心只有一个，故复数更正为单数。',
          'zh-Hant': '「無喜之樂、有喜之樂」是兩種樂，故「兩種喜」更正為「兩種樂」。與樂俱的身識心只有一個，故複數更正為單數。'
        },
        before: 'සප්‍රීතික සුඛ යන ප්‍රීති වර්ග දෙකෙහි … සුඛ සහගත කායවිඤ්ඤාණ සිත්වල ඇති සුඛය',
        after: 'සප්‍රීතික සුඛ යන සුඛ වර්ග දෙකෙහි … සුඛ සහගත කායවිඤ්ඤාණ සිතෙහි ඇති සුඛය',
        link: 'matika/tika-matika.html?t=6&p=2&open=vishesha'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '07. ප්‍රීති ත්‍රිකය', 'උපෙක්ඛාසහගතා ධම්මා', 'මුක්ත'],
        what: {
          si: 'මුක්ත කොටසේ අක්ෂර වින්‍යාසය නිවැරදි කළා.',
          en: 'The spelling in the “mukta” (excluded) section was corrected.',
          my: 'မုတ္တ အပိုင်းရှိ စာလုံးပေါင်းကို ပြင်ဆင်ထားသည်။',
          zh: '已更正“除外”部分的拼写。',
          'zh-Hant': '已更正「除外」部分的拼寫。'
        },
        before: 'සුඛවෙදනා 12, උපෙක්ඛා වෙදනා 55',
        after: 'සුඛ වේදනා 12, උපේක්ෂා වේදනා 55',
        link: 'matika/tika-matika.html?t=6&p=2'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '06–08 ත්‍රික'],
        what: {
          si: 'අක්ෂර වින්‍යාසය නිවැරදි කළා: සැළකිය → සැලකිය, සූක්ෂම → සූක්ෂ්ම. (මෙම අක්ෂර නිවැරදි කිරීම් ඇප් එකේ අනෙක් පිටුවලද යෙදුණා.)',
          en: 'Two Sinhala spellings were corrected (“to be considered” and “subtle”). (These spelling fixes were applied across the other pages of the app as well.)',
          my: 'သီဟိုဠ် စာလုံးပေါင်း ၂ ခု (“ဆင်ခြင်ရမည်” နှင့် “သုခုမ”) ကို ပြင်ဆင်ထားသည်။ (ဤပြင်ဆင်ချက်များကို အက်ပ်၏ အခြားစာမျက်နှာများတွင်လည်း ပြုလုပ်ထားသည်။)',
          zh: '已更正两个僧伽罗语拼写（“应当考虑”与“微细”）。（这些拼写订正也同样应用于应用的其他页面。）',
          'zh-Hant': '已更正兩個僧伽羅語拼寫（「應當考慮」與「微細」）。（這些拼寫訂正也同樣應用於應用的其他頁面。）'
        },
        before: 'සැළකිය, සූක්ෂම',
        after: 'සැලකිය, සූක්ෂ්ම',
        link: 'matika/tika-matika.html?t=7&p=0'
      }
    ]
  },
  {
    id: '2026-12-08-9',
    date: '2026-12-08',
    title: {
      si: 'තික මාතිකා 01–05 — මාර්ගාංග ගණන, චෛතසික ගණන, විශේෂ සටහන් සහ අක්ෂර වින්‍යාසය නිවැරදි කිරීම',
      en: 'Tika mātikā 01–05 — corrections to path-factor and cetasika counts, special notes and spelling',
      my: 'တိကမာတိကာ ၀၁–၀၅ — မဂ္ဂင် နှင့် စေတသိက် အရေအတွက်၊ အထူးမှတ်စု နှင့် စာလုံးပေါင်း ပြင်ဆင်ချက်',
      zh: '三法论母 01–05 — 道支与心所数目、特别注释及拼写的订正',
      'zh-Hant': '三法論母 01–05 — 道支與心所數目、特別註釋及拼寫的訂正'
    },
    items: [
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '01–05 ත්‍රික', 'සත්‍ය'],
        what: {
          si: 'මාර්ග සත්‍යයේ මාර්ගාංග ගණන “8” → “(8 හෝ 7 බැගින්)” ලෙස නිවැරදි කළා (ප්‍රථමධ්‍යාන මාර්ගයේ 8, අනෙක් මාර්ගවල 7). 02 සුඛ පදයේ “සුඛ සහගත මාර්ග සිත් 16 හි” ලෙස සිත් ගණනද එක් කළා.',
          en: 'The number of path factors in the truth of the path was corrected from “8” to “(8 or 7 each)” — 8 in the first-jhāna path, 7 in the others. In 02 (sukha) the citta count was added: “the 16 pleasure-accompanied path cittas”.',
          my: 'မဂ္ဂသစ္စာရှိ မဂ္ဂင် အရေအတွက်ကို “၈” မှ “(၈ ပါး သို့မဟုတ် ၇ ပါးစီ)” ဟု ပြင်ဆင်ထားသည် — ပဌမဈာန်မဂ်၌ ၈ ပါး၊ အခြားမဂ်များ၌ ၇ ပါး။ ၀၂ (သုခ) ၌ “သုခသဟဂုတ် မဂ်စိတ် ၁၆ ပါး” ဟု စိတ်အရေအတွက်ကိုလည်း ထည့်ထားသည်။',
          zh: '道谛中的道支数目由“8”更正为“（各 8 或 7 个）”——初禅道为 8，其余道为 7。02（乐）中补上心数：“16 个与乐俱的道心”。',
          'zh-Hant': '道諦中的道支數目由「8」更正為「（各 8 或 7 個）」——初禪道為 8，其餘道為 7。02（樂）中補上心數：「16 個與樂俱的道心」。'
        },
        before: 'ලෝකෝත්තර කුසල් සිත් 4 හි මාර්ගාංග 8',
        after: 'ලෝකෝත්තර කුසල් සිත් 4 හි මාර්ගාංග (8 හෝ 7 බැගින්)',
        link: 'matika/tika-matika.html?t=0&p=0'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '02. වේදනා ත්‍රිකය', 'අදුක්ඛමසුඛාය වෙදනාය සම්පයුත්තා ධම්මා', 'සත්‍ය'],
        what: {
          si: 'උපේක්ෂා සහගත මාර්ග සිත් ගණන (4) පැහැදිලිව දැක්වූවා.',
          en: 'The number of equanimity-accompanied path cittas (4) is now stated explicitly.',
          my: 'ဥပေက္ခာသဟဂုတ် မဂ်စိတ် အရေအတွက် (၄ ပါး) ကို ရှင်းလင်းစွာ ဖော်ပြထားသည်။',
          zh: '已明确写出与舍俱的道心数目（4 个）。',
          'zh-Hant': '已明確寫出與舍俱的道心數目（4 個）。'
        },
        before: 'උපේක්ෂා සහගත මාර්ග චිත්තයන්හි මාර්ගාංග 7',
        after: 'උපේක්ෂා සහගත මාර්ග සිත් 4 හි මාර්ගාංග 7',
        link: 'matika/tika-matika.html?t=1&p=2'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '02. වේදනා ත්‍රිකය', 'අදුක්ඛමසුඛාය වෙදනාය සම්පයුත්තා ධම්මා', 'විශේෂ සටහන්'],
        what: {
          si: '“සෝවාන් මාර්ගාංග සත්දෙන” සටහනේ හැර දැක්වෙන චෛතසික අතරට විචාරය එක් කළා (වේදනා, විතර්ක, විචාර සහ ප්‍රීති හැර චෛතසික 32).',
          en: 'In the note on “the seven stream-entry path factors”, vicāra was added to the excluded cetasikas (32 cetasikas, excluding feeling, vitakka, vicāra and pīti).',
          my: '“သောတာပတ္တိ မဂ္ဂင် ၇ ပါး” မှတ်စုတွင် ချန်လှပ်သော စေတသိက်များထဲသို့ ဝိစာရကို ထည့်ထားသည် (ဝေဒနာ၊ ဝိတက်၊ ဝိစာရ၊ ပီတိ မပါသော စေတသိက် ၃၂ ပါး)။',
          zh: '在“须陀洹的七个道支”注释中，被排除的心所里补上了伺（除受、寻、伺与喜之外的 32 个心所）。',
          'zh-Hant': '在「須陀洹的七個道支」註釋中，被排除的心所裡補上了伺（除受、尋、伺與喜之外的 32 個心所）。'
        },
        before: 'වේදනා, විතර්ක සහ ප්‍රීති හැර චෛතසික 32ක් යෙදේ.',
        after: 'වේදනා, විතර්ක, විචාර සහ ප්‍රීති හැර චෛතසික 32ක් යෙදේ.',
        link: 'matika/tika-matika.html?t=1&p=2&open=vishesha'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '01. කුසල ත්‍රිකය', 'කුසලා ධම්මා', 'නිරුක්ති'],
        what: {
          si: 'සුඛ විපාකයට අදාළ තත් සම්ප්‍රයුක්ත චෛතසික ගණන 36 → 38 ලෙස නිවැරදි කළා (අප්පමඤ්ඤා 2 සහ විරති 3 ද ඇතුළත්).',
          en: 'The number of associated cetasikas for the pleasant result was corrected from 36 to 38 (including the 2 illimitables and the 3 abstinences).',
          my: 'သုခဝိပါက်နှင့် ဆိုင်သော ယှဉ်သော စေတသိက် အရေအတွက်ကို ၃၆ မှ ၃၈ ဟု ပြင်ဆင်ထားသည် (အပ္ပမညာ ၂ ပါး နှင့် ဝိရတီ ၃ ပါး ပါဝင်)။',
          zh: '与乐果报相关的相应心所数目由 36 更正为 38（包括 2 个无量与 3 个离）。',
          'zh-Hant': '與樂果報相關的相應心所數目由 36 更正為 38（包括 2 個無量與 3 個離）。'
        },
        before: 'තත් සම්ප්‍රයුක්ත චෛතසික 36ක් ද යන නාම විපාක',
        after: 'තත් සම්ප්‍රයුක්ත චෛතසික 38ක් ද යන නාම විපාක',
        link: 'matika/tika-matika.html?t=0&p=0&open=nirukthi'
      },
      {
        type: 'add',
        areas: ['tika'],
        where: ['තික මාතිකා', '01. කුසල ත්‍රිකය', 'අබ්‍යාකතා ධම්මා', 'විශේෂ සටහන්'],
        what: {
          si: '“තත් සම්ප්‍රයුක්ත අටතිස් චෛතසිකය” සටහනට, දුක්ඛ සත්‍යය දැක්වෙන තැන “පන්තිස් චෛතසිකය” (35) යැයි කිව යුතු හේතුව එක් කළා.',
          en: 'The note on “the 38 associated cetasikas” now explains why, where the truth of suffering is shown, it should be “the 35 associated cetasikas”.',
          my: '“ယှဉ်သော စေတသိက် ၃၈ ပါး” မှတ်စုတွင် ဒုက္ခသစ္စာ ပြသောနေရာ၌ “စေတသိက် ၃၅ ပါး” ဟု ဆိုရသည့် အကြောင်းကို ထည့်ထားသည်။',
          zh: '在“相应的 38 个心所”注释中，补充说明在显示苦谛之处应说“35 个心所”的理由。',
          'zh-Hant': '在「相應的 38 個心所」註釋中，補充說明在顯示苦諦之處應說「35 個心所」的理由。'
        },
        after: 'නමුත් ලෞකික විපාක සිත් 32, ක්‍රියා සිත් 20 යන දුක්ඛ සත්‍යය දැක්වෙන ස්ථානයේ ඵල සිත් ඇතුළත් නොවන බැවින් විරති චෛතසික ත්‍රය නො යෙදේ. එම නිසා එහි "තත් සම්ප්‍රයුක්ත පන්තිස් චෛතසිකය" යැයි කිව යුතු වේ.',
        link: 'matika/tika-matika.html?t=0&p=2&open=vishesha'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '01–05 ත්‍රික'],
        what: {
          si: 'අක්ෂර වින්‍යාසය නිවැරදි කළා: ඥාණ සම්පයුත්ත / විප්පයුත්ත → ඤාණ සම්පයුත්ත / විප්පයුත්ත, තෙජෝ → තේජෝ, සම්පට්ච්ඡන → සම්පටිච්ඡන, අර්ථ දැක්වා → අර්ථ දක්වා, උපේක්ඛා වේදනා → උපේක්ෂා වේදනා. (මෙම අක්ෂර නිවැරදි කිරීම් ඇප් එකේ අනෙක් පිටුවලද යෙදුණා.)',
          en: 'Spellings were corrected: ñāṇa-sampayutta / vippayutta, tejo, sampaṭicchana, “defined”, upekkhā vedanā. (These spelling fixes were applied across the other pages of the app as well.)',
          my: 'စာလုံးပေါင်းများ (ဉာဏသမ္ပယုတ်/ဝိပ္ပယုတ်၊ တေဇော၊ သမ္ပဋိစ္ဆန၊ ဥပေက္ခာဝေဒနာ စသည်) ကို ပြင်ဆင်ထားသည်။ (ဤပြင်ဆင်ချက်များကို အက်ပ်၏ အခြားစာမျက်နှာများတွင်လည်း ပြုလုပ်ထားသည်။)',
          zh: '已更正拼写：智相应／智不相应、火、领受、舍受等。（这些拼写订正也同样应用于应用的其他页面。）',
          'zh-Hant': '已更正拼寫：智相應／智不相應、火、領受、捨受等。（這些拼寫訂正也同樣應用於應用的其他頁面。）'
        },
        before: 'ඥාණ සම්පයුත්ත, තෙජෝ, සම්පට්ච්ඡන',
        after: 'ඤාණ සම්පයුත්ත, තේජෝ, සම්පටිච්ඡන',
        link: 'matika/tika-matika.html?t=0&p=2'
      }
    ]
  },
  {
    id: '2026-12-08-8',
    date: '2026-12-08',
    title: {
      si: 'සබ්බත්ථික මාතිකා — නාමය, සප්පදේස දුක, මාර්ගාඞ්ග වාක්‍යය, ත්‍රික නාම සහ අක්ෂර වින්‍යාසය නිවැරදි කිරීම',
      en: 'Sabbatthika mātikā — corrections to the name, the sappadesa duka, the path-factor sentence, triplet names and spelling',
      my: 'သဗ္ဗတ္ထိက မာတိကာ — အမည်၊ သပ္ပဒေသ ဒုက၊ မဂ္ဂင် ဝါကျ၊ တိက အမည်များ နှင့် စာလုံးပေါင်း ပြင်ဆင်ချက်',
      zh: '总摄论母 — 名称、有余双法、道支句、三法名称及拼写的订正',
      'zh-Hant': '總攝論母 — 名稱、有餘雙法、道支句、三法名稱及拼寫的訂正'
    },
    items: [
      {
        areas: ['sabbattika'],
        where: ['සබ්බත්ථික මාතිකා'],
        what: {
          si: 'මාතිකාවේ නාමය “සබ්බත්තික” → “සබ්බත්ථික” ලෙස මුළු ඇප් එකේම නිවැරදි කළා.',
          en: 'The name of the mātikā was corrected from “Sabbattika” to “Sabbatthika” throughout the app.',
          my: 'မာတိကာ၏ အမည်ကို “သဗ္ဗတ္တိက” မှ “သဗ္ဗတ္ထိက” ဟု အက်ပ်တစ်ခုလုံးတွင် ပြင်ဆင်ထားသည်။',
          zh: '论母名称已在整个应用中由“Sabbattika”更正为“Sabbatthika”。',
          'zh-Hant': '論母名稱已在整個應用中由「Sabbattika」更正為「Sabbatthika」。'
        },
        before: 'සබ්බත්තික මාතිකා',
        after: 'සබ්බත්ථික මාතිකා',
        link: 'matika/sabbattika.html'
      },
      {
        areas: ['sabbattika'],
        where: ['සබ්බත්ථික මාතිකා', 'සප්පදේස දුක'],
        what: {
          si: 'මහන්තර ගොච්ඡකයේ දුකයක නාමය “චිත්තසම්පයුත්ත, චිත්තවිසංසට්ඨ” → “චිත්තසම්පයුත්ත, චිත්තසංසට්ඨ” ලෙස නිවැරදි කළා.',
          en: 'The name of the Mahantara duka was corrected from “cittasampayutta, cittavisaṃsaṭṭha” to “cittasampayutta, cittasaṃsaṭṭha”.',
          my: 'မဟန္တရ ဒုက၏ အမည်ကို “စိတ္တသမ္ပယုတ္တ၊ စိတ္တဝိသံသဋ္ဌ” မှ “စိတ္တသမ္ပယုတ္တ၊ စိတ္တသံသဋ္ဌ” ဟု ပြင်ဆင်ထားသည်။',
          zh: '大间隔双法的名称由“心相应、心不相应”更正为“心相应、心相杂”。',
          'zh-Hant': '大間隔雙法的名稱由「心相應、心不相應」更正為「心相應、心相雜」。'
        },
        before: "'චිත්තසම්පයුත්ත, චිත්තවිසංසට්ඨ' දුක",
        after: "'චිත්තසම්පයුත්ත, චිත්තසංසට්ඨ' දුක",
        link: 'matika/sabbattika.html'
      },
      {
        areas: ['sabbattika'],
        where: ['සබ්බත්ථික මාතිකා', 'මාර්ග සත්‍යය'],
        what: {
          si: 'මාර්ගාඞ්ග පිළිබඳ වාක්‍යය පැහැදිලි වන සේ නැවත සකස් කළා: සම්මාසඞ්කප්පය (විතර්කය) හැර අඞ්ග 07 බැගින් සතර වරක් යෙදේ.',
          en: 'The sentence on the path factors was rephrased for clarity: excluding sammāsaṅkappa (vitakka), 7 factors each occur four times.',
          my: 'မဂ္ဂင်ဆိုင်ရာ ဝါကျကို ရှင်းလင်းစေရန် ပြန်လည်ရေးသားထားသည်။ သမ္မာသင်္ကပ္ပ (ဝိတက်) မှလွဲ၍ အင်္ဂါ ၇ ပါးစီ လေးကြိမ် ယှဉ်သည်။',
          zh: '关于道支的句子已重写以便清楚：除正思惟（寻）外，各 7 支出现四次。',
          'zh-Hant': '關於道支的句子已重寫以便清楚：除正思惟（尋）外，各 7 支出現四次。'
        },
        before: 'මාර්ග සතරෙහි අඞග 07 බැගින් සතර වරක් ද යෙදේ. (සම්මාසඞකප්පය = විතර්කය) හැර.',
        after: 'මාර්ග සතරෙහි සම්මාසඞ්කප්පය (විතර්කය) හැර අඞ්ග 07 බැගින් සතර වරක් ද යෙදේ.',
        link: 'matika/sabbattika.html'
      },
      {
        areas: ['sabbattika'],
        where: ['සබ්බත්ථික මාතිකා', 'තික / දුක වර්ගීකරණය'],
        what: {
          si: 'පාළි නාම නිවැරදි කළා: සෙඛත්තිකො → සෙක්ඛත්තිකො, මිච්ඡත්තිකො → මිච්ඡත්තත්තිකො, ආචයගාමීත්තිකො → ආචයගාමිත්තිකො, චුළන්තර → චුල්ලන්තර, සර්ව ලබ්ධික → සර්වලබ්ධනාම, සම්මාසංකල්ප → සම්මාසඞ්කප්ප.',
          en: 'Pāli names were corrected: Sekhattika → Sekkhattika, Micchattika → Micchattattika, Ācayagāmīttika → Ācayagāmittika, Cūḷantara → Cullantara, sabbalabdhika → sabbaladdhanāma, sammāsaṃkalpa → sammāsaṅkappa.',
          my: 'ပါဠိ အမည်များကို ပြင်ဆင်ထားသည်- သေခတ္တိက → သေက္ခတ္တိက၊ မိစ္ဆတ္တိက → မိစ္ဆတ္တတ္တိက၊ အာစယဂါမီတ္တိက → အာစယဂါမိတ္တိက၊ စူဠန္တရ → စုလ္လန္တရ၊ သဗ္ဗလဗ္ဓိက → သဗ္ဗလဒ္ဓနာမ၊ သမ္မာသင်္ကပ္ပ။',
          zh: '巴利名称已更正：Sekhattika → Sekkhattika、Micchattika → Micchattattika、Ācayagāmīttika → Ācayagāmittika、Cūḷantara → Cullantara、sabbalabdhika → sabbaladdhanāma、sammāsaṅkappa。',
          'zh-Hant': '巴利名稱已更正：Sekhattika → Sekkhattika、Micchattika → Micchattattika、Ācayagāmīttika → Ācayagāmittika、Cūḷantara → Cullantara、sabbalabdhika → sabbaladdhanāma、sammāsaṅkappa。'
        },
        before: 'සෙඛත්තිකො, මිච්ඡත්තිකො, ආචයගාමීත්තිකො, චුළන්තර, සර්ව ලබ්ධික',
        after: 'සෙක්ඛත්තිකො, මිච්ඡත්තත්තිකො, ආචයගාමිත්තිකො, චුල්ලන්තර, සර්වලබ්ධනාම',
        link: 'matika/sabbattika.html'
      },
      {
        areas: ['sabbattika'],
        where: ['සබ්බත්ථික මාතිකා'],
        what: {
          si: 'අක්ෂර වින්‍යාස දෝෂ නිවැරදි කළා: චෛතසීක → චෛතසික, අඞග → අඞ්ග, සද්ධ රූපය → සද්ද රූපය, සෝත විඤ්ඤාන → සෝත විඤ්ඤාණ, ඝාණ → ඝාන, කායාතනයෝ → කායායතනයෝ, රූපෝපාදාන / සංඥෝපාදාන / සංස්කාරෝපාදාන ස්කන්ධ, සංස්කාරස්කන්ධය, සංඥාවන්ගෙන්, හසුවන හසු නො වන, චෛතසිකයෝ, ආකාරයකින්, මිනිස් ලොව, අධ්‍යයන, ඇතුළත් / ඇතුළුව / කළ.',
          en: 'Spelling errors were corrected (cetasika, aṅga, sadda rūpa, sota-viññāṇa, ghāna, kāyāyatana, the upādāna-khandha names, saṅkhāra-khandha and several Sinhala words).',
          my: 'စာလုံးပေါင်း အမှားများ (စေတသိက၊ အင်္ဂ၊ သဒ္ဒရုပ်၊ သောတဝိညာဏ၊ ဃာန၊ ကာယာယတန၊ ဥပါဒါနက္ခန္ဓာ အမည်များ၊ သင်္ခါရက္ခန္ဓာ နှင့် သီဟိုဠ်စကားလုံး အချို့) ကို ပြင်ဆင်ထားသည်။',
          zh: '已更正拼写错误（心所、支、声色、耳识、鼻、身处、诸取蕴名称、行蕴及若干僧伽罗语词）。',
          'zh-Hant': '已更正拼寫錯誤（心所、支、聲色、耳識、鼻、身處、諸取蘊名稱、行蘊及若干僧伽羅語詞）。'
        },
        before: 'චෛතසීක, අඞග, සද්ධ රූපය, කායාතනයෝ, රූපේපාදානස්කන්ධය',
        after: 'චෛතසික, අඞ්ග, සද්ද රූපය, කායායතනයෝ, රූපෝපාදානස්කන්ධය',
        link: 'matika/sabbattika.html'
      }
    ]
  },
  {
    id: '2026-12-08-7',
    date: '2026-12-08',
    title: {
      si: 'දුක මාතිකා — 13. පිට්ඨි දුකය: පාළි ආකෘතිය, අක්ෂර වින්‍යාසය, ගණන්, ධම්මායතනය සහ සත්‍ය නිවැරදි කිරීම',
      en: 'Duka mātikā — 13. Piṭṭhi duka: corrections to the Pāli form, spelling, counts, dhammāyatana and the truths',
      my: 'ဒုကမာတိကာ — ၁၃။ ပိဋ္ဌိဒုက: ပါဠိပုံစံ၊ စာလုံးပေါင်း၊ အရေအတွက်၊ ဓမ္မာယတန နှင့် သစ္စာ ပြင်ဆင်ချက်',
      zh: '双法论母 — 13. 背后双法：巴利形式、拼写、数目、法处及诸谛的订正',
      'zh-Hant': '雙法論母 — 13. 背後雙法：巴利形式、拼寫、數目、法處及諸諦的訂正'
    },
    items: [
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '13. පිට්ඨි දුකය'],
        what: {
          si: 'දුක 18 හි පාළිය “(ක) … (ඛ) …” ආකෘතියට සකසා, සියලු දුක නිප්පදේශ බව සඳහන් කළා. අක්ෂර වින්‍යාසය නිවැරදි කළා: දස්සනෙන, පහාතබ්බහෙතුකා, උපෙක්ඛාසහගතා, සුඛසහගතා, පීතිසහගතා, විප්පයුත්ත.',
          en: 'The Pāli of the 18 dukas now follows the “(a) … (b) …” form, and every duka is noted as nippadesa. Spellings were corrected: dassanena, pahātabbahetukā, upekkhāsahagatā, sukhasahagatā, pītisahagatā, vippayutta.',
          my: 'ဒုက ၁၈ ပါး၏ ပါဠိကို “(က) … (ခ) …” ပုံစံဖြင့် ပြင်ဆင်ပြီး ဒုကအားလုံး နိပ္ပဒေသ ဖြစ်ကြောင်း ဖော်ပြထားသည်။ စာလုံးပေါင်းများ (ဒဿနေန၊ ပဟာတဗ္ဗဟေတုကာ၊ ဥပေက္ခာသဟဂတာ၊ သုခသဟဂတာ၊ ပီတိသဟဂတာ၊ ဝိပ္ပယုတ္တ) ကို ပြင်ဆင်ထားသည်။',
          zh: '18 个双法的巴利文已改为“(a) … (b) …”形式，并注明所有双法均为无余（nippadesa）。拼写已更正：dassanena、pahātabbahetukā、upekkhāsahagatā、sukhasahagatā、pītisahagatā、vippayutta。',
          'zh-Hant': '18 個雙法的巴利文已改為「(a) … (b) …」形式，並註明所有雙法均為無餘（nippadesa）。拼寫已更正：dassanena、pahātabbahetukā、upekkhāsahagatā、sukhasahagatā、pītisahagatā、vippayutta。'
        },
        before: 'දස්සනේන පහාතබ්බා ධම්මා - න දස්සනේන පහාතබ්බා ධම්මාති',
        after: '(ක) දස්සනෙන පහාතබ්බා ධම්මා. (ඛ) න දස්සනෙන පහාතබ්බා ධම්මා.',
        link: 'matika/duka-matika.html?g=13&d=1&k=0'
      },
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '13. පිට්ඨි දුකය', 'දුක 1–4'],
        what: {
          si: 'දුක 1–4 හි චෛතසික, සංස්කාරස්කන්ධ සහ දුක්ඛ සත්‍ය ගණන් නිවැරදි කළා. 2.1 සහ 4.1 හි අකුසල් සිත් 7 ලෙස ද, “සත්විසි” → “පස්විසි” ලෙස ද නිවැරදි කළා.',
          en: 'The cetasika, saṅkhāra-aggregate and dukkha-sacca counts in dukas 1–4 were corrected; 2.1 and 4.1 now give 7 unwholesome cittas, and “twenty-seven” was corrected to “twenty-five”.',
          my: 'ဒုက ၁–၄ ရှိ စေတသိက်၊ သင်္ခါရက္ခန္ဓာ နှင့် ဒုက္ခသစ္စာ အရေအတွက်များကို ပြင်ဆင်ထားသည်။ ၂.၁ နှင့် ၄.၁ ၌ အကုသိုလ်စိတ် ၇ ဟုလည်းကောင်း၊ “၂၇” ကို “၂၅” ဟုလည်းကောင်း ပြင်ဆင်ထားသည်။',
          zh: '第 1–4 双法中心所、行蕴及苦谛的数目已更正；2.1 与 4.1 改为 7 个不善心，“二十七”更正为“二十五”。',
          'zh-Hant': '第 1–4 雙法中心所、行蘊及苦諦的數目已更正；2.1 與 4.1 改為 7 個不善心，「二十七」更正為「二十五」。'
        },
        before: 'සත්විසි',
        after: 'පස්විසි',
        link: 'matika/duka-matika.html?g=13&d=2&k=0'
      },
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '13. පිට්ඨි දුකය', 'ආයතන / ධාතු'],
        what: {
          si: 'ධම්මායතනය / ධම්මධාතුව සුඛුම රූප 16 ලෙස ද, මනෝවිඤ්ඤාණ ධාතුව “මනෝ සිත් − 13” අනුව ද නිවැරදි කළා. 5.1 / 6.1 ධාතුවලට මනෝ ධාතුව එක් කර කායවිඤ්ඤාණ ධාතුව ඉවත් කළා. 9.2 ධාතු 18 ලෙස නිවැරදි කළා.',
          en: 'The dhammāyatana / dhammadhātu were corrected to 16 subtle rūpas, and the mind-consciousness element to “mind cittas − 13”. The mind element was added to, and the body-consciousness element removed from, the elements of 5.1 / 6.1. 9.2 now has 18 elements.',
          my: 'ဓမ္မာယတန / ဓမ္မဓာတ်ကို သုခုမရုပ် ၁၆ ဟုလည်းကောင်း၊ မနောဝိညာဏဓာတ်ကို “မနောစိတ် − ၁၃” အတိုင်းလည်းကောင်း ပြင်ဆင်ထားသည်။ ၅.၁ / ၆.၁ ၏ ဓာတ်များတွင် မနောဓာတ်ကို ထည့်ပြီး ကာယဝိညာဏဓာတ်ကို ဖယ်ရှားထားသည်။ ၉.၂ တွင် ဓာတ် ၁၈ ဟု ပြင်ဆင်ထားသည်။',
          zh: '法处／法界更正为 16 种细色，意识界按“意门心 − 13”更正。5.1／6.1 的界中补上意界并删除身识界。9.2 更正为 18 界。',
          'zh-Hant': '法處／法界更正為 16 種細色，意識界按「意門心 − 13」更正。5.1／6.1 的界中補上意界並刪除身識界。9.2 更正為 18 界。'
        },
        before: 'රූප 28',
        after: 'සුඛුම රූප 16',
        link: 'matika/duka-matika.html?g=13&d=5&k=0'
      },
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '13. පිට්ඨි දුකය', 'සත්‍ය වශයෙන්'],
        what: {
          si: '5.2, 6.2, 7.2, 8.2, 9.2, 10.2 හි විතර්ක / විචාර / පීති / සුඛ / උපේක්ෂා වේදනා “+ N” ලෙස දක්වා, දුක්ඛ සත්‍යය ලෞකික ධර්ම පමණක් ලෙස ද, මාර්ග සත්‍යය මාර්ගාංග ගණන් අනුව ද නිවැරදි කළා. 9.1, 10.1, 13.1 සංග්‍රහ විස්තර සහ 15.2 / 16.2 අවශේෂ සිත් 85 ලෙස නිවැරදි කළා.',
          en: 'In 5.2, 6.2, 7.2, 8.2, 9.2 and 10.2, vitakka / vicāra / pīti / pleasant and neutral feeling are now shown as “+ N”; dukkha-sacca now includes only mundane dhammas, and magga-sacca follows the counts of path factors. The saṅgaha details of 9.1, 10.1 and 13.1 were corrected, and 15.2 / 16.2 now give the remaining 85 cittas.',
          my: '၅.၂၊ ၆.၂၊ ၇.၂၊ ၈.၂၊ ၉.၂၊ ၁၀.၂ တို့၌ ဝိတက် / ဝိစာရ / ပီတိ / သုခ / ဥပေက္ခာဝေဒနာကို “+ N” ဟု ပြပြီး ဒုက္ခသစ္စာကို လောကီဓမ္မသာ၊ မဂ္ဂသစ္စာကို မဂ္ဂင်အရေအတွက်အတိုင်း ပြင်ဆင်ထားသည်။ ၉.၁၊ ၁၀.၁၊ ၁၃.၁ ၏ သင်္ဂဟအသေးစိတ်နှင့် ၁၅.၂ / ၁၆.၂ ၌ ကျန်စိတ် ၈၅ ဟု ပြင်ဆင်ထားသည်။',
          zh: '5.2、6.2、7.2、8.2、9.2、10.2 中的寻／伺／喜／乐受与舍受改以“+ N”表示；苦谛只包括世间法，道谛按道支数目更正。9.1、10.1、13.1 的摄要细节已更正，15.2／16.2 改为其余 85 心。',
          'zh-Hant': '5.2、6.2、7.2、8.2、9.2、10.2 中的尋／伺／喜／樂受與捨受改以「+ N」表示；苦諦只包括世間法，道諦按道支數目更正。9.1、10.1、13.1 的攝要細節已更正，15.2／16.2 改為其餘 85 心。'
        },
        link: 'matika/duka-matika.html?g=13&d=5&k=1'
      }
    ]
  },
  {
    id: '2026-12-08-6',
    date: '2026-12-08',
    title: {
      si: 'දුක මාතිකා — 12. කිලෙස ගොච්ඡකය: පාළි ආකෘතිය, නිරුක්ති, ධම්මායතනය, සත්‍ය නිවැරදි කිරීම සහ මිශ්‍රක දුක එක් කිරීම',
      en: 'Duka mātikā — 12. Kilesa gocchaka: corrections to the Pāli form, etymologies, dhammāyatana and the truths; mixed dukas added',
      my: 'ဒုကမာတိကာ — ၁၂။ ကိလေသာဂေါစ္ဆက: ပါဠိပုံစံ၊ နိရုတ်၊ ဓမ္မာယတန၊ သစ္စာ ပြင်ဆင်ချက်နှင့် မိဿကဒုက ထည့်သွင်းခြင်း',
      zh: '双法论母 — 12. 烦恼组：巴利形式、词源、法处及诸谛的订正，并补上混合双法',
      'zh-Hant': '雙法論母 — 12. 煩惱組：巴利形式、詞源、法處及諸諦的訂正，並補上混合雙法'
    },
    items: [
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '12. කිලෙස ගොච්ඡකය'],
        what: {
          si: 'දුක 8 හි පාළිය “(ක) … (ඛ) …” ආකෘතියට සකසා, “කිලෙස සම්පයුත්ත / විප්පයුත්ත” එක් සමාස පදයක් ලෙස (කිලෙසසම්පයුත්ත / කිලෙසවිප්පයුත්ත) ලියා ඇත. 5.2, 6.2, 7.2 නිරුක්ති පාළියේ “න ච” → “නො ච” ලෙස ද, 2.1 සහ 3.1 නිරුක්ති පාළිය 05 සංකිලිට්ඨ ත්‍රිකයේ නිර්වචනය ලෙස ද සකසා ඇත.',
          en: 'The Pāli of the 8 dukas now follows the “(a) … (b) …” form, and “kilesa sampayutta / vippayutta” is written as one compound (kilesasampayutta / kilesavippayutta). “na ca” was corrected to “no ca” in the nirukti Pāli of 5.2, 6.2 and 7.2, and the nirukti Pāli of 2.1 and 3.1 now gives the definition from tika 05 (Saṃkiliṭṭha tika).',
          my: 'ဒုက ၈ ပါး၏ ပါဠိကို “(က) … (ခ) …” ပုံစံဖြင့် ပြင်ဆင်ပြီး “ကိလေသ သမ္ပယုတ္တ / ဝိပ္ပယုတ္တ” ကို သမာသ်ပုဒ်တစ်ခုတည်းအဖြစ် ရေးထားသည်။ ၅.၂၊ ၆.၂၊ ၇.၂ ၏ နိရုတ်ပါဠိတွင် “န စ” ကို “နော စ” ဟု ပြင်ဆင်ပြီး ၂.၁ နှင့် ၃.၁ ၏ နိရုတ်ပါဠိကို ၀၅ သံကိလိဋ္ဌတိက၏ အဓိပ္ပါယ်ဖွင့်ဆိုချက်ဖြင့် ထည့်သွင်းထားသည်။',
          zh: '8 个双法的巴利文已改为“(a) … (b) …”形式，“kilesa sampayutta / vippayutta”改为一个复合词（kilesasampayutta / kilesavippayutta）。5.2、6.2、7.2 词源巴利中的“na ca”更正为“no ca”，2.1 与 3.1 的词源巴利改为第 05 杂染三法中的定义。',
          'zh-Hant': '8 個雙法的巴利文已改為「(a) … (b) …」形式，「kilesa sampayutta / vippayutta」改為一個複合詞（kilesasampayutta / kilesavippayutta）。5.2、6.2、7.2 詞源巴利中的「na ca」更正為「no ca」，2.1 與 3.1 的詞源巴利改為第 05 雜染三法中的定義。'
        },
        before: 'කිලෙස සම්පයුත්තා ධම්මා - කිලෙස විප්පයුත්තා ධම්මාති',
        after: '(ක) කිලෙසසම්පයුත්තා ධම්මා. (ඛ) කිලෙසවිප්පයුත්තා ධම්මා.',
        link: 'matika/duka-matika.html?g=12&d=4&k=0'
      },
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '12. කිලෙස ගොච්ඡකය', 'ධම්මායතනය / ධම්ම ධාතුව'],
        what: {
          si: 'ධම්මායතනයට/ධම්මධාතුවට අයත් වන්නේ සුඛුම රූප පමණක් බැවින් 1.2, 2.1, 3.2, 4.2, 5.2, 8.1 පදවල “රූප 28” → “සුඛුම රූප 16” ලෙස නිවැරදි කළා.',
          en: 'Only subtle rūpas belong to the dhammāyatana/dhammadhātu, so “28 rūpas” was corrected to “16 subtle rūpas” in padas 1.2, 2.1, 3.2, 4.2, 5.2 and 8.1.',
          my: 'ဓမ္မာယတန/ဓမ္မဓာတ်တွင် သုခုမရုပ်များသာ ပါဝင်သောကြောင့် ပုဒ် ၁.၂၊ ၂.၁၊ ၃.၂၊ ၄.၂၊ ၅.၂၊ ၈.၁ တို့တွင် “ရုပ် ၂၈” ကို “သုခုမရုပ် ၁၆” ဟု ပြင်ဆင်ထားသည်။',
          zh: '法处/法界只包括细色，因此 1.2、2.1、3.2、4.2、5.2、8.1 句中的“28 色”已更正为“16 种细色”。',
          'zh-Hant': '法處/法界只包括細色，因此 1.2、2.1、3.2、4.2、5.2、8.1 句中的「28 色」已更正為「16 種細色」。'
        },
        before: 'රූප 28',
        after: 'සුඛුම රූප 16',
        link: 'matika/duka-matika.html?g=12&d=1&k=1'
      },
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '12. කිලෙස ගොච්ඡකය', 'සත්‍ය වශයෙන්'],
        what: {
          si: 'කිලෙස පදවල දුක්ඛ සත්‍යය “දෝස දිට්ඨි දෙක” → “කිලෙස චෛතසික 9 (ලෝභය හැර)”; 1.2 චෛතසික 42; 2.1 චෛතසික 51; 6.2 / 7.2 චෛතසික 17; 3.2 / 4.2 ලෞකික සිත් 69 ලෙස නිවැරදි කළා. 2.1, 3.1, 4.1 හි සමුදය සත්‍යය “කිලෙස 10” → “ලෝභ චෛතසිකය”. 3.2 / 4.2 හි මනෝවිඤ්ඤාණ ධාතුව 64 සහ සංස්කාරස්කන්ධය 36 ලෙස ද නිවැරදි කළා.',
          en: 'In the kilesa padas, dukkha-sacca was corrected from “dosa and diṭṭhi” to “9 defilement cetasikas (excluding greed)”; 1.2 → 42 cetasikas; 2.1 → 51 cetasikas; 6.2 / 7.2 → 17 cetasikas; 3.2 / 4.2 → 69 mundane cittas. Samudaya-sacca in 2.1, 3.1 and 4.1 was corrected from “10 defilements” to “the greed cetasika”. In 3.2 / 4.2 the mind-consciousness element is now 64 and the saṅkhāra aggregate 36.',
          my: 'ကိလေသာပုဒ်များ၌ ဒုက္ခသစ္စာကို “ဒေါသ ဒိဋ္ဌိ ၂” မှ “ကိလေသာစေတသိက် ၉ (လောဘမှလွဲ၍)” ဟု ပြင်ဆင်ထားသည်။ ၁.၂ စေတသိက် ၄၂၊ ၂.၁ စေတသိက် ၅၁၊ ၆.၂ / ၇.၂ စေတသိက် ၁၇၊ ၃.၂ / ၄.၂ လောကီစိတ် ၆၉။ ၂.၁၊ ၃.၁၊ ၄.၁ ၌ သမုဒယသစ္စာ “လောဘစေတသိက်”။ ၃.၂ / ၄.၂ ၌ မနောဝိညာဏဓာတ် ၆၄ နှင့် သင်္ခါရက္ခန္ဓာ ၃၆။',
          zh: '在烦恼诸句中，苦谛由“瞋与邪见二者”更正为“9 个烦恼心所（除贪外）”；1.2 → 42 个心所；2.1 → 51 个心所；6.2 / 7.2 → 17 个心所；3.2 / 4.2 → 69 个世间心。2.1、3.1、4.1 的集谛由“10 烦恼”更正为“贪心所”。3.2 / 4.2 的意识界为 64，行蕴为 36。',
          'zh-Hant': '在煩惱諸句中，苦諦由「瞋與邪見二者」更正為「9 個煩惱心所（除貪外）」；1.2 → 42 個心所；2.1 → 51 個心所；6.2 / 7.2 → 17 個心所；3.2 / 4.2 → 69 個世間心。2.1、3.1、4.1 的集諦由「10 煩惱」更正為「貪心所」。3.2 / 4.2 的意識界為 64，行蘊為 36。'
        },
        before: 'දෝස දිට්ඨි දෙක; කිලෙස 10',
        after: 'කිලෙස චෛතසික 9 (ලෝභය හැර); ලෝභ චෛතසිකය',
        link: 'matika/duka-matika.html?g=12&d=1&k=0'
      },
      {
        type: 'add',
        areas: ['duka'],
        where: ['දුක මාතිකා', '12. කිලෙස ගොච්ඡකය', 'මිශ්‍රක දුක'],
        what: {
          si: 'දුක 2, 3, 4 නිප්පදේශ බව සහ දුක 8 හි මුක්ත ධර්ම (කිලෙසසම්පයුත්තා) සඳහන් කර, මිශ්‍රක දුක 8 (අටුවා නයින් 4, මූලටීකා නයින් 2, අනුටීකා නයින් 2) සටහන් සමඟ එක් කළා.',
          en: 'Dukas 2, 3 and 4 are noted as nippadesa and the dhammas left out of duka 8 (kilesasampayuttā) are stated; the 8 mixed dukas (4 by the Aṭṭhakathā method, 2 by the Mūlaṭīkā, 2 by the Anuṭīkā) were added with notes.',
          my: 'ဒုက ၂၊ ၃၊ ၄ သည် နိပ္ပဒေသ ဖြစ်ကြောင်းနှင့် ဒုက ၈ မှ လွတ်သော ဓမ္မ (ကိလေသသမ္ပယုတ္တ) ကို ဖော်ပြပြီး မိဿကဒုက ၈ ပါး (အဋ္ဌကထာနည်း ၄၊ မူလဋီကာနည်း ၂၊ အနုဋီကာနည်း ၂) ကို မှတ်ချက်များနှင့်တကွ ထည့်သွင်းထားသည်။',
          zh: '注明第 2、3、4 双法为无余（nippadesa），并说明第 8 双法所不摄之法（烦恼相应）；补上 8 个混合双法（依义注法 4 个、根本复注法 2 个、随复注法 2 个）并附说明。',
          'zh-Hant': '註明第 2、3、4 雙法為無餘（nippadesa），並說明第 8 雙法所不攝之法（煩惱相應）；補上 8 個混合雙法（依義註法 4 個、根本複註法 2 個、隨複註法 2 個）並附說明。'
        },
        after: 'කිලෙසා චෙව ධම්මා කිලෙසවිප්පයුත්තා ච … (මිශ්‍රක දුක 8)',
        link: 'matika/duka-matika.html?g=12'
      }
    ]
  },
  {
    id: '2026-12-08-5',
    date: '2026-12-08',
    title: {
      si: 'දුක මාතිකා — 11. උපාදාන ගොච්ඡකය: පරිවර්තන දෝෂ 2 ක් නිවැරදි කිරීම',
      en: 'Duka mātikā — 11. Upādāna gocchaka: two translation errors corrected',
      my: 'ဒုကမာတိကာ — ၁၁။ ဥပါဒါနဂေါစ္ဆက: ဘာသာပြန်အမှား ၂ ခု ပြင်ဆင်ချက်',
      zh: '双法论母 — 11. 取组：订正两处译文错误',
      'zh-Hant': '雙法論母 — 11. 取組：訂正兩處譯文錯誤'
    },
    items: [
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '11. උපාදාන ගොච්ඡකය', 'උපාදානසම්පයුත්ත දුකය', 'උපාදානවිප්පයුත්තා ධම්මා', 'අභිධෙය්‍යාර්ථ විස්තරය'],
        what: {
          si: 'ඉංග්‍රීසි පරිවර්තනයේ “දිට්ඨි විප්පයුත්ත සිත්වල ලෝභය” යන්න සිංහල වචනවල රෝමීකරණයක් පමණක් ලෙස තිබුණි; එය ඉංග්‍රීසියට පරිවර්තනය කළා.',
          en: 'In the English translation, “දිට්ඨි විප්පයුත්ත සිත්වල ලෝභය” had only been transliterated from Sinhala; it is now translated into English.',
          my: 'အင်္ဂလိပ်ဘာသာပြန်တွင် “දිට්ඨි විප්පයුත්ත සිත්වල ලෝභය” ကို စင်္ဟလစကားလုံးများ၏ ရောမအက္ခရာ ပြောင်းရေးမှုသာ ရှိခဲ့သည်။ ယခု အင်္ဂလိပ်ဘာသာသို့ ပြန်ဆိုထားသည်။',
          zh: '英文译文中“දිට්ඨි විප්පයුත්ත සිත්වල ලෝභය”只是僧伽罗文的罗马字转写，现已译为英文。',
          'zh-Hant': '英文譯文中「දිට්ඨි විප්පයුත්ත සිත්වල ලෝභය」只是僧伽羅文的羅馬字轉寫，現已譯為英文。'
        },
        before: 'diṭṭhi vippayutta sitvala lobhaya',
        after: 'Lobha in the cittas dissociated from wrong view',
        link: 'matika/duka-matika.html?g=11&d=3&k=1'
      },
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '11. උපාදාන ගොච්ඡකය', 'උපාදානසම්පයුත්තා චෙව ධම්මා නො ච උපාදානා'],
        what: {
          si: 'මියන්මාර පරිවර්තනයේ “ලෝභ දිට්ඨි වර්ජිත චෛතසික සමවිස්ස” (20) යන්න චෛතසික ၂၄ (24) ලෙස වැරදියට තිබුණි; ၂၀ (20) ලෙස නිවැරදි කළා.',
          en: 'In the Myanmar translation, “the 20 cetasikas excluding greed and wrong view” had wrongly been given as ၂၄ (24) cetasikas; it was corrected to ၂၀ (20).',
          my: 'မြန်မာဘာသာပြန်တွင် “လောဘနှင့် ဒိဋ္ဌိကို ချန်၍ စေတသိက် ၂၀” ကို စေတသိက် ၂၄ ဟု မှားယွင်းစွာ ဖော်ပြထားခဲ့သည်။ ၂၀ ဟု ပြင်ဆင်ထားသည်။',
          zh: '缅甸文译文中“除贪与邪见外的 20 个心所”被误作 ၂၄（24）个心所，现已更正为 ၂၀（20）。',
          'zh-Hant': '緬甸文譯文中「除貪與邪見外的 20 個心所」被誤作 ၂၄（24）個心所，現已更正為 ၂၀（20）。'
        },
        before: 'လောဘမူစိတ် ၈ ပါး၊ စေတသိက် ၂၄ ပါး (လောဘနှင့် ဒိဋ္ဌိကို ချန်၍)။',
        after: 'လောဘမူစိတ် ၈ ပါး၊ စေတသိက် ၂၀ ပါး (လောဘနှင့် ဒိဋ္ဌိကို ချန်၍)။',
        link: 'matika/duka-matika.html?g=11&d=5&k=1'
      }
    ]
  },
  {
    id: '2026-12-08-4',
    date: '2026-12-08',
    title: {
      si: 'දුක මාතිකා — 11. උපාදාන ගොච්ඡකය: පාළි ආකෘතිය, ධම්මායතනය, ලෝභය, සත්‍ය නිවැරදි කිරීම සහ මිශ්‍රක දුක එක් කිරීම',
      en: 'Duka mātikā — 11. Upādāna gocchaka: corrections to the Pāli form, dhammāyatana, greed and the truths; mixed dukas added',
      my: 'ဒုကမာတိကာ — ၁၁။ ဥပါဒါနဂေါစ္ဆက: ပါဠိပုံစံ၊ ဓမ္မာယတန၊ လောဘ၊ သစ္စာ ပြင်ဆင်ချက်နှင့် မိဿကဒုက ထည့်သွင်းခြင်း',
      zh: '双法论母 — 11. 取组：巴利形式、法处、贪及诸谛的订正，并补上混合双法',
      'zh-Hant': '雙法論母 — 11. 取組：巴利形式、法處、貪及諸諦的訂正，並補上混合雙法'
    },
    items: [
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '11. උපාදාන ගොච්ඡකය'],
        what: {
          si: 'දුක 6 හි පාළිය “(ක) … (ඛ) …” ආකෘතියට සකසා ඇත. “උපාදාන සම්පයුත්ත / විප්පයුත්ත” එක් සමාස පදයක් ලෙස (උපාදානසම්පයුත්ත / උපාදානවිප්පයුත්ත) ද, “බෝ පන” → “ඛො පන” ලෙස ද, 4.2 සහ 5.2 නිරුක්ති පාළියේ “න ච” → “නො ච” ලෙස ද නිවැරදි කළා.',
          en: 'The Pāli of the 6 dukas now follows the “(a) … (b) …” form. “Upādāna sampayutta / vippayutta” is now written as one compound (upādānasampayutta / upādānavippayutta), “bo pana” was corrected to “kho pana”, and “na ca” to “no ca” in the nirukti Pāli of 4.2 and 5.2.',
          my: 'ဒုက ၆ ပါး၏ ပါဠိကို “(က) … (ခ) …” ပုံစံဖြင့် ပြင်ဆင်ထားသည်။ “ဥပါဒါန သမ္ပယုတ္တ / ဝိပ္ပယုတ္တ” ကို သမာသ်ပုဒ်တစ်ခုတည်းအဖြစ်လည်းကောင်း၊ “ဗော ပန” ကို “ခေါ ပန” ဟူ၍လည်းကောင်း၊ ၄.၂ နှင့် ၅.၂ ၏ နိရုတ်ပါဠိတွင် “န စ” ကို “နော စ” ဟူ၍လည်းကောင်း ပြင်ဆင်ထားသည်။',
          zh: '6 个双法的巴利文已改为“(a) … (b) …”形式。“upādāna sampayutta / vippayutta”改为一个复合词（upādānasampayutta / upādānavippayutta），“bo pana”更正为“kho pana”，4.2 与 5.2 词源巴利中的“na ca”更正为“no ca”。',
          'zh-Hant': '6 個雙法的巴利文已改為「(a) … (b) …」形式。「upādāna sampayutta / vippayutta」改為一個複合詞（upādānasampayutta / upādānavippayutta），「bo pana」更正為「kho pana」，4.2 與 5.2 詞源巴利中的「na ca」更正為「no ca」。'
        },
        before: 'උපාදාන සම්පයුත්තා ධම්මා - උපාදාන විප්පයුත්තා ධම්මාති; උපාදානවිප්පයුත්තා බෝ පන ධම්මා',
        after: '(ක) උපාදානසම්පයුත්තා ධම්මා. (ඛ) උපාදානවිප්පයුත්තා ධම්මා.; උපාදානවිප්පයුත්තා ඛො පන ධම්මා',
        link: 'matika/duka-matika.html?g=11&d=3&k=0'
      },
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '11. උපාදාන ගොච්ඡකය', 'ධම්මායතනය / ධම්ම ධාතුව'],
        what: {
          si: 'ධම්මායතනයට/ධම්මධාතුවට අයත් වන්නේ සුඛුම රූප පමණක් බැවින් 1.2, 2.1, 3.2, 4.2, 6.1 පදවල “රූප 28” → “සුඛුම රූප 16” ලෙස නිවැරදි කළා.',
          en: 'Only subtle rūpas belong to the dhammāyatana/dhammadhātu, so “28 rūpas” was corrected to “16 subtle rūpas” in padas 1.2, 2.1, 3.2, 4.2 and 6.1.',
          my: 'ဓမ္မာယတန/ဓမ္မဓာတ်တွင် သုခုမရုပ်များသာ ပါဝင်သောကြောင့် ပုဒ် ၁.၂၊ ၂.၁၊ ၃.၂၊ ၄.၂၊ ၆.၁ တို့တွင် “ရုပ် ၂၈” ကို “သုခုမရုပ် ၁၆” ဟု ပြင်ဆင်ထားသည်။',
          zh: '法处/法界只包括细色，因此 1.2、2.1、3.2、4.2、6.1 句中的“28 色”已更正为“16 种细色”。',
          'zh-Hant': '法處/法界只包括細色，因此 1.2、2.1、3.2、4.2、6.1 句中的「28 色」已更正為「16 種細色」。'
        },
        before: 'චෛතසික 50 + රූප 28 + නිර්වාණය',
        after: 'චෛතසික 50 + සුඛුම රූප 16 + නිර්වාණය',
        link: 'matika/duka-matika.html?g=11&d=1&k=1'
      },
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '11. උපාදාන ගොච්ඡකය', 'උපාදානසම්පයුත්ත දුකය'],
        what: {
          si: 'උපාදානසම්පයුත්තා ධම්මා: “අකුසල් සිත් 10” → “ලෝභ මූල සිත් 8”. උපාදානවිප්පයුත්තා ධම්මා සහ 6.1 පදය: දිට්ඨිගත විප්පයුත්ත සිත් 4 හි ලෝභය (වෙනත් උපාදානයක් සමඟ නොයෙදෙන බැවින්) එක් කර, සිත් ගණන 81, සංඛාර චෛතසික 48, මනෝවිඤ්ඤාණ ධාතුව 68 / 60, දුක්ඛ සත්‍යය ලෞකික සිත් 73, 6.1 හි සමුදය සත්‍යය (සත්‍ය 2) ලෙස නිවැරදි කළා.',
          en: 'Upādānasampayuttā dhammā: “10 unwholesome cittas” → “8 greed-rooted cittas”. Upādānavippayuttā dhammā and pada 6.1: the greed in the 4 cittas dissociated from wrong view (not associated with another clinging) was added, and the counts corrected — 81 cittas, 48 saṅkhāra cetasikas, mind-consciousness element 68 / 60, dukkha-sacca 73 mundane cittas, and samudaya-sacca in 6.1 (2 truths).',
          my: 'ဥပါဒါနသမ္ပယုတ္တဓမ္မ: “အကုသိုလ်စိတ် ၁၀” ကို “လောဘမူစိတ် ၈” ဟု ပြင်ဆင်ထားသည်။ ဥပါဒါနဝိပ္ပယုတ္တဓမ္မ နှင့် ၆.၁: ဒိဋ္ဌိဂတဝိပ္ပယုတ်စိတ် ၄ ပါးရှိ လောဘကို ထည့်သွင်းပြီး စိတ် ၈၁၊ သင်္ခါရစေတသိက် ၄၈၊ မနောဝိညာဏဓာတ် ၆၈ / ၆၀၊ ဒုက္ခသစ္စာ လောကီစိတ် ၇၃၊ ၆.၁ ၌ သမုဒယသစ္စာ (သစ္စာ ၂) ဟု ပြင်ဆင်ထားသည်။',
          zh: '取相应法：“10 个不善心”更正为“8 个贪根心”。取不相应法及 6.1 句：补上 4 个邪见不相应心中的贪（不与其他取相应），并更正数目——81 个心、48 个行心所、意识界 68 / 60、苦谛 73 个世间心，6.1 加上集谛（2 谛）。',
          'zh-Hant': '取相應法：「10 個不善心」更正為「8 個貪根心」。取不相應法及 6.1 句：補上 4 個邪見不相應心中的貪（不與其他取相應），並更正數目——81 個心、48 個行心所、意識界 68 / 60、苦諦 73 個世間心，6.1 加上集諦（2 諦）。'
        },
        before: 'අකුසල් සිත් 10; ඉතිරි සිත් 79',
        after: 'ලෝභ මූල සිත් 8; ඉතිරි සිත් 81',
        link: 'matika/duka-matika.html?g=11&d=3&k=1'
      },
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '11. උපාදාන ගොච්ඡකය', 'සත්‍ය වශයෙන්', 'දුක්ඛ සත්‍යය'],
        what: {
          si: 'දුක්ඛ සත්‍යය: 1.2 — චෛතසික 50; 2.1 — චෛතසික 51 සහ සමුදය සත්‍යය “ලෝභ චෛතසිකය”; 5.2 — චෛතසික 20 ලෙස නිවැරදි කළා. දුක 2, 3 නිප්පදේශ බව ද, දුක 6 හි මුක්ත ධර්ම “ලෝභ මූල සිත් 8, චෛතසික 22” බව ද සඳහන් කළා.',
          en: 'Dukkha-sacca: corrected to 50 cetasikas in 1.2; 51 cetasikas in 2.1 with samudaya-sacca as “the greed cetasika”; 20 cetasikas in 5.2. Dukas 2 and 3 are noted as nippadesa, and the dhammas left out of duka 6 as “8 greed-rooted cittas, 22 cetasikas”.',
          my: 'ဒုက္ခသစ္စာ: ၁.၂ ၌ စေတသိက် ၅၀၊ ၂.၁ ၌ စေတသိက် ၅၁ နှင့် သမုဒယသစ္စာ “လောဘစေတသိက်”၊ ၅.၂ ၌ စေတသိက် ၂၀ ဟု ပြင်ဆင်ထားသည်။ ဒုက ၂၊ ၃ သည် နိပ္ပဒေသ ဖြစ်ကြောင်းနှင့် ဒုက ၆ မှ လွတ်သော ဓမ္မ “လောဘမူစိတ် ၈၊ စေတသိက် ၂၂” ဖြစ်ကြောင်း ဖော်ပြထားသည်။',
          zh: '苦谛：1.2 更正为 50 个心所；2.1 为 51 个心所，集谛为“贪心所”；5.2 为 20 个心所。并注明第 2、3 双法为无余（nippadesa），第 6 双法所不摄之法为“8 个贪根心、22 个心所”。',
          'zh-Hant': '苦諦：1.2 更正為 50 個心所；2.1 為 51 個心所，集諦為「貪心所」；5.2 為 20 個心所。並註明第 2、3 雙法為無餘（nippadesa），第 6 雙法所不攝之法為「8 個貪根心、22 個心所」。'
        },
        before: 'ලෞකික සිත් 81 + චෛතසික 52 + රූප 28; උපාදාන 4',
        after: 'ලෞකික සිත් 81 + චෛතසික 51 + රූප 28; ලෝභ චෛතසිකය',
        link: 'matika/duka-matika.html?g=11&d=2&k=0'
      },
      {
        type: 'add',
        areas: ['duka'],
        where: ['දුක මාතිකා', '11. උපාදාන ගොච්ඡකය', 'මිශ්‍රක දුක'],
        what: {
          si: '“ඛො පන” ශබ්දයේ අධිකාර්ථයෙන් ලැබෙන මිශ්‍රක දුක 8 (අටුවා නයින් 4, මූලටීකා නයින් 2, අනුටීකා නයින් 2) සටහනක් සමඟ එක් කළා.',
          en: 'The 8 mixed dukas obtained from the additional sense of “kho pana” (4 by the Aṭṭhakathā method, 2 by the Mūlaṭīkā, 2 by the Anuṭīkā) were added, together with a note.',
          my: '“ခေါ ပန” သဒ္ဒါ၏ အဓိကအနက်အားဖြင့် ရသော မိဿကဒုက ၈ ပါး (အဋ္ဌကထာနည်း ၄၊ မူလဋီကာနည်း ၂၊ အနုဋီကာနည်း ၂) ကို မှတ်ချက်နှင့်တကွ ထည့်သွင်းထားသည်။',
          zh: '补上依“kho pana”一词的附加义而得的 8 个混合双法（依义注法 4 个、根本复注法 2 个、随复注法 2 个），并附说明。',
          'zh-Hant': '補上依「kho pana」一詞的附加義而得的 8 個混合雙法（依義註法 4 個、根本複註法 2 個、隨複註法 2 個），並附說明。'
        },
        after: 'උපාදානා චෙව ධම්මා උපාදානවිප්පයුත්තා ච … (මිශ්‍රක දුක 8)',
        link: 'matika/duka-matika.html?g=11'
      }
    ]
  },
  {
    id: '2026-12-08-3',
    date: '2026-12-08',
    title: {
      si: 'දුක මාතිකා — 10. මහන්තර දුකය: උපාදින්නා පදයට නිරුක්ති පාළිය එක් කිරීම',
      en: 'Duka mātikā — 10. Mahantara duka: Pāli etymology added to the term upādinnā',
      my: 'ဒုကမာတိကာ — ၁၀။ မဟန္တရဒုက: ဥပါဒိန္နာ ပုဒ်တွင် နိရုတ်ပါဠိ ထည့်သွင်းခြင်း',
      zh: '双法论母 — 10. 大间双法：为“执受”一词补上巴利词源',
      'zh-Hant': '雙法論母 — 10. 大間雙法：為「執受」一詞補上巴利詞源'
    },
    items: [
      {
        type: 'add',
        areas: ['duka'],
        where: ['දුක මාතිකා', '10. මහන්තර දුකය', 'උපාදින්න දුකය', 'උපාදින්නා ධම්මා', 'නිරුක්ති විශ්ලේෂණය'],
        what: {
          si: 'උපාදින්නා පදයේ නිරුක්ති විශ්ලේෂණයට සහ පද විස්තරයේ “නිරුක්ති අර්ථය” පේළියට, 04 උපාදින්න ත්‍රිකයේ ඇති නිරුක්ති පාළිය එක් කළා.',
          en: 'The Pāli etymology found in tika 04 (Upādinna tika) was added to the etymological analysis of the term upādinnā and to the “Etymological meaning” line of its term explanation.',
          my: 'ဥပါဒိန္နာ ပုဒ်၏ နိရုတ်ခွဲခြမ်းစိတ်ဖြာချက်နှင့် ပုဒ်အနက်ရှိ “နိရုတ္တိအနက်” စာကြောင်းတွင် ၀၄ ဥပါဒိန္နတိကရှိ နိရုတ်ပါဠိကို ထည့်သွင်းထားသည်။',
          zh: '在“执受”（upādinnā）一词的词源分析及术语之义的“词源义”一行中，补上了第 04 执受三法中的巴利词源。',
          'zh-Hant': '在「執受」（upādinnā）一詞的詞源分析及術語之義的「詞源義」一行中，補上了第 04 執受三法中的巴利詞源。'
        },
        after: 'ආරම්මණකරණවසෙන තණ්හාදිට්ඨීහි උපෙතෙන කම්මුනා ආදින්නා, ඵලභාවෙන ගහිතාති = උපාදින්නා',
        link: 'matika/duka-matika.html?g=10&d=14&k=0'
      }
    ]
  },
  {
    id: '2026-12-08-2',
    date: '2026-12-08',
    title: {
      si: 'දුක මාතිකා — 10. මහන්තර දුකය: පාළි ආකෘතිය, ධම්මායතනය, දුක්ඛ සත්‍යය සහ ආයතන/ධාතු නිවැරදි කිරීම',
      en: 'Duka mātikā — 10. Mahantara duka: corrections to the Pāli form, dhammāyatana, dukkha-sacca and āyatana/dhātu lists',
      my: 'ဒုကမာတိကာ — ၁၀။ မဟန္တရဒုက: ပါဠိပုံစံ၊ ဓမ္မာယတန၊ ဒုက္ခသစ္စာ နှင့် အာယတန/ဓာတ် စာရင်းများ ပြင်ဆင်ချက်',
      zh: '双法论母 — 10. 大间双法：巴利形式、法处、苦谛及处/界列表的订正',
      'zh-Hant': '雙法論母 — 10. 大間雙法：巴利形式、法處、苦諦及處/界列表的訂正'
    },
    items: [
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '10. මහන්තර දුකය', 'දුක 14 ම'],
        what: {
          si: 'දුක 14 හි පාළිය 02 ගොච්ඡකය මෙන් “(ක) … (ඛ) …” ආකෘතියට සකසා ඇත. 8 සහ 13 දුකවල “නෝ” → “නො” ලෙසත්, 7 සහ 10 දුකවල “සහභූනො” → “සහභුනො” (cittasahabhuno) ලෙසත් පද නාමය, පද බෙදීම සහ නිරුක්තිය සමඟ නිවැරදි කළා. අනාරම්මණා / අනුපාදින්නා පද බෙදීම “න (අන්) + …” ලෙසද, චිත්තානුපරිවත්තිනො පද බෙදීම “අනුපරිවත්ති + නො” ලෙසද සකසා ඇත.',
          en: 'The Pāli of all 14 dukas now follows the “(a) … (b) …” form used in gocchaka 02. “නෝ” was corrected to “නො” in dukas 8 and 13, and “sahabhūno” to “sahabhuno” (cittasahabhuno) in dukas 7 and 10, including the pada names, word divisions and etymologies. The word division of anārammaṇā / anupādinnā is now “na (an) + …”, and of cittānuparivattino “anuparivatti + no”.',
          my: 'ဒုက ၁၄ ပါးလုံး၏ ပါဠိကို ဂေါစ္ဆက ၀၂ ကဲ့သို့ “(က) … (ခ) …” ပုံစံဖြင့် ပြင်ဆင်ထားသည်။ ဒုက ၈ နှင့် ၁၃ တွင် “නෝ” ကို “නො” ဟူ၍လည်းကောင်း၊ ဒုက ၇ နှင့် ၁၀ တွင် “sahabhūno” ကို “sahabhuno” ဟူ၍လည်းကောင်း ပုဒ်အမည်၊ ပုဒ်ခွဲခြင်းနှင့် နိရုတ်တို့နှင့်တကွ ပြင်ဆင်ထားသည်။',
          zh: '全部 14 个双法的巴利文已改为与第 02 组相同的“(a) … (b) …”形式。第 8、13 双法中的“නෝ”改为“නො”，第 7、10 双法中的“sahabhūno”改为“sahabhuno”（cittasahabhuno），句名、词的分解与词源解释亦一并更正。anārammaṇā / anupādinnā 的分解改为“na (an) + …”，cittānuparivattino 的分解改为“anuparivatti + no”。',
          'zh-Hant': '全部 14 個雙法的巴利文已改為與第 02 組相同的「(a) … (b) …」形式。第 8、13 雙法中的「නෝ」改為「නො」，第 7、10 雙法中的「sahabhūno」改為「sahabhuno」（cittasahabhuno），句名、詞的分解與詞源解釋亦一併更正。anārammaṇā / anupādinnā 的分解改為「na (an) + …」，cittānuparivattino 的分解改為「anuparivatti + no」。'
        },
        before: 'සාරම්මණා ධම්මා - අනාරම්මණා ධම්මාති; චිත්තසහභූනො ධම්මා; නෝ උපාදා ධම්මා',
        after: '(ක) සාරම්මණා ධම්මා. (ඛ) අනාරම්මණා ධම්මා.; චිත්තසහභුනො ධම්මා; නො උපාදා ධම්මා',
        link: 'matika/duka-matika.html?g=10&d=1&k=0'
      },
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '10. මහන්තර දුකය', 'ධම්මායතනය / ධම්ම ධාතුව'],
        what: {
          si: 'ධම්මායතනයට/ධම්මධාතුවට ඇතුළත් වන්නේ සුඛුම රූප පමණක් වුවද, පද 14 ක සම්පූර්ණ රූප ගණන (රූප 28, 26, 23, චිත්තජ/කර්මජ රූප ආදිය) දක්වා තිබුණි. ඒවා සුඛුම රූප ලෙස නිවැරදි කළා (උදා: සුඛුම රූප 16 + නිර්වාණය; 7.2/8.2 — විඤ්ඤත්ති 2 හැර සුඛුම රූප 14; 13.2 — ආපෝ ධාතුව; 6.1, 6.2, 14.1, 14.2 — අදාළ සුඛුම රූප නම් සහිතව).',
          en: 'Only subtle rūpas belong to the dhammāyatana/dhammadhātu, yet 14 padas listed full rūpa counts (28, 26, 23 rūpas, citta-born/kamma-born rūpas, etc.). These were corrected to subtle rūpas (e.g. 16 subtle rūpas + Nibbāna; 7.2/8.2 — 14 subtle rūpas excluding the 2 intimations; 13.2 — the āpo element; 6.1, 6.2, 14.1, 14.2 — with the relevant subtle rūpas named).',
          my: 'ဓမ္မာယတန/ဓမ္မဓာတ်တွင် သုခုမရုပ်များသာ ပါဝင်သော်လည်း ပုဒ် ၁၄ ခုတွင် ရုပ်အရေအတွက် အပြည့်အစုံ (ရုပ် ၂၈၊ ၂၆၊ ၂၃၊ စိတ္တဇ/ကမ္မဇရုပ် စသည်) ဖော်ပြထားသည်။ ၎င်းတို့ကို သုခုမရုပ်များအဖြစ် ပြင်ဆင်ထားသည်။',
          zh: '法处/法界只包括细色，但有 14 个句列出了全部色的数目（28、26、23 色，心生/业生色等）。现已更正为细色（例如：16 种细色＋涅槃；7.2/8.2——除 2 种表色外的 14 种细色；13.2——水界；6.1、6.2、14.1、14.2——列出相关细色名称）。',
          'zh-Hant': '法處/法界只包括細色，但有 14 個句列出了全部色的數目（28、26、23 色，心生/業生色等）。現已更正為細色（例如：16 種細色＋涅槃；7.2/8.2——除 2 種表色外的 14 種細色；13.2——水界；6.1、6.2、14.1、14.2——列出相關細色名稱）。'
        },
        before: 'රූප 28 + නිර්වාණය',
        after: 'සුඛුම රූප 16 + නිර්වාණය',
        link: 'matika/duka-matika.html?g=10&d=1&k=1'
      },
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '10. මහන්තර දුකය', 'සත්‍ය වශයෙන්', 'දුක්ඛ සත්‍යය'],
        what: {
          si: 'සිත් ඇතුළත් නොවන පද 11 ක (2.2, 3.1, 4.1, 5.1, 6.1, 7.1, 8.1, 9.1, 10.1, 11.1, 12.2) දුක්ඛ සත්‍යයට “ලෞකික සිත් 81” දමා තිබුණි; එය ඉවත් කළා. ලෝභය සමුදය සත්‍යයට අයත් බැවින් 1.1, 2.2, 12.2, 13.2 හි චෛතසික 52 → 51 ලෙස නිවැරදි කළා. ලෝකෝත්තර සිත් සත්‍ය විනිර්මුක්ත බැවින් 2.1 හි “සිත් 89” → “ලෞකික සිත් 81” ලෙස නිවැරදි කළා.',
          en: 'In 11 padas that contain no cittas (2.2, 3.1, 4.1, 5.1, 6.1, 7.1, 8.1, 9.1, 10.1, 11.1, 12.2), “81 mundane cittas” had been put under dukkha-sacca; it was removed. Since greed belongs to samudaya-sacca, 52 cetasikas was corrected to 51 in 1.1, 2.2, 12.2 and 13.2. Since supramundane cittas are outside the truths, “89 cittas” in 2.1 was corrected to “81 mundane cittas”.',
          my: 'စိတ်မပါဝင်သော ပုဒ် ၁၁ ခု၌ ဒုက္ခသစ္စာတွင် “လောကီစိတ် ၈၁” ထည့်ထားခဲ့သည်ကို ဖယ်ရှားထားသည်။ လောဘသည် သမုဒယသစ္စာ ဖြစ်သောကြောင့် ၁.၁၊ ၂.၂၊ ၁၂.၂၊ ၁၃.၂ တို့တွင် စေတသိက် ၅၂ ကို ၅၁ ဟု ပြင်ဆင်ထားသည်။ လောကုတ္တရာစိတ်များ သစ္စာမှ လွတ်သောကြောင့် ၂.၁ ၏ “စိတ် ၈၉” ကို “လောကီစိတ် ၈၁” ဟု ပြင်ဆင်ထားသည်။',
          zh: '在不包含心的 11 个句（2.2、3.1、4.1、5.1、6.1、7.1、8.1、9.1、10.1、11.1、12.2）中，苦谛里列入了“81 个世间心”，现已删除。由于贪属于集谛，1.1、2.2、12.2、13.2 的 52 个心所已更正为 51 个。由于出世间心不属于诸谛，2.1 的“89 心”已更正为“81 个世间心”。',
          'zh-Hant': '在不包含心的 11 個句（2.2、3.1、4.1、5.1、6.1、7.1、8.1、9.1、10.1、11.1、12.2）中，苦諦裡列入了「81 個世間心」，現已刪除。由於貪屬於集諦，1.1、2.2、12.2、13.2 的 52 個心所已更正為 51 個。由於出世間心不屬於諸諦，2.1 的「89 心」已更正為「81 個世間心」。'
        },
        before: 'ලෞකික සිත් 81 + චෛතසික 51',
        after: 'චෛතසික 51',
        link: 'matika/duka-matika.html?g=10&d=3&k=0'
      },
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '10. මහන්තර දුකය', 'චිත්තසමුට්ඨාන දුකය', 'චිත්තසමුට්ඨානා ධම්මා'],
        what: {
          si: 'චිත්තජ රූපවල ප්‍රසාද රූප නැති බැවින් ආයතන/ධාතු ලැයිස්තුවේ ප්‍රසාද 5 වෙනුවට රූප, සද්ද, ගන්ධ, රස, ඵොට්ඨබ්බ, ධම්ම (6) ලෙස නිවැරදි කළා; සංග්‍රහ පාඨයද ඒ අනුව සකසා ඇත.',
          en: 'Citta-born rūpas include no sensitive (pasāda) rūpas, so the 5 pasādas in the āyatana/dhātu lists were corrected to visible form, sound, odour, taste, tangible and dhamma (6); the saṅgaha text was updated accordingly.',
          my: 'စိတ္တဇရုပ်တွင် ပသာဒရုပ် မပါသောကြောင့် အာယတန/ဓာတ် စာရင်းရှိ ပသာဒ ၅ ပါးကို ရူပ၊ သဒ္ဒ၊ ဂန္ဓ၊ ရသ၊ ဖောဋ္ဌဗ္ဗ၊ ဓမ္မ (၆) ဟု ပြင်ဆင်ထားပြီး သင်္ဂဟစာသားကိုလည်း လိုက်လျောညီထွေ ပြင်ထားသည်။',
          zh: '心生色中没有净色，因此处/界列表中的 5 种净色已更正为色、声、香、味、触、法（6）；摄要文字亦相应修改。',
          'zh-Hant': '心生色中沒有淨色，因此處/界列表中的 5 種淨色已更正為色、聲、香、味、觸、法（6）；攝要文字亦相應修改。'
        },
        before: 'ප්‍රසාද 5, ධම්මායතනය.',
        after: 'රූපායතනය, සද්දායතනය, ගන්ධායතනය, රසායතනය, ඵොට්ඨබ්බායතනය, ධම්මායතනය.',
        link: 'matika/duka-matika.html?g=10&d=6&k=0'
      },
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '10. මහන්තර දුකය', 'උපාදා දුකය', 'උපාදා ධම්මා'],
        what: {
          si: 'ඵොට්ඨබ්බය භූත රූප බැවින් උපාදා ධම්මවල ආයතන/ධාතු ලැයිස්තුවෙන් ඵොට්ඨබ්බායතනය/ධාතුව ඉවත් කර, අතහැරී තිබූ ධම්මායතනය/ධම්මධාතුව (සුඛුම රූප 15 — ආපෝ ධාතුව හැර) එක් කළා.',
          en: 'The tangible is made of primary elements, so the tangible base/element was removed from the āyatana/dhātu lists of upādā dhammā, and the omitted dhammāyatana/dhammadhātu (15 subtle rūpas — excluding the āpo element) was added.',
          my: 'ဖောဋ္ဌဗ္ဗသည် ဘူတရုပ် ဖြစ်သောကြောင့် ဥပါဒါဓမ္မ၏ အာယတန/ဓာတ်စာရင်းမှ ဖောဋ္ဌဗ္ဗကို ဖယ်ရှားပြီး ချန်ထားခဲ့သော ဓမ္မာယတန/ဓမ္မဓာတ် (အာပေါဓာတ်မှလွဲ၍ သုခုမရုပ် ၁၅) ကို ထည့်ထားသည်။',
          zh: '触是大种色，因此已从所造法的处/界列表中删除触处/触界，并补上遗漏的法处/法界（15 种细色——除水界外）。',
          'zh-Hant': '觸是大種色，因此已從所造法的處/界列表中刪除觸處/觸界，並補上遺漏的法處/法界（15 種細色——除水界外）。'
        },
        before: 'ඵොට්ඨබ්බායතනය — පඨවි, තෙජෝ, වායෝ',
        after: 'ධම්මායතනය — සුඛුම රූප 15 (ආපෝ ධාතුව හැර)',
        link: 'matika/duka-matika.html?g=10&d=13&k=0'
      },
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '10. මහන්තර දුකය', 'උපාදින්න දුකය'],
        what: {
          si: 'උපාදින්නා ධම්මා: ශබ්දය කර්මජ නොවන බැවින් සද්දායතනය/ධාතුව ඉවත් කර, අතහැරී තිබූ මනායතනය (ලෞකික විපාක සිත් 32) සහ මනෝවිඤ්ඤාණ ධාතුව (ලෞකික විපාක සිත් 20) එක් කළා; මනෝධාතුව සම්පටිච්ඡන සිත් 2 පමණක් ලෙස නිවැරදි කළා. අනුපාදින්නා ධම්මා: විපාක වූ ද්විපඤ්චවිඤ්ඤාණ ධාතු 5 ඉවත් කර, රූප, සද්ද, ගන්ධ, රස, ඵොට්ඨබ්බ ධාතු 5 එක් කළා; මනෝධාතුව පඤ්චද්වාරාවර්ජන සිත 1 ලෙසත්, මනෝවිඤ්ඤාණධාතුව ඉතිරි සිත් 56 ලෙසත් නිවැරදි කළා.',
          en: 'Upādinnā dhammā: sound is not kamma-born, so the sound base/element was removed, and the omitted mind base (32 mundane resultant cittas) and mind-consciousness element (20 mundane resultant cittas) were added; the mind element was corrected to the 2 receiving cittas only. Anupādinnā dhammā: the 5 resultant two-fold-five consciousness elements were removed and the visible form, sound, odour, taste and tangible elements added; the mind element was corrected to the 1 five-door adverting citta and the mind-consciousness element to the remaining 56 cittas.',
          my: 'ဥပါဒိန္နဓမ္မ: သဒ္ဒသည် ကမ္မဇ မဟုတ်သောကြောင့် သဒ္ဒာယတန/ဓာတ်ကို ဖယ်ရှားပြီး ချန်ထားခဲ့သော မနာယတန (လောကီဝိပါက်စိတ် ၃၂) နှင့် မနောဝိညာဏဓာတ် (လောကီဝိပါက်စိတ် ၂၀) တို့ကို ထည့်ထားသည်။ မနောဓာတ်ကို သမ္ပဋိစ္ဆိန်းစိတ် ၂ ပါးသာ ဟု ပြင်ဆင်ထားသည်။ အနုပါဒိန္နဓမ္မ: ဝိပါက်ဖြစ်သော ဒွိပဉ္စဝိညာဏဓာတ် ၅ ကို ဖယ်ရှားပြီး ရူပ၊ သဒ္ဒ၊ ဂန္ဓ၊ ရသ၊ ဖောဋ္ဌဗ္ဗဓာတ် ၅ ကို ထည့်ထားသည်။ မနောဓာတ်ကို ပဉ္စဒွါရာဝဇ္ဇန်းစိတ် ၁ ဟုလည်းကောင်း၊ မနောဝိညာဏဓာတ်ကို ကျန်စိတ် ၅၆ ဟုလည်းကောင်း ပြင်ဆင်ထားသည်။',
          zh: '执受法：声非业生，因此删除声处/声界，并补上遗漏的意处（32 个世间果报心）及意识界（20 个世间果报心）；意界更正为仅 2 个领受心。非执受法：删除属于果报的双五识界 5 种，补上色、声、香、味、触 5 界；意界更正为 1 个五门转向心，意识界更正为其余 56 个心。',
          'zh-Hant': '執受法：聲非業生，因此刪除聲處/聲界，並補上遺漏的意處（32 個世間果報心）及意識界（20 個世間果報心）；意界更正為僅 2 個領受心。非執受法：刪除屬於果報的雙五識界 5 種，補上色、聲、香、味、觸 5 界；意界更正為 1 個五門轉向心，意識界更正為其餘 56 個心。'
        },
        before: 'අනුපාදින්නා — චක්ඛුවිඤ්ඤාණ ධාතුව … කායවිඤ්ඤාණ ධාතුව',
        after: 'අනුපාදින්නා — රූප, සද්ද, ගන්ධ, රස, ඵොට්ඨබ්බ ධාතු; මනෝ ධාතුව: පඤ්චද්වාරාවර්ජන සිත 1; මනෝවිඤ්ඤාණ ධාතුව: ඉතිරි සිත් 56',
        link: 'matika/duka-matika.html?g=10&d=14&k=1'
      },
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '10. මහන්තර දුකය', 'චිත්තසම්පයුත්ත දුකය', 'චිත්තවිප්පයුත්තා ධම්මා'],
        what: {
          si: 'ස්වරූපාර්ථය (පොතේ දෝෂය): චිත්තවිප්පයුත්තා ධම්මවලට චෛතසික අයත් නොවන බැවින් “දෙපණස් චෛතසික ද” ඉවත් කළා. සටහන 1 හි පද බෙදීම “මහත් + අන්තර + දුක” → “මහන්ත + අන්තර + දුක” ලෙස නිවැරදි කළා.',
          en: 'Svarūpārtha (an error in the book): cetasikas do not belong to citta-vippayuttā dhammā, so “the 52 cetasikas” was removed. In note 1, the word division “mahat + antara + duka” was corrected to “mahanta + antara + duka”.',
          my: 'သဘာဝအနက် (စာအုပ်အမှား): စိတ္တဝိပ္ပယုတ္တဓမ္မ၌ စေတသိက် မပါဝင်သောကြောင့် “စေတသိက် ၅၂” ကို ဖယ်ရှားထားသည်။ မှတ်ချက် ၁ ရှိ ပုဒ်ခွဲခြင်းကို “မဟန္တ + အန္တရ + ဒုက” ဟု ပြင်ဆင်ထားသည်။',
          zh: '自性义（原书错误）：心不相应法中不包括心所，因此删除了“52 心所”。注 1 中的词的分解由“mahat + antara + duka”更正为“mahanta + antara + duka”。',
          'zh-Hant': '自性義（原書錯誤）：心不相應法中不包括心所，因此刪除了「52 心所」。注 1 中的詞的分解由「mahat + antara + duka」更正為「mahanta + antara + duka」。'
        },
        before: 'ස්වරූපාර්ථ වශයෙන්: දෙපණස් චෛතසික ද, අටවිසි රූපය ද, නිර්වාණ ධාතුව ද ලැබෙන්නාහ.',
        after: 'ස්වරූපාර්ථ වශයෙන්: අටවිසි රූපය ද, නිර්වාණ ධාතුව ද ලැබෙන්නාහ.',
        link: 'matika/duka-matika.html?g=10&d=4&k=1'
      }
    ]
  },
  {
    id: '2026-12-08',
    date: '2026-12-08',
    title: {
      si: 'චිත්ත පරමාර්ථය — රූපවීථියේ කලාප නාමයක් නිවැරදි කිරීම',
      en: 'Citta paramattha — correction of a kalāpa name in the rūpa-vīthi section',
      my: 'စိတ်ပရမတ် — ရူပဝီထိအပိုင်းရှိ ကလာပ်အမည်တစ်ခု ပြင်ဆင်ချက်',
      zh: '心胜义法 — 色路部分一处色聚名称的订正',
      'zh-Hant': '心勝義法 — 色路部分一處色聚名稱的訂正'
    },
    items: [
      {
        areas: ['paramattha'],
        where: ['චිත්තවීථි', 'රූපවීථි', 'හැඳින්වීම'],
        what: {
          si: '“ශුද්ධනවක” නමින් කලාපයක් නැත (ශුද්ධාෂ්ටකය අට රූපයකි). අදහස් කළේ ශබ්දයද සහිත රූප නවය වූ “ශබ්දනවක” කලාපයයි. ඉංග්‍රීසි පරිවර්තනයද “sound nonad” ලෙස නිවැරදි කළා.',
          en: 'There is no kalāpa called “suddhanavaka” (the pure octad has eight rūpas). What is meant is the sound nonad (saddanavaka). The English translation was corrected from “pure nonad” to “sound nonad”.',
          my: '“သုဒ္ဓနဝက” ဟူသော ကလာပ် မရှိပါ (သုဒ္ဓဋ္ဌကတွင် ရုပ် ၈ ပါးသာ ရှိသည်)။ ရည်ညွှန်းသည်မှာ သဒ္ဒနဝက ကလာပ်ဖြစ်သည်။ အင်္ဂလိပ်ဘာသာပြန်ကိုလည်း “sound nonad” ဟု ပြင်ဆင်ခဲ့သည်။',
          zh: '并无名为“纯九法聚”的色聚（纯八法聚只有八色）。所指的是声九法聚（saddanavaka）。英文译文也已由“pure nonad”改为“sound nonad”。',
          'zh-Hant': '並無名為「純九法聚」的色聚（純八法聚只有八色）。所指的是聲九法聚（saddanavaka）。英文譯文也已由「pure nonad」改為「sound nonad」。'
        },
        before: 'ශුද්ධනවක, ලහුතාදෙකාදසක කලාප ආදිය',
        after: 'ශබ්දනවක, ලහුතාදෙකාදසක කලාප ආදිය',
        link: 'paramattha/citta.html#sec-vithi'
      }
    ]
  }
];
