export type Lang = 'en' | 'ar';

export interface ChapterCopy {
  navLabel: string;
  chapterTitle: string;
  speciesName: string;
  headline: string;
  body: string;
  detailNote: string;
  habitat: string;
  lightHour: string;
  colorMechanism: string;
  pullNote: string;
  wingspan: string;
  flightBehavior: string;
  sensoryMood: string;
}

export interface UiStrings {
  brand: string;
  beginDescent: string;
  returnToDawn: string;
  previewPigment: string;
  resetToScroll: string;
  wavelengthLabel: string;
  wingbeatLabel: string;
  elevationLabel: string;
  wingspanLabel: string;
  colorMechanismLabel: string;
  habitatLabel: string;
  lightHourLabel: string;
  flightLabel: string;
  diagramTitle: string;
  diagramCaption: string;
  diagramIncident: string;
  diagramReflected: string;
  diagramRidges: string;
  tableHeading: string;
  tableSubheading: string;
  colSpecies: string;
  colWavelength: string;
  colWingspan: string;
  colHabitat: string;
  colAction: string;
  previewAction: string;
  activeAction: string;
  footerSubtitle: string;
  chapterAria: string;
  wingScaleNote: string;
}

export const UI_STRINGS: Record<Lang, UiStrings> = {
  en: {
    brand: 'Papilio',
    beginDescent: 'Begin Descent',
    returnToDawn: 'Return to Dawn',
    previewPigment: 'Preview Live Specimen',
    resetToScroll: 'Reset to scroll',
    wavelengthLabel: 'Wavelength',
    wingbeatLabel: 'Wingbeat',
    elevationLabel: 'Elevation',
    wingspanLabel: 'Wingspan',
    colorMechanismLabel: 'Optical mechanism',
    habitatLabel: 'Habitat',
    lightHourLabel: 'Peak light',
    flightLabel: 'Flight style',
    diagramTitle: 'Structural Light Interference',
    diagramCaption: 'Cross-section of microscopic chitin ridges reflecting narrow blue wavelengths while absorbing longer tones.',
    diagramIncident: 'Sun ray',
    diagramReflected: 'Reflected 454 nm',
    diagramRidges: 'Chitin lamellae (70 nm spacing)',
    tableHeading: 'Five Specimens in Sequence',
    tableSubheading: 'Select any species row to transform the resting butterfly above in real time.',
    colSpecies: 'Species',
    colWavelength: 'Peak',
    colWingspan: 'Wingspan',
    colHabitat: 'Habitat',
    colAction: 'View',
    previewAction: 'Apply',
    activeAction: 'Active',
    footerSubtitle: 'Scroll-driven color & flight study',
    chapterAria: 'Chapter progress',
    wingScaleNote: 'Estimated scale density: 200–320 overlapping micro-scales per mm²',
  },
  ar: {
    brand: 'بابيليو',
    beginDescent: 'ابدأ الرحلة',
    returnToDawn: 'العودة إلى الفجر',
    previewPigment: 'معاينة الفراشة الحقيقية',
    resetToScroll: 'العودة للتمرير',
    wavelengthLabel: 'الطول الموجي',
    wingbeatLabel: 'تردد الرفرفة',
    elevationLabel: 'الارتفاع',
    wingspanLabel: 'باع الجناحين',
    colorMechanismLabel: 'الآلية الضوئية',
    habitatLabel: 'الموطن',
    lightHourLabel: 'ذروة الضوء',
    flightLabel: 'نمط الطيران',
    diagramTitle: 'التداخل الضوئي البنيوي',
    diagramCaption: 'مقطع عرضي للحراشف المجهرية المصنوعة من الكيتين، وهي تعكس الموجات الزرقاء النقية وتمتص بقية الأطياف.',
    diagramIncident: 'شعاع الشمس',
    diagramReflected: 'انعكاس 454 نانومتر',
    diagramRidges: 'صفائح الكيتين (تباعد 70 نانومتر)',
    tableHeading: 'الأنواع الخمسة بالتتابع',
    tableSubheading: 'اختر أي نوع من الجدول لتحويل ألوان الفراشة فورياً أثناء استقرارها.',
    colSpecies: 'النوع',
    colWavelength: 'الذروة',
    colWingspan: 'باع الجناحين',
    colHabitat: 'الموطن',
    colAction: 'عرض',
    previewAction: 'تطبيق',
    activeAction: 'مفعّل',
    footerSubtitle: 'دراسة تفاعلية للون والطيران مع التمرير',
    chapterAria: 'مسار الفصول',
    wingScaleNote: 'كثافة الحراشف التقديرية: 200 إلى 320 حرشفة متراكبة في كل مليمتر مربع',
  },
};

