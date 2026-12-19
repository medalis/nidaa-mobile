// Azkar (invocations du quotidien) — Hisn al-Muslim, textes authentiques avec leur source.
// Les versets (Ayat al-Kursi, Al-Ikhlas, Al-Falaq, An-Nas) sont lus dans quran.json (même texte que l'onglet Coran).

const I = {
  wake: '<path d="M3 18h18M5 18v-3h14v3"/><path d="M8 12a4 4 0 0 1 8 0"/><path d="M12 4v2M5.6 6.6l1.4 1.4M18.4 6.6L17 8M3 12h1.5M19.5 12H21"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>',
  moon: '<path d="M19 14.5A7.5 7.5 0 1 1 9.5 5a6 6 0 0 0 9.5 9.5z"/><path d="M17 4.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z"/>',
  sleep: '<path d="M3 19v-9M3 15h18v4M21 15v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="12.5" r="1.6"/><path d="M14 3.5h3l-3 3h3M18.5 6.5h2l-2 2h2"/>',
  salam: '<circle cx="12" cy="5" r="2"/><path d="M12 8v5l-4 3M12 13l4 3"/><path d="M4 20h16"/><path d="M8 11l4-1 4 1"/>',
  adhan: '<path d="M12 2.5l1.5 2.5h-3z"/><path d="M10.2 5h3.6v3h-3.6z"/><path d="M9 8h6v12.5H9z"/><path d="M11 12.5a1 1 0 0 1 2 0v2h-2zM6 20.5h12"/>',
  out: '<path d="M14 3H6v18h8"/><path d="M10 12h11M17.5 8.5L21 12l-3.5 3.5"/>',
  in: '<path d="M10 3h8v18h-8"/><path d="M3 12h11M10.5 8.5L14 12l-3.5 3.5"/>',
  mosque: '<path d="M12 3c.3 1 1 1.4 1.2 1.5C16 5.6 18 7.8 18 10.5H6c0-2.7 2-4.9 4.8-6C11 4.4 11.7 4 12 3z"/><path d="M5 10.5h14V21H5zM10 21v-3.5a2 2 0 0 1 4 0V21M2.5 21V12M21.5 21V12"/>',
  food: '<path d="M3 13h18a9 9 0 0 1-18 0z"/><path d="M8 9c0-1.5 1-1.5 1-3M12 9c0-1.5 1-1.5 1-3M16 9c0-1.5 1-1.5 1-3"/>',
  wc: '<path d="M7 3h10v18H7z"/><path d="M10 12h.01"/><path d="M3 21h18"/>',
  cloth: '<path d="M8.5 3L3 6.5l2 4 2-1V21h10V9.5l2 1 2-4L15.5 3a3.5 3.5 0 0 1-7 0z"/>',
  travel: '<path d="M2.5 16.5l19-7.5c.8-.3.6-1.5-.2-1.6l-3.6-.4-4.3 1.7L6 4.5 4.3 5.2l5 5.1-4.6 1.8-2.4-1.3-1.2.5 2 3.3z"/><path d="M3 20.5h18"/>',
  iftar: '<path d="M6 20.5h12"/><path d="M8 11h8v5a4 4 0 0 1-8 0z"/><path d="M16 12h1.5a2 2 0 0 1 0 4H16"/><path d="M15 3.5a3.5 3.5 0 1 1-3.4 4.4A2.8 2.8 0 0 0 15 3.5z"/>',
};

