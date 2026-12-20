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
    id: '2026-12-20-8',
    date: '2026-12-20',
    title: {
      si: 'තික මාතිකා — 20. අජ්ඣත්ත ත්‍රිකය: සත්‍ය විනිර්මුක්ත චෛතසික ගණන් උපරිම ගණන් බව',
      en: 'Tika Mātikā — 20. Ajjhatta triplet: counts of cetasikas outside the truths are maximum counts',
      my: 'တိကမာတိကာ — ၂၀။ အဇ္ဈတ္တတိက — သစ္စာမှ လွတ်သော စေတသိက် အရေအတွက်များသည် အများဆုံး အရေအတွက်ဖြစ်ခြင်း',
      zh: '三法论母 — 20. 内三法：谛所不摄心所的数目为最多数目',
      'zh-Hant': '三法論母 — 20. 內三法：諦所不攝心所的數目為最多數目'
    },
    items: [
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '20. අජ්ඣත්ත ත්‍රිකය', 'සංග්‍රහ විස්තරය'],
        what: {
          si: 'පද තුනේම සංග්‍රහ විස්තරයේ සත්‍ය විනිර්මුක්ත චෛතසික ගණන් (මාර්ග සිත්වල 28, ඵල සිත්වල 36) සෑම සිතකම ඇති ගණන් නොව උපරිම ගණන් බව සඳහන් කළා (උසස් ධ්‍යාන මාර්ග/ඵලවල ඊට අඩුයි). සිංහල අක්ෂර දෝෂයක් ද නිවැරදි කළා.',
          en: 'In the summary explanation of all three terms, the counts of cetasikas outside the truths (28 in the path cittas, 36 in the fruition cittas) are now marked as maximum counts, not counts found in every citta (they are fewer in the higher-jhāna paths and fruitions). A Sinhala spelling error was also corrected.',
          my: 'ပုဒ် ၃ ပုဒ်လုံး၏ သင်္ဂဟ အသေးစိတ်တွင် သစ္စာမှ လွတ်သော စေတသိက် အရေအတွက် (မဂ်စိတ်၌ ၂၈၊ ဖိုလ်စိတ်၌ ၃၆) သည် စိတ်တိုင်း၌ရှိသော အရေအတွက် မဟုတ်ဘဲ အများဆုံး အရေအတွက်ဖြစ်ကြောင်း ဖော်ပြပြီ (အထက်ဈာန် မဂ်ဖိုလ်တို့၌ ၎င်းထက်နည်းသည်)။ စင်ဟာလ စာလုံးပေါင်း အမှားတစ်ခုကိုလည်း ပြင်ဆင်ပြီ။',
          zh: '在三个词的摄义说明中，谛所不摄心所的数目（道心中 28、果心中 36）现注明为最多数目，而非每一心皆有之数（较高禅那的道、果中少于此数）。另更正了一处僧伽罗文拼写错误。',
          'zh-Hant': '在三個詞的攝義說明中，諦所不攝心所的數目（道心中 28、果心中 36）現註明為最多數目，而非每一心皆有之數（較高禪那的道、果中少於此數）。另更正了一處僧伽羅文拼寫錯誤。'
        },
        before: 'මාර්ගාංග 8 හැර ඉතිරි චෛතසික 28 සහ ඵල සිත් 4 හි චෛතසික 36 සත්‍ය විනිර්මුක්තයි',
        after: 'මාර්ගාංග හැර ඉතිරි චෛතසික (උපරිම 28) සහ ඵල සිත් 4 හි චෛතසික (උපරිම 36) සත්‍ය විනිර්මුක්තයි',
        link: 'matika/tika-matika.html?t=19&p=0&open=sangraha'
      }
    ]
  },
  {
    id: '2026-12-20-7',
    date: '2026-12-20',
    title: {
      si: 'තික මාතිකා — 20. අජ්ඣත්ත ත්‍රිකය: ගොචරජ්ඣත්ත අර්ථය, බහිද්ධ නිරුක්තිය සහ මාර්ගාංග',
      en: 'Tika Mātikā — 20. Ajjhatta triplet: meaning of gocarajjhatta, etymology of bahiddhā and the path factors',
      my: 'တိကမာတိကာ — ၂၀။ အဇ္ဈတ္တတိက — ဂေါစရဇ္ဈတ္တ၏ အနက်၊ ဗဟိဒ္ဓါ၏ နိရုတ္တိနှင့် မဂ္ဂင်',
      zh: '三法论母 — 20. 内三法：所行境内的含义、外的词源与道支',
      'zh-Hant': '三法論母 — 20. 內三法：所行境內的含義、外的詞源與道支'
    },
    items: [
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '20. අජ්ඣත්ත ත්‍රිකය', 'අජ්ඣත්තා ධම්මා', 'විශේෂ සටහන්'],
        what: {
          si: 'ගොචරජ්ඣත්තය ෂඩාරම්මණ ලෙස දක්වා තිබුණි. අට්ඨසාලිනියට සහ මූලටීකාවට අනුව එය ධ්‍යාන සිතට ගෝචර වූ කසිණාදි අරමුණ, කර්මස්ථානය හෝ නිර්වාණය ලෙස නිවැරදි කළා. විසයජ්ඣත්තය බුදුවරුන්ගේ ඊශ්වර ස්ථානය බවද එක් කළා.',
          en: 'Gocarajjhatta had been given as the six objects. Corrected, following the Aṭṭhasālinī and the Mūlaṭīkā, to the object that is the domain of jhāna citta: a kasiṇa or similar object, the meditation subject, or Nibbāna. Added that visayajjhatta is the Buddhas\' sovereign place.',
          my: 'ဂေါစရဇ္ဈတ္တကို အာရုံခြောက်ပါးဟု ဖော်ပြထားခဲ့သည်။ အဋ္ဌသာလိနီနှင့် မူလဋီကာအရ ဈာနစိတ်၏ ကျက်စားရာ ဖြစ်သော ကသိုဏ်းစသော အာရုံ၊ ကမ္မဋ္ဌာန်း သို့မဟုတ် နိဗ္ဗာန်ဟု ပြင်ဆင်ပြီ။ ဝိသယဇ္ဈတ္တသည် ဘုရားရှင်တို့၏ အချုပ်အခြာနေရာ ဖြစ်ကြောင်းလည်း ထည့်သွင်းပြီ။',
          zh: '所行境内原作“六种所缘”。依《殊胜义注》与《根本复注》更正为禅那心所行之境，即遍处等所缘、业处或涅槃。并补充境内为诸佛的主权之处。',
          'zh-Hant': '所行境內原作“六種所緣”。依《殊勝義註》與《根本復註》更正為禪那心所行之境，即遍處等所緣、業處或涅槃。並補充境內為諸佛的主權之處。'
        },
        before: '(1) ගොචරජ්ඣත්ත — ආරම්මණ වන අජ්ඣත්ත ෂඩාරම්මණයෝ ය.',
        after: '(1) ගොචරජ්ඣත්ත — ධ්‍යාන සිතට ගෝචර වූ කසිණාදි අරමුණ, කර්මස්ථානය හෝ නිර්වාණය ය.',
        link: 'matika/tika-matika.html?t=19&p=0&open=vishesha'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '20. අජ්ඣත්ත ත්‍රිකය', 'බහිද්ධා ධම්මා', 'නිරුක්ති විශ්ලේෂණය'],
        what: {
          si: 'අනින්ද්‍රියබද්ධ ධර්ම "සත්ව සන්තානයන් හා සම්බන්ධ" ලෙස දක්වා තිබුණි. ඒවා කිසිදු සත්ව සන්තානයකට අයත් නොවන බව නිවැරදි කළා. පදයේ කෙටි විස්තරයේ සහ ස්වරූපාර්ථයේ අනින්ද්‍රියබද්ධ රූප වෙනම දැක්වුවා.',
          en: 'Dhammas not bound to the faculties had been described as "connected with the continuities of beings". Corrected: they belong to no being\'s continuity. The rūpas not bound to the faculties are now named separately in the term\'s summary and essential meaning.',
          my: 'အနိန္ဒြိယဗဒ္ဓ ဓမ္မများကို “သတ္တဝါတို့၏ သန္တာန်နှင့် ဆက်စပ်သော” ဟု ဖော်ပြထားခဲ့သည်။ ၎င်းတို့သည် မည်သည့် သတ္တဝါ၏ သန္တာန်တွင်မျှ မပါဝင်ကြောင်း ပြင်ဆင်ပြီ။ ပုဒ်၏ အကျဉ်းနှင့် သရူပတ္ထတွင် အနိန္ဒြိယဗဒ္ဓ ရုပ်များကို သီးခြား ဖော်ပြပြီ။',
          zh: '不与诸根相连之法原被说成“与有情相续相关联”。更正为：它们不属于任何有情的相续。并在此术语的概要与自性义中单独列出不与诸根相连的色。',
          'zh-Hant': '不與諸根相連之法原被說成“與有情相續相關聯”。更正為：它們不屬於任何有情的相續。並在此術語的概要與自性義中單獨列出不與諸根相連的色。'
        },
        before: 'ඒ අජ්ඣත්ත ධර්මයන්ගෙන් බැහැරව ඇති සත්ව සන්තානයන් හා සම්බන්ධ ඉන්ද්‍රියබද්ධ ධර්මයෝ ද අනින්ද්‍රියබද්ධ ධර්මයෝ ද',
        after: 'ඒ අජ්ඣත්ත ධර්මයන්ට බාහිර වූ, අන් සත්වයන්ගේ සන්තානයන්හි ඇති ඉන්ද්‍රියබද්ධ ධර්මයෝ ද කිසිදු සත්ව සන්තානයකට අයත් නොවන අනින්ද්‍රියබද්ධ ධර්මයෝ ද',
        link: 'matika/tika-matika.html?t=19&p=1&open=nirukthi'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '20. අජ්ඣත්ත ත්‍රිකය', 'සංග්‍රහ විස්තරය'],
        what: {
          si: 'සංග්‍රහ විස්තරයේ මාර්ගාංග ගණන සත්‍ය වගුවට ගළපා, එක් සිතක මාර්ගාංග 8 හෝ 7 බැගින් බව එක් කළා. (පද 1, 2, 3)',
          en: 'Aligned the path-factor count in the summary with the truths table, adding that each citta has 8 or 7 path factors. (Terms 1, 2, 3)',
          my: 'သင်္ဂဟ အသေးစိတ်ရှိ မဂ္ဂင် အရေအတွက်ကို သစ္စာဇယားနှင့် ကိုက်ညီအောင် ပြုလုပ်ပြီး စိတ်တစ်ခုစီ၌ မဂ္ဂင် ၈ ပါး သို့မဟုတ် ၇ ပါး ရှိကြောင်း ထည့်သွင်းပြီ။ (ပုဒ် ၁၊ ၂၊ ၃)',
          zh: '使摄的详解中的道支数与谛表一致，并补充每一心有 8 支或 7 支道支。（术语 1、2、3）',
          'zh-Hant': '使攝的詳解中的道支數與諦表一致，並補充每一心有 8 支或 7 支道支。（術語 1、2、3）'
        },
        before: 'ලෝකෝත්තර මාර්ග සිත් 4 හි මාර්ගාංග 8 = මාර්ග සත්‍යය',
        after: 'ලෝකෝත්තර මාර්ග සිත් 4 හි මාර්ගාංග 8 (එක් සිතක 8 හෝ 7 බැගින්) = මාර්ග සත්‍යය',
        link: 'matika/tika-matika.html?t=19&p=0&open=sangraha'
      }
    ]
  },
  {
    id: '2026-12-20-6',
    date: '2026-12-20',
    title: {
      si: 'තික මාතිකා — 21. අජ්ඣත්තාරම්මණ ත්‍රිකය: ත්‍රිකමුක්ත ධර්ම, විග්‍රහය සහ සත්‍ය විස්තරය',
      en: 'Tika Mātikā — 21. Ajjhattārammaṇa triplet: dhammas outside the triplet, word analysis and truths',
      my: 'တိကမာတိကာ — ၂၁။ အဇ္ဈတ္တာရမ္မဏတိက — တိကမှ လွတ်သော တရားများ၊ ဝိဂြိုဟ်နှင့် သစ္စာ',
      zh: '三法论母 — 21. 内所缘三法：离三法之法、词义分解与谛',
      'zh-Hant': '三法論母 — 21. 內所緣三法：離三法之法、詞義分解與諦'
    },
    items: [
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '21. අජ්ඣත්තාරම්මණ ත්‍රිකය', 'බහිද්ධාරම්මණා ධම්මා'],
        what: {
          si: 'ආකිඤ්චඤ්ඤායතන සිත් පද දෙකට නොව, පද තුනටම අයත් නොවන බව ධම්මසඞ්ගණී පාළියට අනුව නිවැරදි කළා.',
          en: 'Corrected according to the Dhammasaṅgaṇī: the base-of-nothingness cittas belong to none of the three terms, not just to neither of two.',
          my: 'ဓမ္မသင်္ဂဏီပါဠိအရ အာကိဉ္စညာယတနစိတ်များသည် ပုဒ်နှစ်ခုသာမက ပုဒ်သုံးခုလုံးတွင် မပါဝင်ကြောင်း ပြင်ဆင်ပြီ။',
          zh: '依《法集论》更正：无所有处心不属于三个术语中的任何一个，而非仅不属于两个。',
          'zh-Hant': '依《法集論》更正：無所有處心不屬於三個術語中的任何一個，而非僅不屬於兩個。'
        },
        before: 'අජ්ඣත්තාරම්මණ සහ බහිද්ධාරම්මණ යන පද දෙකට ම අයත් නොවේ',
        after: 'අජ්ඣත්තාරම්මණ, බහිද්ධාරම්මණ සහ අජ්ඣත්තබහිද්ධාරම්මණ යන පද තුනට ම අයත් නොවේ',
        link: 'matika/tika-matika.html?t=20&p=1&open=vishesha'
      },
      {
        areas: ['tika'],
        type: 'add',
        where: ['තික මාතිකා', '21. අජ්ඣත්තාරම්මණ ත්‍රිකය', 'බහිද්ධාරම්මණා ධම්මා', 'සංග්‍රහ විස්තරය'],
        what: {
          si: 'සත්‍ය විස්තරයට සත්‍ය විනිර්මුක්ත ධර්ම එක් කළා.',
          en: 'Added the dhammas free from the truths to the truth section.',
          my: 'သစ္စာဖွင့်ဆိုချက်၌ သစ္စာမှ လွတ်သော တရားများကို ထည့်ပြီ။',
          zh: '在谛的说明中加入了谛所不摄的法。',
          'zh-Hant': '在諦的說明中加入了諦所不攝的法。'
        },
        after: '(ලෝකෝත්තර සිත් 8, මාර්ග සිත් 4 හි මාර්ගාංග 8 හැර ඉතිරි චෛතසික 28 සහ ඵල සිත් 4 හි චෛතසික 36 සත්‍ය විනිර්මුක්තයි.)',
        link: 'matika/tika-matika.html?t=20&p=1&open=sangraha'
      },
      {
        areas: ['tika'],
        type: 'add',
        where: ['තික මාතිකා', '21. අජ්ඣත්තාරම්මණ ත්‍රිකය', 'ත්‍රිකමුක්ත ධර්ම'],
        what: {
          si: 'ත්‍රිකමුක්ත ධර්මවලට පාලි සාධකය සහ රූප, නිර්වාණය මුක්ත වීමට හේතුව එක් කළා.',
          en: 'Added the Pali evidence for the dhammas outside the triplet, and the reason why rūpas and Nibbāna are outside it.',
          my: 'တိကမှ လွတ်သော တရားများအတွက် ပါဠိ အထောက်အထားနှင့် ရုပ်၊ နိဗ္ဗာန်တို့ လွတ်ရသည့် အကြောင်းကို ထည့်ပြီ။',
          zh: '加入了离三法之法的巴利依据，以及色与涅槃离于三法的原因。',
          'zh-Hant': '加入了離三法之法的巴利依據，以及色與涅槃離於三法的原因。'
        },
        after: '"ආකිඤ්චඤ්ඤායතනං න වත්තබ්බං අජ්ඣත්තාරම්මණන්තිපි, බහිද්ධාරම්මණන්තිපි, අජ්ඣත්තබහිද්ධාරම්මණන්තිපි. රූපඤ්ච නිබ්බානඤ්ච අනාරම්මණා" (ධම්මසඞ්ගණී පාළිය, අට්ඨකථාකණ්ඩය)',
        link: 'matika/tika-matika.html?t=20&p=2'
      },
      {
        areas: ['tika'],
        type: 'add',
        where: ['තික මාතිකා', '21. අජ්ඣත්තාරම්මණ ත්‍රිකය', 'අජ්ඣත්තාරම්මණා ධම්මා', 'නිරුක්ති විශ්ලේෂණය'],
        what: {
          si: 'මච්ඡරිය පහේ අර්ථ එක් කළා.',
          en: 'Added the meanings of the five kinds of avarice (macchariya).',
          my: 'မစ္ဆရိယ ၅ ပါး၏ အဓိပ္ပာယ်များကို ထည့်ပြီ။',
          zh: '加入了五种悭的含义。',
          'zh-Hant': '加入了五種慳的含義。'
        },
        after: '(1) ආවාස මච්ඡරිය — වාසස්ථානය පිළිබඳ මසුරු බව (2) කුල මච්ඡරිය — තමාගේ දායක පවුල්වලට, නෑ පවුල්වලට අන්‍ය භික්ෂූන්ගේ පැමිණීම අකැමැති බව (3) ලාභ මච්ඡරිය — අන්‍යයන් සිවුපසය ලබනවාට අකැමැති බව (4) වණ්ණ මච්ඡරිය — ශරීර වර්ණය හා ගුණ වර්ණය පිළිබඳ මසුරු බව (5) ධම්ම මච්ඡරිය — තමා දත් ධර්මය අන්‍ය භික්ෂූන් දැන ගන්නවාට අකැමැති බව.',
        link: 'matika/tika-matika.html?t=20&p=0&open=nirukthi'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '21. අජ්ඣත්තාරම්මණ ත්‍රිකය'],
        what: {
          si: 'අක්ෂර වින්‍යාසය සහ වචන දෝෂ නිවැරදි කළා.',
          en: 'Corrected spelling and wording.',
          my: 'စာလုံးပေါင်းနှင့် စကားလုံး အမှားများကို ပြင်ဆင်ပြီ။',
          zh: '更正了拼写与用词。',
          'zh-Hant': '更正了拼寫與用詞。'
        },
        before: 'ඇතුලත් | එකම අනේකාන්ත ධර්ම පමණක්',
        after: 'ඇතුළත් | අනේකාන්ත ධර්ම පමණක්',
        link: 'matika/tika-matika.html?t=20&p=2'
      }
    ]
  },
  {
    id: '2026-12-20-5',
    date: '2026-12-20',
    title: {
      si: 'තික මාතිකා — 20. අජ්ඣත්ත ත්‍රිකය: රූප 28 පැහැදිලි කිරීම සහ පරිවර්තන',
      en: 'Tika Mātikā — 20. Ajjhatta triplet: the 28 rūpas clarified and translations corrected',
      my: 'တိကမာတိကာ — ၂၀။ အဇ္ဈတ္တတိက — ရုပ် ၂၈ ပါး ရှင်းလင်းချက်နှင့် ဘာသာပြန်များ',
      zh: '三法论母 — 20. 内三法：28 种色的说明与译文更正',
      'zh-Hant': '三法論母 — 20. 內三法：28 種色的說明與譯文更正'
    },
    items: [
      {
        areas: ['tika'],
        type: 'add',
        where: ['තික මාතිකා', '20. අජ්ඣත්ත ත්‍රිකය', 'අජ්ඣත්තා ධම්මා', 'අභිධෙය්‍යාර්ථ විස්තරය'],
        what: {
          si: 'මෙම පදයේ රූප 28 ට ස්වකීය සන්තානයෙහි ඇති ඉන්ද්‍රියබද්ධ රූප පමණක් අයත් බව පැහැදිලි කළා.',
          en: 'Clarified that only rūpas bound to the faculties in one\'s own continuity belong to the 28 rūpas of this term.',
          my: 'ဤပုဒ်၏ ရုပ် ၂၈ ပါး၌ မိမိ၏ သန္တာန်ရှိ ဣန္ဒြိယဗဒ္ဓ ရုပ်များသာ ပါဝင်ကြောင်း ရှင်းလင်းစွာ ဖော်ပြပြီ။',
          zh: '阐明此术语的 28 种色中只包括自己相续中与诸根相连的色。',
          'zh-Hant': '闡明此術語的 28 種色中只包括自己相續中與諸根相連的色。'
        },
        after: 'ස්වකීය සන්තානයෙහි ඇති ඉන්ද්‍රියබද්ධ රූප පමණක් මෙයට අයත් වේ. අනින්ද්‍රියබද්ධ රූප ඒකාන්ත බහිද්ධ ධර්ම බැවින් මෙහි නොලැබේ.',
        link: 'matika/tika-matika.html?t=19&p=0&open=abhidheya'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '20. අජ්ඣත්ත ත්‍රිකය', 'බහිද්ධා ධම්මා', 'නිරුක්ති විශ්ලේෂණය'],
        what: {
          si: 'අනින්ද්‍රියබද්ධ ධර්ම සත්ව සන්තානවලට සම්බන්ධ යැයි හැඟෙන පරිවර්තන (ඉංග්‍රීසි, බුරුම, චීන) නිවැරදි කළා. සිංහල පාඨය වෙනස් වී නැත.',
          en: 'Corrected the English, Burmese and Chinese translations, which implied that dhammas not bound to the faculties are connected with the continua of beings. The Sinhala text is unchanged.',
          my: 'အနိန္ဒြိယဗဒ္ဓ ဓမ္မများသည် သတ္တဝါတို့၏ သန္တာန်နှင့် ဆက်စပ်သည်ဟု အဓိပ္ပာယ်ရနိုင်သော အင်္ဂလိပ်၊ မြန်မာ၊ တရုတ် ဘာသာပြန်များကို ပြင်ဆင်ပြီ။ စင်ဟာလစာသား မပြောင်းလဲပါ။',
          zh: '更正了英文、缅文与中文译文：原译文使人误以为不与诸根相连的法也与有情相续相连。僧伽罗文未改动。',
          'zh-Hant': '更正了英文、緬文與中文譯文：原譯文使人誤以為不與諸根相連的法也與有情相續相連。僧伽羅文未改動。'
        },
        before: 'Dhammas bound to faculties (indriyabaddha) and dhammas not bound to faculties (anindriyabaddha), connected with the continua of beings other than the ajjhatta dhammas, are called "bahiddhā"',
        after: 'Outside the ajjhatta dhammas, both the dhammas bound to faculties (indriyabaddha), connected with the continua of other beings, and the dhammas not bound to faculties (anindriyabaddha) are called "bahiddhā"',
        link: 'matika/tika-matika.html?t=19&p=1&open=nirukthi'
      }
    ]
  },
  {
    id: '2026-12-20-4',
    date: '2026-12-20',
    title: {
      si: 'තික මාතිකා — 20. අජ්ඣත්ත ත්‍රිකය: සත්‍ය විනිර්මුක්ත ධර්ම සහ පාලි සාධකය',
      en: 'Tika Mātikā — 20. Ajjhatta triplet: dhammas free from the truths and Pali evidence',
      my: 'တိကမာတိကာ — ၂၀။ အဇ္ဈတ္တတိက — သစ္စာမှ လွတ်သော တရားများနှင့် ပါဠိ အထောက်အထား',
      zh: '三法论母 — 20. 内三法：谛所不摄的法与巴利依据',
      'zh-Hant': '三法論母 — 20. 內三法：諦所不攝的法與巴利依據'
    },
    items: [
      {
        areas: ['tika'],
        type: 'add',
        where: ['තික මාතිකා', '20. අජ්ඣත්ත ත්‍රිකය'],
        what: {
          si: 'පද තුනේම සත්‍ය විස්තරයට සත්‍ය විනිර්මුක්ත ධර්ම (ලෝකෝත්තර සිත් 8 සහ අදාළ චෛතසික) එක් කළා.',
          en: 'The dhammas free from the truths (the 8 supramundane cittas and the relevant cetasikas) were added to the truth section of all three terms.',
          my: 'ပုဒ်သုံးပုဒ်လုံး၏ သစ္စာဖွင့်ဆိုချက်၌ သစ္စာမှ လွတ်သော တရားများ (လောကုတ္တရာစိတ် ၈ ပါးနှင့် သက်ဆိုင်ရာ စေတသိက်များ) ကို ထည့်ပြီ။',
          zh: '在三个术语的谛说明中加入了谛所不摄的法（8 个出世间心及相关心所）。',
          'zh-Hant': '在三個術語的諦說明中加入了諦所不攝的法（8 個出世間心及相關心所）。'
        },
        after: '(ලෝකෝත්තර සිත් 8, මාර්ග සිත් 4 හි මාර්ගාංග 8 හැර ඉතිරි චෛතසික 28 සහ ඵල සිත් 4 හි චෛතසික 36 සත්‍ය විනිර්මුක්තයි.)',
        link: 'matika/tika-matika.html?t=19&p=0&open=sangraha'
      },
      {
        areas: ['tika'],
        type: 'add',
        where: ['තික මාතිකා', '20. අජ්ඣත්ත ත්‍රිකය', 'බහිද්ධා ධම්මා', 'නිරුක්ති විශ්ලේෂණය'],
        what: {
          si: 'අනින්ද්‍රියබද්ධ රූප සහ නිර්වාණය ඒකාන්ත බහිද්ධ ධර්ම බවට ධම්මසඞ්ගණී පාළි සාධකය එක් කළා.',
          en: 'Added the Dhammasaṅgaṇī Pali evidence that rūpas not bound to the faculties and Nibbāna are exclusively bahiddhā dhammas.',
          my: 'အနိန္ဒြိယဗဒ္ဓ ရုပ်များနှင့် နိဗ္ဗာန်သည် ဧကန္တ ဗဟိဒ္ဓဓမ္မများ ဖြစ်ကြောင်း ဓမ္မသင်္ဂဏီပါဠိ အထောက်အထားကို ထည့်ပြီ။',
          zh: '加入了《法集论》巴利依据，说明不与诸根相连的色与涅槃纯属外法。',
          'zh-Hant': '加入了《法集論》巴利依據，說明不與諸根相連的色與涅槃純屬外法。'
        },
        after: 'පාලි සාධකය: "අනින්ද්‍රියබද්ධරූපඤ්ච නිබ්බානඤ්ච බහිද්ධා" (ධම්මසඞ්ගණී පාළිය, අට්ඨකථාකණ්ඩය).',
        link: 'matika/tika-matika.html?t=19&p=1&open=nirukthi'
      },
      {
        areas: ['tika'],
        type: 'add',
        where: ['තික මාතිකා', '20. අජ්ඣත්ත ත්‍රිකය', 'අජ්ඣත්තබහිද්ධා ධම්මා', 'අභිධෙය්‍යාර්ථ විස්තරය'],
        what: {
          si: 'මෙම පදයේ රූප 28 ට ඉන්ද්‍රියබද්ධ රූප පමණක් අයත් බව පැහැදිලි කළා.',
          en: 'Clarified that only rūpas bound to the faculties belong to the 28 rūpas of this term.',
          my: 'ဤပုဒ်၏ ရုပ် ၂၈ ပါး၌ ဣန္ဒြိယဗဒ္ဓ ရုပ်များသာ ပါဝင်ကြောင်း ရှင်းလင်းစွာ ဖော်ပြပြီ။',
          zh: '阐明此术语的 28 种色中只包括与诸根相连的色。',
          'zh-Hant': '闡明此術語的 28 種色中只包括與諸根相連的色。'
        },
        after: 'සත්ව සන්තානයන්හි ඇති ඉන්ද්‍රියබද්ධ රූප පමණක් මෙයට අයත් වේ. අනින්ද්‍රියබද්ධ රූප ඒකාන්ත බහිද්ධ ධර්ම බැවින් මෙහි නොලැබේ.',
        link: 'matika/tika-matika.html?t=19&p=2&open=abhidheya'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '20. අජ්ඣත්ත ත්‍රිකය'],
        what: {
          si: 'සිංහල අක්ෂර වින්‍යාස දෝෂ නිවැරදි කළා.',
          en: 'Sinhala spelling errors were corrected.',
          my: 'စင်ဟာလ စာသား၏ စာလုံးပေါင်း အမှားများကို ပြင်ဆင်ပြီ။',
          zh: '更正了僧伽罗文中的拼写错误。',
          'zh-Hant': '更正了僧伽羅文中的拼寫錯誤。'
        },
        before: 'ඇතුලත් | දෙපණස්',
        after: 'ඇතුළත් | දෙපනස්',
        link: 'matika/tika-matika.html?t=19&p=2&open=nirukthi'
      }
    ]
  },
  {
    id: '2026-12-20-3',
    date: '2026-12-20',
    title: {
      si: 'තික මාතිකා — 19. අතීතාරම්මණ ත්‍රිකය: ත්‍රිකමුක්ත ප්‍රඥප්ති අනේකාන්ත කාණ්ඩය',
      en: 'Tika Mātikā — 19. Atītārammaṇa triplet: the triplet-free group with concepts non-exclusively as object',
      my: 'တိကမာတိကာ — ၁၉။ အတီတာရမ္မဏတိက — ပညတ်ကို မမုချ အာရုံပြုသော တိကမှ လွတ်သော အုပ်စု',
      zh: '三法论母 — 19. 缘过去所缘三法：离三法中不定以概念为所缘的一组',
      'zh-Hant': '三法論母 — 19. 緣過去所緣三法：離三法中不定以概念為所緣的一組'
    },
    items: [
      {
        areas: ['tika'],
        type: 'add',
        where: ['තික මාතිකා', '19. අතීතාරම්මණ ත්‍රිකය', 'පච්චුප්පන්නාරම්මණා ධම්මා', 'ත්‍රිකමුක්ත ධර්ම'],
        what: {
          si: 'ත්‍රිකමුක්ත ලැයිස්තුවෙන් මගහැරී තිබූ "ප්‍රඥප්ති අනේකාන්ත" කාණ්ඩය (සිත් 31, චෛතසික 49) එක් කළා. ධම්මසඞ්ගණී පාළියේ මෙම සිත් "සියා න වත්තබ්බා" ලෙස දක්වා ඇත.',
          en: 'The missing group "concepts non-exclusively" (31 cittas, 49 cetasikas) was added to the triplet-free list. The Dhammasaṅgaṇī Pāḷi describes these cittas as "siyā na vattabbā".',
          my: 'တိကမှ လွတ်သော စာရင်း၌ ကျန်ခဲ့သော “ပညတ်ကို မမုချ အာရုံပြုသော” အုပ်စု (စိတ် ၃၁ ပါး၊ စေတသိက် ၄၉ ပါး) ကို ထည့်ပြီ။ ဓမ္မသင်္ဂဏီပါဠိ၌ ဤစိတ်များကို “သိယာ န ဝတ္တဗ္ဗာ” ဟု ဟောထားသည်။',
          zh: '在离三法的列表中补入了遗漏的“不定以概念为所缘”一组（31 个心、49 个心所）。《法集论》巴利将这些心说为“siyā na vattabbā”。',
          'zh-Hant': '在離三法的列表中補入了遺漏的「不定以概念為所緣」一組（31 個心、49 個心所）。《法集論》巴利將這些心說為「siyā na vattabbā」。'
        },
        after: 'ප්‍රඥප්ති අනේකාන්ත — අකුසල් සිත් 12, මහාකුසල් සිත් 8, මහාක්‍රියා සිත් 8, මනෝද්වාරාවජ්ජනය, අභිඥා 2 (සිත් 31), විරති හැර චෛතසික 49.',
        link: 'matika/tika-matika.html?t=18&p=2'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '19. අතීතාරම්මණ ත්‍රිකය', 'පච්චුප්පන්නාරම්මණා ධම්මා'],
        what: {
          si: 'මනෝවිඤ්ඤාණ ධාතුවට සිත් ගණන (43) එක් කළා.',
          en: 'The citta count (43) was added to the mind-consciousness element.',
          my: 'မနောဝိညာဏဓာတ်တွင် စိတ်အရေအတွက် (၄၃) ကို ထည့်ပြီ။',
          zh: '在意识界中加入了心的数目（43）。',
          'zh-Hant': '在意識界中加入了心的數目（43）。'
        },
        before: 'මනෝවිඤ්ඤාණ ධාතුව: ඉතිරි පච්චුප්පන්නාරම්මණ සිත්',
        after: 'මනෝවිඤ්ඤාණ ධාතුව: ඉතිරි පච්චුප්පන්නාරම්මණ සිත් 43',
        link: 'matika/tika-matika.html?t=18&p=2'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '19. අතීතාරම්මණ ත්‍රිකය', 'අනාගතාරම්මණා ධම්මා', 'විශේෂ සටහන්'],
        what: {
          si: 'අනාගත ධර්ම පමණක් ඒකාන්තයෙන් අරමුණු කරන සිත් නොමැති බව පැහැදිලි කර, ධම්මසඞ්ගණී පාළි සාධකය එක් කළා.',
          en: 'Clarified that no citta invariably takes future dhammas alone as object, and added the Dhammasaṅgaṇī Pali evidence.',
          my: 'အနာဂတဓမ္မများကိုသာ မုချ အာရုံပြုသော စိတ်များ မရှိကြောင်း ရှင်းလင်းစွာ ဖော်ပြပြီး ဓမ္မသင်္ဂဏီပါဠိ သာဓကကို ထည့်ပြီ။',
          zh: '阐明没有必定只以未来诸法为所缘的心，并加入了《法集论》巴利依据。',
          'zh-Hant': '闡明沒有必定只以未來諸法為所緣的心，並加入了《法集論》巴利依據。'
        },
        before: 'අනාගත ධර්ම සම්පූර්ණයෙන්ම අරමුණු කරන සිත් නොමැත.',
        after: 'අනාගත ධර්ම පමණක් ඒකාන්තයෙන් අරමුණු කරන සිත් නොමැත: "නියොගා අනාගතාරම්මණා නත්ථි" (ධම්මසඞ්ගණී පාළිය, අට්ඨකථාකණ්ඩය).',
        link: 'matika/tika-matika.html?t=18&p=1&open=vishesha'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '19. අතීතාරම්මණ ත්‍රිකය', 'අතීතාරම්මණා ධම්මා', 'විශේෂ සටහන්'],
        what: {
          si: 'විරති චෛතසික අත්හැරීමේ සටහනේ සිංහල භාෂා දෝෂයක් නිවැරදි කළා.',
          en: 'Corrected a Sinhala language error in the note on leaving out the abstinence cetasikas.',
          my: 'ဝိရတီစေတသိက်များ ချန်လှပ်ခြင်းဆိုင်ရာ မှတ်ချက်၌ စင်ဟာလ ဘာသာစကား အမှားတစ်ခုကို ပြင်ဆင်ပြီ။',
          zh: '更正了关于略去离心所之注释中的一处僧伽罗文语言错误。',
          'zh-Hant': '更正了關於略去離心所之註釋中的一處僧伽羅文語言錯誤。'
        },
        before: 'ප්‍රථම සහ දෙවන පදයන් විරතිය අතහැර',
        after: 'ප්‍රථම සහ දෙවන පදයන්හි විරතිය අතහැර',
        link: 'matika/tika-matika.html?t=18&p=0&open=vishesha'
      }
    ]
  },
  {
    id: '2026-12-20-2',
    date: '2026-12-20',
    title: {
      si: 'තික මාතිකා — 19. අතීතාරම්මණ ත්‍රිකය: නිරුක්ති විශ්ලේෂණය වඩා පැහැදිලි කිරීම',
      en: 'Tika Mātikā — 19. Atītārammaṇa triplet: clearer etymological analysis',
      my: 'တိကမာတိကာ — ၁၉။ အတီတာရမ္မဏတိက — ဝစနတ္ထ ခွဲခြမ်းစိတ်ဖြာချက်ကို ပိုမိုရှင်းလင်းစေခြင်း',
      zh: '三法论母 — 19. 缘过去所缘三法：词源解析更清楚',
      'zh-Hant': '三法論母 — 19. 緣過去所緣三法：詞源解析更清楚'
    },
    items: [
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '19. අතීතාරම්මණ ත්‍රිකය'],
        what: {
          si: 'අතීතාරම්මණා පදයේ නිරුක්තිය "අතීතං, ආරම්මණං, එතෙසං, අත්ථි" ලෙස වචනයෙන් වචනය විවරණය කළා; බහුබ්බීහි සමාසය බව සහ ලෝකෝත්තර සිත් අයත් නොවන බව එක් කළා. "අතීත ධර්ම" යනු කුමක්ද යන්න පැහැදිලි කරන නව කාඩ්පතක් එක් කළා.',
          en: 'The etymology of atītārammaṇā is now explained word by word ("atītaṃ, ārammaṇaṃ, etesaṃ, atthi"), noting that it is a bahubbīhi compound and that supramundane cittas do not belong here. A new card explains what "past dhammas" are.',
          my: 'အတီတာရမ္မဏာ ပုဒ်၏ ဝစနတ္ထကို "အတီတံ၊ အာရမ္မဏံ၊ ဧတေသံ၊ အတ္ထိ" ဟု စကားလုံးအလိုက် ရှင်းပြပြီ။ ဗဟုဗ္ဗီဟိသမာသ်ဖြစ်ကြောင်းနှင့် လောကုတ္တရာစိတ်တို့ မပါဝင်ကြောင်း ထည့်ပြီ။ "အတိတ်ဓမ္မ" ဆိုသည်မှာ ဘာလဲ ရှင်းပြသော ကတ်အသစ် ထည့်ပြီ။',
          zh: 'atītārammaṇā 一词的词源现逐词解说（“atītaṃ、ārammaṇaṃ、etesaṃ、atthi”），并注明其为有财释复合词、出世间心不属于此。新增一张卡片说明何谓“过去之法”。',
          'zh-Hant': 'atītārammaṇā 一詞的詞源現逐詞解說（「atītaṃ、ārammaṇaṃ、etesaṃ、atthi」），並註明其為有財釋複合詞、出世間心不屬於此。新增一張卡片說明何謂「過去之法」。'
        },
        before: 'අර්ථය: අතීත නාම රූප ස්කන්ධයන් අරමුණු කරන්නා වූ ධර්මයෝ "අතීතාරම්මණ" නම් වෙති.',
        after: 'අර්ථය: "අතීතං" (අතීත වූ ධර්මයක්) "ආරම්මණං" (අරමුණ) "එතෙසං" (මේ සිත් චෛතසිකයන්ට) "අත්ථි" (ඇත්තේ ය). එබැවින් අතීත ධර්මයක් අරමුණ කොට උපදින සිත් සහ චෛතසික "අතීතාරම්මණ" නම් වෙති.',
        link: 'matika/tika-matika.html?t=18&p=0&open=nirukthi'
      }
    ]
  },
  {
    id: '2026-12-20',
    date: '2026-12-20',
    title: {
      si: 'තික මාතිකා — 19. අතීතාරම්මණ ත්‍රිකය: ආයතන/ධාතු ගණන සහ ත්‍රිකමුක්ත මාතෘකා',
      en: 'Tika Mātikā — 19. Atītārammaṇa triplet: base/element count and triplet-free headings',
      my: 'တိကမာတိကာ — ၁၉။ အတီတာရမ္မဏတိက — အာယတန/ဓာတ် အရေအတွက်နှင့် တိကမှ လွတ်သော ခေါင်းစဉ်များ',
      zh: '三法论母 — 19. 缘过去所缘三法：处/界数目及离三法部分的标题',
      'zh-Hant': '三法論母 — 19. 緣過去所緣三法：處/界數目及離三法部分的標題'
    },
    items: [
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '19. අතීතාරම්මණ ත්‍රිකය'],
        what: {
          si: 'අතීතාරම්මණා පදයේ මනායතනය සහ මනෝවිඤ්ඤාණ ධාතුවට සිත් ගණන (49) එක් කළා. ත්‍රිකමුක්ත කොටසේ නිර්වාණ අරමුණු මාතෘකා "අප්‍රමාණ්‍ය" (චෛතසික නාමය) වෙනුවට "අප්‍රමාණ" (නිර්වාණය) ලෙස නිවැරදි කළා. සිංහල භාෂා දෝෂ කිහිපයක් ද නිවැරදි කළා.',
          en: 'The citta count (49) was added to the mind base and mind-consciousness element of the term atītārammaṇā. In the triplet-free section, the Nibbāna-object headings were corrected from "appamaññā" (the cetasika name) to "appamāṇa" (Nibbāna). A few Sinhala language errors were also corrected.',
          my: 'အတီတာရမ္မဏာ ပုဒ်၏ မနာယတနနှင့် မနောဝိညာဏဓာတ်တွင် စိတ်အရေအတွက် (၄၉) ကို ထည့်ပြီ။ တိကမှ လွတ်သော အပိုင်း၌ နိဗ္ဗာန်အာရုံ ခေါင်းစဉ်များကို “အပ္ပမညာ” (စေတသိက်အမည်) အစား “အပ္ပမာဏ” (နိဗ္ဗာန်) ဟု ပြင်ဆင်ပြီ။ စင်ဟာလ ဘာသာစကား အမှားငယ်အချို့ကိုလည်း ပြင်ဆင်ပြီ။',
          zh: '在 atītārammaṇā 一词的意处与意识界中加入了心的数目（49）。在离三法部分中，以涅槃为所缘的标题由“无量心所”（appamaññā）更正为“无量法”（appamāṇa，即涅槃）。另更正了若干僧伽罗文语言错误。',
          'zh-Hant': '在 atītārammaṇā 一詞的意處與意識界中加入了心的數目（49）。在離三法部分中，以涅槃為所緣的標題由「無量心所」（appamaññā）更正為「無量法」（appamāṇa，即涅槃）。另更正了若干僧伽羅文語言錯誤。'
        },
        before: 'මනායතනය: අතීතාරම්මණ සිත් | අප්‍රමාණ්‍ය (ලෝකෝත්තර / නිර්වාණ) ඒකාන්ත',
        after: 'මනායතනය: අතීතාරම්මණ සිත් 49 | අප්‍රමාණ (ලෝකෝත්තර / නිර්වාණ) ඒකාන්ත',
        link: 'matika/tika-matika.html?t=18&p=0'
      }
    ]
  },
  {
    id: '2026-12-19-2',
    date: '2026-12-19',
    title: {
      si: 'තික මාතිකා — 17. උප්පන්න ත්‍රිකය: පාරිසේස නයේ උදාහරණය සහ ත්‍රිකමුක්ත පාලි සාධකය',
      en: 'Tika Mātikā — 17. Uppanna triplet: the example of the pārisesa method and the Pāli evidence for the triplet-free dhamma',
      my: 'တိကမာတိကာ — ၁၇။ ဥပ္ပန္နတိက — ပါရိသေသနည်း၏ ဥပမာနှင့် တိကမှ လွတ်သော တရား၏ ပါဠိ အထောက်အထား',
      zh: '三法论母 — 17. 已生三法：余残法之例及离三法之法的巴利依据',
      'zh-Hant': '三法論母 — 17. 已生三法：餘殘法之例及離三法之法的巴利依據'
    },
    items: [
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '17. උප්පන්න ත්‍රිකය'],
        what: {
          si: 'පාරිසේස නයේ උදාහරණයේ "සමාරකං" යන්නෙන් දිව්‍ය භූමි පස ගැනෙන බව කියා තිබුණි. "සමාරකං" යන්නෙන් වශවර්තී භූමිය ද, "සදෙවකං" යන්නෙන් ඉතිරි දිව්‍ය භූමි පස ද ගැනෙන බව නිවැරදි කළා (පොත, 94 පිටුව). ත්‍රිකමුක්ත පාලි සාධකය "නිබ්බානං න වත්තබ්බං උප්පන්නන්තිපි, අනුප්පන්නන්තිපි, උප්පාදිනොතිපි" ලෙස සම්පූර්ණ කර, මූලාශ්‍රය "ධම්මසඞ්ගණී පාළිය, අට්ඨකථාකණ්ඩය" ලෙස නිවැරදි කළා.',
          en: 'In the example of the pārisesa method it was said that the five deva realms are taken by "samārakaṃ". Corrected: "samārakaṃ" takes the Vasavattī realm, and "sadevakaṃ" the remaining five deva realms (book, p. 94). The Pāli evidence for the triplet-free dhamma was completed as "nibbānaṃ na vattabbaṃ uppannantipi, anuppannantipi, uppādinotipi", and its source corrected to the Aṭṭhakathākaṇḍa of the Dhammasaṅgaṇī Pāḷi.',
          my: 'ပါရိသေသနည်း၏ ဥပမာ၌ “သမာရကံ” ဖြင့် နတ်ဘုံ ငါးဘုံကို ယူသည်ဟု ဆိုထားခဲ့သည်။ “သမာရကံ” ဖြင့် ဝသဝတ္တီဘုံကို၊ “သဒေဝကံ” ဖြင့် ကျန်နတ်ဘုံ ငါးဘုံကို ယူသည်ဟု ပြင်ဆင်ပြီ (စာအုပ်၊ စာမျက်နှာ ၉၄)။ တိကမှ လွတ်သော တရား၏ ပါဠိ အထောက်အထားကို “နိဗ္ဗာနံ န ဝတ္တဗ္ဗံ ဥပ္ပန္နန္တိပိ၊ အနုပ္ပန္နန္တိပိ၊ ဥပ္ပါဒိနောတိပိ” ဟု ပြည့်စုံစေပြီး မူရင်းကို ဓမ္မသင်္ဂဏီ ပါဠိ၊ အဋ္ဌကထာကဏ္ဍ ဟု ပြင်ဆင်ပြီ။',
          zh: '余残法之例原说以“samārakaṃ”取五个天界。已更正为：“samārakaṃ”取他化自在天，“sadevakaṃ”取其余五个天界（书中第94页）。离三法之法的巴利依据已补全为“nibbānaṃ na vattabbaṃ uppannantipi, anuppannantipi, uppādinotipi”，出处更正为《法集论》巴利的注释品（Aṭṭhakathākaṇḍa）。',
          'zh-Hant': '餘殘法之例原說以「samārakaṃ」取五個天界。已更正為：「samārakaṃ」取他化自在天，「sadevakaṃ」取其餘五個天界（書中第94頁）。離三法之法的巴利依據已補全為「nibbānaṃ na vattabbaṃ uppannantipi, anuppannantipi, uppādinotipi」，出處更正為《法集論》巴利的註釋品（Aṭṭhakathākaṇḍa）。'
        },
        before: '"සමාරකං" යන වචනයෙන් අවශේෂ දිව්‍ය භූමි පස ගනු ලැබේ',
        after: '"සමාරකං" යන වචනයෙන් වශවර්තී භූමිය ගන්නා බැවින් "සදෙවකං" යන වචනයෙන් අවශේෂ දිව්‍ය භූමි පස ගනු ලැබේ',
        link: 'matika/tika-matika.html?t=16&p=1'
      }
    ]
  },
  {
    id: '2026-12-19',
    date: '2026-12-19',
    title: {
      si: 'තික මාතිකා — 18. අතීත ත්‍රිකය: පද බෙදීම, භාෂා දෝෂ සහ ත්‍රිකමුක්ත පාලි සාධකය',
      en: 'Tika Mātikā — 18. Atīta triplet: word division, language errors and Pāli evidence for the triplet-free dhamma',
      my: 'တိကမာတိကာ — ၁၈။ အတီတတိက — ပုဒ်ခွဲခြင်း၊ ဘာသာစကား အမှားများနှင့် တိကမှ လွတ်သော တရား၏ ပါဠိ အထောက်အထား',
      zh: '三法论母 — 18. 过去三法：词分解、语言错误及离三法之法的巴利依据',
      'zh-Hant': '三法論母 — 18. 過去三法：詞分解、語言錯誤及離三法之法的巴利依據'
    },
    items: [
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '18. අතීත ත්‍රිකය'],
        what: {
          si: 'අතීතා පදයේ පද බෙදීම ලෙස නිරුක්ති වාක්‍යය ("අතික්කමිත්වා + ඉතො ගතා") යෙදී තිබුණි; එය "අති + ඉත + ආ ධම්මා" ලෙස නිවැරදි කළා. "වන්නාවූ" → "වන්නා වූ", "\'අනාගතා\' නම් වෙති" → "\'අනාගත\' නම් වෙති", "හේතූන්වලට" → "හේතූන්ට", "පැමිණෙනු ලබන්නා වූ" → "පැමිණෙන්නා වූ", "ත්‍රික මුක්ත" → "ත්‍රිකමුක්ත" ලෙස නිවැරදි කර, ත්‍රිකමුක්ත කොටසට ධම්මසඞ්ගණී පාලි සාධකය එක් කළා.',
          en: 'The word division of the term atītā gave the etymological phrase ("atikkamitvā + ito gatā"); it was corrected to "ati + ita + ā dhammā". Minor Sinhala language errors were corrected, and the Dhammasaṅgaṇī Pāli evidence was added to the triplet-free section.',
          my: 'အတီတာ ပုဒ်၏ ပုဒ်ခွဲခြင်းတွင် နိရုတ္တိ ဝါကျ (“အတိက္ကမိတွာ + ဣတော ဂတာ”) ကို ထည့်ထားခဲ့သည်။ ၎င်းကို “အတိ + ဣတ + အာ ဓမ္မာ” ဟု ပြင်ဆင်ပြီ။ စင်ဟာလ ဘာသာစကား အမှားငယ်များကို ပြင်ဆင်ပြီး တိကမှ လွတ်သော တရား အပိုင်းတွင် ဓမ္မသင်္ဂဏီ ပါဠိ အထောက်အထားကို ထည့်ပြီ။',
          zh: 'atītā 一词的词分解原写为词源句（“atikkamitvā + ito gatā”），已更正为“ati + ita + ā dhammā”。另更正了僧伽罗文的若干语言错误，并在离三法部分加入了《法集论》的巴利依据。',
          'zh-Hant': 'atītā 一詞的詞分解原寫為詞源句（「atikkamitvā + ito gatā」），已更正為「ati + ita + ā dhammā」。另更正了僧伽羅文的若干語言錯誤，並在離三法部分加入了《法集論》的巴利依據。'
        },
        before: 'පද බෙදීම: අතික්කමිත්වා + ඉතො ගතා = අතීතා ධම්මා',
        after: 'පද බෙදීම: අති + ඉත + ආ ධම්මා = අතීතා ධම්මා',
        link: 'matika/tika-matika.html?t=17&p=0'
      }
    ]
  },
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
    title: {
      si: 'සුත්තන්ත මාතිකා — අනෙකුත් භාෂා පරිවර්තන දෝෂ නිවැරදි කිරීම',
      en: 'Suttanta Mātikā — translation errors in the other languages corrected',
      my: 'သုတ္တန္တ မာတိကာ — အခြားဘာသာ ဘာသာပြန် အမှားများ ပြင်ဆင်ခြင်း',
      zh: '经教论母 — 更正其他语言的译文错误',
      'zh-Hant': '經教論母 — 更正其他語言的譯文錯誤'
    },
    items: [
      {
        areas: ['suttanta'],
        where: ['සුත්තන්ත මාතිකා'],
        what: {
          si: 'මද්දව පදයේ “කාය මුදුතා - චිත්ත මුදුතා චෛතසික දෙක” යන්න සියලු භාෂාවල “සංසිඳීම” (tranquillity / 轻安, එනම් පස්සද්ධි) ලෙස වැරදියට පරිවර්තනය වී තිබුණි. එය “මෘදු බව” (softness) ලෙස නිවැරදි කළා.',
          en: 'In the maddava term, “the two cetasikas kāyamudutā and cittamudutā” had been translated in every language as tranquillity (轻安, which is passaddhi). It now reads softness of the mental body and of the mind.',
          my: 'မဒ္ဒဝ ပုဒ်ရှိ ကာယမုဒုတာ၊ စိတ္တမုဒုတာ စေတသိက် နှစ်ပါးကို ငြိမ်းအေးခြင်း (ပဿဒ္ဓိ) ဟု မှားယွင်းစွာ ဘာသာပြန်ထားခဲ့သည်ကို နူးညံ့ခြင်း ဟု ပြင်ဆင်ခဲ့သည်။',
          zh: '柔和（maddava）一词中“身柔软与心柔软两个心所”在各语言中都被误译为“轻安”（即 passaddhi），现改为身柔软与心柔软。',
          'zh-Hant': '柔和（maddava）一詞中「身柔軟與心柔軟兩個心所」在各語言中都被誤譯為「輕安」（即 passaddhi），現改為身柔軟與心柔軟。'
        },
        before: 'The two cetasikas: tranquillity (softness) of body and of mind.',
        after: 'The two cetasikas kāyamudutā and cittamudutā (softness of the mental body and of the mind).',
        link: 'matika/suttanta-matika.html?d=23&p=1'
      },
      {
        areas: ['suttanta'],
        where: ['සුත්තන්ත මාතිකා'],
        what: {
          si: 'ඉංග්‍රීසි, බුරුම සහ චීන පරිවර්තනවල තවත් දෝෂ 50 කට ආසන්න ප්‍රමාණයක් නිවැරදි කළා: “ශීලාදී ගුණයෙන් උසස් උතුමන්” (ආර්යයන් නොවේ), මාර්ග ඵල ඥාන (“දෙක” නොවේ), මනෝමය ඍද්ධිය, කිත්තිම නාම, පඤ්ඤත්තිපථා, විමුත්ති, චීන පද (知罪善巧, 是处善巧, 戒本, 经教, 有见, 和蔼, 戒思). පරිවර්තනය නොවූ “දත්ත නොමැත.” හා “N පද” පණිවුඩ ද පරිවර්තනය කළා.',
          en: 'About 50 more errors fixed in the English, Burmese and Chinese: persons superior in virtue (not noble ones), the path and fruition knowledges (not “two”), mind-made psychic power, kittima names, paññattipathā, vimutti, and Chinese terms (知罪善巧, 是处善巧, 戒本, 经教, 有见, 和蔼, 戒思). The untranslated “No data.” and “N terms” labels are now translated.',
          my: 'အင်္ဂလိပ်၊ မြန်မာနှင့် တရုတ် ဘာသာပြန်များရှိ အမှား ၅၀ ခန့်နှင့် ဘာသာမပြန်ရသေးသော “ဒေတာ မရှိပါ” နှင့် “ပုဒ် N ခု” စာသားများကို ပြင်ဆင်ခဲ့သည်။',
          zh: '另修正英文、缅文与中文约 50 处错误：德行等方面卓越的上位者（非圣者）、道智与果智（非“两种智”）、意所成神变智、假立名、paññattipathā、vimutti，以及中文术语（知罪善巧、是处善巧、戒本、经教、有见、和蔼、戒思）。并译出“无数据。”与“N 个术语”。',
          'zh-Hant': '另修正英文、緬文與中文約 50 處錯誤：德行等方面卓越的上位者（非聖者）、道智與果智（非「兩種智」）、意所成神變智、假立名、paññattipathā、vimutti，以及中文術語（知罪善巧、是處善巧、戒本、經教、有見、和藹、戒思）。並譯出「無數據。」與「N 個術語」。'
        },
        before: 'The two knowledges of path and fruition',
        after: 'The path and fruition knowledges'
      },
      {
        areas: ['suttanta'],
        where: ['සුත්තන්ත මාතිකා'],
        what: {
          si: 'සිංහල මූලයේ පාළි මුද්‍රණ දෝෂ දෙකක් නිවැරදි කළා: “උචචතෙ” → “උච්චතෙ”, “සමෙථො” → “සමථො”.',
          en: 'Two Pali typos in the Sinhala source fixed: “ucacate” → “uccate” and “sametho” → “samatho”.',
          my: 'စင်္ဟလ မူရင်းရှိ ပါဠိ စာလုံးပေါင်း အမှား နှစ်ခု (uccate, samatho) ကို ပြင်ဆင်ခဲ့သည်။',
          zh: '更正僧伽罗文原文中的两处巴利拼写错误：ucacate → uccate，sametho → samatho。',
          'zh-Hant': '更正僧伽羅文原文中的兩處巴利拼寫錯誤：ucacate → uccate，sametho → samatho。'
        },
        before: 'උචචතෙ‘ති',
        after: 'උච්චතෙ‘ති'
      }
    ]
  },
  {
    id: '2026-12-12-2',
    date: '2026-12-12',
    title: {
      si: 'දුක මාතිකා — අනෙකුත් භාෂා පරිවර්තන දෝෂ සහ පිට්ඨි දුකයේ ගණන් තුනක් නිවැරදි කිරීම',
      en: 'Duka Mātikā — translation errors in the other languages and three Piṭṭhi Duka counts corrected',
      my: 'ဒုက မာတိကာ — အခြားဘာသာ ဘာသာပြန် အမှားများနှင့် ပိဋ္ဌိဒုက အရေအတွက် သုံးခု ပြင်ဆင်ခြင်း',
      zh: '二法论母 — 更正其他语言的译文错误及背面二法中的三个数目',
      'zh-Hant': '二法論母 — 更正其他語言的譯文錯誤及背面二法中的三個數目'
    },
    items: [
      {
        areas: ['duka'],
        where: ['දුක මාතිකා'],
        what: {
          si: 'මිශ්‍රක දුකවල විස්තරය (“X දුකයෙහි Y දුකයාගේ Z පදය බහා සකස් වන මිශ්‍රක දුක”) ඉංග්‍රීසි, බුරුම සහ චීන පරිවර්තනවල වැරදි ලෙස, එනම් දුකයන් මාරු වී තිබුණි. සිංහලයේ අර්ථයට ගැළපෙන සේ සියලු මිශ්‍රක දුක (ස්ථාන 65 ක් පමණ) නිවැරදි කළා.',
          en: 'The description of each mixed duka (“formed by inserting term Z of duka Y into duka X”) had the dukas the wrong way round in the English, Burmese and Chinese. All mixed dukas (about 65 places) now follow the Sinhala.',
          my: 'ရောနှောဒုက တစ်ခုစီ၏ ဖော်ပြချက်တွင် ဒုကများ ပြောင်းပြန်ဖြစ်နေခဲ့သည်။ ရောနှောဒုက အားလုံး (နေရာ ၆၅ ခုခန့်) ကို စင်္ဟလစာအတိုင်း ပြင်ဆင်ခဲ့သည်။',
          zh: '英文、缅文与中文对每个混合二法的说明（“将第 Y 个二法的第 Z 项置入第 X 个二法而成”）把二法的先后弄反了；现已依僧伽罗文更正全部混合二法（约 65 处）。',
          'zh-Hant': '英文、緬文與中文對每個混合二法的說明（「將第 Y 個二法的第 Z 項置入第 X 個二法而成」）把二法的先後弄反了；現已依僧伽羅文更正全部混合二法（約 65 處）。'
        },
        before: 'A mixed duka formed by taking the second term of the second duka of the first.',
        after: 'A mixed duka formed by inserting the second term of the second duka into the first duka.'
      },
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '01. හේතු ගොච්ඡකය', '08. නීවරණ ගොච්ඡකය'],
        what: {
          si: 'චීන පරිවර්තනයේ අහේතුක සිත් 18 හි ස්වරූපාර්ථයේ මෝහය වැරදි ලෙස තිබුණි; එය “ඡන්දය හැර චෛතසික 12 ද, මෝහ මූල සිත් දෙකේ මෝහය ද” ලෙස නිවැරදි කළා. බුරුම පරිවර්තනයේ නීවරණ වර්ජිත චෛතසික 46 ලෙස තිබූ ගණන සිංහලයේ මෙන් 44 ලෙස නිවැරදි කළා.',
          en: 'In the Chinese, the essential meaning for the 18 rootless cittas had the delusion wrong; it now reads “the 12 cetasikas other than desire, and the delusion in the two delusion-rooted cittas”. In the Burmese, the count of cetasikas excluding the hindrances read 46; it is now 44, as in the Sinhala.',
          my: 'တရုတ်ဘာသာပြန်တွင် အဟိတ်စိတ် ၁၈ ပါး၏ မောဟ ဖော်ပြချက် မှားနေခဲ့သည်ကို ပြင်ဆင်ခဲ့သည်။ နီဝရဏ ကြဉ်သော စေတသိက် ၄၆ ပါးကို စင်္ဟလစာအတိုင်း ၄၄ ပါးဟု ပြင်ဆင်ခဲ့သည်။',
          zh: '中文中 18 个无因心的自性义把痴写错了，现改为“除欲之外的 12 个心所、两个痴根心中的痴”。缅文中除盖之外的心所数目原作 46，现依僧伽罗文改为 44。',
          'zh-Hant': '中文中 18 個無因心的自性義把癡寫錯了，現改為「除欲之外的 12 個心所、兩個癡根心中的癡」。緬文中除蓋之外的心所數目原作 46，現依僧伽羅文改為 44。'
        },
        before: 'စေတသိက် ၄၆ ပါး',
        after: 'စေတသိက် ၄၄ ပါး'
      },
      {
        areas: ['duka'],
        where: ['දුක මාතිකා'],
        what: {
          si: 'චීන පරිවර්තනයේ පද: චිත්තසමුට්ඨාන “心所生” වෙනුවට “心等起”, උපාදින්න “被执取” වෙනුවට “执受”, ස්වරූපාර්ථ “究竟义” වෙනුවට “自性义”, නීවරණ හා කායගන්ථ නම්, ඒකුප්පාද, අඤ්ඤසමාන චෛතසික. ඉංග්‍රීසියේ කලින් සොයාගත් දෝෂ 50 කට ආසන්න ප්‍රමාණයක් ද නිවැරදි කළා. පරිවර්තනය නොවූ “දුක N” ගණන, මිශ්‍රක දුක ශීර්ෂය සහ “ස්වරූපාර්ථය ඇතුළත් කර නැත” පණිවුඩය ද පරිවර්තනය කළා.',
          en: 'Chinese terms corrected: cittasamuṭṭhāna 心等起 (not 心所生), upādinna 执受 (not 被执取), svarūpārtha 自性义 (not 究竟义), hindrance and bodily-tie names, ekuppāda and the aññasamāna cetasikas. About 50 earlier English Duka errors are also fixed, and the untranslated “Duka N” count, mixed-duka heading and “Essential meaning not yet added” message are now translated.',
          my: 'တရုတ် ဝေါဟာရများ၊ အင်္ဂလိပ် အမှား ၅၀ ခန့်နှင့် ဘာသာမပြန်ရသေးသော ခေါင်းစဉ်များကို ပြင်ဆင်ခဲ့သည်။',
          zh: '更正中文术语：心等起（原作心所生）、执受（原作被执取）、自性义（原作究竟义）、盖与身系的名称、同生（ekuppāda）及通他心所。另修正约 50 处英文错误，并译出“二法 N”计数、混合二法标题及“尚未录入自性义”提示。',
          'zh-Hant': '更正中文術語：心等起（原作心所生）、執受（原作被執取）、自性義（原作究竟義）、蓋與身繫的名稱、同生（ekuppāda）及通他心所。另修正約 50 處英文錯誤，並譯出「二法 N」計數、混合二法標題及「尚未錄入自性義」提示。'
        },
        before: '心所生之法',
        after: '心等起之法'
      },
      {
        areas: ['duka'],
        where: ['දුක මාතිකා', '13. පිට්ඨි දුකය'],
        what: {
          si: 'සිංහල මූලයේ ම ගණන් තුනක් එම පදයේ ම අභිධෙය්‍ය ලැයිස්තුවට හා ගණනට පටහැනි විය: අවිතර්ක සිත් “සැට” → “සැටසය” (66), විතර්ක වර්ජිත චෛතසික “තෙතිස්” → “සත්තිස්” (37), විතර්ක විචාර වර්ජිත චෛතසික “තෙතිස්” → “සතිස්” (36). පරිවර්තන ද ඒ අනුව නිවැරදි කළා.',
          en: 'Three counts in the Sinhala source itself contradicted the term’s own denotation list and count: avitakka cittas “60” → 66, cetasikas excluding vitakka “33” → 37, and cetasikas excluding vitakka and vicāra “33” → 36. The translations now match.',
          my: 'စင်္ဟလ မူရင်းရှိ အရေအတွက် သုံးခုကို ပြင်ဆင်ခဲ့သည်- အဝိတက်စိတ် ၆၀ → ၆၆၊ ဝိတက် ကြဉ်သော စေတသိက် ၃၃ → ၃၇၊ ဝိတက် ဝိစာရ ကြဉ်သော စေတသိက် ၃၃ → ၃၆။',
          zh: '僧伽罗文原文中有三个数目与该词本身的所指义列表及计数相矛盾：无寻心“60”→ 66，除寻之外的心所“33”→ 37，除寻、伺之外的心所“33”→ 36。译文亦已相应更正。',
          'zh-Hant': '僧伽羅文原文中有三個數目與該詞本身的所指義列表及計數相矛盾：無尋心「60」→ 66，除尋之外的心所「33」→ 37，除尋、伺之外的心所「33」→ 36。譯文亦已相應更正。'
        },
        before: 'අවිතර්ක සිත් සැට දෙනා ද, විතර්ක වර්ජිත තෙතිස් චෛතසික',
        after: 'අවිතර්ක සිත් සැටසය දෙනා ද, විතර්ක වර්ජිත සත්තිස් චෛතසික',
        link: 'matika/duka-matika.html?g=13&d=5&k=1'
      }
    ]
  },
  {
    id: '2026-12-12-1',
    date: '2026-12-12',
    title: {
      si: 'තික මාතිකා — අනෙකුත් භාෂා පරිවර්තන දෝෂ නිවැරදි කිරීම',
      en: 'Tika Mātikā — translation errors in the other languages corrected',
      my: 'တိက မာတိကာ — အခြားဘာသာ ဘာသာပြန် အမှားများ ပြင်ဆင်ခြင်း',
      zh: '三法论母 — 更正其他语言的译文错误',
      'zh-Hant': '三法論母 — 更正其他語言的譯文錯誤'
    },
    items: [
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '22. සනිදස්සන ත්‍රිකය', 'අනිදස්සනසප්පටිඝා ධම්මා'],
        what: {
          si: '“දැකිය හැකි භාවය යන ආරම්මණ ශක්තිය නැත්තා වූ” යන්න රූපාරම්මණයට අයත් ලෙස ඉංග්‍රීසි, බුරුම සහ චීන පරිවර්තනවල තිබුණි. සිංහලයේ මෙන් එය සෙසු රූප 27 ට අයත් ලෙස නිවැරදි කළා.',
          en: 'The English, Burmese and Chinese said the visible-form object lacks the object-power of being visible. As in the Sinhala, it is now the remaining 27 rūpas that lack it.',
          my: 'မြင်နိုင်သော အာရုံစွမ်း မရှိခြင်းကို ရူပါရုံနှင့် ဆက်စပ်ထားခဲ့သည်။ စင်္ဟလစာအတိုင်း ကျန်သော ရုပ် ၂၇ ပါးနှင့် ဆက်စပ်အောင် ပြင်ဆင်ခဲ့သည်။',
          zh: '英文、缅文与中文曾把“缺乏可见之所缘力”说成是色所缘的性质；现已依僧伽罗文改为其余 27 种色的性质。',
          'zh-Hant': '英文、緬文與中文曾把「缺乏可見之所緣力」說成是色所緣的性質；現已依僧伽羅文改為其餘 27 種色的性質。'
        },
        before: 'the 27 rūpas other than the visible-form object, which lacks the object-power of being visible',
        after: 'the remaining 27 rūpas, which (unlike the visible-form object) lack the object-power of being visible',
        link: 'matika/tika-matika.html?t=21&p=1&open=abhidheya'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '01. කුසල ත්‍රිකය', 'කුසලා ධම්මා'],
        what: {
          si: 'කුස නම් ප්‍රඥාවෙන් “ගත යුතු, පැවැත්විය යුතු” යන්න කෙලෙස්වලට අයත් ලෙස පරිවර්තනවල තිබුණි. ලියාලිය යුත්තේ කෙලෙස් ද, ගත යුත්තේ හා පැවැත්විය යුත්තේ කුසල ධර්ම ද බව නිවැරදි කළා.',
          en: 'The translations said the defilements are to be taken up and maintained by wisdom. Now only the wearing away applies to the defilements; the kusala states are what is taken up and maintained.',
          my: 'ကိလေသာများကို ယူအပ်၊ ဆောင်ရွက်အပ်သည်ဟု ဖြစ်နေခဲ့သည်။ ယခု ယူအပ်၊ ဆောင်ရွက်အပ်သည်မှာ ကုသိုလ်တရားများဖြစ်ကြောင်း ပြင်ဆင်ခဲ့သည်။',
          zh: '译文曾说烦恼应由慧所取、所持；现已改为：烦恼应被磨灭，而善法应由此慧所取、所持行。',
          'zh-Hant': '譯文曾說煩惱應由慧所取、所持；現已改為：煩惱應被磨滅，而善法應由此慧所取、所持行。'
        },
        before: 'the defilements are to be worn away, taken up and maintained by that wisdom',
        after: 'the defilements are to be worn away by that wisdom, and these states are to be taken up and maintained by it',
        link: 'matika/tika-matika.html?t=0&p=0&open=nirukthi'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', '06. විතර්ක ත්‍රිකය', '16. මග්ගාරම්මණ ත්‍රිකය', '15. මිච්ඡත්ත ත්‍රිකය'],
        what: {
          si: 'තවත් අර්ථ දෝෂ: සම්ප්‍රයෝගය “සහජාත” ලෙස පැහැදිලි කර තිබීම (06), “මාර්ගය ප්‍රත්‍ය අර්ථයෙන් හේතු වේ” යන්න පෙරළී තිබීම (16), උපපජ්ජවේදනීය කර්මය “subsequently-effective” ලෙස තිබීම (15).',
          en: 'Other meaning errors: sampayoga was glossed with the words for sahajāta (06); “the path is a cause in the sense of a condition” was reversed (16); upapajjavedanīya kamma read as “subsequently-effective” (15).',
          my: 'အခြား အနက်အမှားများ (၀၆၊ ၁၆၊ ၁၅) ကို ပြင်ဆင်ခဲ့သည်။',
          zh: '其他意义错误：相应（sampayoga）曾以“俱生”解释（06）；“道以缘之义为其因”曾被颠倒（16）。',
          'zh-Hant': '其他意義錯誤：相應（sampayoga）曾以「俱生」解釋（06）；「道以緣之義為其因」曾被顛倒（16）。'
        },
        before: 'sampayoga — that is, by arising together and so on',
        after: 'sampayoga — that is, by way of same arising (ekuppāda) and so on',
        link: 'matika/tika-matika.html?t=5&p=0'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා'],
        what: {
          si: 'චීන පරිවර්තනයේ වචන දෝෂ: විසිට්ඨ “殊胜” (උසස්) ලෙස තිබීම, සංකිලෙසික “能杂染” ලෙස තිබීම, “නිවැරදි අර්ථ දැක්වීම” මාතෘකාව, නික්ෂේප කාණ්ඩය, මච්ඡරිය “අත් නොහැරීම”, සහ ඉංග්‍රීසියේ පරිවර්තනය නොකළ ප්‍රත්‍යුප්පන්න මාතෘකා.',
          en: 'Word errors, mostly in the Chinese: visiṭṭha as “excellent”, saṃkilesika as “able to defile”, the heading “Correct definition”, the Nikkhepa-kaṇḍa, macchariya “not left out”; and untranslated paccuppanna headings in the English.',
          my: 'တရုတ်နှင့် အင်္ဂလိပ် စကားလုံး အမှားအချို့ကို ပြင်ဆင်ခဲ့သည်။',
          zh: '中文用词错误：visiṭṭha 误作“殊胜”、saṃkilesika 误作“能杂染”、“正确的释义”标题、《法集论·概说品》、悭“不略去”等。',
          'zh-Hant': '中文用詞錯誤：visiṭṭha 誤作「殊勝」、saṃkilesika 誤作「能雜染」、「正確的釋義」標題、《法集論·概說品》、慳「不略去」等。'
        },
        before: '杂染且能杂染之法',
        after: '杂染且可杂染之法'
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
    title: {
      si: 'අනෙකුත් භාෂා පරිවර්තන — නැවත පරීක්ෂාවේ ඉතිරි වූ දෝෂ නිවැරදි කිරීම',
      en: 'Other-language translations — errors left after the re-check corrected',
      my: 'အခြားဘာသာ ဘာသာပြန်များ — ပြန်လည်စစ်ဆေးချက်မှ ကျန်ရှိသော အမှားများ ပြင်ဆင်ခြင်း',
      zh: '其他语言译文 — 更正复查后剩余的错误',
      'zh-Hant': '其他語言譯文 — 更正複查後剩餘的錯誤'
    },
    items: [
      {
        areas: ['paramattha'],
        where: ['චෛතසික', 'විරති 3'],
        what: {
          si: 'කාමාවචර කුසලයේ විරති ඡේදය පරිවර්තනවල කැපී තිබුණි. අවසන් වාක්‍ය තුන (කේලාම් කීමෙන් වැළකෙන විට බොරු කීමෙන් වැළකීමක් නොවීම, එක වරකට එක් විරතියක් පමණක් යෙදීම, රූපාවචර අරූපාවචර සිත්වල විරති නොයෙදීම) එක් කළා.',
          en: 'The paragraph on the abstinences in sense-sphere wholesome citta was cut short in the translations. The last three sentences (abstaining from malicious speech is not abstaining from lying; only one abstinence occurs at a time; the abstinences do not occur in fine-material and immaterial cittas) were added.',
          my: 'ကာမာဝစရကုသိုလ်ရှိ ဝိရတိ စာပိုဒ်သည် ဘာသာပြန်များတွင် ပြတ်တောက်နေခဲ့သည်။ နောက်ဆုံး ဝါကျသုံးကြောင်းကို ထည့်သွင်းခဲ့သည်။',
          zh: '欲界善心中关于离心所的段落在译文中被截断，现已补上最后三句（远离两舌时并非远离妄语；一次只有一个离心所；色界、无色界心中没有离心所）。',
          'zh-Hant': '欲界善心中關於離心所的段落在譯文中被截斷，現已補上最後三句（遠離兩舌時並非遠離妄語；一次只有一個離心所；色界、無色界心中沒有離心所）。'
        },
        before: '…one abstains from lying only, not from malicious speech and the rest.',
        after: '… For this reason, in sense-sphere wholesome citta only one abstinence cetasika occurs at a time, never two or three. …'
      },
      {
        areas: ['paramattha'],
        where: ['රූප'],
        what: {
          si: 'සම්භාර චක්ඛු පාඨයේ “සම්භව, සණ්ඨාන” වෙනුවට “saññāṇa” ලෙස තිබූ අතර සම්භාර 13ක් පමණක් පෙනුණි. සම්භාර 14 සහ සසම්භාර 44 නිවැරදිව දැක්වූවා.',
          en: 'The sasambhāra-cakkhu sentence had “saññāṇa” in place of “sambhava, saṇṭhāna” and listed only 13 constituents. It now gives the 14 constituents and the 44 with their constituents.',
          my: 'သသမ္ဘာရ စက္ခု စာသားတွင် “သမ္ဘဝ၊ သဏ္ဌာန” အစား “သညာဏ” ဟု ရှိခဲ့ပြီး သမ္ဘာရ ၁၃ ပါးသာ ပါခဲ့သည်။ ယခု သမ္ဘာရ ၁၄ ပါးနှင့် သသမ္ဘာရ ၄၄ ပါးကို ဖော်ပြထားသည်။',
          zh: '有资具眼一句曾以“saññāṇa”代替“sambhava、saṇṭhāna”，只列出 13 种构成要素；现已列出 14 种构成要素及连同构成要素的 44 种。',
          'zh-Hant': '有資具眼一句曾以「saññāṇa」代替「sambhava、saṇṭhāna」，只列出 13 種構成要素；現已列出 14 種構成要素及連同構成要素的 44 種。'
        },
        before: '… colour, odour, taste and ojā, saññāṇa, life, sex …',
        after: '… colour, odour, taste, ojā, sambhava, saṇṭhāna (shape), life, sex …; in detail … forty-four (44).'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', 'භාවනාය පහාතබ්බහෙතුකා'],
        what: {
          si: 'උද්ධච්ච සහගත සිතෙහි මෝහය ඉංග්‍රීසි, චීන සහ බුරුම පරිවර්තනවල ඇතුළත් දෙයක් ලෙස ගණන් කර තිබුණි. සිංහලයේ මෙන් එය හැරිය යුතු දේ අතරට ගත්තා.',
          en: 'The translations counted the moha in the restlessness citta as included. As in the Sinhala, it is now among the excluded items.',
          my: 'ဥဒ္ဓစ္စစိတ်ရှိ မောဟကို ဘာသာပြန်များတွင် ပါဝင်သည်ဟု ရေတွက်ခဲ့သည်။ စင်္ဟလစာအတိုင်း ယခု ချန်လှပ်ရမည့်အရာများထဲသို့ ထည့်ထားသည်။',
          zh: '译文曾把掉举心中的痴算作包含在内；现已依僧伽罗文把它列入应除去的部分。',
          'zh-Hant': '譯文曾把掉舉心中的癡算作包含在內；現已依僧伽羅文把它列入應除去的部分。'
        },
        before: 'together with the restlessness citta, the moha in the restlessness citta, and the 21 cetasikas excluding diṭṭhi',
        after: 'together with the restlessness citta and the 21 cetasikas excluding the moha in the restlessness citta, diṭṭhi',
        link: 'matika/tika-matika.html?t=8&p=1'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා', 'අප්පමාණාරම්මණා'],
        what: {
          si: '“අප්‍රමාණ ධර්ම” (ලෝකෝත්තර) සහ අප්පමඤ්ඤා චෛතසික යන දෙකටම එකම වචනය යොදා තිබුණි. ඉංග්‍රීසි සහ චීන පාඨවල දෙක වෙන් කර දැක්වූවා.',
          en: 'The same word was used both for the immeasurable (appamāṇa) dhammas and for the illimitable (appamaññā) cetasikas. The English and Chinese now tell the two apart.',
          my: 'အပ္ပမာဏ ဓမ္မများနှင့် အပ္ပမညာ စေတသိက်များအတွက် အင်္ဂလိပ်နှင့် တရုတ်တွင် စကားလုံးတစ်ခုတည်း သုံးခဲ့သည်။ ယခု ခွဲခြားထားသည်။',
          zh: '无量法（appamāṇa）与无量心所（appamaññā）曾用同一个词；现已在英文与中文中加以区分。',
          'zh-Hant': '無量法（appamāṇa）與無量心所（appamaññā）曾用同一個詞；現已在英文與中文中加以區分。'
        },
        before: 'Cittas that take the illimitable as object … (excluding the illimitables)',
        after: 'Cittas that take the immeasurable (appamāṇa) dhammas as object … (excluding the illimitables, appamaññā)',
        link: 'matika/tika-matika.html?t=12&p=2'
      },
      {
        areas: ['tika'],
        where: ['තික මාතිකා'],
        what: {
          si: 'ත්‍රික කිහිපයක ඉංග්‍රීසි/චීන දෝෂ: ද්විපඤ්ච විඤ්ඤාණ සිත් 10 “යුගල 10” ලෙස තිබීම (06), ත්‍රික පද තුනෙන්ම අත්හැරීම “එක් පදයකින්” ලෙස තිබීම (19), සිංහලයේ නැති “විස්තාර ක්‍රමය සලකා” යන කොටස (07).',
          en: 'Errors in a few triplets (English/Chinese): the 10 cittas of the two sets of five-sense consciousness read as “10 pairs” (06); excluded from all three terms read as excluded from “the term” (19); “the detailed method is considered” was added though the Sinhala does not say it (07).',
          my: 'တိက အချို့ရှိ အင်္ဂလိပ်/တရုတ် အမှားများကို ပြင်ဆင်ခဲ့သည် (၀၆၊ ၁၉၊ ၀၇)။',
          zh: '几个三法中的英文/中文错误：（06）双五识 10 心误作“10 对”；（19）从三个术语中都被除去误作从“此术语”除去；（07）多出僧伽罗文没有的“取详细的方式”。',
          'zh-Hant': '幾個三法中的英文／中文錯誤：（06）雙五識 10 心誤作「10 對」；（19）從三個術語中都被除去誤作從「此術語」除去；（07）多出僧伽羅文沒有的「取詳細的方式」。'
        },
        before: 'excluding the 10 pairs of five-sense consciousness',
        after: 'excluding the 10 cittas of the two sets of five-sense consciousness',
        link: 'matika/tika-matika.html?t=5&p=0'
      },
      {
        areas: ['suttanta'],
        where: ['සුත්තන්ත මාතිකා'],
        what: {
          si: 'පාපමිත්‍ර යනු පවිටු මිතුරන් ඇති තැනැත්තා බව (“නරක මිතුරා” ලෙස තිබුණි), සහ “ම සති චෛතසිකය” (එයම) “ද” ලෙස තිබූ තැන් නිවැරදි කළා.',
          en: 'pāpamitta now reads “one who has bad friends” (it said “a bad friend”), and “the mindfulness cetasika itself” replaces “too”.',
          my: 'pāpamitta နှင့် “သတိစေတသိက်ပင်” ဟူသော အင်္ဂလိပ်/တရုတ် စာသားများကို ပြင်ဆင်ခဲ့သည်။',
          zh: 'pāpamitta 改为“有恶友者”（原作“恶友”），“念心所也是”改为“即念心所本身”。',
          'zh-Hant': 'pāpamitta 改為「有惡友者」（原作「惡友」），「念心所也是」改為「即念心所本身」。'
        },
        before: 'is a bad friend (pāpamitta)',
        after: 'is called pāpamitta (one who has bad friends)'
      },
      {
        areas: ['paramattha'],
        where: ['රූප', 'චිත්තවීථි', 'නිබ්බාන'],
        what: {
          si: 'පරමාර්ථ පිටුවල ඉංග්‍රීසි/චීන දෝෂ: ඇසේ සීමාවේ “ඇතුළ මත්ථලුඞ්ගයෙන්” නැතිවීම සහ සිංහලයේ නැති කොටසක්; “එතෙක් ද?” “ඇයි?” ලෙස තිබීම සහ සිත් 46 ගණන නැතිවීම; වීථි (1+3) සහ ජීවිත කාලය චිත්තක්ෂණ 17 ඇති රූප 22; රුප්පන අර්ථයේ “ශීතාදි වචන ගැනීමේ බලයෙන්”; අනුප්පාද නිරෝධ; කෙසඟක පමණවත් දුර.',
          en: 'English/Chinese errors on the Paramattha pages: the inner boundary of the eye (the brain) was missing and an extra phrase added; “Is that all?” read as “Why so?” and the count of 46 cittas was missing; the (1+3) vīthis and the 22 rūpas that last seventeen mind-moments; ruppana “by force of the mention of cold and heat”; anuppāda-nirodha; “even a hair-tip’s breadth away”.',
          my: 'ပရမတ္ထ စာမျက်နှာများရှိ အင်္ဂလိပ်/တရုတ် အမှားများကို ပြင်ဆင်ခဲ့သည်။',
          zh: '胜义各页中的英文/中文错误：眼的内界（脑）缺失并多出一句；“仅此而已吗？”误作“为何如此？”且缺少 46 心之数；（1+3）心路及寿命为十七心刹那的 22 色；ruppana 的“由于提及寒热等”；不生之灭；“哪怕只有一根发梢那么远”。',
          'zh-Hant': '勝義各頁中的英文／中文錯誤：眼的內界（腦）缺失並多出一句；「僅此而已嗎？」誤作「為何如此？」且缺少 46 心之數；（1+3）心路及壽命為十七心剎那的 22 色；ruppana 的「由於提及寒熱等」；不生之滅；「哪怕只有一根髮梢那麼遠」。'
        },
        before: 'Why so? All the cittas that arise in those planes do not produce rūpa.',
        after: 'Is that all? None of the forty-six cittas that arise in those planes produce rūpa.'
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
  }
];
