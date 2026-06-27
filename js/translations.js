/**
 * Premium Armenia Tours - Translations and Data Module
 * Languages: Armenian (hy), Russian (ru), English (en)
 */

let currentLang = localStorage.getItem("armenia_tour_lang") || "hy";

const translations = {
  hy: {
    // Navbar
    nav_tours: "Տուրեր",
    nav_about: "Մեր մասին",
    nav_team: "Մեր թիմը",
    nav_contacts: "Կապ",
    nav_logo: "ARMENIA TOURS",

    // Hero
    hero_badge: "ՊՐԵՄԻՈՒՄ ՃԱՆԱՊԱՐՀՈՐԴՈՒԹՅՈՒՆՆԵՐ",
    hero_title: "Բացահայտեք<br><span class='text-emerald-400'>Հայաստանի</span> Ոգին",
    hero_subtitle: "Անմոռանալի պահեր, վեհաշուք լեռներ, հնագույն վանքեր և անգերազանցելի հյուրընկալություն: Զգացեք Հայաստանը մեր պրեմիում դասի էքսկուրսիաներով:",
    hero_cta: "Ամրագրել տուր",
    hero_scroll: "",

    // Filters
    filter_title: "Գտեք ձեր կատարյալ տուրը",
    filter_all: "Բոլորը",
    filter_region: "Տարածաշրջան",
    filter_region_north: "Հյուսիս",
    filter_region_center: "Կենտրոն",
    filter_region_south: "Հարավ",
    filter_duration: "Տևողություն",
    filter_duration_1: "1 Օր",
    filter_duration_2: "2 Օր",
    filter_duration_3: "3+ Օր",
    filter_price: "Արժեք",
    filter_price_low: "Մինչև 60,000 ֏",
    filter_price_med: "60,000 - 120,000 ֏",
    filter_price_high: "120,000+ ֏",
    view_carousel: "Կարուսել",
    view_grid: "Ցանց",

    // Showcase
    showcase_badge: "ՄԵՐ ՏՈՒՐԵՐԸ",
    showcase_title: "18 Պրեմիում Ճանապարհորդություններ",
    showcase_subtitle: "Ընտրեք մեր մանրակրկիտ մշակված երթուղիներից: Յուրաքանչյուր տուր ներառում է պրեմիում սպասարկում, անվտանգություն և էմոցիոնալ փորձառություններ:",
    tour_days: "օր",
    tour_amd: "֏",
    tour_details_btn: "Մանրամասն",

    // Tour Details
    details_route: "Երթուղու մանրամասներ",
    details_route_stops: "կանգառներ",
    details_prev: "Նախորդ",
    details_next: "Հաջորդ",
    details_autoplay: "Ավտոմատ",
    details_landmark_title: "Տեսարժան վայր",

    // Booking Panel
    book_now: "Ամրագրել հիմա",
    book_msg: "Բարև ձեզ! Ցանկանում եմ ամրագրել հետևյալ տուրը՝ ",
    book_telegram: "Telegram",
    book_whatsapp: "WhatsApp",
    book_instagram: "Instagram",
    book_close: "Փակել",

    // Price Calculator
    calc_title: "Արժեքի հաշվիչ",
    calc_subtitle: "Հաշվարկեք տուրի արժեքը՝ կախված մասնակիցների քանակից:",
    calc_date: "Ընտրեք ամսաթիվը",
    calc_people: "Մասնակիցների քանակը",
    calc_type_private: "Անհատական տուր (1-3 անձ)",
    calc_type_group: "Խմբային տուր (4-7 անձ)",
    calc_type_discount: "Զեղչված արժեք (8+ անձ)",
    calc_price_per_person: "Անձի արժեքը՝",
    calc_total: "Ընդհանուր արժեքը՝",

    // Achievements
    ach_title: "Մեր նվաճումները թվերով",
    ach_travelers_label: "Գոհ Ճանապարհորդներ",
    ach_tours_label: "Ավարտված Տուրեր",
    ach_experience_label: "Տարիների Փորձ",
    ach_rating_label: "Միջին Գնահատական",

    // Why Armenia
    why_title: "Ինչու՞ Հայաստան",
    why_subtitle: "Երկիր, որը հմայում է առաջին իսկ հայացքից և մնում սրտում ընդմիշտ:",
    why_1_title: "Հնագույն Ժառանգություն",
    why_1_desc: "Աշխարհի առաջին քրիստոնյա երկիրը՝ հազարամյա տաճարներով և հարուստ պատմությամբ:",
    why_2_title: "Վեհաշուք Բնություն",
    why_2_desc: "Զմրուխտե անտառներ, բարձրադիր լճեր և ձյունապատ լեռներ, որոնք կտրում են շունչը:",
    why_3_title: "Պրեմիում Սպասարկում",
    why_3_desc: "Բարձրակարգ ամենագնացներ, պրոֆեսիոնալ գիդեր և ապահովության ամենաբարձր ստանդարտներ:",
    why_4_title: "Լեգենդար Հյուրընկալություն",
    why_4_desc: "Համեղագույն խոհանոց, հինավուրց գինեգործական ավանդույթներ և անկեղծ ժպիտներ:",

    // Team
    team_badge: "ՄԵՐ ԹԻՄԸ",
    team_title: "Բացառիկ Գիդեր և Փորձագետներ",
    team_subtitle: "Մարդիկ, ովքեր սիրահարված են Հայաստանին և պատրաստ են փոխանցել այդ սերը ձեզ:",
    team_highlight: "ՍԵՂՄԵՔ ԸՆԴԳԾԵԼՈՒ ՀԱՄԱՐ",

    // Testimonials
    test_title: "Ճանապարհորդների տպավորությունները",
    test_subtitle: "Ինչ են պատմում մեր հյուրերը իրենց անմոռանալի արկածների մասին:",

    // Footer
    footer_desc: "Պրեմիում դասի տուրեր Հայաստանում: Մենք ստեղծում ենք հիշողություններ, որոնք մնում են ողջ կյանքում:",
    footer_nav: "Նավարկում",
    footer_contacts: "Կոնտակտներ",
    footer_socials: "Սոց. ցանցեր",
    footer_address: "Հայաստան, ք. Երևան, Ամիրյան 4/6",
    footer_rights: "© 2026 Premium Armenia Tours. Բոլոր իրավունքները պաշտպանված են:"
  },

  ru: {
    // Navbar
    nav_tours: "Туры",
    nav_about: "О нас",
    nav_team: "Наша команда",
    nav_contacts: "Контакты",
    nav_logo: "ARMENIA TOURS",

    // Hero
    hero_badge: "ПРЕМИАЛЬНЫЕ ПУТЕШЕСТВИЯ",
    hero_title: "Откройте Душу<br><span class='text-emerald-400'>Армении</span>",
    hero_subtitle: "Незабываемые моменты, величественные горы, древние храмы и непревзойденное гостеприимство. Почувствуйте Армению с нашими премиум экскурсиями.",
    hero_cta: "Забронировать тур",
    hero_scroll: "",

    // Filters
    filter_title: "Найдите свой идеальный тур",
    filter_all: "Все",
    filter_region: "Регион",
    filter_region_north: "Север",
    filter_region_center: "Центр",
    filter_region_south: "Юг",
    filter_duration: "Длительность",
    filter_duration_1: "1 День",
    filter_duration_2: "2 Дня",
    filter_duration_3: "3+ Дней",
    filter_price: "Стоимость",
    filter_price_low: "До 60,000 ֏",
    filter_price_med: "60,000 - 120,000 ֏",
    filter_price_high: "120,000+ ֏",
    view_carousel: "Карусель",
    view_grid: "Плитка",

    // Showcase
    showcase_badge: "НАШИ ТУРЫ",
    showcase_title: "18 Премиальных Маршрутов",
    showcase_subtitle: "Выберите один из наших тщательно проработанных туров. Каждый тур включает премиум-сервис, безопасность и эмоциональный опыт.",
    tour_days: "дн",
    tour_amd: "֏",
    tour_details_btn: "Подробнее",

    // Tour Details
    details_route: "Детали маршрута",
    details_route_stops: "остановок",
    details_prev: "Назад",
    details_next: "Вперед",
    details_autoplay: "Авто",
    details_landmark_title: "Достопримечательность",

    // Booking Panel
    book_now: "Забронировать сейчас",
    book_msg: "Здравствуйте! Я хочу забронировать следующий тур: ",
    book_telegram: "Telegram",
    book_whatsapp: "WhatsApp",
    book_instagram: "Instagram",
    book_close: "Закрыть",

    // Price Calculator
    calc_title: "Калькулятор стоимости",
    calc_subtitle: "Рассчитайте стоимость тура в зависимости от количества человек.",
    calc_date: "Выберите дату",
    calc_people: "Количество участников",
    calc_type_private: "Индивидуальный тур (1-3 чел)",
    calc_type_group: "Групповой тур (4-7 чел)",
    calc_type_discount: "Со скидкой (8+ чел)",
    calc_price_per_person: "Цена за человека:",
    calc_total: "Общая стоимость:",

    // Achievements
    ach_title: "Наши достижения в цифрах",
    ach_travelers_label: "Довольных туристов",
    ach_tours_label: "Проведено туров",
    ach_experience_label: "Лет опыта",
    ach_rating_label: "Средняя оценка",

    // Why Armenia
    why_title: "Почему Армения",
    why_subtitle: "Страна, которая очаровывает с первого взгляда и остается в сердце навсегда.",
    why_1_title: "Древнейшее Наследие",
    why_1_desc: "Первая христианская страна в мире с тысячелетними храмами и богатейшей историей.",
    why_2_title: "Величественная Природа",
    why_2_desc: "Изумрудные леса, высокогорные озера и заснеженные вершины, от которых захватывает дух.",
    why_3_title: "Премиальный Сервис",
    why_3_desc: "Комфортабельные внедорожники, профессиональные гиды и высочайшие стандарты безопасности.",
    why_4_title: "Легендарное Гостеприимство",
    why_4_desc: "Изысканная национальная кухня, древние винодельческие традиции и искренние улыбки.",

    // Team
    team_badge: "НАША КОМАНДА",
    team_title: "Исключительные Гиды и Эксперты",
    team_subtitle: "Люди, которые влюблены в Армению и готовы передать эту любовь вам.",
    team_highlight: "НАЖМИТЕ ДЛЯ ВЫДЕЛЕНИЯ",

    // Testimonials
    test_title: "Отзывы путешественников",
    test_subtitle: "Что рассказывают наши гости о своих незабываемых приключениях.",

    // Footer
    footer_desc: "Туры премиум-класса в Армении. Мы создаем воспоминания, которые остаются на всю жизнь.",
    footer_nav: "Навигация",
    footer_contacts: "Контакты",
    footer_socials: "Соц. сети",
    footer_address: "Армения, г. Ереван, Амиряна 4/6",
    footer_rights: "© 2026 Premium Armenia Tours. Все права защищены."
  },

  en: {
    // Navbar
    nav_tours: "Tours",
    nav_about: "About",
    nav_team: "Our Team",
    nav_contacts: "Contacts",
    nav_logo: "ARMENIA TOURS",

    // Hero
    hero_badge: "PREMIUM EXPEDITIONS",
    hero_title: "Discover the Soul<br><span class='text-emerald-400'>of Armenia</span>",
    hero_subtitle: "Unforgettable moments, majestic mountains, ancient monasteries, and unparalleled hospitality. Experience Armenia with our bespoke premium excursions.",
    hero_cta: "Book a Tour",
    hero_scroll: "",

    // Filters
    filter_title: "Find Your Perfect Journey",
    filter_all: "All",
    filter_region: "Region",
    filter_region_north: "North",
    filter_region_center: "Center",
    filter_region_south: "South",
    filter_duration: "Duration",
    filter_duration_1: "1 Day",
    filter_duration_2: "2 Days",
    filter_duration_3: "3+ Days",
    filter_price: "Price",
    filter_price_low: "Under 60,000 ֏",
    filter_price_med: "60,000 - 120,000 ֏",
    filter_price_high: "120,000+ ֏",
    view_carousel: "Carousel",
    view_grid: "Grid",

    // Showcase
    showcase_badge: "OUR TOURS",
    showcase_title: "18 Premium Journeys",
    showcase_subtitle: "Choose from our meticulously designed itineraries. Each tour includes premium service, ultimate safety, and emotional immersion.",
    tour_days: "days",
    tour_amd: "֏",
    tour_details_btn: "Explore",

    // Tour Details
    details_route: "Itinerary Details",
    details_route_stops: "stops",
    details_prev: "Previous",
    details_next: "Next",
    details_autoplay: "Autoplay",
    details_landmark_title: "Landmark Sights",

    // Booking Panel
    book_now: "Book Now",
    book_msg: "Hello! I am interested in booking the following tour: ",
    book_telegram: "Telegram",
    book_whatsapp: "WhatsApp",
    book_instagram: "Instagram",
    book_close: "Close",

    // Price Calculator
    calc_title: "Cost Calculator",
    calc_subtitle: "Calculate your tour price instantly based on group size.",
    calc_date: "Select Date",
    calc_people: "Number of People",
    calc_type_private: "Private Tour (1-3 guests)",
    calc_type_group: "Group Tour (4-7 guests)",
    calc_type_discount: "Discounted Price (8+ guests)",
    calc_price_per_person: "Price per person:",
    calc_total: "Total Cost:",

    // Achievements
    ach_title: "Our Achievements in Numbers",
    ach_travelers_label: "Happy Explorers",
    ach_tours_label: "Completed Tours",
    ach_experience_label: "Years of Experience",
    ach_rating_label: "Average Rating",

    // Why Armenia
    why_title: "Why Armenia",
    why_subtitle: "A land that captivates you at first glance and remains in your heart forever.",
    why_1_title: "Ancient Heritage",
    why_1_desc: "The world's first Christian nation, filled with millennia-old monasteries and rich history.",
    why_2_title: "Majestic Nature",
    why_2_desc: "Emerald forests, high-altitude alpine lakes, and dramatic snow-capped peaks that will take your breath away.",
    why_3_title: "Premium Service",
    why_3_desc: "High-end SUVs, certified expert guides, and the absolute highest safety standards.",
    why_4_title: "Legendary Hospitality",
    why_4_desc: "Mouthwatering national cuisine, ancient winemaking traditions, and warm, genuine smiles.",

    // Team
    team_badge: "OUR TEAM",
    team_title: "Exceptional Guides & Experts",
    team_subtitle: "Passionate professionals deeply in love with Armenia, ready to craft your perfect memory.",
    team_highlight: "TAP TO HIGHLIGHT",

    // Testimonials
    test_title: "Guest Testimonials",
    test_subtitle: "What our global travelers say about their life-changing adventures with us.",

    // Footer
    footer_desc: "Luxury travel experiences in Armenia. We craft lifelong memories through safety and hospitality.",
    footer_nav: "Navigation",
    footer_contacts: "Contacts",
    footer_socials: "Social Media",
    footer_address: "4/6 Amiryan St, Yerevan, Armenia",
    footer_rights: "© 2026 Premium Armenia Tours. All rights reserved."
  }
};

