// Langues de l'interface : français (texte source), anglais, arabe (de droite à gauche).
// Le rendu est écrit en français ; ce module traduit l'écran affiché (textes et libellés)
// à partir d'un dictionnaire et de règles pour les textes variables (dates, durées, heures).
// Les contenus saisis par la mosquée (annonces, nom) ne sont pas traduits.

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const M_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const M_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const J_FR = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
const J_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const J_AR = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const P_EN = { Fajr: 'Fajr', Shuruq: 'Sunrise', Dhuhr: 'Dhuhr', Asr: 'Asr', Maghrib: 'Maghrib', Isha: 'Isha', "Jumu'a": "Jumu'a", Imsak: 'Imsak', Iftar: 'Iftar', Tarawih: 'Tarawih' };
const P_AR = { Fajr: 'الفجر', Shuruq: 'الشروق', Dhuhr: 'الظهر', Asr: 'العصر', Maghrib: 'المغرب', Isha: 'العشاء', "Jumu'a": 'الجمعة', Imsak: 'الإمساك', Iftar: 'الإفطار', Tarawih: 'التراويح' };
const H_FR = ['Mouharram', 'Safar', 'Rabi al-awwal', 'Rabi ath-thani', 'Joumada al-oula', 'Joumada ath-thania', 'Rajab', 'Chaabane', 'Ramadan', 'Chawwal', 'Dhou al-qi\'da', 'Dhou al-hijja'];
const H_EN = ['Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 'Jumada al-Ula', 'Jumada al-Akhira', 'Rajab', 'Shaban', 'Ramadan', 'Shawwal', 'Dhu al-Qadah', 'Dhu al-Hijjah'];
const H_AR = ['محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];

// [anglais, arabe] ; '' en arabe = masquer (traduction française inutile à côté du texte arabe)
const D = {
  // général / navigation
  'Horaires': ['Prayer times', 'المواقيت'], 'Coran': ['Quran', 'القرآن'], 'Azkar': ['Adhkar', 'الأذكار'], 'Mosquées': ['Mosques', 'المساجد'], 'Qibla': ['Qibla', 'القبلة'], 'Réglages': ['Settings', 'الإعدادات'],
  'Retour': ['Back', 'رجوع'], 'Disposition': ['Layout', 'طريقة العرض'], 'Arche': ['Arch', 'القوس'], 'Cercle 360°': ['360° circle', 'دائرة 360°'], 'Liste': ['List', 'قائمة'],
  'Nidaa': ['Nidaa', 'نداء'], "L'appel de votre mosquée": ['The call of your mosque', 'نداء مسجدك'], 'NIDAA': ['NIDAA', 'NIDAA'],
  'Chargement…': ['Loading…', 'جارٍ التحميل…'], 'Chargement des horaires…': ['Loading prayer times…', 'جارٍ تحميل المواقيت…'], 'Recherche…': ['Searching…', 'جارٍ البحث…'],
  'Tout voir': ['See all', 'عرض الكل'], 'Quitter': ['Exit', 'خروج'], 'non': ['off', 'لا'], 'Désactivé': ['Off', 'متوقف'], 'désactivé': ['off', 'متوقف'],
  // accueil
  'Ligne du jour': ['Day line', 'خط اليوم'], 'vous êtes ici': ['you are here', 'أنت هنا'], 'Rappel activé': ['Reminder on', 'التذكير مفعّل'], 'Rappel désactivé': ['Reminder off', 'التذكير متوقف'],
  'adhan': ['adhan', 'الأذان'], 'iqama': ['iqama', 'الإقامة'], 'prière': ['prayer', 'الصلاة'], 'h': ['h', 'س'], 'min': ['min', 'د'], 's': ['s', 'ث'], 'Semaine ›': ['Week ›', 'الأسبوع ›'], 'VEN': ['FRI', 'جمعة'], 'AUJ.': ['TODAY', 'اليوم'],
  'Prochaine prière': ['Next prayer', 'الصلاة القادمة'], 'Iqama dans': ['Iqama in', 'الإقامة بعد'], 'rappel activé': ['reminder on', 'التذكير مفعّل'], 'lever du soleil': ['sunrise', 'شروق الشمس'], 'Lever du soleil': ['Sunrise', 'شروق الشمس'], 'lever': ['sunrise', 'الشروق'],
  'PROCHAINE': ['NEXT', 'القادمة'], 'Horaires de la semaine et du mois': ['Weekly and monthly times', 'مواقيت الأسبوع والشهر'], 'Imsakiya du Ramadan': ['Ramadan imsakiya', 'إمساكية رمضان'],
  'Cette semaine': ['This week', 'هذا الأسبوع'], 'Aucun événement cette semaine.': ['No events this week.', 'لا فعاليات هذا الأسبوع.'], 'Soutenir la mosquée': ['Support the mosque', 'ادعم المسجد'],
  'Hors ligne · horaires enregistrés': ['Offline · saved times', 'بدون إنترنت · مواقيت محفوظة'], 'ANNONCE': ['NOTICE', 'إعلان'], 'URGENT': ['URGENT', 'عاجل'], "JUMU'A": ["JUMU'A", 'الجمعة'],
  'Prière du vendredi': ['Friday prayer', 'صلاة الجمعة'],
  // horaires
  "Aujourd'hui": ['Today', 'اليوم'], 'Semaine': ['Week', 'الأسبوع'], 'Mois': ['Month', 'الشهر'], 'Jour': ['Day', 'اليوم'], 'Adhan': ['Adhan', 'الأذان'], 'Iqama': ['Iqama', 'الإقامة'],
  "Iqama et Jumu'a dans la vue « Aujourd'hui ».": ["Iqama and Jumu'a times are in the “Today” view.", 'الإقامة والجمعة في عرض «اليوم».'],
  'Dim': ['Sun', 'أحد'], 'Lun': ['Mon', 'اثنين'], 'Mar': ['Tue', 'ثلاثاء'], 'Mer': ['Wed', 'أربعاء'], 'Jeu': ['Thu', 'خميس'], 'Ven': ['Fri', 'جمعة'], 'Sam': ['Sat', 'سبت'],
  // événements
  'Événements': ['Events', 'الفعاليات'], 'Annonces': ['Notices', 'الإعلانات'], 'Aïd & prières': ['Eid & prayers', 'العيد والصلوات'], 'Tous': ['All', 'الكل'], 'Tout': ['All', 'الكل'],
  'Aucun événement pour le moment.': ['No events for now.', 'لا فعاليات حاليًا.'], 'Message de la mosquée': ['Message from the mosque', 'رسالة المسجد'], 'Voir les événements de la mosquée ›': ['See the mosque’s events ›', 'فعاليات المسجد ›'],
  'Prière spéciale': ['Special prayer', 'صلاة خاصة'],
  // mosquées
  'Mes mosquées': ['My mosques', 'مساجدي'], 'Résultats': ['Results', 'النتائج'], 'Autour de moi': ['Near me', 'بالقرب مني'], 'Nom, quartier, ville…': ['Name, district, city…', 'الاسم، الحي، المدينة…'],
  'Aucun résultat.': ['No results.', 'لا نتائج.'], 'Principale': ['Main', 'الرئيسي'], 'Mosquée': ['Mosque', 'المسجد'], 'Mosquée principale': ['Main mosque', 'المسجد الرئيسي'], 'Choisir comme principale': ['Set as main mosque', 'اجعله المسجد الرئيسي'],
  'Itinéraire': ['Directions', 'الاتجاهات'], 'Appeler': ['Call', 'اتصال'], 'Don': ['Donate', 'تبرّع'], 'Services': ['Services', 'الخدمات'], 'À propos': ['About', 'نبذة'], 'position à préciser': ['location to be confirmed', 'الموقع غير محدد'],
  'Salle femmes': ["Women's area", 'مصلى النساء'], 'Accès PMR': ['Wheelchair access', 'مدخل لذوي الإعاقة'], 'Parking': ['Parking', 'موقف سيارات'], "Salle d'ablutions": ['Ablution room', 'مكان الوضوء'], 'Cours': ['Classes', 'دروس'], 'Bibliothèque': ['Library', 'مكتبة'], 'Prière mortuaire': ['Funeral prayer', 'صلاة الجنازة'], 'École coranique': ['Quran school', 'مدرسة قرآنية'],
  'Pas de connexion. Réessayez dans un instant.': ['No connection. Try again in a moment.', 'لا يوجد اتصال. حاول بعد قليل.'], 'Position indisponible. Autorisez la localisation ou cherchez par nom.': ['Location unavailable. Allow location or search by name.', 'الموقع غير متاح. فعّل تحديد الموقع أو ابحث بالاسم.'],
  'Impossible de charger cette mosquée (pas de connexion ?).': ['Could not load this mosque (no connection?).', 'تعذّر تحميل هذا المسجد (لا اتصال؟).'],
  // accueil premier lancement
  'Les horaires de prière': ['The prayer times', 'مواقيت الصلاة'], 'de votre mosquée': ['of your mosque', 'الخاصة بمسجدك'], ', ses annonces et ses événements.': [', its notices and events.', '، وإعلاناته وفعالياته.'],
  'Choisissez votre mosquée': ['Choose your mosque', 'اختر مسجدك'], "Tapez le nom d'une mosquée ou utilisez « Autour de moi ».": ['Type a mosque name or use “Near me”.', 'اكتب اسم المسجد أو استخدم «بالقرب مني».'],
  // qibla
  'Boussole': ['Compass', 'البوصلة'], 'Carte': ['Map', 'الخريطة'], "Boussole indisponible : orientez-vous avec l'angle depuis le nord.": ['Compass unavailable: use the angle from north.', 'البوصلة غير متاحة: استعن بالزاوية من الشمال.'],
  'La ligne dorée montre la direction de la Kaaba depuis votre position.': ['The gold line shows the direction of the Kaaba from where you are.', 'الخط الذهبي يبيّن اتجاه الكعبة من موقعك.'],
  'Gardez le téléphone à plat': ['Keep the phone flat', 'ضع الهاتف بشكل مستوٍ'], 'Loin du métal et des aimants': ['Away from metal and magnets', 'بعيدًا عن المعادن والمغناطيس'], 'Position du téléphone': ['Phone position', 'وضعية الهاتف'], 'Calibrer : faites un « 8 » avec le téléphone': ['Calibrate: move the phone in a figure 8', 'للمعايرة: حرّك الهاتف على شكل 8'],
  'N': ['N', 'ش'], 'E': ['E', 'ق'], 'S': ['S', 'ج'], 'O': ['W', 'غ'],
  // réglages
  'Notifications': ['Notifications', 'الإشعارات'], "Rappel avant l'iqama": ['Reminder before iqama', 'تذكير قبل الإقامة'], "Rappel avant l'iqama :": ['Reminder before iqama:', 'تذكير قبل الإقامة:'], 'Al-Kahf le vendredi': ['Al-Kahf on Friday', 'سورة الكهف يوم الجمعة'], 'Rappel à 9:00': ['Reminder at 9:00', 'تذكير الساعة 9:00'],
  "Voix de l'adhan": ['Adhan voice', 'صوت الأذان'], 'Son du téléphone': ['Phone sound', 'صوت الهاتف'], 'Apparence': ['Appearance', 'المظهر'], 'Langue': ['Language', 'اللغة'], 'Thème': ['Theme', 'السمة'],
  'Nuit': ['Night', 'ليلي'], 'Émeraude': ['Emerald', 'زمردي'], 'Bordeaux': ['Burgundy', 'عنابي'], 'Améthyste': ['Amethyst', 'بنفسجي'], 'Outils': ['Tools', 'أدوات'], 'Ramadan': ['Ramadan', 'رمضان'],
  'Imsakiya du mois': ['Monthly imsakiya', 'إمساكية الشهر'], 'Calendrier hégirien': ['Hijri calendar', 'التقويم الهجري'], 'Aïd et dates clés': ['Eid and key dates', 'العيد والمناسبات'], 'Tasbih': ['Tasbih', 'التسبيح'], 'Compteur': ['Counter', 'عدّاد'],
  'Notifications en détail': ['Detailed notifications', 'تفاصيل الإشعارات'], "Rappel d'iqama par prière": ['Iqama reminder per prayer', 'تذكير الإقامة لكل صلاة'], 'Aperçu du mode Ramadan': ['Ramadan mode preview', 'معاينة وضع رمضان'], "Découvrir l'écran avant le mois": ['See the screen before the month', 'اكتشف الشاشة قبل الشهر'],
  'Faire un don': ['Donate', 'تبرّع'], 'Hors ligne et vie privée': ['Offline and privacy', 'بدون إنترنت والخصوصية'], 'Horaires à jour': ['Times up to date', 'المواقيت محدّثة'], "à l'instant": ['just now', 'الآن'], 'Coran disponible sans internet': ['Quran available offline', 'القرآن متاح بدون إنترنت'],
  'Aucune donnée personnelle collectée': ['No personal data collected', 'لا تُجمع أي بيانات شخصية'], 'Aucune publicité, aucun suivi. Votre position sert seulement à la Qibla et aux mosquées proches, sur votre téléphone.': ['No ads, no tracking. Your location is only used for the Qibla and nearby mosques, on your phone.', 'لا إعلانات ولا تتبّع. يُستخدم موقعك للقبلة والمساجد القريبة فقط، على هاتفك.'],
  'Les horaires réels de votre mosquée.': ['The real prayer times of your mosque.', 'المواقيت الحقيقية لمسجدك.'], 'Les notifications fonctionnent dans l\'application installée.': ['Notifications work in the installed app.', 'تعمل الإشعارات في التطبيق المثبّت.'],
  'Choisir': ['Choose', 'اختر'], 'Français': ['Français', 'Français'], 'English': ['English', 'English'], 'عربي': ['عربي', 'عربي'],
  'Voix': ['Voice', 'الصوت'], 'Voix générale': ['Default voice', 'الصوت العام'], 'Par prière': ['Per prayer', 'لكل صلاة'], 'Adhan du Fajr': ['Fajr adhan', 'أذان الفجر'], 'Réveil pour le suhoor': ['Suhoor alarm', 'منبّه السحور'], 'Récitateur': ['Reciter', 'القارئ'],
  'Le volume suit celui des notifications du téléphone. Sur certains téléphones, il faut aussi autoriser le son dans Réglages › Notifications › Nidaa.': ["The volume follows the phone's notification volume. On some phones, also allow sound in Settings › Notifications › Nidaa.", 'يتبع مستوى الصوت صوت إشعارات الهاتف. في بعض الهواتف يجب أيضًا السماح بالصوت من الإعدادات › الإشعارات › نداء.'],
  "Les voix d'adhan (La Mecque, Médine…) apparaîtront dès que leurs enregistrements seront ajoutés à l'application.": ['Adhan voices (Makkah, Madinah…) will appear once their recordings are added to the app.', 'ستظهر أصوات الأذان (مكة، المدينة…) فور إضافة تسجيلاتها إلى التطبيق.'],
  // calendrier / tasbih
  'Prochaines dates': ['Upcoming dates', 'المناسبات القادمة'], 'Dates indicatives (calendrier Umm al-Qura). La mosquée annonce les dates confirmées.': ['Indicative dates (Umm al-Qura calendar). The mosque announces the confirmed dates.', 'تواريخ تقريبية (تقويم أم القرى). يعلن المسجد التواريخ المؤكدة.'],
  'Nouvel an hégirien': ['Islamic New Year', 'رأس السنة الهجرية'], 'Achoura': ['Ashura', 'عاشوراء'], 'Mawlid': ['Mawlid', 'المولد النبوي'], 'Début du Ramadan': ['Start of Ramadan', 'بداية رمضان'], 'Laylat al-Qadr (27)': ['Laylat al-Qadr (27th)', 'ليلة القدر (27)'], 'Aïd al-Fitr': ['Eid al-Fitr', 'عيد الفطر'], 'Jour de Arafat': ['Day of Arafah', 'يوم عرفة'], 'Aïd al-Adha': ['Eid al-Adha', 'عيد الأضحى'],
  'Gloire à Allah': ['Glory be to Allah', 'سبحان الله'], 'Louange à Allah': ['Praise be to Allah', 'الحمد لله'], 'Allah est le plus grand': ['Allah is the Greatest', 'الله أكبر'], 'Remettre à zéro': ['Reset', 'تصفير'], "Touchez n'importe où": ['Tap anywhere', 'المس أي مكان'], 'Terminé · 100': ['Done · 100', 'تمّ · 100'],
  // ramadan
  'Imsak': ['Imsak', 'الإمساك'], 'Iftar': ['Iftar', 'الإفطار'], 'Tarawih': ['Tarawih', 'التراويح'], 'Imsakiya': ['Imsakiya', 'الإمساكية'], 'Nuits impaires': ['Odd nights', 'الليالي الوتر'], 'Iftar dans': ['Iftar in', 'الإفطار بعد'], 'Fin du suhoor dans': ['Suhoor ends in', 'ينتهي السحور بعد'], 'Imsak demain dans': ['Imsak tomorrow in', 'الإمساك غدًا بعد'],
  'Jeûne accompli': ['Fast completed', 'تمّ الصيام'], 'Avant le jeûne': ['Before the fast', 'قبل الصيام'], 'Invocation de la rupture du jeûne': ['Dua for breaking the fast', 'دعاء الإفطار'], 'ABOU DAOUD · 2357': ['ABU DAWUD · 2357', 'أبو داود · 2357'], 'adhan Maghrib': ['Maghrib adhan', 'أذان المغرب'], 'fin du suhoor': ['end of suhoor', 'نهاية السحور'],
  'à la mosquée': ['at the mosque', 'في المسجد'], 'heure non publiée': ['time not published', 'الوقت غير منشور'], 'Dernier jour': ['Last day', 'اليوم الأخير'], 'Dernière décade · nuits impaires : 21, 23, 25, 27, 29': ['Last ten nights · odd nights: 21, 23, 25, 27, 29', 'العشر الأواخر · الليالي الوتر: 21، 23، 25، 27، 29'], 'Dates du Ramadan indisponibles.': ['Ramadan dates unavailable.', 'تواريخ رمضان غير متاحة.'], '⤴ Partager': ['⤴ Share', '⤴ مشاركة'],
  '« La soif est partie, les veines sont humectées, et la récompense est acquise, si Allah le veut. »': ['“The thirst is gone, the veins are moistened, and the reward is assured, if Allah wills.”', ''],
  // coran
  'Disponible hors ligne · 604 pages': ['Available offline · 604 pages', 'متاح بدون إنترنت · 604 صفحات'], 'Lire': ['Read', 'قراءة'], 'Écouter': ['Listen', 'استماع'], 'Commencer la lecture': ['Start reading', 'ابدأ القراءة'], 'Reprendre': ['Resume', 'متابعة'], 'Continuer': ['Continue', 'متابعة'],
  'Fixer un objectif de khatma': ['Set a khatma goal', 'حدّد هدف الختمة'], 'Finir le Coran avant une date, page par page': ['Finish the Quran by a date, page by page', 'اختم القرآن قبل تاريخ محدد، صفحة بصفحة'], 'Sourates': ['Surahs', 'السور'], 'Juz': ['Juz', 'الأجزاء'], 'Signets': ['Bookmarks', 'العلامات'],
  'Sourate, verset (2:255), mot…': ['Surah, verse (2:255), word…', 'سورة، آية (2:255)، كلمة…'], 'Taille du texte': ['Text size', 'حجم الخط'], 'Traduction': ['Translation', 'الترجمة'], 'Avant le Ramadan': ['Before Ramadan', 'قبل رمضان'], 'En 30 jours': ['In 30 days', 'في 30 يومًا'], 'En 60 jours': ['In 60 days', 'في 60 يومًا'], 'En 4 mois': ['In 4 months', 'في 4 أشهر'],
  'environ 20 pages par jour': ['about 20 pages a day', 'نحو 20 صفحة يوميًا'], 'environ 10 pages par jour': ['about 10 pages a day', 'نحو 10 صفحات يوميًا'], 'environ 5 pages par jour': ['about 5 pages a day', 'نحو 5 صفحات يوميًا'], 'Khatma terminée': ['Khatma completed', 'تمّت الختمة'], 'Objectif dépassé': ['Goal passed', 'تجاوزت الموعد'],
  "Qu'Allah l'accepte. Touchez pour un nouvel objectif.": ['May Allah accept it. Tap for a new goal.', 'تقبّل الله. المس لهدف جديد.'], 'Touchez pour choisir un nouvel objectif.': ['Tap to choose a new goal.', 'المس لاختيار هدف جديد.'], "Retirer l'objectif": ['Remove goal', 'إلغاء الهدف'], 'Retirer le signet': ['Remove bookmark', 'إزالة العلامة'],
  "Aucun signet. Touchez un verset pendant la lecture pour l'ajouter.": ['No bookmarks. Tap a verse while reading to add one.', 'لا علامات. المس آية أثناء القراءة لإضافتها.'], 'Ce verset n\'existe pas.': ['This verse does not exist.', 'هذه الآية غير موجودة.'], 'Il y a 114 sourates.': ['There are 114 surahs.', 'عدد السور 114.'],
  "Touchez une sourate pour l'écouter. L'écoute demande une connexion internet.": ['Tap a surah to listen. Listening needs an internet connection.', 'المس سورة للاستماع إليها. يتطلب الاستماع اتصالًا بالإنترنت.'], 'Écoute impossible : vérifiez la connexion internet.': ['Cannot play: check the internet connection.', 'تعذّر التشغيل: تحقق من الاتصال بالإنترنت.'], 'Ouverture du Coran…': ['Opening the Quran…', 'جارٍ فتح القرآن…'],
  'Mishary Alafasy': ['Mishary Alafasy', 'مشاري العفاسي'], 'Mahmoud Al-Husary': ['Mahmoud Al-Husary', 'محمود خليل الحصري'], 'Muhammad Al-Minshawi': ['Muhammad Al-Minshawi', 'محمد صديق المنشاوي'], 'FR': ['FR', 'FR'],
  // azkar
  'Mes favoris': ['My favourites', 'المفضلة'], 'Toutes les invocations': ['All supplications', 'كل الأذكار'], 'Rechercher une invocation…': ['Search a supplication…', 'ابحث عن ذكر…'], 'Touchez l’étoile d’une invocation pour l’ajouter ici.': ['Tap the star of a supplication to add it here.', 'المس النجمة لإضافة الذكر هنا.'],
  'Aucune invocation trouvée.': ['No supplication found.', 'لا توجد نتائج.'], 'Textes tirés de Hisn al-Muslim · sources indiquées sous chaque invocation.': ['Texts from Hisn al-Muslim · sources shown under each supplication.', 'النصوص من حصن المسلم · المصدر مذكور تحت كل ذكر.'], 'Remettre les compteurs à zéro': ['Reset the counters', 'تصفير العدّادات'], 'Chargement du texte…': ['Loading text…', 'جارٍ تحميل النص…'],
  'Au réveil': ['On waking up', ''], 'Le matin': ['Morning', ''], 'Le soir': ['Evening', ''], 'Après la prière': ['After prayer', ''], 'Avant de dormir': ['Before sleeping', ''], 'Après l’adhan': ['After the adhan', ''], 'À la mosquée': ['At the mosque', ''], 'En sortant de la maison': ['Leaving home', ''], 'En entrant à la maison': ['Entering home', ''], 'Le repas': ['Meals', ''], 'En s’habillant': ['Getting dressed', ''], 'Les toilettes': ['The toilet', ''], 'Le voyage': ['Travelling', ''], 'La rupture du jeûne': ['Breaking the fast', ''],
  'Louange à Allah qui nous a rendu la vie après nous avoir fait mourir, et c’est vers Lui que sera la résurrection.': ['Praise be to Allah who gave us life after He caused us to die, and to Him is the resurrection.', ''],
  'Ayat al-Kursi (le Verset du Trône).': ['Ayat al-Kursi (the Throne Verse).', ''], 'Sourate Al-Ikhlas, trois fois.': ['Surah Al-Ikhlas, three times.', ''], 'Sourate Al-Falaq, trois fois.': ['Surah Al-Falaq, three times.', ''], 'Sourate An-Nas, trois fois.': ['Surah An-Nas, three times.', ''],
  'Nous voici au matin, et le royaume appartient à Allah. Louange à Allah. Nulle divinité sauf Allah, Seul, sans associé ; à Lui la royauté et la louange, et Il est capable de toute chose.': ['We have reached the morning and the dominion belongs to Allah. Praise be to Allah. None has the right to be worshipped but Allah alone, without partner; His is the dominion and the praise, and He is able to do all things.', ''],
  'Ô Allah, c’est par Toi que nous atteignons le matin et le soir, par Toi que nous vivons et mourons, et vers Toi est la résurrection.': ['O Allah, by You we reach the morning and by You we reach the evening, by You we live and by You we die, and to You is the resurrection.', ''],
  'Sayyid al-istighfar : Ô Allah, Tu es mon Seigneur, nulle divinité sauf Toi. Tu m’as créé et je suis Ton serviteur ; je respecte Ton pacte et Ta promesse autant que je le peux. Je cherche refuge auprès de Toi contre le mal que j’ai commis. Je reconnais Ton bienfait envers moi et je reconnais mon péché : pardonne-moi, car nul ne pardonne les péchés sauf Toi.': ['Sayyid al-istighfar: O Allah, You are my Lord, none has the right to be worshipped but You. You created me and I am Your servant; I keep Your covenant and promise as best I can. I seek refuge in You from the evil I have done. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me, for none forgives sins but You.', ''],
  'Au nom d’Allah, avec le nom duquel rien ne peut nuire, ni sur terre ni dans le ciel ; Il est Celui qui entend tout, l’Omniscient.': ['In the name of Allah, with whose name nothing can cause harm on earth or in the heavens; He is the All-Hearing, the All-Knowing.', ''],
  'Gloire et louange à Allah.': ['Glory and praise be to Allah.', ''],
  'Nous voici au soir, et le royaume appartient à Allah. Louange à Allah. Nulle divinité sauf Allah, Seul, sans associé ; à Lui la royauté et la louange, et Il est capable de toute chose.': ['We have reached the evening and the dominion belongs to Allah. Praise be to Allah. None has the right to be worshipped but Allah alone, without partner; His is the dominion and the praise, and He is able to do all things.', ''],
  'Ô Allah, c’est par Toi que nous atteignons le soir et le matin, par Toi que nous vivons et mourons, et vers Toi est le retour.': ['O Allah, by You we reach the evening and by You we reach the morning, by You we live and by You we die, and to You is the return.', ''],
  'Je cherche refuge dans les paroles parfaites d’Allah contre le mal de ce qu’Il a créé.': ['I seek refuge in the perfect words of Allah from the evil of what He has created.', ''],
  'Je demande pardon à Allah.': ['I seek forgiveness from Allah.', ''], 'Ô Allah, Tu es la Paix et de Toi vient la paix. Béni sois-Tu, ô Détenteur de la majesté et de la générosité.': ['O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of majesty and honour.', ''],
  'Gloire à Allah.': ['Glory be to Allah.', ''], 'Louange à Allah.': ['Praise be to Allah.', ''], 'Allah est le plus Grand.': ['Allah is the Greatest.', ''],
  'Nulle divinité sauf Allah, Seul, sans associé ; à Lui la royauté et la louange, et Il est capable de toute chose (pour compléter la centaine).': ['None has the right to be worshipped but Allah alone, without partner; His is the dominion and the praise, and He is able to do all things (to complete one hundred).', ''],
  'Ayat al-Kursi après chaque prière.': ['Ayat al-Kursi after every prayer.', ''], 'C’est en Ton nom, ô Allah, que je meurs et que je vis.': ['In Your name, O Allah, I die and I live.', ''], 'Ayat al-Kursi : un gardien veille sur vous jusqu’au matin.': ['Ayat al-Kursi: a guardian watches over you until morning.', ''],
  'Ô Allah, Seigneur de cet appel parfait et de la prière qui va être accomplie, accorde à Muhammad la Wasila et l’excellence, et élève-le au rang louable que Tu lui as promis.': ['O Allah, Lord of this perfect call and of the prayer about to be established, grant Muhammad al-Wasila and excellence, and raise him to the praised station You have promised him.', ''],
  'En entrant : Ô Allah, ouvre-moi les portes de Ta miséricorde.': ['On entering: O Allah, open for me the gates of Your mercy.', ''], 'En sortant : Ô Allah, je Te demande de Ta grâce.': ['On leaving: O Allah, I ask You of Your bounty.', ''],
  'Au nom d’Allah, je place ma confiance en Allah ; il n’y a de force ni de puissance qu’en Allah.': ['In the name of Allah, I place my trust in Allah; there is no might nor power except with Allah.', ''],
  'Au nom d’Allah nous entrons, au nom d’Allah nous sortons, et en Allah notre Seigneur nous plaçons notre confiance.': ['In the name of Allah we enter, in the name of Allah we leave, and in Allah our Lord we place our trust.', ''],
  'Avant de manger : Au nom d’Allah.': ['Before eating: In the name of Allah.', ''], 'Si on a oublié au début : Au nom d’Allah, au début et à la fin.': ['If you forgot at the start: In the name of Allah, at its beginning and its end.', ''],
  'Après le repas : Louange à Allah qui m’a nourri de ceci et me l’a accordé, sans force ni puissance de ma part.': ['After eating: Praise be to Allah who fed me this and provided it for me, without any might or power on my part.', ''],
  'Louange à Allah qui m’a vêtu de ce vêtement et me l’a accordé, sans force ni puissance de ma part.': ['Praise be to Allah who clothed me with this garment and provided it for me, without any might or power on my part.', ''],
  'En entrant : Au nom d’Allah. Ô Allah, je cherche refuge auprès de Toi contre les démons mâles et femelles.': ['On entering: In the name of Allah. O Allah, I seek refuge in You from the male and female devils.', ''], 'En sortant : (Je demande) Ton pardon.': ['On leaving: (I ask) Your forgiveness.', ''],
  'Gloire à Celui qui a mis ceci à notre service alors que nous n’étions pas capables de le maîtriser ; et c’est vers notre Seigneur que nous retournerons.': ['Glory be to Him who has subjected this to us, though we could not have done it ourselves; and to our Lord we shall surely return.', ''],
  'La soif est partie, les veines sont humectées, et la récompense est acquise, si Allah le veut.': ['The thirst is gone, the veins are moistened, and the reward is assured, if Allah wills.', ''],
  'Al-Bukhari': ['Al-Bukhari', 'البخاري'], 'Muslim': ['Muslim', 'مسلم'], 'Abou Daoud': ['Abu Dawud', 'أبو داود'], 'At-Tirmidhi': ['At-Tirmidhi', 'الترمذي'], 'An-Nasa’i': ['An-Nasai', 'النسائي'], 'Al-Bukhari, Muslim': ['Al-Bukhari, Muslim', 'البخاري ومسلم'], 'Abou Daoud, At-Tirmidhi': ['Abu Dawud, At-Tirmidhi', 'أبو داود والترمذي'], 'Muslim (Coran 43:13-14)': ['Muslim (Quran 43:13-14)', 'مسلم (الزخرف 13-14)'],
};
const DL = {}; for (const k of Object.keys(D)) DL[k.toLowerCase()] = D[k];

const num = (s, lang) => s; // chiffres occidentaux gardés (usage courant à Djibouti)
const mi = (m) => MOIS.indexOf(m.toLowerCase());
// règles pour les textes variables : [regex, (correspondance, langue 0=en 1=ar) => texte]
const RX = [
  [/^(Lundi|Mardi|Mercredi|Jeudi|Vendredi|Samedi|Dimanche)$/, (m, l) => [J_EN, J_AR][l][J_FR.indexOf(m[1])]],
  [/^(\d{1,2}) (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre) (\d{4})$/i, (m, l) => l ? `${m[1]} ${M_AR[mi(m[2])]} ${m[3]}` : `${m[1]} ${M_EN[mi(m[2])]} ${m[3]}`],
  [/^(Lundi|Mardi|Mercredi|Jeudi|Vendredi|Samedi|Dimanche) (\d{1,2}) (\S+)$/i, (m, l) => `${[J_EN, J_AR][l][J_FR.indexOf(m[1])]} ${m[2]} ${[M_EN, M_AR][l][mi(m[3])] || m[3]}`],
  [/^(Lundi|Mardi|Mercredi|Jeudi|Vendredi|Samedi|Dimanche) (\d{1,2}) (\S+) (\d{4})$/i, (m, l) => `${[J_EN, J_AR][l][J_FR.indexOf(m[1])]} ${m[2]} ${[M_EN, M_AR][l][mi(m[3])] || m[3]} ${m[4]}`],
  [/^(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre) (\d{4})$/i, (m, l) => `${[M_EN, M_AR][l][mi(m[1])]} ${m[2]}`],
  [/^(JAN|FÉV|MAR|AVR|MAI|JUI|JUIL|AOÛ|SEP|OCT|NOV|DÉC)$/, (m, l) => { const i = ['JAN', 'FÉV', 'MAR', 'AVR', 'MAI', 'JUI', 'JUI', 'AOÛ', 'SEP', 'OCT', 'NOV', 'DÉC'].indexOf(m[1]); return l ? M_AR[i] : M_EN[i].slice(0, 3).toUpperCase(); }],
  [/^(\d+) (\S+) (\d{4})$/, (m, l) => { const i = H_FR.indexOf(m[2]); return i < 0 ? null : `${m[1]} ${[H_EN, H_AR][l][i]} ${m[3]}`; }],
  [/^iqama (\d\d:\d\d)$/i, (m, l) => (l ? `الإقامة ${m[1]}` : `iqama ${m[1]}`)],
  [/^prière (\d\d:\d\d)$/i, (m, l) => (l ? `الصلاة ${m[1]}` : `prayer ${m[1]}`)],
  [/^(Fajr|Shuruq|Dhuhr|Asr|Maghrib|Isha|Jumu'a|Imsak|Iftar|Tarawih)$/, (m, l) => [P_EN, P_AR][l][m[1]]],
  [/^(Fajr|Dhuhr|Asr|Maghrib|Isha|Jumu'a) · adhan à$/, (m, l) => (l ? `${P_AR[m[1]]} · الأذان` : `${P_EN[m[1]]} · adhan at`)],
  [/^(Fajr|Dhuhr|Asr|Maghrib|Isha|Jumu'a) · iqama à$/, (m, l) => (l ? `${P_AR[m[1]]} · الإقامة` : `${P_EN[m[1]]} · iqama at`)],
  [/^(Fajr|Shuruq|Dhuhr|Asr|Maghrib|Isha|Jumu'a) (\d\d:\d\d)$/, (m, l) => `${[P_EN, P_AR][l][m[1]]} ${m[2]}`],
  [/^(Fajr|Dhuhr|Asr|Maghrib|Isha) (\d\d:\d\d) · iqama (\d\d:\d\d)$/, (m, l) => (l ? `${P_AR[m[1]]} ${m[2]} · الإقامة ${m[3]}` : `${m[1]} ${m[2]} · iqama ${m[3]}`)],
  [/^Iqama (\d\d:\d\d)$/, (m, l) => (l ? `الإقامة ${m[1]}` : `Iqama ${m[1]}`)],
  [/^Prière (\d\d:\d\d)$/, (m, l) => (l ? `الصلاة ${m[1]}` : `Prayer ${m[1]}`)],
  [/^Adhan (\d\d:\d\d) · prière (\d\d:\d\d)$/, (m, l) => (l ? `الأذان ${m[1]} · الصلاة ${m[2]}` : `Adhan ${m[1]} · prayer ${m[2]}`)],
  [/^· prière$/, (m, l) => (l ? '· الصلاة' : '· prayer')],
  [/^· iqama (\d\d:\d\d)$/, (m, l) => (l ? `· الإقامة ${m[1]}` : `· iqama ${m[1]}`)],
  [/^iqama (\d\d:\d\d) ·$/, (m, l) => (l ? `الإقامة ${m[1]} ·` : `iqama ${m[1]} ·`)],
  [/^dans (\d+) h (\d+)$/, (m, l) => (l ? `بعد ${m[1]} س ${m[2]} د` : `in ${m[1]} h ${m[2]}`)],
  [/^dans (\d+) min$/, (m, l) => (l ? `بعد ${m[1]} د` : `in ${m[1]} min`)],
  [/^iqama dans (\d+) (h (\d+)|min)$/, (m, l) => (l ? `الإقامة بعد ${m[1]} ${m[3] ? 'س ' + m[3] + ' د' : 'د'}` : `iqama in ${m[1]} ${m[2]}`)],
  [/^dans (\d+) jours?$/, (m, l) => (l ? `بعد ${m[1]} يوم` : `in ${m[1]} day${m[1] === '1' ? '' : 's'}`)],
  [/^dans (\d+) j$/, (m, l) => (l ? `بعد ${m[1]} يوم` : `in ${m[1]} d`)],
  [/^(\d+) jours?$/, (m, l) => (l ? `${m[1]} يوم` : `${m[1]} day${m[1] === '1' ? '' : 's'}`)],
  [/^(\d+) min$/, (m, l) => (l ? `${m[1]} د` : `${m[1]} min`)],
  [/^Iqama −(\d+)$/, (m, l) => (l ? `الإقامة −${m[1]}` : `Iqama −${m[1]}`)],
  [/^Jumu'a · (ven\. \d+ \S+|aujourd'hui|vendredi)$/, (m, l) => { const x = m[1].match(/(\d+) (\S+)/); const t = x ? (l ? `${x[1]} ${M_AR[MOIS.findIndex((mm) => mm.startsWith(x[2].replace('.', '')))] || ''}` : `Fri ${x[1]} ${M_EN[MOIS.findIndex((mm) => mm.startsWith(x[2].replace('.', '')))] || ''}`) : m[1] === 'vendredi' ? (l ? 'الجمعة' : 'Friday') : (l ? 'اليوم' : 'today'); return l ? `الجمعة · ${t}` : `Jumu'a · ${t}`; }],
  [/^Prière (\d+) min après l'adhan de Dhuhr$/, (m, l) => (l ? `الصلاة بعد أذان الظهر بـ ${m[1]} د` : `Prayer ${m[1]} min after the Dhuhr adhan`)],
  [/^Faire un don à (.+)$/, (m, l) => (l ? `تبرّع لـ ${m[1]}` : `Donate to ${m[1]}`)],
  [/^Prochaine prière · (.+)$/, (m, l) => (l ? `الصلاة القادمة · ${m[1]}` : `Next prayer · ${m[1]}`)],
  [/^vers La Mecque · (.+) km$/, (m, l) => (l ? `نحو مكة · ${m[1]} كم` : `towards Makkah · ${m[1]} km`)],
  [/^(.+) · réglez chaque prière$/, (m, l) => (l ? `${m[1]} · اضبط كل صلاة` : `${m[1]} · set each prayer`)],
  [/^Adhan (Fajr|Dhuhr|Asr|Maghrib|Isha)$/, (m, l) => (l ? `أذان ${P_AR[m[1]]}` : `${m[1]} adhan`)],
  [/^Rappel iqama (Fajr|Dhuhr|Asr|Maghrib|Isha)$/, (m, l) => (l ? `تذكير إقامة ${P_AR[m[1]]}` : `${m[1]} iqama reminder`)],
  [/^Imsakiya du mois · dans (\d+) jours?$/, (m, l) => (l ? `إمساكية الشهر · بعد ${m[1]} يوم` : `Monthly imsakiya · in ${m[1]} days`)],
  [/^(.+) · (\d+) versets · (Mecquoise|Médinoise)$/, (m, l) => (l ? `${m[2]} آية · ${m[3] === 'Mecquoise' ? 'مكية' : 'مدنية'}` : `${m[2]} verses · ${m[3] === 'Mecquoise' ? 'Meccan' : 'Medinan'}`)],
  [/^Page (\d+) · Juz (\d+)$/, (m, l) => (l ? `صفحة ${m[1]} · جزء ${m[2]}` : `Page ${m[1]} · Juz ${m[2]}`)],
  [/^Page (\d+)$/, (m, l) => (l ? `صفحة ${m[1]}` : `Page ${m[1]}`)],
  [/^Juz (\d+)$/, (m, l) => (l ? `الجزء ${m[1]}` : `Juz ${m[1]}`)],
  [/^Khatma : (\d+) %$/, (m, l) => (l ? `الختمة: ${m[1]}٪` : `Khatma: ${m[1]}%`)],
  [/^(.+) · v\. (\d+)$/, (m, l) => (l ? `${m[1]} · آية ${m[2]}` : `${m[1]} · v. ${m[2]}`)],
  [/^Reprise · (.+), verset (\d+)$/, (m, l) => (l ? `متابعة · ${m[1]}، آية ${m[2]}` : `Resuming · ${m[1]}, verse ${m[2]}`)],
  [/^(\d+) invocations? · touchez le compteur à chaque récitation$/, (m, l) => (l ? `${m[1]} ذكر · المس العدّاد عند كل قراءة` : `${m[1]} supplication${m[1] === '1' ? '' : 's'} · tap the counter each time`)],
  [/^Coran (\d+):(\S+) · (.+)$/, (m, l) => (l ? `القرآن ${m[1]}:${m[2]} · ${tr(m[3], l) || m[3]}` : `Quran ${m[1]}:${m[2]} · ${tr(m[3], l) || m[3]}`)],
  [/^Ramadan (\d{4}) · Jour (\d+)$/, (m, l) => (l ? `رمضان ${m[1]} · اليوم ${m[2]}` : `Ramadan ${m[1]} · Day ${m[2]}`)],
  [/^Ramadan (\d{4})$/, (m, l) => (l ? `رمضان ${m[1]}` : `Ramadan ${m[1]}`)],
  [/^(Imsak|Iftar) (\d\d:\d\d)$/, (m, l) => `${[P_EN, P_AR][l][m[1]]} ${m[2]}`],
  [/^(\d+) % du jeûne$/, (m, l) => (l ? `${m[1]}٪ من الصيام` : `${m[1]}% of the fast`)],
  [/^il y a (\d+) min$/, (m, l) => (l ? `منذ ${m[1]} د` : `${m[1]} min ago`)],
  [/^il y a (\d+) h$/, (m, l) => (l ? `منذ ${m[1]} س` : `${m[1]} h ago`)],
  [/^(\d+) min avant l'(adhan|iqama)$/, (m, l) => (l ? `قبل ${m[2] === 'adhan' ? 'الأذان' : 'الإقامة'} بـ ${m[1]} د` : `${m[1]} min before ${m[2]}`)],
];

let LANG = 'fr';
function tr(s, l) {
  const d = D[s] || DL[s.toLowerCase()];
  if (d) return d[l];
  for (const [re, f] of RX) { const m = s.match(re); if (m) { const r = f(m, l); if (r != null) return r; } }
  return null;
}
function trText(raw) {
  const l = LANG === 'en' ? 0 : 1;
  const m = raw.match(/^(\s*[·›]?\s*)([\s\S]*?)(\s*[·:›]?\s*)$/);
  const core = m[2];
  if (!core || !/[A-Za-zÀ-ÿ]/.test(core)) return null;
  const r = tr(core, l);
  if (r != null) return m[1] + r + m[3];
  const r2 = tr(raw.trim(), l);
  if (r2 == null) return null;
  return raw.match(/^\s*/)[0] + r2 + raw.match(/\s*$/)[0];
}
const DONE = new WeakMap();
function walk(root) {
  if (LANG === 'fr' || !root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const list = []; let n;
  while ((n = w.nextNode())) list.push(n);
  for (const t of list) {
    const p = t.parentElement; if (!p || p.closest('script,style,.ar,.qar,.azar,[data-noi18n]')) continue;
    const v = t.nodeValue; if (DONE.get(t) === v) continue;
    const r = trText(v);
    if (r != null) {
      if (r.trim() === '' && LANG === 'ar') { const host = p.closest('.azfr,.duf,.qfr') || p; host.style.display = 'none'; }
      t.nodeValue = r;
    }
    DONE.set(t, t.nodeValue);
  }
  if (root.querySelectorAll) for (const e of root.querySelectorAll('[placeholder],[aria-label]')) for (const a of ['placeholder', 'aria-label']) { const v = e.getAttribute(a); if (v) { const r = trText(v); if (r) e.setAttribute(a, r); } }
}
let obs = null, busy = false;
export function setLang(l) {
  LANG = l === 'ar' || l === 'en' ? l : 'fr';
  const h = document.documentElement;
  h.lang = LANG; h.dir = LANG === 'ar' ? 'rtl' : 'ltr'; document.body.dataset.lang = LANG;
  if (!obs && LANG !== 'fr') {
    obs = new MutationObserver((ms) => {
      if (busy || LANG === 'fr') return; busy = true;
      try { for (const m of ms) { if (m.type === 'characterData') walk(m.target.parentElement); else for (const x of m.addedNodes) walk(x.nodeType === 1 ? x : x.parentElement); } } finally { busy = false; }
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  walk(document.body);
}
export const lang = () => LANG;
