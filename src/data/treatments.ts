type Localized = { fr: string; en: string; ar: string };

export type Treatment = {
  id: string;
  /** URL segment for /[locale]/soins/[slug] — keep French-readable, never change once indexed. */
  slug: string;
  pillar: "nails" | "lash" | "skin" | "package";
  name: Localized;
  blurb: Localized;
  /** Long-form copy for the dedicated service page. */
  detail: Localized;
  /** What the appointment actually involves, step by step. */
  steps: { fr: string[]; en: string[]; ar: string[] };
  duration: string;
  priceMad: number;
  hueFrom: string;
  hueTo: string;
};

export const getTreatmentBySlug = (slug: string): Treatment | undefined =>
  TREATMENTS.find((t) => t.slug === slug);

export const TREATMENTS: Treatment[] = [
  {
    id: "manucure-russe",
    slug: "manucure-russe",
    pillar: "nails",
    name: {
      fr: "Manucure Russe",
      en: "Russian Manicure",
      ar: "مانيكير روسي",
    },
    blurb: {
      fr: "Technique e-file haute précision, finitions semi-permanentes longue tenue.",
      en: "High-precision e-file technique, long-wear semi-permanent finishes.",
      ar: "تقنية الدقة العالية بأدوات إلكترونية، طلاء شبه دائم يدوم طويلاً.",
    },
    detail: {
      fr: "La manucure russe travaille la cuticule à sec, à la fraise, plutôt qu'au bain d'eau. Le résultat : une ligne nette au ras de la peau, un vernis qui épouse l'ongle sans décoller au bord, et une tenue de trois semaines sans repousse visible. C'est la technique la plus exigeante du métier — elle demande une main formée et un matériel stérilisé à l'autoclave. Nos praticiennes la pratiquent quotidiennement à Casablanca.",
      en: "A Russian manicure works the cuticle dry, with an e-file, rather than soaking it. The result is a clean line flush to the skin, polish that hugs the nail without lifting at the edge, and three weeks of wear with no visible regrowth. It is the most demanding technique in the trade — it takes a trained hand and autoclave-sterilised tooling. Our technicians perform it daily in Casablanca.",
      ar: "يعمل المانيكير الروسي على الجليدة وهي جافة باستخدام أداة إلكترونية بدلاً من نقعها بالماء. النتيجة: خط نظيف ملتصق بالبشرة، وطلاء يعانق الظفر دون أن ينفصل من الحافة، وثبات لثلاثة أسابيع دون نمو ظاهر. إنها أدق تقنية في المجال — تتطلب يدًا مدربة وأدوات معقمة بالأوتوكلاف.",
    },
    steps: {
      fr: ["Diagnostic de l'ongle et désinfection", "Travail de la cuticule à la fraise", "Mise en forme et lissage de la plaque", "Base, couleur, top coat semi-permanent", "Huile nourrissante et massage des mains"],
      en: ["Nail assessment and disinfection", "Dry cuticle work with the e-file", "Shaping and smoothing of the nail plate", "Base, colour, semi-permanent top coat", "Nourishing oil and hand massage"],
      ar: ["تشخيص الظفر والتعقيم", "العمل على الجليدة بالأداة الإلكترونية", "التشكيل وتنعيم سطح الظفر", "الأساس، اللون، الطلاء شبه الدائم", "زيت مغذٍ وتدليك اليدين"],
    },
    duration: "90 min",
    priceMad: 380,
    hueFrom: "#3A1F22",
    hueTo: "#9B6B5C",
  },
  {
    id: "nail-art",
    slug: "nail-art",
    pillar: "nails",
    name: { fr: "Nail Art Sur-Mesure", en: "Bespoke Nail Art", ar: "فن الأظافر المخصص" },
    blurb: {
      fr: "Compositions micro-détaillées, encres or et nacre, inspirations couture.",
      en: "Micro-detailed compositions, gold and nacre inks, couture inspirations.",
      ar: "تصاميم بتفاصيل دقيقة، أحبار ذهبية وصدفية، إلهام راقي.",
    },
    detail: {
      fr: "Le nail art se pose en supplément d'une manucure. Apportez une référence — une photo, un tissu, une couleur de tenue — et nous composons à la main, ongle par ongle. Encres métalliques, nacre, micro-pinceau, incrustations. Comptez 45 minutes supplémentaires pour un travail sur dix ongles ; moins si vous ne souhaitez accentuer que quelques doigts.",
      en: "Nail art is added on top of a manicure. Bring a reference — a photo, a fabric, the colour of an outfit — and we compose by hand, nail by nail. Metallic inks, nacre, micro-brush work, inlays. Allow an extra 45 minutes for all ten nails; less if you only want a few accent fingers.",
      ar: "يُضاف فن الأظافر إلى المانيكير. أحضري مرجعًا — صورة، قماشًا، لون فستان — ونقوم بالتصميم يدويًا، ظفرًا بظفر. أحبار معدنية، صدف، فرشاة دقيقة، وترصيع. احسبي 45 دقيقة إضافية لعشرة أظافر.",
    },
    steps: {
      fr: ["Choix de la référence et de la palette", "Préparation de la base couleur", "Composition à main levée au micro-pinceau", "Incrustations et finitions métalliques", "Scellage top coat haute brillance"],
      en: ["Reference and palette selection", "Base colour preparation", "Freehand composition with micro-brush", "Inlays and metallic finishing", "High-gloss top coat seal"],
      ar: ["اختيار المرجع ولوحة الألوان", "تحضير اللون الأساسي", "التصميم اليدوي بالفرشاة الدقيقة", "الترصيع واللمسات المعدنية", "ختم بطلاء عالي اللمعان"],
    },
    duration: "+45 min",
    priceMad: 220,
    hueFrom: "#2A1820",
    hueTo: "#C9A977",
  },
  {
    id: "medical-pedicure",
    slug: "pedicure-medicale",
    pillar: "nails",
    name: { fr: "Pédicure Médicale", en: "Medical Pedicure", ar: "باديكير طبي" },
    blurb: {
      fr: "Soin podologique thérapeutique, instruments stérilisés à l'autoclave.",
      en: "Therapeutic podiatry care, autoclave-sterilized instruments.",
      ar: "عناية علاجية للأقدام، أدوات معقمة بأوتوكلاف.",
    },
    detail: {
      fr: "Ce n'est pas une pédicure esthétique. Le soin traite les cors, durillons, ongles incarnés et hyperkératoses, à sec, avec des fraises et lames à usage unique. Chaque instrument passe à l'autoclave entre deux clientes. Indiqué si vous marchez beaucoup, portez des talons au quotidien, ou avez une peau plantaire épaisse. Les personnes diabétiques doivent nous le signaler à la réservation — le protocole est adapté.",
      en: "This is not a cosmetic pedicure. The treatment addresses corns, calluses, ingrown nails and hyperkeratosis, worked dry with single-use bits and blades. Every instrument is autoclaved between clients. Recommended if you walk a lot, wear heels daily, or have thickened plantar skin. Please tell us at booking if you are diabetic — the protocol is adapted.",
      ar: "هذا ليس باديكير تجميليًا. يعالج الكالو والتقرن والأظافر الغائرة، بشكل جاف وبأدوات تُستخدم مرة واحدة. كل أداة تُعقّم بالأوتوكلاف بين العميلات. يُنصح به إن كنتِ تمشين كثيرًا أو ترتدين الكعب يوميًا. يُرجى إخبارنا عند الحجز إن كنتِ مصابة بالسكري.",
    },
    steps: {
      fr: ["Examen du pied et de la voûte plantaire", "Désinfection et préparation à sec", "Traitement des cors, durillons et hyperkératoses", "Soin du contour de l'ongle", "Crème kératolytique et conseils d'entretien"],
      en: ["Foot and arch assessment", "Disinfection and dry preparation", "Treatment of corns, calluses and hyperkeratosis", "Nail perimeter care", "Keratolytic cream and aftercare advice"],
      ar: ["فحص القدم والقوس الأخمصي", "التعقيم والتحضير الجاف", "علاج الكالو والتقرن", "العناية بمحيط الظفر", "كريم مقشر ونصائح للعناية"],
    },
    duration: "75 min",
    priceMad: 450,
    hueFrom: "#1D2A28",
    hueTo: "#7B9F8E",
  },
  {
    id: "lash-lift",
    slug: "lash-lift",
    pillar: "lash",
    name: { fr: "Lash Lift Premium", en: "Premium Lash Lift", ar: "رفع الرموش بريميوم" },
    blurb: {
      fr: "Rehaussement keratine 6 semaines, sérum nourrissant inclus.",
      en: "6-week keratin lift, nourishing serum included.",
      ar: "رفع كيراتيني لمدة 6 أسابيع، يشمل مصلًا مغذيًا.",
    },
    detail: {
      fr: "Le lash lift redresse votre cil naturel depuis la racine — aucune extension, aucun poids ajouté. La kératine restructure la fibre, le résultat tient six à huit semaines et disparaît progressivement sans cassure. Idéal si vous portez des lunettes, si les extensions vous irritent, ou si vous voulez simplement vous réveiller le regard ouvert. Une teinture peut être ajoutée dans la même séance.",
      en: "A lash lift straightens your natural lash from the root — no extensions, no added weight. Keratin restructures the fibre, the result holds six to eight weeks and fades out gradually without breakage. Ideal if you wear glasses, if extensions irritate you, or if you simply want to wake up with an open eye. A tint can be added in the same session.",
      ar: "يرفع اللاش ليفت رمشك الطبيعي من الجذر — دون تمديدات ودون وزن إضافي. الكيراتين يعيد بناء الشعرة، والنتيجة تدوم من ستة إلى ثمانية أسابيع وتتلاشى تدريجيًا دون تكسر. مثالي إن كنتِ ترتدين نظارات أو تتحسسين من التمديدات.",
    },
    steps: {
      fr: ["Test de sensibilité et nettoyage du cil", "Pose du bigoudi silicone adapté à la longueur", "Application de la solution de rehaussement", "Fixation kératine et teinture optionnelle", "Sérum nourrissant et consignes 24 h"],
      en: ["Sensitivity test and lash cleansing", "Silicone shield sized to lash length", "Lifting solution application", "Keratin setting and optional tint", "Nourishing serum and 24 h aftercare"],
      ar: ["اختبار الحساسية وتنظيف الرموش", "وضع القالب السيليكوني المناسب للطول", "تطبيق محلول الرفع", "تثبيت الكيراتين وصبغة اختيارية", "مصل مغذٍ وتعليمات 24 ساعة"],
    },
    duration: "60 min",
    priceMad: 550,
    hueFrom: "#2A1F1A",
    hueTo: "#E3C79E",
  },
  {
    id: "brow-design",
    slug: "architecture-du-regard",
    pillar: "lash",
    name: { fr: "Architecture du Regard", en: "Brow Architecture", ar: "هندسة الحاجبين" },
    blurb: {
      fr: "Dessin sourcils sur-mesure, teinture végétale, finition cire tiède.",
      en: "Bespoke brow design, plant-based tint, warm-wax finish.",
      ar: "تصميم حواجب مخصص، صبغة نباتية، شمع دافئ.",
    },
    detail: {
      fr: "Le sourcil se dessine à partir de votre ossature, pas d'un gabarit. Nous mesurons les trois points — départ, arche, queue — en fonction de l'œil et du front, puis nous épilons à la cire tiède et à la pince pour les finitions. La teinture végétale comble les zones clairsemées sans effet crayon. Si vous laissez repousser après des années de sur-épilation, dites-le nous : on travaille alors par étapes, sur plusieurs rendez-vous.",
      en: "The brow is drawn from your bone structure, not a stencil. We measure the three points — start, arch, tail — against the eye and forehead, then wax with warm wax and finish with tweezers. Plant-based tint fills sparse areas without a pencilled look. If you are growing brows back after years of over-plucking, tell us: we then work in stages, across several appointments.",
      ar: "يُرسم الحاجب انطلاقًا من بنية عظامك، لا من قالب جاهز. نقيس النقاط الثلاث — البداية والقوس والذيل — ثم نزيل الشعر بالشمع الدافئ وننهي بالملقط. الصبغة النباتية تملأ المناطق الخفيفة دون مظهر القلم.",
    },
    steps: {
      fr: ["Mesure des trois points et validation du dessin", "Épilation à la cire tiède", "Finitions à la pince, poil par poil", "Teinture végétale nuancée", "Brossage, fixation et soin apaisant"],
      en: ["Three-point measurement and design sign-off", "Warm-wax hair removal", "Tweezer finishing, hair by hair", "Shade-matched plant-based tint", "Brushing, setting and soothing care"],
      ar: ["قياس النقاط الثلاث والموافقة على التصميم", "إزالة الشعر بالشمع الدافئ", "اللمسات النهائية بالملقط", "صبغة نباتية متناسقة", "التمشيط والتثبيت وعناية مهدئة"],
    },
    duration: "45 min",
    priceMad: 280,
    hueFrom: "#1E1A22",
    hueTo: "#8C6E92",
  },
  {
    id: "soin-eclat",
    slug: "soin-visage-eclat",
    pillar: "skin",
    name: { fr: "Soin Visage Éclat", en: "Radiance Facial", ar: "علاج الوجه المشرق" },
    blurb: {
      fr: "Protocole hydratation + LED, adapté aux peaux maghrébines.",
      en: "Hydration + LED protocol, calibrated for Maghreb skin tones.",
      ar: "بروتوكول ترطيب + LED، مخصص لبشرة المغرب.",
    },
    detail: {
      fr: "Les peaux méditerranéennes et maghrébines réagissent différemment aux protocoles standards : le risque d'hyperpigmentation post-inflammatoire est réel, et un gommage trop agressif laisse des taches. Notre protocole privilégie l'hydratation profonde, une exfoliation enzymatique douce et la LED plutôt que l'abrasion. Résultat : un teint unifié et lumineux, sans rougeur ni desquamation le lendemain. Séance idéale sept à dix jours avant un événement.",
      en: "Mediterranean and Maghreb skin responds differently to standard protocols: the risk of post-inflammatory hyperpigmentation is real, and over-aggressive scrubbing leaves marks. Our protocol favours deep hydration, gentle enzymatic exfoliation and LED over abrasion. The result is an even, luminous complexion with no redness or peeling the next day. Best booked seven to ten days before an event.",
      ar: "تتفاعل البشرة المتوسطية والمغاربية بشكل مختلف مع البروتوكولات القياسية: خطر فرط التصبغ بعد الالتهاب حقيقي. بروتوكولنا يفضّل الترطيب العميق والتقشير الإنزيمي اللطيف وتقنية LED بدلاً من الكشط. احجزي قبل سبعة إلى عشرة أيام من أي مناسبة.",
    },
    steps: {
      fr: ["Bilan de peau et démaquillage double", "Exfoliation enzymatique douce", "Extraction ciblée si nécessaire", "Masque hydratant et séance LED", "Sérum, protection solaire et routine conseillée"],
      en: ["Skin assessment and double cleanse", "Gentle enzymatic exfoliation", "Targeted extraction if needed", "Hydrating mask and LED session", "Serum, SPF and recommended routine"],
      ar: ["تقييم البشرة وتنظيف مزدوج", "تقشير إنزيمي لطيف", "استخراج موضعي عند الحاجة", "قناع مرطب وجلسة LED", "مصل وواقٍ شمسي وروتين موصى به"],
    },
    duration: "75 min",
    priceMad: 680,
    hueFrom: "#2A201A",
    hueTo: "#F1DFBE",
  },
  {
    id: "cocon-vip",
    slug: "rituel-cocon-vip",
    pillar: "package",
    name: { fr: "Rituel Cocon VIP", en: "Cocon VIP Ritual", ar: "طقوس كوكون VIP" },
    blurb: {
      fr: "Manucure russe + pédicure + soin visage + champagne. Salon privatisé 3h.",
      en: "Russian manicure + pedicure + facial + champagne. 3h private salon.",
      ar: "مانيكير روسي + باديكير + علاج الوجه + شمبانيا. صالون خاص 3 ساعات.",
    },
    detail: {
      fr: "Trois heures, le salon fermé pour vous seule — ou pour vous et une invitée. Manucure russe, pédicure, soin visage éclat s'enchaînent sans attente, avec deux praticiennes en parallèle sur certaines étapes. Champagne ou thé à la menthe selon votre préférence. C'est la formule que choisissent nos clientes avant un mariage, un départ, ou simplement pour couper une semaine. Réservation à prévoir dix jours à l'avance : nous ne privatisons qu'un créneau par jour.",
      en: "Three hours with the salon closed for you alone — or for you and one guest. Russian manicure, pedicure and radiance facial run back to back with no waiting, two technicians working in parallel on some stages. Champagne or mint tea, as you prefer. This is what our clients choose before a wedding, a departure, or simply to break up a week. Book ten days ahead: we privatise one slot per day only.",
      ar: "ثلاث ساعات والصالون مغلق لكِ وحدك — أو لكِ ولضيفة واحدة. مانيكير روسي وباديكير وعلاج الوجه المشرق دون انتظار، مع فنيتين تعملان بالتوازي في بعض المراحل. شمبانيا أو شاي بالنعناع حسب رغبتك. احجزي قبل عشرة أيام: نخصص فترة واحدة يوميًا فقط.",
    },
    steps: {
      fr: ["Accueil privatisé et choix des boissons", "Manucure russe complète", "Pédicure en parallèle", "Soin visage éclat et séance LED", "Retouches finales et raccompagnement"],
      en: ["Private welcome and drinks selection", "Full Russian manicure", "Pedicure in parallel", "Radiance facial and LED session", "Final touch-ups and send-off"],
      ar: ["استقبال خاص واختيار المشروبات", "مانيكير روسي كامل", "باديكير بالتوازي", "علاج الوجه المشرق وجلسة LED", "لمسات نهائية وتوديع"],
    },
    duration: "3 h",
    priceMad: 1800,
    hueFrom: "#1A0F14",
    hueTo: "#E3C79E",
  },
];