// Database of 18 Tours with real places and prices
const toursData = [
  {
    id: "tatev-wings",
    price: 85000,
    region: "South",
    duration: 2,
    image: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=1200", // Epic gorge
    title: {
      hy: "Տաթևի Թևեր և Կարմիր Կիրճեր",
      ru: "Крылья Татева и Красные Каньоны",
      en: "Wings of Tatev & Red Canyons"
    },
    description: {
      hy: "Ճանապարհորդություն դեպի Հայաստանի հարավային հրաշքներ: Թռիչք աշխարհի ամենաերկար հետադարձելի ճոպանուղով և հնագույն Նորավանքի կարմիր ժայռերը:",
      ru: "Путешествие к южным чудесам Армении. Полет на самой длинной реверсивной канатной дороге в мире и величественные красные скалы монастыря Нораванк.",
      en: "A journey to the southern wonders of Armenia. Fly on the world's longest reversible aerial tramway and explore the dramatic red canyons of Noravank."
    },
    stops: ["Yerevan", "Khor_Virap", "Areni_Cave", "Noravank", "Shaki_Waterfall", "Karahunj", "Tatev_Monastery", "Wings_Of_Tatev", "Goris", "Khndzoresk_Bridge", "Halidzor", "Yeghegnadzor", "Areni_Winery"]
  },
  {
    id: "sevan-jewel",
    price: 45000,
    region: "Center",
    duration: 1,
    image: "https://images.unsplash.com/photo-1580985186259-253cb12b591b?q=80&w=1200", // Sevan blue
    title: {
      hy: "Սևանի Զմրուխտե Գաղտնիքները",
      ru: "Изумрудные Тайны Севана",
      en: "Emerald Secrets of Sevan"
    },
    description: {
      hy: "Հայաստանի կապուտակ մարգարիտ Սևանա լիճը, հնագույն Սևանավանքը, Նորատուսի խաչքարերի անտառը և համեղ իշխանի համտեսը:",
      ru: "Голубая жемчужина Армении — озеро Севан, древний Севанаванк, лесное кладбище хачкаров Норатус и дегустация знаменитой севанской форели.",
      en: "Armenia's alpine blue gem — Lake Sevan, ancient Sevanavank monastery, the mystic khachkar forest of Noratus, and premium trout tasting."
    },
    stops: ["Yerevan", "Sevan_Peninsula", "Sevanavank", "Hayravank", "Noratus", "Lchasen", "Martuni", "Vardenis_Pass", "Sevan_Cove", "Sevan_Yacht", "Chkalovka", "Gavar"]
  },
  {
    id: "dilijan-switzerland",
    price: 52000,
    region: "North",
    duration: 1,
    image: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=80&w=1200", // Forest
    title: {
      hy: "Ալպիական Դիլիջան և Պարզ Լիճ",
      ru: "Альпийский Дилижан и Озеро Парз",
      en: "Alpine Dilijan & Parz Lake"
    },
    description: {
      hy: "Հայկական Շվեյցարիայի անտառները, Հաղարծին և Գոշավանք վանական համալիրները, Պարզ լճի խաղաղությունը և Շարամբեյան փողոցի կոլորիտը:",
      ru: "Леса армянской Швейцарии, монастыри Агарцин и Гошаванк, умиротворение озера Парз и старинный колорит улочки Шарамбеяна в Дилижане.",
      en: "The dense forests of Armenian Switzerland, Haghartsin and Goshavank monasteries, peaceful Parz Lake, and old-world Sharambeyan Street."
    },
    stops: ["Yerevan", "Dilijan_Town", "Old_Dilijan", "Sharambeyan_St", "Parz_Lake", "Haghartsin_Monastery", "Goshavank", "Gosh_Lake", "Dilijan_National_Park", "Deer_Sanctuary", "Jukhtak_Vank", "Matosavank"]
  },
  {
    id: "garni-geghard-stone",
    price: 38000,
    region: "Center",
    duration: 1,
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1200", // Ancient Temple
    title: {
      hy: "Գառնի, Գեղարդ և Քարերի Սիմֆոնիա",
      ru: "Гарни, Гегард и Симфония Камней",
      en: "Garni, Geghard & Stone Symphony"
    },
    description: {
      hy: "Միակ հելլենիստական տաճարը տարածաշրջանում, ժայռափոր Գեղարդի վանքը և Ազատի կիրճի հրաշալի Քարերի սիմֆոնիան:",
      ru: "Единственный языческий храм в регионе — Гарни, уникальный скальный монастырь Гегард и завораживающее ущелье Симфония Камней.",
      en: "The region's unique Greco-Roman pagan temple Garni, the breathtaking rock-cut Geghard Monastery, and the majestic Symphony of Stones canyon."
    },
    stops: ["Yerevan", "Charents_Arch", "Garni_Plateau", "Garni_Temple", "Symphony_Of_Stones", "Azat_Gorge", "Geghard_Cave", "Holy_Spring", "Khachkar_Valley", "Garni_Reserve", "Lavas_Baking", "Goght"]
  },
  {
    id: "aragats-amberd",
    price: 58000,
    region: "North",
    duration: 1,
    image: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=1200", // Snow Mountain
    title: {
      hy: "Արագածի Գագաթներ և Ամբերդ Ամրոց",
      ru: "Вершины Арагаца и Крепость Амберд",
      en: "Aragats Peaks & Amberd Fortress"
    },
    description: {
      hy: "Բարձրացում դեպի Արագած լեռան Քարի լիճ (3200մ), հնագույն Ամբերդ անառիկ ամրոցը և Տառերի պուրակը:",
      ru: "Подъем к высокогорному озеру Кари (3200м) на склоне Арагаца, неприступная средневековая крепость Амберд и Аллея Армянского Алфавита.",
      en: "Ascend to high-altitude Stone Lake (3200m) on Mount Aragats, explore the medieval Amberd Fortress, and stroll the Alphabet Alley."
    },
    stops: ["Yerevan", "Byurakan_Observatory", "Amberd_Fortress", "Vahramashen_Church", "Aragats_Slopes", "Stone_Lake", "Aragats_Cosmic_Station", "North_Peak_View", "Alphabet_Alley", "Saghmosavank", "Kasagh_Gorge", "Ohanavank"]
  },
  {
    id: "gyumri-culture",
    price: 65000,
    region: "North",
    duration: 1,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200", // Black tuff town
    title: {
      hy: "Գյումրի՝ Արհեստների և Հումորի Մայրաքաղաք",
      ru: "Гюмри — Столица Юмора и Ремесел",
      en: "Gyumri: Capital of Arts & Humor"
    },
    description: {
      hy: "Հայաստանի մշակութային մայրաքաղաքի հին փողոցները, Սև բերդը, Յոթ Վերք եկեղեցին և Գյումրվա յուրահատուկ հյուրընկալությունը:",
      ru: "Старинные улочки культурной столицы, мрачная Черная Крепость, собор Семи Ран, знаменитый колоритный юмор и мастерские ремесленников.",
      en: "Stroll the beautiful black-tuff streets of Gyumri, visit the imperial Black Fortress, the Seven Wounds cathedral, and taste local delicacies."
    },
    stops: ["Yerevan", "Vardanants_Square", "Old_Gyumri_Streets", "Varpetats_St", "Black_Fortress", "Seven_Wounds_Church", "Aslamazyan_Gallery", "Gyumri_Beer_Brewery", "Kumayri_District", "Yoz_Mansion", "Iron_Fountain", "Gyumri_Market"]
  },
  {
    id: "jermuk-waterfall",
    price: 78000,
    region: "South",
    duration: 1,
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200", // Forest river waterfall
    title: {
      hy: "Ջերմուկի Հանքային Աղբյուրներ և Ջրվեժներ",
      ru: "Минеральные Источники и Водопады Джермука",
      en: "Jermuk Mineral Springs & Waterfalls"
    },
    description: {
      hy: "Առողջարանային քաղաք Ջերմուկը, Ըմպելասրահը, Ջերմուկի հանրահայտ ջրվեժը (Ջրահարսի վարսեր) և արտաճանապարհային ուղևորություն տաք աղբյուրներ:",
      ru: "Курортный город Джермук, знаменитая Питьевая галерея, живописный водопад «Волосы русалки» и джип-тур к бурлящим диким гейзерам.",
      en: "The historic spa town of Jermuk, the elegant Mineral Drinking Gallery, the cascading Mermaid's Hair waterfall, and an off-road trip to wild geysers."
    },
    stops: ["Yerevan", "Areni", "Jermuk_Welcome_Arch", "Jermuk_Canyon", "Drinking_Gallery", "Jermuk_Lake", "Deer_Monument", "Jermuk_Waterfall", "Mineral_Geysers", "Gndevank_Monastery", "Kechut_Reservoir", "Jermuk_Ropeway"]
  },
  {
    id: "lori-canyon",
    price: 89000,
    region: "North",
    duration: 2,
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1200", // Green Valley
    title: {
      hy: "Լոռվա Կանաչ Ձորերը և ՅՈՒՆԵՍԿՕ-ի Ժառանգությունը",
      ru: "Зеленые Каньоны Лори и Наследие ЮНЕСКО",
      en: "Green Canyons of Lori & UNESCO Heritage"
    },
    description: {
      hy: "ՅՈՒՆԵՍԿՕ-ի Հաղպատ և Սանահին հրաշալի վանքերը, Դեբեդի կիրճի համայնապատկերները և Լոռե բերդի անառիկությունը:",
      ru: "Объекты Всемирного наследия ЮНЕСКО — монастыри Ахпат и Санаин, головокружительные виды каньона Дебед и руины неприступной крепости Лори Берд.",
      en: "UNESCO World Heritage gems Haghpat & Sanahin monasteries, majestic panoramic views of Debed Canyon, and the dramatic ruins of Lori Fortress."
    },
    stops: ["Yerevan", "Spitak_Pass", "Vanadzor", "Debed_Gorge", "Sanahin_Monastery", "Sanahin_Bridge", "Haghpat_Monastery", "Zarni_Parni", "Odzun_Basilica", "Stepanavan_Dendropark", "Lori_Fortress", "Arevatsag_Canyon", "Dsegh_Village"]
  },
  {
    id: "tsaghkadzor-kecharis",
    price: 43000,
    region: "Center",
    duration: 1,
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200", // Ropeway view / sky
    title: {
      hy: "Ծաղկաձորի Ճոպանուղի և Կեչարիս Վանք",
      ru: "Канатная Дорога Цахкадзора и Монастырь Кечарис",
      en: "Tsaghkadzor Ropeway & Kecharis Monastery"
    },
    description: {
      hy: "Ծաղկաձոր ծաղկուն ձորը, բարձրացում ճոպանուղով դեպի Թեղենիս լեռան լանջեր, Կեչարիս միջնադարյան վանքը և Բջնիի հանքային ջրերը:",
      ru: "Курорт Цахкадзор, подъем на канатной дороге на склоны горы Тегенис, средневековый комплекс Кечарис и целебные минеральные воды Бжни.",
      en: "The sunny resort town of Tsaghkadzor, rise on the scenic chairlift to Mount Teghenis, visit medieval Kecharis, and discover mineral waters of Bjni."
    },
    stops: ["Yerevan", "Hrazdan_Gorge", "Tsaghkadzor_Square", "Kecharis_Monastery", "Ropeway_Station_1", "Ropeway_Station_2", "Teghenis_Slopes", "Tsaghkadzor_Forests", "Bjni_Fortress", "Bjni_Church", "Bjni_Mineral_Springs", "Makravank"]
  },
  {
    id: "lastiver-extreme",
    price: 95000,
    region: "North",
    duration: 2,
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=1200", // Caves water forest
    title: {
      hy: "Լաստիվեր Էքստրիմ և Քարանձավներ",
      ru: "Ластивер Экстрим и Пещеры",
      en: "Lastiver Extreme Adventure & Caves"
    },
    description: {
      hy: "Քայլարշավ դեպի Լաստիվերի հեքիաթային քարանձավներ և ջրվեժներ, Ապագա ռեզորթի զիփլայնը և վայրի բնության գեղեցկությունը:",
      ru: "Поход к сказочным пещерам и водопадам Ластивер, полеты на зиплайне в Yell Extreme Park, домики на деревьях и нетронутая дикая природа Иджевана.",
      en: "A beautiful trek to the fairy-tale caves and waterfalls of Lastiver, high-speed ziplining at Yell Extreme Park, and dense wild forests of Yenokavan."
    },
    stops: ["Yerevan", "Sevan_Stop", "Dilijan_Tunnel", "Ijevan_Mountains", "Yenokavan_Village", "Apaga_Resort", "Yell_Extreme_Park", "Zipline_Flight", "Lastiver_Trail", "Lastiver_Waterfall", "Cave_Sculptures", "Treehouses_Camp", "Khachakhpyur_Gorge"]
  },
  {
    id: "khorvirap-wine",
    price: 39000,
    region: "South",
    duration: 1,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1200", // Ararat Monastery backdrop
    title: {
      hy: "Խոր Վիրապ և Արենիի Գինու Ուղի",
      ru: "Хор Вирап и Винный Путь Арени",
      en: "Khor Virap & Areni Wine Route"
    },
    description: {
      hy: "Խոր Վիրապի վանքը՝ Արարատ լեռան ամենամոտ կետը, Արենի 1 քարանձավը (6000 տարեկան կոշիկ) և պրեմիում գինիների համտես:",
      ru: "Монастырь Хор Вирап у самого подножия горы Арарат, древняя пещера Арени-1 (где нашли туфлю возрастом 6000 лет) и премиум-дегустация вин.",
      en: "Stunning Khor Virap monastery with Mount Ararat at hand's reach, the prehistoric Areni-1 cave (6000-year-old shoe), and boutique wine tasting."
    },
    stops: ["Yerevan", "Artashat_Valleys", "Khor_Virap_Monastery", "Underground_Pit", "Ararat_Viewing_Deck", "Yeraskh_Vineyards", "Areni_Canyon", "Areni_1_Cave", "Areni_Boutique_Winery", "Noravank_Gorge", "Amaghu_Cliffs", "Tushpa_Wines"]
  },
  {
    id: "smbataberd-trek",
    price: 110000,
    region: "South",
    duration: 3,
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200", // Trekking mountains
    title: {
      hy: "Սմբատաբերդ Ամրոց և Եղեգիսի Գաղտնիքները",
      ru: "Крепость Смбатаберд и Тайны Ехегиса",
      en: "Smbataberd Fortress & Yeghegis Trek"
    },
    description: {
      hy: "Անմոռանալի 3-օրյա արշավ դեպի բարձրադիր Սմբատաբերդ ամրոց, Ցաղաց Քար եկեղեցի և հեքիաթային Եղեգիսի կիրճ:",
      ru: "Незабываемый 3-дневный треккинг к высокогорной крепости Смбатаберд, монастырю Цахац Кар и древним тайнам живописного ущелья Ехегис.",
      en: "An epic 3-day active trek to the high-perched Smbataberd Fortress, Tsaghats Kar monastery, and the mysterious lush valleys of Yeghegis."
    },
    stops: ["Yerevan", "Khor_Virap", "Chiva", "Yeghegnadzor", "Yeghegis_Valley", "Jewish_Cemetery", "Smbataberd_Trek", "Smbataberd_Gates", "Smbataberd_Keep", "Tsaghats_Kar", "Shativank", "Hermon_Resort", "Arates_Monastery", "Spitakavor_Church", "Gladzor_University"]
  },
  {
    id: "amberd-saghmosavank",
    price: 49000,
    region: "North",
    duration: 1,
    image: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=1200", // Canyon church
    title: {
      hy: "Սաղմոսավանք և Ամբերդի Գաղտնիքները",
      ru: "Сагмосаванк и Секреты Амберда",
      en: "Saghmosavank & Amberd Secrets"
    },
    description: {
      hy: "Սաղմոսաց վանքը՝ Քասաղի հսկայական կիրճի եզրին, Հայոց այբուբենի հուշարձանը և պատմական Ամբերդի պարիսպները:",
      ru: "Величественный Сагмосаванк на краю бездонного Касахского ущелья, памятник Армянскому Алфавиту и вековые стены цитадели Амберд.",
      en: "The imposing Saghmosavank monastery perched on the edge of Kasagh Canyon, the Alphabet Monument park, and historical bastions of Amberd."
    },
    stops: ["Yerevan", "Ohanavank_Monastery", "Kasagh_River_View", "Saghmosavank", "Saghmosavank_Scriptorium", "Alphabet_Alley", "Giant_Letter_A", "Byurakan_Forests", "Amberd_Canyon", "Amberd_Keep", "Amberd_Bathhouse", "Tegher_Monastery"]
  },
  {
    id: "karahunj-shaki",
    price: 115000,
    region: "South",
    duration: 3,
    image: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=1200", // Waterfall / stones
    title: {
      hy: "Քարահունջ և Շաքիի Ջրվեժ",
      ru: "Караундж и Водопад Шаки",
      en: "Karahunj Observatory & Shaki Waterfall"
    },
    description: {
      hy: "Հայկական Սթոունհենջը՝ Քարահունջը, Սիսիանի չքնաղ Շաքիի ջրվեժը, Տաթևի վանքը և Խնձորեսկի կախովի կամուրջը:",
      ru: "Древнейшая обсерватория Караундж (армянский Стоунхендж), живописный водопад Шаки, полет в Татев и подвесной мост каньона Хндзореск.",
      en: "Explore Karahunj (the prehistoric Armenian Stonehenge), the roaring Shaki Waterfall, fly to Tatev monastery, and cross Khndzoresk bridge."
    },
    stops: ["Yerevan", "Khor_Virap", "Noravank", "Sisian_Plains", "Shaki_Waterfall", "Shaki_Gorge", "Karahunj_Stones", "Karahunj_Astronomical", "Halidzor_Ropeway", "Tatev_Gorge", "Khndzoresk_Caves", "Suspended_Bridge", "Goris_Red_Cones", "Areni_Stop"]
  },
  {
    id: "noravank-red-cliffs",
    price: 41000,
    region: "South",
    duration: 1,
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200", // Red canyon
    title: {
      hy: "Նորավանքի Կարմիր Ժայռերը",
      ru: "Красные Скалы Нораванка",
      en: "Red Cliffs of Noravank"
    },
    description: {
      hy: "Հայաստանի ամենագեղեցիկ վանական համալիրներից մեկը՝ Նորավանքը, շրջապատված կարմիր ժայռերով, և Areni գինու մառանները:",
      ru: "Один из красивейших монастырей Армении — Нораванк в окружении терракотовых утесов, пещера Арени-1 и знаменитые винные погреба.",
      en: "One of Armenia's most striking architectural masterpieces, Noravank, nestled in red canyon cliffs, combined with Areni winery tours."
    },
    stops: ["Yerevan", "Khor_Virap_Stop", "Areni_Welcome", "Noravank_Canyon_Entrance", "Noravank_Surt_Astvatsatsin", "Noravank_St_Karapet", "Momik_Museum", "Red_Cliffs_Lookout", "Bird_Cave", "Areni_Vineyards", "Areni_Cellars", "Chiva_Cheese_Farm"]
  },
  {
    id: "shirak-gyumri-castle",
    price: 125000,
    region: "North",
    duration: 3,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200", // Fortress town
    title: {
      hy: "Շիրակի Գաղտնիքները և Գյումրի",
      ru: "Тайны Ширака и Гюмри",
      en: "Secrets of Shirak & Gyumri"
    },
    description: {
      hy: "3-օրյա խորասուզում Շիրակի մարզի մշակույթի մեջ: Հառիճավանք, Գյումրու հին թաղամասեր, Անիի տեսարան և Սև Բերդ:",
      ru: "3-дневное погружение в культуру Ширакской области. Монастырь Аричаванк, исторический Гюмри, виды на древнюю столицу Ани и Черная Крепость.",
      en: "A 3-day deep cultural dive into Shirak province. Harichavank monastery, historic Kumayri-Gyumri, panoramic views of Ani ruins, and Black Fortress."
    },
    stops: ["Yerevan", "Aruch_Caravanserai", "Mastara_Church", "Harichavank_Monastery", "Gyumri_Kumayri_Walk", "Vardanants_Sq", "Black_Fortress_Tour", "Sev_Berd_Acoustics", "Yoz_Mansion_Interior", "Cobbler_Workshop", "Ani_Overlook", "Marmashen_Monastery", "Amasia_Forests", "Maralik_Tuff_Quarry", "Yerevan_Return"]
  },
  {
    id: "lori-debed-dendro",
    price: 54000,
    region: "North",
    duration: 1,
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1200", // Forest bridge
    title: {
      hy: "Լոռու Դենդրոպարկ և Սանահին",
      ru: "Дендропарк Лори и Санаин",
      en: "Lori Dendropark & Sanahin"
    },
    description: {
      hy: "Ստեփանավանի Սոճուտ դենդրոպարկի բուժիչ անտառները, Սանահինի միջնադարյան կամուրջը և վանական համալիրը:",
      ru: "Целебные хвойные леса дендропарка «Сочут» в Степанаване, средневековый Санаинский мост и сказочный лесной монастырь Санаин.",
      en: "The healing pine scent of Stepanavan Dendropark, Sanahin's ancient stone bridge, and the misty green forest monastery of Sanahin."
    },
    stops: ["Yerevan", "Spitak_Pass_Stop", "Stepanavan_Town", "Dendropark_Sochut", "Pine_Forest_Walk", "Debed_River_Bridge", "Sanahin_Monastery_Grave", "Sanahin_Belltower", "Sanahin_Bridge", "Mikoyan_Museum", "Odzun_Overlook", "Kurtan_Gorge"]
  },
  {
    id: "aragats-stone-lake",
    price: 61000,
    region: "North",
    duration: 1,
    image: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=1200", // Snowy height
    title: {
      hy: "Արագածի Ձյունե Քարի Լիճ",
      ru: "Снежное Озеро Кари на Арагаце",
      en: "Snowy Kari Lake of Aragats"
    },
    description: {
      hy: "Բացառիկ պրեմիում տուր դեպի Քարի լիճ (3200մ) նույնիսկ ամռանը ձյան շերտերով, տիեզերական կայան և խաշի համտես:",
      ru: "Эксклюзивный премиум-тур к озеру Кари (3200м) со снежниками среди лета, космическая станция на вершине и традиционная дегустация хаша.",
      en: "An exclusive high-altitude premium tour to Lake Kari (3200m) with summer snow patches, cosmic-ray physics station, and traditional khash."
    },
    stops: ["Yerevan", "Byurakan_Observatory", "Amberd_Fortress_Stop", "Mount_Aragats_Serpentines", "Stone_Lake_Bank", "Kari_Lake_Snowpatch", "Cosmic_Ray_Station", "Aragats_North_View", "Khash_Tasting_Lodge", "Alphabet_Alley_Stop", "Kasagh_Valley", "Ohanavank_Stop"]
  }
];

