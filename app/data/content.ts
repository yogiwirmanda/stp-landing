// All page copy lives here, so a Bahasa Indonesia version is easy to add.

/** Fill these in before publishing (spec section 9). */
export const contact = {
  /** International format with country code. Spaces and dashes are fine: the chat link strips them. */
  whatsapp: '+62 895-3295-6557',
  email: '',
  address: 'Jalan Teluk Pelabuhan Ratu No. 38 B, RT 02 RW 03, Kel. Arjosari, Kec. Blimbing, Kota Malang',
  // WIB is Western Indonesia Time, used in Malang
  hours: '09:00–17:00 WIB'
}

export const site = {
  /** Public address without a trailing slash, e.g. https://www.yourdomain.id */
  url: ''
}

/** Until the number is set, WhatsApp buttons scroll to the contact section. */
export const whatsappHref = contact.whatsapp ? `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}` : '#contact'

export const company = {
  name: 'Solusi Teknologi Profesional',
  nameLines: ['Solusi Teknologi', 'Profesional']
}

export const seo = {
  lang: 'en',
  title: 'Solusi Teknologi Profesional | Website and Application Development',
  description: 'Company profile websites and web applications, from school registration to waste bank systems. Contact Solusi Teknologi Profesional for a consultation.',
  imageAlt: 'Solusi Teknologi Profesional: websites and web applications'
}

export const nav = {
  links: [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Our Work', href: '#work' },
    { label: 'How We Work', href: '#process' },
    { label: 'Contact', href: '#contact' }
  ],
  cta: 'Free Consultation',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  home: 'Solusi Teknologi Profesional, back to top',
  skip: 'Skip to content'
}

export const hero = {
  headline: 'Professional Technology Solutions for Your Business',
  subheadline: 'Solusi Teknologi Profesional builds company profile websites and web applications for schools, communities and businesses, so daily work gets simpler.',
  primary: 'Free Consultation',
  secondary: 'See Our Services'
}

// The hero network's floating words: "professional", "technology" and "solutions" in other languages.
const translations: [string, string, string][] = [
  ['Profesional', 'Teknologi', 'Solusi'], // Indonesian
  ['プロフェッショナル', '技術', 'ソリューション'], // Japanese
  ['احترافي', 'تكنولوجيا', 'حلول'], // Arabic
  ['专业', '科技', '解决方案'], // Chinese
  ['Professionnel', 'Technologie', 'Solutions'], // French
  ['전문', '기술', '솔루션'], // Korean
  ['पेशेवर', 'प्रौद्योगिकी', 'समाधान'], // Hindi
  ['Professionell', 'Technik', 'Lösungen'], // German
  ['Профессиональный', 'Технологии', 'Решения'], // Russian
  ['Profesional', 'Tecnología', 'Soluciones'], // Spanish
  ['มืออาชีพ', 'เทคโนโลยี', 'โซลูชัน'], // Thai
  ['Professionale', 'Tecnologia', 'Soluzioni'], // Italian
  ['Chuyên nghiệp', 'Công nghệ', 'Giải pháp'], // Vietnamese
  ['Επαγγελματικός', 'Τεχνολογία', 'Λύσεις'], // Greek
  ['Profissional', 'Tecnologia', 'Soluções'], // Portuguese
  ['מקצועי', 'טכנולוגיה', 'פתרונות'], // Hebrew
  ['Profesyonel', 'Teknoloji', 'Çözümler'], // Turkish
  ['Professioneel', 'Techniek', 'Oplossingen'], // Dutch
  ['Kitaalamu', 'Teknolojia', 'Suluhisho'], // Swahili
  ['Propesyonal', 'Teknolohiya', 'Solusyon'], // Filipino
  ['Profesjonalny', 'Technologia', 'Rozwiązania'], // Polish
  ['Professionell', 'Teknik', 'Lösningar'] // Swedish
]

/** Mixed so that even a short list covers many languages; repeated spellings are dropped */
export const networkWords = [...new Set(
  [0, 1, 2].flatMap(round => translations.map((words, i) => words[(i + round) % 3]!))
)]

