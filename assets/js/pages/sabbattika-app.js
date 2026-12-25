// sabbattika-app.js — සබ්බත්ථික මාතිකා: දත්ත (sabbatika-data.js) ඇඳීම (matika/index.html?v=sabbattika)
// Accordion Toggle Function
function toggleAccordion(key) {
  const content = document.getElementById(`content-${key}`);
  const chevron = document.getElementById(`chevron-${key}`);
  const isHidden = content.classList.contains('hidden');

  if (isHidden) {
    content.classList.remove('hidden');
    chevron.style.transform = 'rotate(180deg)';
  } else {
    content.classList.add('hidden');
    chevron.style.transform = 'rotate(0deg)';
  }
}

function initSabbattika() {
  if (typeof sabbattikaMatika === 'undefined') {
    console.error('sabbattikaMatika හමු නොවීය. කරුණාකර sabbatika-data.js ගොනුව පරීක්ෂා කරන්න.');
    return;
  }

  const d = sabbattikaMatika;

  // 1. Introduction
  document.getElementById('intro-title').textContent = d.introduction.title;
  document.getElementById('intro-desc').textContent = d.introduction.description;

  // 2. Paramartha Dhamma
  document.getElementById('paramartha-title').textContent = d.paramarthaDhamma.title;
  document.getElementById('paramartha-note').textContent = d.paramarthaDhamma.note;
  document.getElementById('paramartha-list').innerHTML = d.paramarthaDhamma.items.map(item => `
    <div class="p-3 rounded-xl bg-amber-50/70 dark:bg-slate-700/50 border border-amber-200 dark:border-slate-600 flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="w-6 h-6 rounded-full bg-saffron-500/20 text-saffron-800 dark:text-saffron-300 text-xs font-bold flex items-center justify-center">${item.id}</span>
        <span class="pali-text font-bold text-maroon-900 dark:text-saffron-200 text-sm">${item.name}</span>
      </div>
      <span class="text-xs text-amber-900 dark:text-slate-300 font-semibold">${item.description}</span>
    </div>
  `).join('');

  // Helper for list rows
  const renderRows = (containerId, items) => {
    document.getElementById(containerId).innerHTML = items.map(item => `
      <div class="custom-row">
        <div class="flex items-center gap-2">
          <span class="w-5 h-5 rounded-full bg-saffron-500/20 text-saffron-800 dark:text-saffron-300 text-[11px] font-bold flex items-center justify-center shrink-0">${item.id}</span>
          <span class="pali-text font-semibold text-xs sm:text-sm text-maroon-900 dark:text-saffron-200">${item.name}</span>
        </div>
        <span class="text-xs text-amber-900 dark:text-slate-300 font-medium text-right">${item.description}</span>
      </div>
    `).join('');
  };

  // 3. Skandha (පෙරනිමියෙන් විවෘතව තබා ඇත)
  document.getElementById('skandha-title').textContent = d.skandha.title;
  renderRows('skandha-list', d.skandha.items);
  document.getElementById('chevron-skandha').style.transform = 'rotate(180deg)';

  // 4. Ayatana
  document.getElementById('ayatana-title').textContent = d.ayatana.title;
  renderRows('ayatana-list', d.ayatana.items);

  // 5. Dhatu
  document.getElementById('dhatu-title').textContent = d.dhatu.title;
  renderRows('dhatu-list', d.dhatu.items);

  // 6. Sacca
  document.getElementById('sacca-title').textContent = d.sacca.title;
  document.getElementById('sacca-list').innerHTML = d.sacca.items.map(item => `
    <div class="p-3 rounded-xl bg-amber-50/60 dark:bg-slate-700/40 border border-amber-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
      <div class="flex items-center gap-2">
        <span class="w-6 h-6 rounded-full bg-saffron-500 text-maroon-950 text-xs font-bold flex items-center justify-center shrink-0">${item.id}</span>
        <span class="pali-text font-bold text-sm text-maroon-900 dark:text-saffron-200">${item.name}</span>
      </div>
      <span class="text-xs text-amber-900 dark:text-slate-300 font-medium pl-8 sm:pl-0 justify-text">${item.description}</span>
    </div>
  `).join('');

  // 7. Marga Anga
  document.getElementById('marga-title').textContent = d.margaAnga.title;
  if (d.margaAnga.headers && d.margaAnga.headers.length >= 2) {
    document.getElementById('th-col-name').textContent = d.margaAnga.headers[0];
    document.getElementById('th-col-cetasika').textContent = d.margaAnga.headers[1];
  }
  document.getElementById('marga-table-body').innerHTML = d.margaAnga.items.map(m => `
    <tr class="hover:bg-amber-50/50 dark:hover:bg-slate-700/40 transition-colors">
      <td class="py-2.5 px-3 text-center text-xs font-bold text-saffron-800 dark:text-saffron-400">${m.id}</td>
      <td class="pali-text py-2.5 px-3 font-semibold text-xs sm:text-sm text-maroon-900 dark:text-saffron-100">${m.name}</td>
      <td class="py-2.5 px-3 text-xs text-amber-900 dark:text-slate-300">${m.cetasika}</td>
    </tr>
  `).join('');

  // 8. Classification
  const cls = d.tikaDukaClassification;
  document.getElementById('class-main-title').textContent = cls.title;

  // 8.I AdiLaddhaNama
  const adi = cls.categories.adiLaddhaNama;
  document.getElementById('naming-title').textContent = adi.title;
  document.getElementById('naming-desc').textContent = adi.description;
  document.getElementById('naming-note').textContent = adi.note;
  document.getElementById('naming-examples').innerHTML = adi.examples.map(ex => `
    <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2.5">
      <div class="flex items-center justify-between">
        <span class="pali-text font-bold text-maroon-900 dark:text-saffron-200 text-sm">${ex.name}</span>
        <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${ex.type === 'ආදිලබ්ධනාම' ? 'bg-amber-100 text-amber-900 dark:bg-amber-900/60 dark:text-amber-200' : 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-200'}">${ex.type}</span>
      </div>
      <div class="p-2.5 rounded-lg bg-amber-100/70 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800">
        <span class="block text-[10px] font-bold text-amber-800 dark:text-amber-300 uppercase mb-1">පාළි පාඨය:</span>
        <p class="pali-text text-xs sm:text-sm font-semibold text-amber-950 dark:text-amber-100 italic leading-relaxed">“${ex.pali}”</p>
      </div>
      <p class="text-xs text-slate-700 dark:text-slate-300 justify-text">${ex.description}</p>
    </div>
  `).join('');

  // 8.II Sappadesa Nippadesa
  const sn = cls.categories.sappadesaNippadesa;
  document.getElementById('sap-nip-title').textContent = sn.title;
  document.getElementById('sap-nip-desc').textContent = sn.description;
  document.getElementById('sap-nip-summary').textContent = sn.summary;

  // Sappadesa Tika
  document.getElementById('badge-sap-tika').textContent = `${sn.sappadesaTika.count} කි`;
  document.getElementById('desc-sap-tika').textContent = `“${sn.sappadesaTika.description}”`;
  document.getElementById('list-sap-tika').innerHTML = sn.sappadesaTika.items.map(item => `
    <span class="pali-text text-xs px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-rose-300 dark:border-rose-900 text-rose-900 dark:text-rose-200 font-semibold shadow-xs">${item}</span>
  `).join('');

  // Nippadesa Tika
  document.getElementById('badge-nip-tika').textContent = `${sn.nippadesaTika.count} කි`;
  document.getElementById('desc-nip-tika').textContent = `“${sn.nippadesaTika.description}”`;
  document.getElementById('list-nip-tika').innerHTML = sn.nippadesaTika.items.map(item => `
    <span class="pali-text text-xs px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-emerald-300 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200 font-semibold shadow-xs">${item}</span>
  `).join('');

  // Sappadesa Duka
  document.getElementById('badge-sap-duka').textContent = `${sn.sappadesaDuka.count} කි`;
  document.getElementById('desc-sap-duka').textContent = `“${sn.sappadesaDuka.description}”`;
  document.getElementById('breakdown-sap-duka').innerHTML = sn.sappadesaDuka.breakdown.map(b => `
    <div class="flex items-center justify-between p-2 rounded-lg bg-white dark:bg-slate-800 border border-orange-200 dark:border-orange-950">
      <span class="text-slate-800 dark:text-slate-200 leading-snug">${b.description}</span>
      <span class="font-bold text-orange-700 dark:text-orange-400 bg-orange-100 dark:bg-orange-900/50 px-2 py-0.5 rounded ml-2 shrink-0">${b.count}</span>
    </div>
  `).join('');

  // Nippadesa Duka
  document.getElementById('badge-nip-duka').textContent = `${sn.nippadesaDuka.count} කි`;
  document.getElementById('desc-nip-duka').textContent = sn.nippadesaDuka.description;

  // 9. Summary
  const sum = d.sappadesaSummary;
  document.getElementById('summary-section-title').textContent = sum.title;
  document.getElementById('summary-reference-badge').textContent = sum.reference;

  // Summary Sappadesa Tika
  document.getElementById('sum-sap-tika-title').textContent = sum.sappadesaTika.title;
  document.getElementById('sum-sap-tika-count').textContent = sum.sappadesaTika.count;
  document.getElementById('sum-sap-tika-items').innerHTML = sum.sappadesaTika.items.map(t => `
    <div class="pali-text text-[11px] text-slate-800 dark:text-slate-200 p-1 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium">• ${t}</div>
  `).join('');

  // Summary Nippadesa Tika
  document.getElementById('sum-nip-tika-title').textContent = sum.nippadesaTika.title;
  document.getElementById('sum-nip-tika-count').textContent = sum.nippadesaTika.count;
  document.getElementById('sum-nip-tika-items').innerHTML = sum.nippadesaTika.items.map(t => `
    <div class="pali-text text-[11px] text-slate-800 dark:text-slate-200 p-1 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium">• ${t}</div>
  `).join('');

  // Summary Sappadesa Duka
  document.getElementById('sum-sap-duka-title').textContent = sum.sappadesaDuka.title;
  document.getElementById('sum-sap-duka-count').textContent = sum.sappadesaDuka.count;
  document.getElementById('sum-sap-duka-items').innerHTML = sum.sappadesaDuka.breakdown.map(b => `
    <div class="p-1.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex justify-between gap-1">
      <span class="text-[11px] text-slate-700 dark:text-slate-300">${b.description}</span>
      <span class="font-bold text-orange-600 dark:text-orange-400 shrink-0">${b.count}</span>
    </div>
  `).join('');
}