// Landmark descriptions dictionary to feed route stops dynamically
const landmarksLibrary = {
  Yerevan: {
    title: { hy: "Երևան (Մեկնարկ)", ru: "Ереван (Старт)", en: "Yerevan (Departure)" },
    desc: { hy: "Մեկնարկ մեր հարմարավետ գրասենյակից կամ հյուրանոցից պրեմիում դասի ամենագնացով:", ru: "Старт из нашего комфортного офиса или отеля на премиум-внедорожнике.", en: "Departure from our boutique office or your hotel in a premium SUV." },
    photo: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=600"
  },
  Khor_Virap: {
    title: { hy: "Խոր Վիրապի վանք", ru: "Монастырь Хор Вирап", en: "Khor Virap Monastery" },
    desc: { hy: "Հայաստանի սիրտը, որտեղից բացվում է լավագույն տեսարանը դեպի սրբազան Արարատ լեռը:", ru: "Сердце Армении, откуда открывается самый близкий и величественный вид на гору Арарат.", en: "The cradle of Armenian Christianity with a breathtaking, close-up view of sacred Mount Ararat." },
    photo: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=600"
  },
  Areni_Cave: {
    title: { hy: "Արենի-1 Քարանձավ", ru: "Пещера Арени-1", en: "Areni-1 Cave" },
    desc: { hy: "Հնագույն քարանձավ, որտեղ հայտնաբերվել է աշխարհի ամենահին կաշվե կոշիկը (6000 տարեկան):", ru: "Уникальная пещера, где были найдены древнейшая кожаная туфля в мире (6000 лет) и винодельня.", en: "Archaeological cave where the world's oldest leather shoe (6000 years old) and winery were discovered." },
    photo: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=600"
  },
  Noravank: {
    title: { hy: "Նորավանքի համալիր", ru: "Монастырь Нораванк", en: "Noravank Monastery" },
    desc: { hy: "Ճարտարապետական գլուխգործոց՝ շրջապատված հեքիաթային կարմիր ժայռերով:", ru: "Шедевр средневекового зодчества Момика, зажатый в ущелье кирпично-красных скал.", en: "A medieval architectural masterpiece designed by Momik, framed by towering red-brick cliffs." },
    photo: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=600"
  },
  Tatev_Monastery: {
    title: { hy: "Տաթևի Վանք", ru: "Татевский Монастырь", en: "Tatev Monastery" },
    desc: { hy: "9-րդ դարի հոգևոր և գիտական կենտրոն՝ կախված անդնդախոր Որոտանի կիրճի վրա:", ru: "Величественный замок веры IX века, парящий над бездонным ущельем реки Воротан.", en: "A magnificent 9th-century fortress of faith, perched high over the deep Vorotan River Gorge." },
    photo: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=600"
  },
  Wings_Of_Tatev: {
    title: { hy: "Տաթևի Թևեր ճոպանուղի", ru: "Канатная дорога «Крылья Татева»", en: "Wings of Tatev Cableway" },
    desc: { hy: "Աշխարհի ամենաերկար հետադարձելի ճոպանուղին (5752 մետր)՝ ամպերի վրայով:", ru: "Самая длинная пассажирская канатная дорога маятникового типа в мире (5752 м). Полет над облаками.", en: "The world's longest reversible double-track cableway (5752m), offering a breathtaking flight over clouds." },
    photo: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=600"
  },
  Sevanavank: {
    title: { hy: "Սևանավանք", ru: "Монастырь Севанаванк", en: "Sevanavank Monastery" },
    desc: { hy: "Սևանա լճի թերակղզու գագաթին գտնվող սև տուֆից կառուցված հնագույն վանքը:", ru: "Древний монастырь из черного туфа на вершине полуострова с панорамой бескрайнего озера.", en: "Ancient black-tuff monastery built on the peninsula, commanding a panoramic view of Lake Sevan." },
    photo: "https://images.unsplash.com/photo-1580985186259-253cb12b591b?q=80&w=600"
  },
  Haghartsin_Monastery: {
    title: { hy: "Հաղարծին Վանք", ru: "Монастырь Агарцин", en: "Haghartsin Monastery" },
    desc: { hy: "Խորը անտառների մեջ թաքնված սպիտակ քարե հրաշքը՝ վերականգնված պրեմիում որակով:", ru: "Спрятанное в густых лесах белокаменное чудо средневековья, полностью отреставрированное.", en: "A magical white-stone monastery hidden in deep temperate forests, beautifully preserved." },
    photo: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=80&w=600"
  },
  Garni_Temple: {
    title: { hy: "Գառնիի հելլենիստական տաճար", ru: "Языческий Храм Гарни", en: "Garni Hellenistic Temple" },
    desc: { hy: "Միակ հունահռոմեական տաճարը ողջ նախկին ԽՍՀՄ տարածքում՝ կառուցված 1-ին դարում:", ru: "Единственный сохранившийся языческий античный храм на территории СНГ, воздвигнутый в I в.", en: "The only standing Greco-Roman pagan temple in the former Soviet Union, erected in the 1st century AD." },
    photo: "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=600"
  },
  Symphony_Of_Stones: {
    title: { hy: "Քարերի Սիմֆոնիա", ru: "Симфония Камней", en: "Symphony of Stones" },
    desc: { hy: "Բազալտե հսկայական սյուներ Ազատի կիրճում, որոնք հիշեցնում են եկեղեցական երգեհոն:", ru: "Грандиозные базальтовые скалы-шестигранники в ущелье Азат, напоминающие гигантский орган.", en: "Colossal hexagonal basalt columns lining the Azat River Gorge, mimicking a giant cathedral organ." },
    photo: "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=600"
  },
  Geghard_Cave: {
    title: { hy: "Գեղարդավանք (Ժայռափոր)", ru: "Скальный Монастырь Гегард", en: "Geghard Cave Monastery" },
    desc: { hy: "ՅՈՒՆԵՍԿՕ-ի ժառանգություն հանդիսացող վանք՝ ամբողջությամբ փորված հսկա ժայռի մեջ:", ru: "Объект ЮНЕСКО. Монастырь, залы которого полностью высечены вручную внутри цельной скалы.", en: "A UNESCO-listed cave monastery where massive prayer halls are carved entirely inside solid rock." },
    photo: "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=600"
  },
  Amberd_Fortress: {
    title: { hy: "Ամբերդ Ամրոց", ru: "Крепость Амберд", en: "Amberd Fortress" },
    desc: { hy: "Անառիկ ամրոց Արագածի լանջին՝ ծովի մակարդակից 2300մ բարձրության վրա:", ru: "Средневековый замок на южном склоне горы Арагац на высоте 2300 метров над уровнем моря.", en: "An impregnable medieval stronghold on the southern slope of Mt Aragats, 2300m above sea level." },
    photo: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=600"
  }
};

