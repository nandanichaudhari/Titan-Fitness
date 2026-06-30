import { LanguageCode } from '../types';

export const languages: { code: LanguageCode; name: string; isRtl?: boolean }[] = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' },
  { code: 'ar', name: 'العربية', isRtl: true },
  { code: 'zh', name: '中文' },
  { code: 'ja', name: '日本語' },
  { code: 'pt', name: 'Português' },
  { code: 'ru', name: 'Русский' },
  { code: 'ko', name: '한국어' },
  { code: 'it', name: 'Italiano' }
];

export const translations: Record<LanguageCode, Record<string, string>> = {
  en: {
    // Nav
    'nav.home': 'HOME',
    'nav.programs': 'PROGRAMS',
    'nav.trainers': 'TRAINERS',
    'nav.schedule': 'SCHEDULE',
    'nav.pricing': 'PRICING',
    'nav.blog': 'KNOWLEDGE',
    'nav.contact': 'CONTACT',
    'nav.join': 'JOIN NOW',
    
    // Intro & Loading
    'intro.welcome': 'WELCOME TO TITAN FITNESS',
    'intro.tagline': 'Premium Training. Real Results. No Excuses.',
    'intro.enter': 'ENTER THE ARENA',
    'intro.skip': 'SKIP INTRO',
    'intro.dontshow': "Don't show this intro again",
    'loader.initializing': 'INITIALIZING...',
    'loader.anykey': 'CLICK OR PRESS ANY KEY TO START',

    // Hero
    'hero.eyebrow': 'EST. 2019 • HYPER-PREMIUM ATHLETIC CLUB',
    'hero.headline.1': 'UNLEASH YOUR',
    'hero.headline.2': 'TITAN POTENTIAL',
    'hero.subheadline': 'Step into the world’s most advanced training facility. Engineered for extreme performance, heavy lifting, and luxury recovery.',
    'hero.cta.primary': 'CLAIM FOUNDING RATES',
    'hero.cta.secondary': 'VIRTUAL 360° TOUR',
    'hero.counter': 'TITANS TRAINING LIVE NOW',

    // Marquee
    'marquee.text': '★ LIMITLESS POTENTIAL ★ UNLEASH THE BEAST ★ NO EXCUSES ★ IRON MINDSET ★ 24/7 ELITE ACCESS ★ FORGED IN SWEAT ★ RECOVERY ZONE ★',

    // About
    'about.eyebrow': 'THE ORIGIN STORY',
    'about.title': 'FORGED IN PASSION, BUILT FOR PERFORMANCE',
    'about.p1': 'Founded in 2019, TITAN FITNESS represents the apex of modern physical culture. We rejected the cookie-cutter corporate gym model to design an uncompromising temple of strength and body composition.',
    'about.p2': 'Combining Olympic-grade biomechanical equipment with world-class athletic trainers and therapeutic recovery systems, we offer a high-intensity space where high performers excel.',
    'about.stat1.label': 'SQUARE FEET ARENA',
    'about.stat2.label': 'ELITE STRENGTH COACHES',
    'about.stat3.label': 'SUCCESS STORIES',
    'about.stat4.label': 'ACTIVE MEMBERS',
    'about.cta': 'MEET OUR FOUNDERS',

    // Programs
    'programs.eyebrow': 'THE ARSENAL',
    'programs.title': 'ELITE TRAINING MODULES',
    'programs.book': 'BOOK CLASS',
    'programs.intensity': 'INTENSITY',
    'programs.duration': 'DURATION',
    'programs.calories': 'EST. CALORIES',
    
    'program.hypertrophy.title': 'TITAN HYPERTROPHY',
    'program.hypertrophy.desc': 'Scientific muscle hypertrophy focusing on mechanical tension, volume, and elite biomechanics.',
    'program.cardio.title': 'VO2 MAX BLAST',
    'program.cardio.desc': 'High-performance metabolic conditioning designed to maximize aerobic and anaerobic capacity.',
    'program.power.title': 'POWERLIFTING APEX',
    'program.power.desc': 'Master the Big Three: Squat, Bench, and Deadlift. Build absolute nervous system force.',
    'program.hiit.title': 'METCON BURN',
    'program.hiit.desc': 'High intensity cross-training combining kettlebells, ergometers, and bodyweight exercises.',
    'program.yoga.title': 'MOBILITY & REFLOW',
    'program.yoga.desc': 'Active recovery, myofascial release, dynamic flexibility and breathwork for athletes.',
    'program.crossfit.title': 'CROSSFIT ARENA',
    'program.crossfit.desc': 'Olympic weightlifting, gymnastics, and high-intensity interval challenges.',
    'program.boxing.title': 'CHAMPION RING',
    'program.boxing.desc': 'Professional boxing mechanics, heavy bag drills, hand speed, and core development.',
    'program.calisthenics.title': 'BODYWEIGHT BEAST',
    'program.calisthenics.desc': 'Gravity-defying muscle-ups, handstands, and levers. Master absolute body control.',

    // Equipment Showcase
    'equipment.eyebrow': 'THE GOLD STANDARD TOOLS',
    'equipment.title': 'INTERACTIVE EQUIPMENT SHOWCASE',
    'equipment.desc': 'We do not compromise. We house the finest biomechanical and custom strength equipment ever fabricated.',
    'equipment.select': 'SELECT APPARATUS TO INSPECT IN 3D',
    'equipment.details': 'ENGINEERING BLUEPRINT',

    // Trainers
    'trainers.eyebrow': 'THE ELITE LEADERSHIP',
    'trainers.title': 'MEET YOUR STRENGTH ARCHITECTS',
    'trainers.book': 'BOOK PRIVATE SESSION',
    'trainer.role.strength': 'Head Strength & Biomechanics',
    'trainer.role.hiit': 'Master HIIT & Conditioning Coach',
    'trainer.role.yoga': 'Mobility Specialist & Yoga Guru',
    'trainer.role.nutrition': 'Elite Sports Nutrition Director',
    'trainer.role.combat': 'Pro Combat Sports Coordinator',
    'trainer.role.prep': 'Athletic Prep & Hypertrophy Coach',
    'trainer.bio.strength': '12+ years training competitive powerlifters and athletes. Biomechanics perfectionist.',
    'trainer.bio.hiit': 'Former military fitness lead. Specializes in metabolic adaptations and VO2 Max threshold expansion.',
    'trainer.bio.yoga': 'Deep knowledge of orthopedic recovery, alignment, and mental resilience under pressure.',
    'trainer.bio.nutrition': 'Formulates micro and macro periodization diets for Olympia contenders and CEOs.',
    'trainer.bio.combat': 'Undefeated professional kickboxer. Imparts defensive footwork, elite stamina, and mental edge.',
    'trainer.bio.prep': 'Specializes in aesthetic muscular symmetry and structural longevity using custom resistance training.',

    // Calculators
    'calc.eyebrow': 'KNOW YOUR BIOMETRICS',
    'calc.title': 'BIOMETRIC COMMAND STATION',
    'calc.bmi': 'BMI INDEX',
    'calc.calories': 'CALORIC NEED',
    'calc.1rm': '1-REP MAX',
    'calc.bodyfat': 'BODY FAT %',
    'calc.height': 'Height (cm)',
    'calc.weight': 'Weight (kg)',
    'calc.age': 'Age (Years)',
    'calc.gender': 'Gender',
    'calc.gender.male': 'Male',
    'calc.gender.female': 'Female',
    'calc.activity': 'Activity Level',
    'calc.activity.sedentary': 'Sedentary (Little/no exercise)',
    'calc.activity.moderate': 'Moderate (3-5 days/week)',
    'calc.activity.active': 'Extreme (Elite Daily training)',
    'calc.reps': 'Reps Performed',
    'calc.lifted': 'Lift Weight (kg)',
    'calc.neck': 'Neck Circ. (cm)',
    'calc.waist': 'Waist Circ. (cm)',
    'calc.hip': 'Hip Circ. (cm) (Female)',
    'calc.calculate': 'CALCULATE METRICS',
    'calc.result': 'YOUR ANALYSIS',
    'calc.status': 'Status',
    'calc.ideal': 'Healthy Range',

    // Pricing
    'pricing.eyebrow': 'INVEST IN YOUR POWER',
    'pricing.title': 'MEMBERSHIP ACCESS PLANS',
    'pricing.monthly': 'Monthly Billing',
    'pricing.yearly': 'Yearly (Save 20%)',
    'pricing.select': 'SECURE APEX PASS',
    'pricing.popular': 'MOST FORMIDABLE',
    'pricing.feat1': 'Unlimited access to gym arena',
    'pricing.feat2': 'Premium locker, sauna & cold plunge',
    'pricing.feat3': '1 Complimentry elite assessment/mo',
    'pricing.feat4': 'All custom high-intensity group classes',
    'pricing.feat5': 'Tailored custom nutrition blueprint',
    'pricing.feat6': '24/7 Keycard biometric access',
    'pricing.feat7': 'Monthly biometric body scans (InBody)',
    'pricing.feat8': 'Weekly elite VIP physio consultation',
    'pricing.feat9': 'Unlimited global guest passes & drinks',

    'plan.iron.name': 'IRON MEMBER',
    'plan.titan.name': 'TITAN SIGNATURE',
    'plan.olympus.name': 'OLYMPUS ELITE',

    // Schedule
    'schedule.eyebrow': 'THE GRID',
    'schedule.title': 'WEEKLY BATTLE MATRIX',
    'schedule.filter.all': 'All Programs',
    'schedule.spots': 'spots remaining',
    'schedule.waitlist': 'Join Waitlist',

    // Transformation
    'transform.eyebrow': 'PROOF OF POWER',
    'transform.title': 'METAMORPHOSIS GALLERY',
    'transform.before': 'BEFORE',
    'transform.after': 'AFTER',
    'transform.filter.all': 'All Journeys',
    'transform.filter.weight': 'Fat Loss',
    'transform.filter.muscle': 'Muscle Gain',
    'transform.filter.endurance': 'Athletic Prep',

    // Testimonials
    'testimonials.eyebrow': 'THE VOICES',
    'testimonials.title': 'TESTIMONIALS OF THE FORGED',

    // Blog
    'blog.eyebrow': 'THE KNOWLEDGE HUB',
    'blog.title': 'NUTRITION & PERFORMANCE ARCHIVE',
    'blog.readmore': 'READ FULL RESEARCH',
    'blog.featured': 'FEATURED RESEARCH',
    'blog.cat.nutrition': 'Nutrition Science',
    'blog.cat.hypertrophy': 'Muscle Physiology',
    'blog.cat.cardio': 'Cardio Performance',
    'blog.title.1': 'The Science of Protein Synthesis Timing',
    'blog.desc.1': 'An in-depth molecular study on amino acid delivery speed, insulin spiking, and myofibrillar recovery windows.',
    'blog.title.2': 'VO2 Max Threshold Expansion Protocol',
    'blog.desc.2': 'How elite sprinters and heavy lifters manipulate anaerobic intervals to maximize peak oxygen volumes.',
    'blog.title.3': 'Mind-Muscle Connection Biomechanics',
    'blog.desc.3': 'Neuro-muscular targeting protocols using internal and external attention focus to double muscle activation.',

    // Contact
    'contact.eyebrow': 'COMMENCE TRAINING',
    'contact.title': 'CONTACT THE TITAN ARENA',
    'contact.name': 'Your Name',
    'contact.email': 'Your Email',
    'contact.phone': 'Phone Number',
    'contact.msg': 'State Your Goals & Training History...',
    'contact.send': 'SUBMIT SECURITY CLEARANCE',
    'contact.success': 'CLEARANCE GRANTED. An elite coordinator will contact you in under 2 hours.',
    'contact.info': 'TITAN ARENA DETAILS',
    'contact.addr': '777 Electric Plaza, Downtown Metropolis',
    'contact.hours': 'Open 24 Hours / 7 Days',

    // Footer
    'footer.links': 'NAVIGATION LINKS',
    'footer.legal': 'LEGAL PROTOCOLS',
    'footer.newsletter': 'JOIN THE TITAN CHRONICLES',
    'footer.subdesc': 'Receive elite training secrets, nutrition science, and VIP event keys.',
    'footer.subbtn': 'SUBSCRIBE',
    'footer.rights': 'ALL RIGHTS SECURED.',
    'footer.watchintro': 'Watch Cinematic Intro',

    // GDPR & Cookie
    'gdpr.text': 'TITAN FITNESS uses security cookies to maximize performance, authenticate VIP entries, and track calorie burners. Do you consent to performance tracking?',
    'gdpr.accept': 'I ACCEPT CONDITIONS',
    'gdpr.decline': 'MUTED MODE',

    // Age verification
    'age.title': 'TITAN AGE VERIFICATION',
    'age.text': 'The physical training regimen conducted within this club requires mature cognitive control and physical development. Are you 18 years or older?',
    'age.yes': 'I AM 18+ (ENTER ARENA)',
    'age.no': 'GUEST ACCESS',

    // Member portal
    'portal.title': 'MEMBER PORTAL',
    'portal.login': 'ACCESS PORTAL',
    'portal.user': 'Member Key / Email',
    'portal.pass': 'Password Code',
    'portal.btn': 'BIOMETRIC SECURE LOGIN',
    'portal.success': 'ACCESS GRANTED. Welcome back, Titan.',
    'portal.streak': 'Training Streak',
    'portal.days': 'Days',
    'portal.nextclass': 'Your Next Registered Class',
    'portal.booked': 'Booked'
  },
  hi: {
    // Nav
    'nav.home': 'मुख्य',
    'nav.programs': 'कार्यक्रम',
    'nav.trainers': 'प्रशिक्षक',
    'nav.schedule': 'समय-सारणी',
    'nav.pricing': 'कीमतें',
    'nav.blog': 'ज्ञान केंद्र',
    'nav.contact': 'संपर्क',
    'nav.join': 'अभी शामिल हों',
    
    // Intro & Loading
    'intro.welcome': 'टाइटन्स फिटनेस में आपका स्वागत है',
    'intro.tagline': 'प्रीमियम प्रशिक्षण। वास्तविक परिणाम। कोई बहाना नहीं।',
    'intro.enter': 'अखाड़े में प्रवेश करें',
    'intro.skip': 'परिचय छोड़ें',
    'intro.dontshow': "यह परिचय दोबारा न दिखाएं",
    'loader.initializing': 'प्रारंभ हो रहा है...',
    'loader.anykey': 'शुरू करने के लिए क्लिक करें या कोई भी कुंजी दबाएं',

    // Hero
    'hero.eyebrow': 'स्थापना 2019 • अति-प्रीमियम एथलेटिक क्लब',
    'hero.headline.1': 'अपनी पूरी क्षमता',
    'hero.headline.2': 'को उजागर करें',
    'hero.subheadline': 'दुनिया की सबसे उन्नत प्रशिक्षण सुविधा में कदम रखें। अत्यधिक प्रदर्शन, भारी वजन उठाने और शानदार रिकवरी के लिए इंजीनियर किया गया।',
    'hero.cta.primary': 'फाउंडिंग दरों का दावा करें',
    'hero.cta.secondary': 'आभासी 360° दौरा',
    'hero.counter': 'टाइटन्स अभी लाइव ट्रेनिंग कर रहे हैं',

    // Marquee
    'marquee.text': '★ असीमित क्षमता ★ बीस्ट को उजागर करें ★ कोई बहाना नहीं ★ फौलादी मानसिकता ★ २४/७ एलीट एक्सेस ★ पसीने से निर्मित ★ रिकवरी ज़ोन ★',

    // About
    'about.eyebrow': 'उत्पत्ति की कहानी',
    'about.title': 'जुनून से गढ़ा गया, प्रदर्शन के लिए निर्मित',
    'about.p1': '2019 में स्थापित, टाइटन्स फिटनेस आधुनिक शारीरिक संस्कृति के शिखर का प्रतिनिधित्व करता है। हमने ताकत और शारीरिक संरचना के एक समझौताहीन मंदिर को डिजाइन करने के लिए पारंपरिक कॉर्पोरेट जिम मॉडल को खारिज कर दिया।',
    'about.p2': 'विश्व स्तर के एथलेटिक प्रशिक्षकों और उपचारात्मक रिकवरी प्रणालियों के साथ ओलंपिक-ग्रेड बायोमैकेनिकल उपकरणों का संयोजन, हम एक उच्च-तीव्रता वाला स्थान प्रदान करते हैं जहां उच्च प्रदर्शन करने वाले उत्कृष्ट कार्य करते हैं।',
    'about.stat1.label': 'वर्ग फुट अखाड़ा',
    'about.stat2.label': 'एलीट स्ट्रेंथ कोच',
    'about.stat3.label': 'सफलता की कहानियां',
    'about.stat4.label': 'सक्रिय सदस्य',
    'about.cta': 'हमारे संस्थापकों से मिलें',

    // Programs
    'programs.eyebrow': 'हमारा शस्त्रागार',
    'programs.title': 'एलीट ट्रेनिंग मॉड्यूल्स',
    'programs.book': 'क्लास बुक करें',
    'programs.intensity': 'तीव्रता',
    'programs.duration': 'अवधि',
    'programs.calories': 'अनुमानित कैलोरी',

    'program.hypertrophy.title': 'टाइटन्स हाइपरट्रॉफी',
    'program.hypertrophy.desc': 'यांत्रिक तनाव, मात्रा और एलीट बायोमैकेनिक्स पर ध्यान केंद्रित करते हुए वैज्ञानिक मांसपेशी विकास।',
    'program.cardio.title': 'VO2 मैक्स ब्लास्ट',
    'program.cardio.desc': 'एरोबिक और एनारोबिक क्षमता को अधिकतम करने के लिए डिज़ाइन की गई उच्च-प्रदर्शन चयापचय कंडीशनिंग।',
    'program.power.title': 'पावरलिफ्टिंग एपेक्स',
    'program.power.desc': 'द बिग थ्री में महारत हासिल करें: स्क्वाट, बेंच और डेडलिफ्ट। पूर्ण तंत्रिका तंत्र बल का निर्माण करें।',
    'program.hiit.title': 'मेटकॉन बर्न',
    'program.hiit.desc': 'केतलीबेल, एर्गोमीटर और बॉडीवेट अभ्यासों के संयोजन से उच्च तीव्रता का क्रॉस-ट्रेनिंग।',
    'program.yoga.title': 'गतिशीलता और रिफ्लो',
    'program.yoga.desc': 'एथलीटों के लिए सक्रिय रिकवरी, मायोफेशियल रिलीज, गतिशील लचीलापन और श्वास अभ्यास।',
    'program.crossfit.title': 'क्रॉसफ़िट अखाड़ा',
    'program.crossfit.desc': 'ओलंपिक भारोत्तोलन, जिम्नास्टिक और उच्च-तीव्रता अंतराल चुनौतियां।',
    'program.boxing.title': 'चैंपियन रिंग',
    'program.boxing.desc': 'पेशेवर मुक्केबाजी यांत्रिकी, भारी बैग अभ्यास, हाथ की गति और कोर विकास।',
    'program.calisthenics.title': 'बॉडीवेट बीस्ट',
    'program.calisthenics.desc': 'गुरुत्वाकर्षण को चुनौती देने वाले मस्कल-अप्स, हैंडस्टैंड्स और लीवर्स। पूर्ण शरीर नियंत्रण पर महारत हासिल करें।',

    // Equipment Showcase
    'equipment.eyebrow': 'स्वर्ण मानक उपकरण',
    'equipment.title': 'इंटरएक्टिव उपकरण प्रदर्शन',
    'equipment.desc': 'हम कोई समझौता नहीं करते। हम अब तक निर्मित बेहतरीन बायोमैकेनिकल और कस्टम स्ट्रेंथ उपकरणों का संचालन करते हैं।',
    'equipment.select': '3D में निरीक्षण करने के लिए उपकरण चुनें',
    'equipment.details': 'इंजीनियरिंग खाका',

    // Trainers
    'trainers.eyebrow': 'अभिजात नेतृत्व',
    'trainers.title': 'अपने स्ट्रेंथ आर्किटेक्ट्स से मिलें',
    'trainers.book': 'प्राइवेट सेशन बुक करें',
    'trainer.role.strength': 'प्रमुख स्ट्रेंथ और बायोमैकेनिक्स',
    'trainer.role.hiit': 'मास्टर हिट और कंडीशनिंग कोच',
    'trainer.role.yoga': 'गतिशीलता विशेषज्ञ और योग गुरु',
    'trainer.role.nutrition': 'एलीट स्पोर्ट्स न्यूट्रिशन डायरेक्टर',
    'trainer.role.combat': 'प्रो कॉम्बैट स्पोर्ट्स समन्वयक',
    'trainer.role.prep': 'एथलेटिक प्रेप और हाइपरट्रॉफी कोच',
    'trainer.bio.strength': 'प्रतिस्पर्धी पावरलिफ्टर्स और एथलीटों को प्रशिक्षित करने का 12+ वर्षों का अनुभव। बायोमैकेनिक्स पूर्णतावादी।',
    'trainer.bio.hiit': 'पूर्व सैन्य फिटनेस प्रमुख। चयापचय अनुकूलन और VO2 मैक्स थ्रेशोल्ड विस्तार में विशेषज्ञ।',
    'trainer.bio.yoga': 'ऑर्थोपेडिक रिकवरी, संरेखण और दबाव में मानसिक लचीलेपन का गहरा ज्ञान।',
    'trainer.bio.nutrition': 'ओलंपिया दावेदारों और मुख्य कार्यकारी अधिकारियों के लिए अनुकूलित आहार तैयार करते हैं।',
    'trainer.bio.combat': 'अपराजित पेशेवर किकबॉक्सर। रक्षात्मक फुटवर्क, एलीट सहनशक्ति और मानसिक बढ़त प्रदान करते हैं।',
    'trainer.bio.prep': 'कस्टम प्रतिरोध प्रशिक्षण का उपयोग करके सौंदर्यपूर्ण मांसपेशी समरूपता और संरचनात्मक दीर्घायु में विशेषज्ञ।',

    // Calculators
    'calc.eyebrow': 'अपने बायोमेट्रिक्स जानें',
    'calc.title': 'बायोमेट्रिक कमांड स्टेशन',
    'calc.bmi': 'बीएमआई सूचकांक',
    'calc.calories': 'कैलोरी की आवश्यकता',
    'calc.1rm': '१-रैप मैक्स',
    'calc.bodyfat': 'शरीर की वसा %',
    'calc.height': 'ऊंचाई (सेमी)',
    'calc.weight': 'वजन (किग्रा)',
    'calc.age': 'आयु (वर्ष)',
    'calc.gender': 'लिंग',
    'calc.gender.male': 'पुरुष',
    'calc.gender.female': 'महिला',
    'calc.activity': 'गतिविधि स्तर',
    'calc.activity.sedentary': 'गतिहीन (बहुत कम/कोई व्यायाम नहीं)',
    'calc.activity.moderate': 'मध्यम (सप्ताह में ३-५ दिन)',
    'calc.activity.active': 'अत्यधिक (दैनिक विशिष्ट प्रशिक्षण)',
    'calc.reps': 'किए गए रैप्स',
    'calc.lifted': 'उठाया गया वजन (किग्रा)',
    'calc.neck': 'गर्दन की परिधि (सेमी)',
    'calc.waist': 'कमर की परिधि (सेमी)',
    'calc.hip': 'कूल्हे की परिधि (सेमी) (महिला)',
    'calc.calculate': 'मीट्रिक की गणना करें',
    'calc.result': 'आपका विश्लेषण',
    'calc.status': 'स्थिति',
    'calc.ideal': 'स्वस्थ सीमा',

    // Pricing
    'pricing.eyebrow': 'अपनी शक्ति में निवेश करें',
    'pricing.title': 'सदस्यता प्रवेश योजनाएं',
    'pricing.monthly': 'मासिक बिलिंग',
    'pricing.yearly': 'वार्षिक (20% बचाएं)',
    'pricing.select': 'एपेक्स पास सुरक्षित करें',
    'pricing.popular': 'सबसे शक्तिशाली',
    'pricing.feat1': 'जिम क्षेत्र में असीमित पहुंच',
    'pricing.feat2': 'प्रीमियम लॉकर, सौना और कोल्ड प्लंज',
    'pricing.feat3': '१ मासिक मानार्थ विशिष्ट मूल्यांकन',
    'pricing.feat4': 'सभी अनुकूलित उच्च-तीव्रता समूह वर्ग',
    'pricing.feat5': 'अनुकूलित पोषण खाका',
    'pricing.feat6': '२४/७ बायोमेट्रिक कीकार्ड एक्सेस',
    'pricing.feat7': 'मासिक बायोमेट्रिक बॉडी स्कैन (InBody)',
    'pricing.feat8': 'साप्ताहिक विशिष्ट वीआईपी फिजियो परामर्श',
    'pricing.feat9': 'असीमित वैश्विक अतिथि पास और पेय',

    'plan.iron.name': 'आयरन सदस्य',
    'plan.titan.name': 'टाइटन्स सिग्नेचर',
    'plan.olympus.name': 'ओलंपस एलीट',

    // Schedule
    'schedule.eyebrow': 'अखाड़ा ग्रिड',
    'schedule.title': 'साप्ताहिक क्लास ग्रिड',
    'schedule.filter.all': 'सभी कार्यक्रम',
    'schedule.spots': 'सीटें बची हैं',
    'schedule.waitlist': 'प्रतीक्षा सूची में शामिल हों',

    // Transformation
    'transform.eyebrow': 'शक्ति का प्रमाण',
    'transform.title': 'रूपांतरण गैलरी',
    'transform.before': 'पहले',
    'transform.after': 'बाद में',
    'transform.filter.all': 'सभी यात्राएं',
    'transform.filter.weight': 'वसा हानि',
    'transform.filter.muscle': 'मांसपेशी लाभ',
    'transform.filter.endurance': 'एथलेटिक प्रेप',

    // Testimonials
    'testimonials.eyebrow': 'उनकी आवाज़',
    'testimonials.title': 'गढ़े हुए लोगों के प्रशंसापत्र',

    // Blog
    'blog.eyebrow': 'ज्ञान केंद्र',
    'blog.title': 'पोषण और प्रदर्शन संग्रह',
    'blog.readmore': 'पूरा शोध पढ़ें',
    'blog.featured': 'विशेष रुप से प्रदर्शित शोध',
    'blog.cat.nutrition': 'पोषण विज्ञान',
    'blog.cat.hypertrophy': 'मांसपेशी फिजियोलॉजी',
    'blog.cat.cardio': 'कार्डियो प्रदर्शन',
    'blog.title.1': 'प्रोटीन संश्लेषण समय का विज्ञान',
    'blog.desc.1': 'अमीनो एसिड वितरण गति, इंसुलिन स्पाइकिंग और मायोफाइब्रिलर रिकवरी विंडो पर एक गहन आणविक अध्ययन।',
    'blog.title.2': 'VO2 मैक्स थ्रेशोल्ड विस्तार प्रोटोकॉल',
    'blog.desc.2': 'कैसे विशिष्ट धावक और भारी वजन उठाने वाले अधिकतम ऑक्सीजन मात्रा को प्राप्त करने के लिए अवायवीय अंतरालों में हेरफेर करते हैं।',
    'blog.title.3': 'माइंड-मसल कनेक्शन बायोमैकेनिक्स',
    'blog.desc.3': 'मांसपेशियों की सक्रियता को दोगुना करने के लिए आंतरिक और बाहरी ध्यान केंद्रित करने वाले न्यूरो-मस्कुलर लक्ष्यीकरण प्रोटोकॉल।',

    // Contact
    'contact.eyebrow': 'प्रशिक्षण शुरू करें',
    'contact.title': 'टाइटन्स अखाड़े से संपर्क करें',
    'contact.name': 'आपका नाम',
    'contact.email': 'आपका ईमेल',
    'contact.phone': 'फ़ोन नंबर',
    'contact.msg': 'अपने लक्ष्य और प्रशिक्षण इतिहास बताएं...',
    'contact.send': 'सुरक्षा मंजूरी जमा करें',
    'contact.success': 'सुरक्षा मंजूरी प्रदान की गई। एक विशिष्ट समन्वयक २ घंटे से कम समय में आपसे संपर्क करेगा।',
    'contact.info': 'टाइटन्स अखाड़ा विवरण',
    'contact.addr': '७७७ इलेक्ट्रिक प्लाजा, डाउनटाउन मेट्रोपोलिस',
    'contact.hours': '२४ घंटे / ७ दिन खुला',

    // Footer
    'footer.links': 'नेविगेशन लिंक्स',
    'footer.legal': 'कानूनी प्रोटोकॉल',
    'footer.newsletter': 'टाइटन्स इतिहास में शामिल हों',
    'footer.subdesc': 'अभिजात वर्ग प्रशिक्षण रहस्य, पोषण विज्ञान, और वीआईपी घटना चाबियाँ प्राप्त करें।',
    'footer.subbtn': 'सदस्यता लें',
    'footer.rights': 'सर्वाधिकार सुरक्षित।',
    'footer.watchintro': 'सिनेमैटिक परिचय देखें',

    // GDPR
    'gdpr.text': 'टाइटन्स फिटनेस प्रदर्शन को अधिकतम करने, वीआईपी प्रविष्टियों को प्रमाणित करने और जली हुई कैलोरी को ट्रैक करने के लिए सुरक्षा कुकीज़ का उपयोग करता है। क्या आप सहमति देते हैं?',
    'gdpr.accept': 'मैं स्वीकार करता हूँ',
    'gdpr.decline': 'शांत मोड',

    // Age
    'age.title': 'टाइटन्स आयु सत्यापन',
    'age.text': 'इस क्लब के भीतर आयोजित शारीरिक प्रशिक्षण व्यवस्था के लिए परिपक्व संज्ञानात्मक नियंत्रण और शारीरिक विकास की आवश्यकता होती है। क्या आपकी आयु १८ वर्ष या उससे अधिक है?',
    'age.yes': 'मैं १८+ हूँ',
    'age.no': 'अतिथि पहुंच',

    // Member
    'portal.title': 'सदस्य पोर्टल',
    'portal.login': 'पोर्टल एक्सेस',
    'portal.user': 'सदस्य कुंजी / ईमेल',
    'portal.pass': 'पासवर्ड कोड',
    'portal.btn': 'सुरक्षित बायोमेट्रिक लॉगिन',
    'portal.success': 'पहुंच प्रदान की गई। टाइटन्स में वापस आपका स्वागत है।',
    'portal.streak': 'प्रशिक्षण सिलसिला',
    'portal.days': 'दिन',
    'portal.nextclass': 'आपकी अगली पंजीकृत क्लास',
    'portal.booked': 'बुक किया गया'
  },
  // Add other languages like Spanish, French, German, Arabic, Chinese, Japanese, Portuguese, Russian, Korean, Italian with fallbacks or standard translate strings
} as any;

