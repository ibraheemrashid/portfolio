export interface Project {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  problem: string;
  approach: string[];
  outcome: string;
  stack: string[];
  status: string;
  github: string;
  live?: string;
  metric?: string;
  cover: string;
  screenshots: string[];
}

export const PROJECTS: Project[] = [
  {
    slug: 'jamiat-ahl-e-hadees',
    title: 'Jamiat Ahl-e-Hadees J&K',
    tagline: "Rebuilding an organization's web presence from the ground up.",
    summary:
      'A single-page site turned into a full multi-page platform, covering everything from fatwa submissions to prayer timings.',
    problem:
      "Designed and developed a modern, responsive website for Jamiat Ahle Hadees Jammu & Kashmir, transforming a traditional informational website into a fast, accessible, and engaging digital platform. The project focused on improving user experience, visual identity, performance, and maintainability while supporting the organisation's educational, religious, and community initiatives.",
    approach: [
      "Designed a complete UI/UX system inspired by modern product design principles.",
      "Built a responsive frontend using Angular with reusable standalone components.",
      "Created a structured navigation system for more than 30 content pages.",
      "Implemented smooth scroll-based animations and interactive UI elements.",
      "Developed reusable components and shared styling to improve scalability.",
      "Optimised layouts for desktop, tablet, and mobile devices.",
      "Introduced light/dark theme support and consistent design tokens.",
      "Organised content into modular sections to simplify future maintenance.",
      "Prepared the application for backend integration and future administrative features."
    ],
    outcome:
      "Delivered a modern, maintainable, and scalable web platform that significantly improved the organisation's digital presence. The new architecture simplifies future feature development, supports backend integration, and provides a polished user experience across devices.",
    stack: ['Angular', 'TypeScript', 'HTML5', 'SCSS', 'JavaScript', ],
    status: 'Completed · awaiting publish',
    github: 'https://github.com/ibraheemrashid/jahjk',
    cover: 'projects/jamiat-ahl-e-hadees/cover.png',

    screenshots: [
      'projects/jamiat-ahl-e-hadees/1.png',
      'projects/jamiat-ahl-e-hadees/2.png',
    ]
  },
  {
    slug: 'siyam-o-salah',
    title: 'Siyam-o-Salah',
    tagline: 'A compact prayer & fasting companion — the pillars, without the clutter.',
    summary:
      'A React Native app that calculates prayer and fasting times entirely on the phone, wakes you for Suhoor, counts down to Iftaar, and keeps the whole Ramadan day in one calm place.',
    problem:
      "Most prayer apps are packed dashboards — ads, feeds, and sections nobody opens. Siyam-o-Salah was built the other way: a compact companion covering the daily pillars well, with times that match the user's own masjid and alarms that fire every day without the app being opened.",
    approach: [
      "Built in React Native (Expo), upgraded to SDK 54 / React Native 0.81, with a custom mint-and-deep-green design system across light, dark, and system themes.",
      "Every prayer and fasting time — Fajr through Isha, Suhoor, Iftaar — is calculated on-device with Jean Meeus astronomical algorithms, fully offline. Twenty calculation methods (Karachi, MWL, Umm al-Qura, Tehran, and more), Hanafi/Shafi Asr choice, and a Hijri date adjustment for local moon sighting.",
      "Location is exact: GPS or place search resolves to precise coordinates and the correct IANA timezone offline, so checking another city shows that city's own times, labelled with its timezone.",
      "Native Android alarm engine: full-screen swipe-up alarms for Suhoor (one hour before it ends) and Iftaar, per-prayer alarms with customisable iqamah offsets, scheduled 14 days ahead and restored after reboot. Alarm screens carry authentic Qur'anic verses and sahih hadith in Arabic with English meaning and sources.",
      "Two home-screen widgets — a compact countdown that rolls from next prayer to Iftaar to Suhoor on its own, and a large one with all five prayer times — plus a shareable Ramadan timetable image, an astrolabe-style Qibla compass, and a Tasbeeh counter with Arabic preset adhkar.",
      "Something no other prayer app shows: Zakat calculated on real-time gold and silver values, in a currency you choose — nisab worked out on both metals at today's rates, not a static table.",
      "Full English and Urdu support: the entire app — every screen, alarm, notification, and widget — works in English or اردو, set in proper Nastaliq and laid out right-to-left, while prayer times stay in English so they're always quick to read.",
      "First-launch guided setup covers location, calculation method, Imam, masjid timings, and Ramadan date, so the app is correct for the user's own masjid from day one."
    ],
    outcome:
      "A polished, ad-free prayer and fasting companion in final testing, heading to Google Play ahead of Ramadan 2027, with an iPhone version in development alongside.",
    stack: ['React Native (Expo)', 'JavaScript', 'Kotlin', 'Objective-C', 'AsyncStorage'],
    status: 'Final testing · Google Play launch January 2027',
    github: 'https://github.com/ibraheemrashid/SiyamoSalah',
    cover: 'projects/siyam-o-salah/cover.png',
    screenshots: [
      'projects/siyam-o-salah/1.png',
      'projects/siyam-o-salah/2.png',
      'projects/siyam-o-salah/3.png',
      'projects/siyam-o-salah/4.png',
      'projects/siyam-o-salah/5.png',
      'projects/siyam-o-salah/6.png'
    ]
  },
  {
    slug: 'reviewguard',
    title: 'ReviewGuard',
    tagline: 'Eliminating fake reviews with a model that reads between the lines.',
    summary:
      'A sentiment-analysis pipeline that flags suspicious reviews and surfaces the results in a dashboard people can actually read at a glance.',
    problem:
      "Businesses often receive large volumes of customer reviews across multiple platforms, making it difficult to manually identify trends, recurring issues, and overall customer sentiment. The goal was to automate this process using machine learning while providing an intuitive dashboard for visualising the results.",  
    approach: [
      "Designed a clean, responsive dashboard for review analysis.",
      "Built the frontend with a focus on usability and data visualisation.",
      "Developed NLP pipelines for sentiment classification.",
      "Processed and analysed customer review datasets.",
      "Integrated machine learning models to classify review sentiment.",
      "Presented analytical insights through interactive charts and summaries.",
      "Structured the application to support future AI model improvements and additional data sources."
    ],
    outcome:
    "Successfully built an intelligent review analysis platform capable of converting large volumes of customer feedback into structured insights, demonstrating the practical application of AI and machine learning within a real-world business workflow.",
    stack: ['Python', 'NLP', 'Bootstrap', 'JavaScript'],
    status: 'Completed',
    // NOTE: update this to the specific repo URL if ReviewGuard lives in its own repository.
    github: 'https://github.com/ibraheemrashid',
    metric: '85% sentiment classification accuracy',
    cover: 'projects/reviewguard/cover.png',
    screenshots: [
      'projects/reviewguard/1.png',
      'projects/reviewguard/2.png'
    ]
  }
];