const defaultLandmarkPhotos = [
  "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=600",
  "https://images.unsplash.com/photo-1580985186259-253cb12b591b?q=80&w=600",
  "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=80&w=600",
  "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=600",
  "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=600",
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600",
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=600",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=600",
  "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=600",
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=600",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=600",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=600"
];

// Helper to expand and format stops into structured object
function getStopsForTour(tourId, stopsKeys) {
  return stopsKeys.map((key, index) => {
    // If we have detailed info in the library, use it
    if (landmarksLibrary[key]) {
      return {
        key: key,
        title: landmarksLibrary[key].title,
        desc: landmarksLibrary[key].desc,
        photo: landmarksLibrary[key].photo,
        hasLandmark: true
      };
    }
    
    // Otherwise generate clean, realistic placeholder stop data dynamically
    const cleanName = key.replace(/_/g, " ");
    const randomPhoto = defaultLandmarkPhotos[index % defaultLandmarkPhotos.length];
    
    return {
      key: key,
      title: {
        hy: `${cleanName} (Կանգառ ${index + 1})`,
        ru: `${cleanName} (Остановка ${index + 1})`,
        en: `${cleanName} (Stop ${index + 1})`
      },
      desc: {
        hy: `Հիասքանչ տեսարաններ և պրեմիում հանգիստ ${cleanName} գեղեցիկ վայրում: Մեր գիդը կներկայացնի ամբողջ պատմությունը:`,
        ru: `Живописные виды и премиальный отдых в районе ${cleanName}. Наш гид расскажет вам все тайны этого места.`,
        en: `Stunning panoramic views and premium relaxation at ${cleanName}. Our guide will unveil its amazing secrets.`
      },
      photo: randomPhoto,
      hasLandmark: index % 4 === 1 // Some stops have landmark cards in the corner
    };
  });
}

// Global active tour variable, initialized to first tour
let activeTour = toursData[0];