export const about = {
  title: 'About us',
  paragraphs: [
    'Solusi Teknologi Profesional is an IT solutions company that helps businesses use technology with confidence. From your online presence to the systems behind your daily work, we study what you need and recommend what fits your budget.'
  ],
  highlight: 'One partner, one point of contact, for your website and your application.'
}

export const services = {
  title: 'Services',
  items: [
    {
      icon: 'i-lucide-globe',
      title: 'Company profile website',
      text: 'Make a strong first impression online. We design fast, mobile-friendly websites that present your business, services and contacts clearly.'
    },
    {
      icon: 'i-lucide-layout-dashboard',
      title: 'Custom web applications',
      text: 'Still handling work on paper or in scattered spreadsheets? We build a system around the way your team works.'
    }
  ]
}

export const work = {
  title: 'Our work',
  featured: {
    title: 'Bank sampah (waste bank) kiosk and system',
    text: 'A touchscreen kiosk with a built-in scale. Weigh the waste, record the deposit and keep member balances in one system.',
    clientLabel: 'Client',
    client: 'Graha Sembrani',
    imageAlt: 'Bank sampah kiosk with touchscreen and scale',
    hint: 'Drag sideways to rotate'
  },
  placeholder: 'Screenshot coming soon',
  projects: [
    {
      title: 'School registration system and profile website',
      text: 'Students register online, and school staff manage applicant data in one place.',
      icon: 'i-lucide-graduation-cap',
      device: 'laptop',
      image: '/images/school-registration.webp',
      alt: 'School registration page with the enrolment steps, class options and registration form',
      links: [
        { label: 'Registration', url: 'https://psb.rabaipasroudlotuljannah.sch.id/' },
        { label: 'School profile', url: 'https://rabaipasroudlotuljannah.sch.id/' }
      ]
    },
    {
      title: 'Cattle estrus monitoring system',
      text: 'Track each cow\'s estrus cycle, so farmers can plan insemination at the right time.',
      icon: 'i-lucide-calendar-heart',
      device: 'phone',
      image: '/images/estrus-app.webp',
      alt: 'Phone app showing a cow\'s sensor connection, two proximity sensors and an alarm control',
      links: []
    },
    {
      title: 'Mindful Self-Compassion training website',
      text: 'Indonesian-language training with short lessons, guided meditations, articles and reflection questionnaires.',
      icon: 'i-lucide-heart-handshake',
      device: 'laptop',
      image: '/images/msc-website.webp',
      alt: 'Home page of the Mindful Self-Compassion training website',
      links: [{ label: 'Visit website', url: 'https://mindfulself-compassion.id/' }]
    }
  ]
}

export const why = {
  title: 'Why choose us',
  items: [
    { icon: 'i-lucide-target', title: 'Solutions that fit', text: 'Recommendations based on your needs and budget.' },
    { icon: 'i-lucide-handshake', title: 'One partner', text: 'Website and application handled by the same team.' },
    { icon: 'i-lucide-message-circle', title: 'Clear communication', text: 'You know the scope and cost before work starts.' },
    { icon: 'i-lucide-life-buoy', title: 'Support after handover', text: 'We help when you have questions or problems.' }
  ]
}

export const process = {
  title: 'How we work',
  steps: [
    { title: 'Consult', text: 'You tell us your needs.' },
    { title: 'Analyze and propose', text: 'We review your requirements and send a quotation.' },
    { title: 'Build', text: 'We do the work on the agreed schedule.' },
    { title: 'Hand over and support', text: 'We show you how to use it and stay available.' }
  ]
}

export const cta = {
  headline: 'Ready to upgrade your business technology?',
  text: 'Tell us what you need. We will help you choose the right solution.',
  button: 'Chat on WhatsApp'
}

export const footer = {
  labels: { whatsapp: 'WhatsApp', email: 'Email', address: 'Address', hours: 'Hours' },
  placeholders: { whatsapp: '[number]', email: '[email]', address: '[address]', hours: '[hours]' },
  line: 'Solusi Teknologi Profesional. Websites and web applications.'
}