export const CHAPTER_COPY: Record<Lang, Record<string, ChapterCopy>> = {
  en: {
    dawn: {
      navLabel: 'Dawn',
      chapterTitle: 'First Light',
      speciesName: 'Solar Monarch',
      headline: 'Flight written in light.',
      body: 'Before the forest floor warms, folded wings turn toward the earliest low-angle sun to store radiant heat. Across every scroll beat, watch light shift continuously from dawn saffron through emerald canopy, prism cobalt, orchid twilight, and quiet starlit gold.',
      detailNote: 'Dark veins act like solar collectors, distributing warmth into the thorax muscles minutes before the first sustained downstroke.',
      habitat: 'Highland conifer meadows',
      lightHour: '06:15 AM',
      colorMechanism: 'Pterin & melanin pigment absorption',
      pullNote: 'Warm pigment absorbs blue rays so amber and saffron glow against morning mist.',
      wingspan: '98 mm',
      flightBehavior: 'Thermal soaring',
      sensoryMood: 'Warm cedar & morning nectar · Fmaj9',
    },
    canopy: {
      navLabel: 'Canopy',
      chapterTitle: 'High Canopy',
      speciesName: 'Emerald Swallowtail',
      headline: 'Velvet cut with jade.',
      body: 'Beneath overlapping fern fronds, simple pigment yields to layered geometry. Thousands of bowl-shaped microscopic scales bounce green and chartreuse wavelengths back at shifting angles, letting emerald wings disappear among leaves and flare bright inside sunbeams.',
      detailNote: 'Each scale carries a twin reflection: yellow light returns from the flat floor while electric blue bounces twice off the curved walls.',
      habitat: 'Tropical mossy understory',
      lightHour: '09:40 AM',
      colorMechanism: 'Double-reflection concave micro-scales',
      pullNote: 'Micro-concave scales blend yellow and blue light together into living forest green.',
      wingspan: '92 mm',
      flightBehavior: 'Agile darting glides',
      sensoryMood: 'Wet fern & crushed moss · Dm9',
    },
    prism: {
      navLabel: 'Prism',
      chapterTitle: 'Noon Prism',
      speciesName: 'Blue Morpho',
      headline: 'Blue without a drop of ink.',
      body: 'At midday height, the butterfly turns pure sky into a mirror. Layered chitin trees reflect only narrow azure frequencies—so the color shifts brilliance with every degree of wing bank, flashing electric blue on the upstroke and deep shadow below.',
      detailNote: 'Unlike dye, structural blue never fades with age. Under a microscope the wing carries zero blue pigment—only sculpted transparent architecture.',
      habitat: 'Riverbank sun corridors',
      lightHour: '12:50 PM',
      colorMechanism: 'Multilayer constructive interference',
      pullNote: 'Pure structural color never fades; tilt your gaze and sapphire leaps into electric cyan.',
      wingspan: '142 mm',
      flightBehavior: 'Slow rhythmic beats',
      sensoryMood: 'River mist & sunlit ozone · A Lydian',
    },
    orchid: {
      navLabel: 'Orchid',
      chapterTitle: 'Wild Orchid',
      speciesName: 'Sunset Orchid',
      headline: 'A flash of dusk before dark.',
      body: 'When oblique evening rays slip beneath the horizon line, violet and crimson scatter across open air. Magenta margins flare luminous during each downstroke, casting warm coral reflections along scalloped hindwing tails.',
      detailNote: 'Opalescent inner bands combine subtle crimson pigment with thin-film violet reflection, producing a dual-tone afterimage in rapid flight.',
      habitat: 'Cloud-forest orchid ridges',
      lightHour: '05:35 PM',
      colorMechanism: 'Hybrid pigment & thin-film iridescence',
      pullNote: 'Longer crimson waves pair with ultraviolet sheen along each scalloped hindwing fold.',
      wingspan: '84 mm',
      flightBehavior: 'Looping courtship arcs',
      sensoryMood: 'Wild orchid & amber plum · Em9',
    },
    dusk: {
      navLabel: 'Dusk',
      chapterTitle: 'Stillness',
      speciesName: 'Midnight Gold',
      headline: 'Resting among quiet stars.',
      body: 'As evening air settles cool, wingbeats slow into wide serene glides. Explore the complete five-species spectrum below to shift the resting butterfly’s live pigments, or launch a smooth return flight back toward dawn.',
      detailNote: 'Gold marginal crescents catch residual twilight while deep indigo membranes reduce silhouette contrast against the night sky.',
      habitat: 'Alpine twilight clearings',
      lightHour: '08:10 PM',
      colorMechanism: 'Diffused gold scales & matte velvet',
      pullNote: 'Every chapter remains one continuous curve of color, depth, and wing elevation.',
      wingspan: '116 mm',
      flightBehavior: 'Silent buoyant drift',
      sensoryMood: 'Night jasmine & cool pine · Cmaj7',
    },
  },
  ar: {
    dawn: {
      navLabel: 'الفجر',
      chapterTitle: 'الضوء الأول',
      speciesName: 'الفراشة الملكية الشمسية',
      headline: 'طيرانٌ مكتوبٌ بالضوء.',
      body: 'قبل أن تدفأ أرض الغابة، تنفتح الأجنحة نحو أشعة الفجر المائلة لالتقاط أول خيوط الحرارة. ومع كل حركة تمرير، يتدرّج اللون بانسيابية من كهرمان الصباح إلى زمرد الظلال، وأزرق المنشور، وأرجوان الغسق، وهدوء الذهب الليلي.',
      detailNote: 'تعمل العروق الداكنة كمجمّعات شمسية دقيقة تنقل الدفء إلى عضلات الصدر قبل انطلاق أول رفرفة كاملة.',
      habitat: 'مروج المرتفعات الصنوبرية',
      lightHour: '06:15 صباحاً',
      colorMechanism: 'امتصاص صبغات البتيرين والميلانين',
      pullNote: 'تمتص الصبغات الدافئة الطيف الأزرق فيتوهّج الكهرمان والزعفران وسط ضباب الصباح.',
      wingspan: '98 مم',
      flightBehavior: 'تحليق حراري هادئ',
      sensoryMood: 'أرز دافئ ورحيق الصباح · فا ماجر 9',
    },
    canopy: {
      navLabel: 'الظلال',
      chapterTitle: 'أعالي المظلة',
      speciesName: 'الزمردية ذيل السنونو',
      headline: 'مخملٌ مطعّمٌ باليشم.',
      body: 'تحت أوراق السرخس المتشابكة، تتراجع الصبغات التقليدية لصالح الهندسة المجهرية. تعكس آلاف الحراشف المقعّرة أطوالاً موجية خضراء وليمونية بزاويتين مختلفتين، فتتوارى الأجنحة وسط أوراق الشجر وتلمع فجأة داخل حزم الضوء.',
      detailNote: 'تحمل كل حرشفة انعكاساً مزدوجاً: يرتد الضوء الأصفر من قاعها المسطح بينما ينعكس الأزرق مرتين على جدرانها المنحنية.',
      habitat: 'طبقات الغابات الاستوائية الرطبة',
      lightHour: '09:40 صباحاً',
      colorMechanism: 'حراشف مقعّرة مزدوجة الانعكاس',
      pullNote: 'تمزج الحراشف المقعّرة الضوء الأصفر والأزرق معاً لتوليد أخضر الغابة الحي.',
      wingspan: '92 مم',
      flightBehavior: 'انطلاقات رشيقة وانزلاقات سريعة',
      sensoryMood: 'سرخس ندي وطحالب رطبة · ري ماينر 9',
    },
    prism: {
      navLabel: 'المنشور',
      chapterTitle: 'منشور الظهيرة',
      speciesName: 'مورفو الزرقاء',
      headline: 'زرقةٌ بلا قطرة حبر.',
      body: 'عند ارتفاع الظهيرة، تحوّل الفراشة السماء الصافية إلى مرآة. تعكس صفائح الكيتين المجهرية نطاقاً ضيقاً من الموجات اللازوردية فقط، فيتبدّل سطوع اللون مع كل ميلان طفيف للجناح، لامعاً بالأزرق الكهربائي أثناء الصعود وهادئاً في الظل.',
      detailNote: 'على عكس الأصباغ، لا يبهت اللون البنيوي بمرور الزمن. تحت المجهر لا يحتوي الجناح على أي صبغة زرقاء، بل هندسة شفافة دقيقة.',
      habitat: 'ممرات الشمس على ضفاف الأنهار',
      lightHour: '12:50 ظهراً',
      colorMechanism: 'تداخل بنّاء متعدد الطبقات',
      pullNote: 'اللون البنيوي النقي لا يخبو أبداً؛ غيّر زاوية نظرك ليتحوّل الياقوتي إلى سماوي متوهج.',
      wingspan: '142 مم',
      flightBehavior: 'رفرفات بطيئة منتظمة',
      sensoryMood: 'رذاذ النهر ونسيم مشمس · لا ليديان',
    },
    orchid: {
      navLabel: 'الأوركيد',
      chapterTitle: 'أوركيد المساء',
      speciesName: 'أوركيد الغروب',
      headline: 'ومضة غسقٍ قبل العتمة.',
      body: 'عندما تنحدر أشعة المساء المائلة تحت خط الأفق، ينتشر البنفسجي والقرمزي في الفضاء المفتوح. تتوهج الحواف الأرجوانية مع كل خفقة جناح، وتلقي انعكاسات مرجانية دافئة على الذيل المتموج في أطراف الجناح الخلفي.',
      detailNote: 'تجمع الأشرطة الداخلية المتلألئة بين صبغة قرمزية رقيقة وانعكاس غشائي بنفسجي، فتصنع طيفاً مزدوجاً أثناء الطيران السريع.',
      habitat: 'قمم الغابات السحابية',
      lightHour: '05:35 مساءً',
      colorMechanism: 'صبغة هجينة وبريق غشائي رقيق',
      pullNote: 'تندمج الموجات القرمزية الطويلة مع بريق فوق بنفسجي على طيّات الجناح الخلفي.',
      wingspan: '84 مم',
      flightBehavior: 'أقواس دائرية متموّجة',
      sensoryMood: 'أوركيد بري وعنبر الغسق · مي ماينر 9',
    },
    dusk: {
      navLabel: 'الغسق',
      chapterTitle: 'السكون',
      speciesName: 'ذهب منتصف الليل',
      headline: 'سكونٌ بين النجوم الهادئة.',
      body: 'حين يبرد هواء الليل، تتباطأ الرفرفات إلى انزلاقات واسعة هادئة. استكشف طيف الأنواع الخمسة أدناه لتغيير صبغات الفراشة مباشرةً أمامك، أو أطلق رحلة عودة ناعمة نحو ضوء الفجر.',
      detailNote: 'تلتقط الأهلّة الذهبية بقايا الشفق بينما تخفف الأغشية النيلية الداكنة من تباين الظل أمام سماء الليل.',
      habitat: 'فسحات الشفق الجبلية',
      lightHour: '08:10 مساءً',
      colorMechanism: 'حراشف ذهبية منتشرة ومخمل مطفأ',
      pullNote: 'يبقى كل فصل جزءاً من منحنى واحد متّصل من اللون والعمق وارتفاع الجناح.',
      wingspan: '116 مم',
      flightBehavior: 'انجراف صامت خفيف',
      sensoryMood: 'ياسمين الليل وصنوبر بارد · دو ماجر 7',
    },
  },
};