// q: [sourate, verset] ou [sourate, de, à] — lu dans quran.json
const C = [
  { id: 'reveil', ic: 'wake', fr: 'Au réveil', ar: 'أذكار الاستيقاظ', items: [
    { ar: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ', fr: 'Louange à Allah qui nous a rendu la vie après nous avoir fait mourir, et c’est vers Lui que sera la résurrection.', src: 'Al-Bukhari' },
  ] },
  { id: 'matin', ic: 'sun', fr: 'Le matin', ar: 'أذكار الصباح', items: [
    { q: [2, 255], fr: 'Ayat al-Kursi (le Verset du Trône).', src: 'An-Nasa’i' },
    { q: [112, 1, 4], fr: 'Sourate Al-Ikhlas, trois fois.', src: 'Abou Daoud, At-Tirmidhi', n: 3 },
    { q: [113, 1, 5], fr: 'Sourate Al-Falaq, trois fois.', src: 'Abou Daoud, At-Tirmidhi', n: 3 },
    { q: [114, 1, 6], fr: 'Sourate An-Nas, trois fois.', src: 'Abou Daoud, At-Tirmidhi', n: 3 },
    { ar: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ', fr: 'Nous voici au matin, et le royaume appartient à Allah. Louange à Allah. Nulle divinité sauf Allah, Seul, sans associé ; à Lui la royauté et la louange, et Il est capable de toute chose.', src: 'Muslim' },
    { ar: 'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ', fr: 'Ô Allah, c’est par Toi que nous atteignons le matin et le soir, par Toi que nous vivons et mourons, et vers Toi est la résurrection.', src: 'At-Tirmidhi' },
    { ar: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ', fr: 'Sayyid al-istighfar : Ô Allah, Tu es mon Seigneur, nulle divinité sauf Toi. Tu m’as créé et je suis Ton serviteur ; je respecte Ton pacte et Ta promesse autant que je le peux. Je cherche refuge auprès de Toi contre le mal que j’ai commis. Je reconnais Ton bienfait envers moi et je reconnais mon péché : pardonne-moi, car nul ne pardonne les péchés sauf Toi.', src: 'Al-Bukhari' },
    { ar: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ', fr: 'Au nom d’Allah, avec le nom duquel rien ne peut nuire, ni sur terre ni dans le ciel ; Il est Celui qui entend tout, l’Omniscient.', src: 'Abou Daoud, At-Tirmidhi', n: 3 },
    { ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', fr: 'Gloire et louange à Allah.', src: 'Muslim', n: 100 },
  ] },
  { id: 'soir', ic: 'moon', fr: 'Le soir', ar: 'أذكار المساء', items: [
    { q: [2, 255], fr: 'Ayat al-Kursi (le Verset du Trône).', src: 'An-Nasa’i' },
    { q: [112, 1, 4], fr: 'Sourate Al-Ikhlas, trois fois.', src: 'Abou Daoud, At-Tirmidhi', n: 3 },
    { q: [113, 1, 5], fr: 'Sourate Al-Falaq, trois fois.', src: 'Abou Daoud, At-Tirmidhi', n: 3 },
    { q: [114, 1, 6], fr: 'Sourate An-Nas, trois fois.', src: 'Abou Daoud, At-Tirmidhi', n: 3 },
    { ar: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ', fr: 'Nous voici au soir, et le royaume appartient à Allah. Louange à Allah. Nulle divinité sauf Allah, Seul, sans associé ; à Lui la royauté et la louange, et Il est capable de toute chose.', src: 'Muslim' },
    { ar: 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ', fr: 'Ô Allah, c’est par Toi que nous atteignons le soir et le matin, par Toi que nous vivons et mourons, et vers Toi est le retour.', src: 'At-Tirmidhi' },
    { ar: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ', fr: 'Je cherche refuge dans les paroles parfaites d’Allah contre le mal de ce qu’Il a créé.', src: 'Muslim', n: 3 },
    { ar: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ', fr: 'Au nom d’Allah, avec le nom duquel rien ne peut nuire, ni sur terre ni dans le ciel ; Il est Celui qui entend tout, l’Omniscient.', src: 'Abou Daoud, At-Tirmidhi', n: 3 },
    { ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', fr: 'Gloire et louange à Allah.', src: 'Muslim', n: 100 },
  ] },
  { id: 'salam', ic: 'salam', fr: 'Après la prière', ar: 'أذكار بعد السلام', items: [
    { ar: 'أَسْتَغْفِرُ اللَّهَ', fr: 'Je demande pardon à Allah.', src: 'Muslim', n: 3 },
    { ar: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ', fr: 'Ô Allah, Tu es la Paix et de Toi vient la paix. Béni sois-Tu, ô Détenteur de la majesté et de la générosité.', src: 'Muslim' },
    { ar: 'سُبْحَانَ اللَّهِ', fr: 'Gloire à Allah.', src: 'Muslim', n: 33 },
    { ar: 'الْحَمْدُ لِلَّهِ', fr: 'Louange à Allah.', src: 'Muslim', n: 33 },
    { ar: 'اللَّهُ أَكْبَرُ', fr: 'Allah est le plus Grand.', src: 'Muslim', n: 33 },
    { ar: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ', fr: 'Nulle divinité sauf Allah, Seul, sans associé ; à Lui la royauté et la louange, et Il est capable de toute chose (pour compléter la centaine).', src: 'Muslim' },
    { q: [2, 255], fr: 'Ayat al-Kursi après chaque prière.', src: 'An-Nasa’i' },
  ] },
  { id: 'dormir', ic: 'sleep', fr: 'Avant de dormir', ar: 'أذكار النوم', items: [
    { ar: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', fr: 'C’est en Ton nom, ô Allah, que je meurs et que je vis.', src: 'Al-Bukhari' },
    { q: [2, 255], fr: 'Ayat al-Kursi : un gardien veille sur vous jusqu’au matin.', src: 'Al-Bukhari' },
    { ar: 'سُبْحَانَ اللَّهِ', fr: 'Gloire à Allah.', src: 'Al-Bukhari, Muslim', n: 33 },
    { ar: 'الْحَمْدُ لِلَّهِ', fr: 'Louange à Allah.', src: 'Al-Bukhari, Muslim', n: 33 },
    { ar: 'اللَّهُ أَكْبَرُ', fr: 'Allah est le plus Grand.', src: 'Al-Bukhari, Muslim', n: 34 },
  ] },
  { id: 'adhan', ic: 'adhan', fr: 'Après l’adhan', ar: 'الدعاء بعد الأذان', items: [
    { ar: 'اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ', fr: 'Ô Allah, Seigneur de cet appel parfait et de la prière qui va être accomplie, accorde à Muhammad la Wasila et l’excellence, et élève-le au rang louable que Tu lui as promis.', src: 'Al-Bukhari' },
  ] },
  { id: 'mosquee', ic: 'mosque', fr: 'À la mosquée', ar: 'دخول المسجد والخروج منه', items: [
    { ar: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ', fr: 'En entrant : Ô Allah, ouvre-moi les portes de Ta miséricorde.', src: 'Muslim' },
    { ar: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ', fr: 'En sortant : Ô Allah, je Te demande de Ta grâce.', src: 'Muslim' },
  ] },
  { id: 'sortir', ic: 'out', fr: 'En sortant de la maison', ar: 'الخروج من المنزل', items: [
    { ar: 'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', fr: 'Au nom d’Allah, je place ma confiance en Allah ; il n’y a de force ni de puissance qu’en Allah.', src: 'Abou Daoud, At-Tirmidhi' },
  ] },
  { id: 'entrer', ic: 'in', fr: 'En entrant à la maison', ar: 'دخول المنزل', items: [
    { ar: 'بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا', fr: 'Au nom d’Allah nous entrons, au nom d’Allah nous sortons, et en Allah notre Seigneur nous plaçons notre confiance.', src: 'Abou Daoud' },
  ] },
  { id: 'repas', ic: 'food', fr: 'Le repas', ar: 'أذكار الطعام', items: [
    { ar: 'بِسْمِ اللَّهِ', fr: 'Avant de manger : Au nom d’Allah.', src: 'Abou Daoud, At-Tirmidhi' },
    { ar: 'بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ', fr: 'Si on a oublié au début : Au nom d’Allah, au début et à la fin.', src: 'Abou Daoud, At-Tirmidhi' },
    { ar: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا، وَرَزَقَنِيهِ، مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ', fr: 'Après le repas : Louange à Allah qui m’a nourri de ceci et me l’a accordé, sans force ni puissance de ma part.', src: 'Abou Daoud, At-Tirmidhi' },
  ] },
  { id: 'habit', ic: 'cloth', fr: 'En s’habillant', ar: 'لبس الثوب', items: [
    { ar: 'الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَذَا الثَّوْبَ وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ', fr: 'Louange à Allah qui m’a vêtu de ce vêtement et me l’a accordé, sans force ni puissance de ma part.', src: 'Abou Daoud, At-Tirmidhi' },
  ] },
  { id: 'wc', ic: 'wc', fr: 'Les toilettes', ar: 'دخول الخلاء والخروج منه', items: [
    { ar: 'بِسْمِ اللَّهِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ', fr: 'En entrant : Au nom d’Allah. Ô Allah, je cherche refuge auprès de Toi contre les démons mâles et femelles.', src: 'Al-Bukhari, Muslim' },
    { ar: 'غُفْرَانَكَ', fr: 'En sortant : (Je demande) Ton pardon.', src: 'Abou Daoud, At-Tirmidhi' },
  ] },
  { id: 'voyage', ic: 'travel', fr: 'Le voyage', ar: 'دعاء السفر', items: [
    { ar: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ', fr: 'Gloire à Celui qui a mis ceci à notre service alors que nous n’étions pas capables de le maîtriser ; et c’est vers notre Seigneur que nous retournerons.', src: 'Muslim (Coran 43:13-14)' },
  ] },
  { id: 'iftar', ic: 'iftar', fr: 'La rupture du jeûne', ar: 'دعاء الإفطار', items: [
    { ar: 'ذَهَبَ الظَّمَأُ، وَابْتَلَّتِ الْعُرُوقُ، وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ', fr: 'La soif est partie, les veines sont humectées, et la récompense est acquise, si Allah le veut.', src: 'Abou Daoud' },
  ] },
];

export function createAzkar(ctx) {
  const { S, svg, esc, render } = ctx;
  const A = { cat: null, q: '', cnt: {}, quran: null, loading: false };
  const fav = () => S.get('azFav', ['matin', 'soir', 'salam', 'dormir', 'reveil', 'sortir']);
  const icon = (k, s, c) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;
  const star = (on) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="${on ? '#e9b955' : 'none'}" stroke="#e9b955" stroke-width="1.6" stroke-linejoin="round"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/></svg>`;
  function loadQuran() {
    if (A.quran || A.loading) return; A.loading = true;
    fetch('quran.json').then((r) => r.json()).then((j) => { A.quran = j; A.loading = false; if (A.cat) render(); }).catch(() => { A.loading = false; });
  }
  function verses(q) {
    if (!A.quran) return null;
    const s = A.quran.S[q[0] - 1], from = q[1], to = q[2] || q[1], out = [];
    for (let a = from; a <= to; a++) out.push(s[4][a - 1][0]);
    return out.join(' ۝ ');
  }
  const norm = (x) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function card(c, F) {
    return `<button class="azc" data-act="azopen" data-id="${c.id}"><span class="azst" data-act="azfav" data-id="${c.id}">${star(F.includes(c.id))}</span><span class="azi">${icon(c.ic, 30, '#e9b955')}</span><span class="azt">${esc(c.fr)}</span><span class="aza ar">${c.ar}</span></button>`;
  }
  function list() {
    const F = fav(), q = norm(A.q.trim());
    const L = q ? C.filter((c) => norm(c.fr).includes(q) || c.ar.includes(A.q.trim())) : C;
    let o = `<div class="top"><div class="row sb"><h1 class="h1">Azkar</h1><span class="ar g2 t24 arx">الأذكار</span></div>
    <label class="azq">${svg('search', 18, '#a9b8dc')}<input id="azq" placeholder="Rechercher une invocation…" value="${esc(A.q)}" autocomplete="off"></label></div>`;
    if (!q) {
      const FF = C.filter((c) => F.includes(c.id));
      o += `<div class="lbl mt16">Mes favoris</div>${FF.length ? `<div class="azg">${FF.map((c) => card(c, F)).join('')}</div>` : '<div class="card pad14 mut t13 mt8">Touchez l’étoile d’une invocation pour l’ajouter ici.</div>'}`;
      o += `<div class="lbl mt20">Toutes les invocations</div>`;
    }
    o += L.length ? `<div class="azg">${L.map((c) => card(c, F)).join('')}</div>` : '<div class="card pad14 mut t13 mt8">Aucune invocation trouvée.</div>';
    o += '<div class="mut t12 ctr mt16">Textes tirés de Hisn al-Muslim · sources indiquées sous chaque invocation.</div>';
    return o;
  }
  function detail() {
    const c = C.find((x) => x.id === A.cat), F = fav();
    if (c.items.some((x) => x.q)) loadQuran();
    let o = `<header class="hdr"><button class="ib" data-act="azback">${svg('back')}</button><h1 class="f1">${esc(c.fr)}</h1><button class="ib" data-act="azfav" data-id="${c.id}">${star(F.includes(c.id))}</button></header>
    <div class="azh"><span class="azi big">${icon(c.ic, 34, '#e9b955')}</span><div class="ar g2 t24">${c.ar}</div><div class="mut t13">${c.items.length} invocation${c.items.length > 1 ? 's' : ''} · touchez le compteur à chaque récitation</div></div>`;
    o += c.items.map((x, i) => {
      const key = c.id + i, n = x.n || 1, k = Math.min(n, A.cnt[key] || 0), done = k >= n;
      const ar = x.q ? (verses(x.q) || '<span class="mut t13">Chargement du texte…</span>') : x.ar;
      return `<div class="card azd ${done ? 'done' : ''}"><div class="ar azar">${ar}</div><div class="t14 azfr">${esc(x.fr)}</div><div class="row sb mt12"><span class="mut t12">${x.q ? `Coran ${x.q[0]}:${x.q[1]}${x.q[2] ? '-' + x.q[2] : ''} · ` : ''}${esc(x.src)}</span><button class="azn" data-act="azcount" data-k="${key}" data-n="${n}">${done ? svg('check', 18, '#1a1306') : `${k}<i>/${n}</i>`}</button></div></div>`;
    }).join('');
    o += `<button class="btn ghost w100 mt12" data-act="azreset">Remettre les compteurs à zéro</button>`;
    return o;
  }
  return {
    view: () => (A.cat ? detail() : list()),
    afterRender() {
      const q = document.getElementById('azq');
      if (q) q.addEventListener('input', () => { A.q = q.value; const p = q.selectionStart; render(); const q2 = document.getElementById('azq'); if (q2) { q2.focus(); q2.setSelectionRange(p, p); } });
    },
    click(a, t) {
      if (a === 'azfav') { const F = fav(), id = t.dataset.id, i = F.indexOf(id); if (i < 0) F.push(id); else F.splice(i, 1); S.set('azFav', F); return true; }
      if (a === 'azopen') { A.cat = t.dataset.id; const sc = document.getElementById('scr'); if (sc) sc.scrollTop = 0; return true; }
      if (a === 'azback') { A.cat = null; return true; }
      if (a === 'azcount') { const k = t.dataset.k, n = +t.dataset.n; A.cnt[k] = Math.min(n, (A.cnt[k] || 0) + 1); try { navigator.vibrate && navigator.vibrate(A.cnt[k] >= n ? [30, 40, 30] : 12); } catch {} return 'keep'; }
      if (a === 'azreset') { const c = A.cat; for (const k of Object.keys(A.cnt)) if (k.startsWith(c)) delete A.cnt[k]; return 'keep'; }
      return false;
    },
    back() { if (A.cat) { A.cat = null; render(); return true; } return false; },
  };
}