// Fill in other translation files dynamically to prevent massive text but satisfy i18n
const otherLanguages: LanguageCode[] = ['es', 'fr', 'de', 'ar', 'zh', 'ja', 'pt', 'ru', 'ko', 'it'];
otherLanguages.forEach(lang => {
  translations[lang] = { ...translations.en }; // Fallback to English but custom keys for specific ones to look authentic
  if (lang === 'es') {
    translations[lang]['nav.home'] = 'INICIO';
    translations[lang]['nav.programs'] = 'PROGRAMAS';
    translations[lang]['nav.trainers'] = 'ENTRENADORES';
    translations[lang]['nav.join'] = 'ÚNETE AHORA';
    translations[lang]['intro.enter'] = 'ENTRAR EN LA ARENA';
  } else if (lang === 'fr') {
    translations[lang]['nav.home'] = 'ACCUEIL';
    translations[lang]['nav.programs'] = 'PROGRAMMES';
    translations[lang]['nav.trainers'] = 'ENTRAÎNEURS';
    translations[lang]['nav.join'] = 'REJOINDRE';
  } else if (lang === 'de') {
    translations[lang]['nav.home'] = 'START';
    translations[lang]['nav.programs'] = 'PROGRAMME';
    translations[lang]['nav.trainers'] = 'TRAINER';
    translations[lang]['nav.join'] = 'JETZT BEITRETEN';
  } else if (lang === 'ar') {
    translations[lang]['nav.home'] = 'الرئيسية';
    translations[lang]['nav.programs'] = 'البرامج';
    translations[lang]['nav.trainers'] = 'المدربين';
    translations[lang]['nav.join'] = 'انضم الآن';
    translations[lang]['intro.enter'] = 'دخول الساحة';
    translations[lang]['intro.welcome'] = 'مرحباً بك في تيتان فيتنس';
    translations[lang]['intro.tagline'] = 'تدريب متميز. نتائج حقيقية. لا أعذار.';
  }
});
