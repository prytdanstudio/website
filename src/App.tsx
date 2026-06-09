import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { ChangeEvent, CSSProperties, FormEvent, lazy, ReactNode, Suspense, useEffect, useState } from 'react';
import { SectionHeading } from './components/SectionHeading';

const CosmicBackground = lazy(async () => {
  const module = await import('./components/CosmicBackground');

  return { default: module.CosmicBackground };
});

type Locale = 'en' | 'pl';

const phoneDisplay = '+48 732 137 388';
const phoneHref = 'tel:+48732137388';
const email = 'prytdanstudio@gmail.com';
const emailHref = 'mailto:prytdanstudio@gmail.com';
const siteContent = {
  en: {
    nav: {
      services: 'Services',
      process: 'Process',
      projects: 'Projects',
      pricing: 'Pricing',
      cta: 'Start Your Project',
    },
    hero: {
      eyebrow: 'WEB • SOFTWARE • MOBILE APPS',
      intro: "Hi, I'm Danylo — a full-stack developer focused on premium digital products.",
      title: 'High-converting websites and apps built to grow your business',
      description:
        'I help businesses launch fast, scalable, and visually outstanding digital products — from high-converting websites to custom-built applications.',
      primaryCta: 'Start Your Project',
      primaryCtaWithArrow: 'Start Your Project →',
      secondaryCta: 'View My Work',
      primaryMicro: 'Free consultation • 24h response',
      credibility: 'Available for new projects • Fast response • Clear communication',
      featuresLine: 'Modern design • Fast development • Mobile-optimized',
      capabilities: ['Websites & Landing Pages', 'Custom Software', 'Mobile Apps'],
      portrait: {
        studio: 'Personal Digital Studio',
        categories: 'Web • Software • Mobile',
        status: 'Launch-ready',
        cards: ['Fast development', 'Launch-ready builds'],
        floatingRightEyebrow: 'Build System',
        floatingRightTitle: 'Fast development',
        floatingRightCopy: 'Clear scope, clean execution',
        floatingLeftEyebrow: 'Product Focus',
        floatingLeftTitle: 'Scalable architecture',
        floatingLeftCopy: 'Built for growth and clean iteration',
        role: 'Developer',
      },
    },
    services: {
      section: {
        eyebrow: 'Services',
        title: 'Digital products built for real businesses.',
        description:
          'I design and develop modern websites, software, and mobile applications that help businesses launch faster, operate smarter, and stand out online.',
      },
      items: [
        {
          title: 'Business Websites',
          copy: 'Modern responsive websites designed to help businesses attract customers and build credibility online.',
          accent: 'Service',
          popular: true,
        },
        {
          title: 'Landing Pages',
          copy: 'High-converting landing pages built to promote products, services, or marketing campaigns.',
          accent: 'Service',
          popular: true,
        },
        {
          title: 'Custom Software',
          copy: 'Tailored software solutions, dashboards, and internal tools built to automate workflows and support business growth.',
          accent: 'Service',
          popular: false,
        },
        {
          title: 'Mobile Applications',
          copy: 'Android and cross-platform mobile applications designed for performance, usability, and long-term scalability.',
          accent: 'Service',
          popular: false,
        },
      ],
      popularLabel: 'Most Popular',
    },
    audience: {
      eyebrow: 'Who I Work With',
      title: 'Built for businesses that want to grow',
      description:
        'I build websites for businesses that want to attract more attention, earn more trust, and turn visitors into real clients.',
      items: [
        'Local businesses that need more clients',
        'Beauty studios ready to attract more bookings',
        'Restaurants and cafés that need stronger visibility',
        'Startups launching their first product',
        'Small companies ready to look more established',
      ],
    },
    process: {
      section: {
        eyebrow: 'Process',
        title: 'Built like a launch sequence.',
        description: 'A clear process keeps the work focused, efficient, and easy to follow from first conversation to launch.',
      },
      items: [
        { step: '01', title: 'Discovery', copy: 'We discuss your business, goals, and the purpose of your website or product.' },
        { step: '02', title: 'Design', copy: 'I design a clean and modern interface that communicates your message clearly.' },
        { step: '03', title: 'Development', copy: 'The design is transformed into a fast, responsive website or application.' },
        {
          step: '04',
          title: 'Launch',
          copy: 'Your product goes live and is ready for customers and real-world use.',
          trust: 'Payment is only required once the final website is finished and approved.',
        },
      ],
    },
    projects: {
      section: {
        eyebrow: 'Projects',
        title: 'Example Projects',
        description:
          'A selection of modern websites designed to communicate products clearly, build trust, and convert visitors into customers.',
        subcopy: 'These examples demonstrate the type of websites I can design and develop for businesses.',
      },
      items: [
        {
          label: 'Local Services',
          title: 'VoltFix',
          description:
            'Business website sample for an electrical services brand, focused on trust, clarity, and clear contact paths.',
          tags: ['Business Website', 'Service Pages', 'Lead Gen'],
          demoUrl: 'https://voltfix.prytdanstudio.com',
        },
        {
          label: 'Beauty Studio',
          title: 'LunaNail',
          description:
            'Salon website sample designed to present treatments beautifully and make booking feel simple and polished.',
          tags: ['Beauty Website', 'Branding', 'Booking Flow'],
          demoUrl: 'https://lunanail.prytdanstudio.com',
        },
        {
          label: 'Cafe Website',
          title: 'Moka Cafe',
          description:
            'Restaurant and cafe website sample with a warm presentation style, menu-focused sections, and strong atmosphere.',
          tags: ['Restaurant Website', 'Menu Layout', 'Visual Design'],
          demoUrl: 'https://mokacafe.prytdanstudio.com',
        },
        {
          label: 'Mobile App',
          title: 'HarmonyFit',
          description:
            'Mobile application sample focused on habit and progress tracking, with a clean product flow and app-first presentation.',
          tags: ['Mobile App', 'Product Design', 'Tracking UX'],
          demoUrl: 'https://harmonyfit.prytdanstudio.com',
        },
      ],
      livePreview: 'Live preview',
      demoCta: 'Live Demo',
    },
    benefits: {
      section: {
        eyebrow: 'Why Prytdan Studio',
        title: 'Why businesses choose Prytdan Studio',
        description: 'A focused development studio with modern execution, clear communication, and websites built for real business use.',
      },
      items: [
        {
          title: 'Modern Design',
          copy: 'Clean, professional websites designed to make your business stand out online.',
        },
        {
          title: 'Fast Development',
          copy: 'Most websites can be designed and launched within a few days.',
        },
        {
          title: 'Mobile Optimized',
          copy: 'Your website will look perfect on phones, tablets, and desktops.',
        },
        {
          title: 'Direct Collaboration',
          copy: 'You work directly with the developer building your website.',
        },
      ],
    },
    trust: {
      eyebrow: 'Trust',
      title: 'Why working with me is low-risk',
      items: [
        'You only pay when the project is finished and approved',
        'Clear process with no surprises',
        'Fast communication and regular updates',
        'Built for performance and scalability',
        'Flexible and tailored to your needs',
      ],
      calloutEyebrow: 'No-risk development process',
      calloutCopy:
        'You only pay once your website is finished and approved. My goal is to make sure your business gets a website you are fully happy with.',
    },
    pricing: {
      section: {
        eyebrow: 'Pricing',
        title: 'Simple pricing for modern business websites',
        description: 'I offer clear pricing so businesses know what to expect before starting a project.',
      },
      plans: [
        {
          title: 'Starter Website',
          price: 'from 1000 zł',
          description: 'Perfect for small businesses that need a clean, professional online presence.',
          features: [
            'Modern responsive design',
            'Mobile-optimized layout',
            'Contact form',
            'Basic SEO structure',
            'Fast loading performance',
            'Deployment and launch support',
          ],
          cta: 'Discuss your project',
        },
        {
          title: 'Business Website',
          price: 'from 1500 zł',
          description: 'A complete business website with multiple sections and stronger branding.',
          features: [
            'Custom homepage design',
            'Multiple sections or pages',
            'Services or product sections',
            'Contact and lead forms',
            'SEO-ready structure',
            'Performance optimization',
          ],
          cta: 'Discuss your project',
        },
        {
          title: 'Website + Monthly Support',
          label: 'Subscription Option',
          price: '200 zł / month',
          description: 'Ideal for businesses that prefer ongoing support and website maintenance.',
          features: [
            'Website hosting',
            'Technical updates',
            'Small changes when needed',
            'Monitoring and support',
            'Continuous improvements',
          ],
          cta: 'Discuss your project',
          badge: 'No large upfront payment required',
        },
      ],
    },
    includes: {
      eyebrow: 'What Is Included',
      title: 'What your website will include',
      description: 'Every project includes everything needed for a modern professional website.',
      items: [
        'Modern homepage design',
        'Mobile responsive layout',
        'Service or product sections',
        'Contact form',
        'Fast loading performance',
        'SEO-ready structure',
        'Clean and maintainable code',
        'Email inquiry form',
      ],
    },
    contact: {
      eyebrow: 'Start a Project',
      title: 'Ready to launch a modern website for your business?',
      description: "Share a few details about your business and project goals, and I'll get back to you with the next steps.",
      emailLabel: 'Email:',
      phoneLabel: 'Phone:',
      responseTime: 'Usually respond within 24 hours.',
    },
    form: {
      labels: {
        name: 'Name',
        email: 'Email',
        business: 'Business / brand',
        projectType: 'What do you need?',
        details: 'Project details',
      },
      placeholders: {
        name: 'Your name',
        email: 'your@email.com',
        business: 'Your company or project name',
        projectType: 'Select a project type',
        details: 'Tell me what you want to build, your timeline, and any useful details.',
      },
      options: ['Business Website', 'Landing Page', 'Custom Software', 'Mobile App'],
      submitIdle: 'Send Project Request',
      submitSending: 'Sending...',
      validation: {
        name: 'Please enter your name.',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address.',
        business: 'Please enter your business or brand name.',
        projectType: 'Please select what you need.',
        detailsRequired: 'Please describe your project.',
        detailsShort: 'Please add a few more details about your project.',
        formInvalid: 'Please correct the highlighted fields and try again.',
        configMissing: 'Email sending is not configured yet. Add your EmailJS keys to the Vite environment variables.',
        success: 'Your request was sent successfully. I will get back to you soon.',
        sendErrorPrefix: 'EmailJS error: ',
      },
    },
    footer: {
      tagline: 'Websites, software, and mobile apps for modern businesses.',
      location: 'Independent developer studio based in Poland.',
      contact: 'Contact',
    },
  },
  pl: {
    nav: {
      services: 'Usługi',
      process: 'Proces',
      projects: 'Projekty',
      pricing: 'Cennik',
      cta: 'Rozpocznij projekt',
    },
    hero: {
      eyebrow: 'STRONY • OPROGRAMOWANIE • APLIKACJE MOBILNE',
      intro: 'Cześć, jestem Danylo — full-stack developerem skupionym na premium produktach cyfrowych.',
      title: 'Strony i aplikacje nastawione na konwersję, które pomagają rozwijać Twój biznes',
      description:
        'Pomagam firmom szybko uruchamiać skalowalne i dopracowane wizualnie produkty cyfrowe — od skutecznych stron internetowych po dedykowane aplikacje.',
      primaryCta: 'Rozpocznij projekt',
      primaryCtaWithArrow: 'Rozpocznij projekt →',
      secondaryCta: 'Zobacz realizacje',
      primaryMicro: 'Darmowa konsultacja • odpowiedź w 24h',
      credibility: 'Dostępny na nowe projekty • szybki kontakt • jasna komunikacja',
      featuresLine: 'Nowoczesny design • szybka realizacja • pełna responsywność',
      capabilities: ['Strony i landing page’e', 'Dedykowane oprogramowanie', 'Aplikacje mobilne'],
      portrait: {
        studio: 'Autorskie studio cyfrowe',
        categories: 'WWW • Software • Mobile',
        status: 'Gotowe do wdrożenia',
        cards: ['Szybka realizacja', 'Gotowe do startu'],
        floatingRightEyebrow: 'Proces buildowania',
        floatingRightTitle: 'Szybka realizacja',
        floatingRightCopy: 'Jasny zakres i sprawne wykonanie',
        floatingLeftEyebrow: 'Kierunek produktu',
        floatingLeftTitle: 'Skalowalna architektura',
        floatingLeftCopy: 'Przygotowane na rozwój i kolejne etapy',
        role: 'Developer',
      },
    },
    services: {
      section: {
        eyebrow: 'Usługi',
        title: 'Produkty cyfrowe tworzone dla realnych biznesów.',
        description:
          'Projektuję i tworzę nowoczesne strony internetowe, oprogramowanie oraz aplikacje mobilne, które pomagają firmom szybciej startować, działać sprawniej i wyróżniać się online.',
      },
      items: [
        {
          title: 'Strony firmowe',
          copy: 'Nowoczesne responsywne strony internetowe zaprojektowane tak, by pomagać firmom zdobywać klientów i budować wiarygodność online.',
          accent: 'Usługa',
          popular: true,
        },
        {
          title: 'Landing page’e',
          copy: 'Skuteczne landing page’e stworzone do promowania produktów, usług i kampanii marketingowych.',
          accent: 'Usługa',
          popular: true,
        },
        {
          title: 'Dedykowane oprogramowanie',
          copy: 'Indywidualne systemy, dashboardy i narzędzia wewnętrzne stworzone do automatyzacji procesów i wsparcia rozwoju firmy.',
          accent: 'Usługa',
          popular: false,
        },
        {
          title: 'Aplikacje mobilne',
          copy: 'Aplikacje na Androida i rozwiązania cross-platformowe zaprojektowane z myślą o wydajności, wygodzie i skalowalności.',
          accent: 'Usługa',
          popular: false,
        },
      ],
      popularLabel: 'Najczęściej wybierane',
    },
    audience: {
      eyebrow: 'Dla Kogo Pracuję',
      title: 'Stworzone dla firm, które chcą rosnąć',
      description:
        'Tworzę strony dla biznesów, które chcą przyciągać więcej uwagi, budować zaufanie i zamieniać odwiedzających w realnych klientów.',
      items: [
        'Lokalne firmy, które chcą zdobywać więcej klientów',
        'Studia beauty gotowe na większą liczbę rezerwacji',
        'Restauracje i kawiarnie, które potrzebują lepszej widoczności',
        'Startupy uruchamiające swój pierwszy produkt',
        'Małe firmy, które chcą wyglądać bardziej profesjonalnie',
      ],
    },
    process: {
      section: {
        eyebrow: 'Proces',
        title: 'Przebieg pracy jak dobrze zaplanowany start.',
        description: 'Jasny proces sprawia, że realizacja jest przejrzysta, sprawna i łatwa do śledzenia od pierwszej rozmowy aż po publikację.',
      },
      items: [
        { step: '01', title: 'Discovery', copy: 'Rozmawiamy o Twoim biznesie, celach oraz o tym, jaką rolę ma pełnić strona lub produkt.' },
        { step: '02', title: 'Projekt', copy: 'Projektuję czysty i nowoczesny interfejs, który jasno komunikuje ofertę i wzmacnia markę.' },
        { step: '03', title: 'Development', copy: 'Projekt zamieniam w szybką, responsywną stronę internetową lub aplikację.' },
        {
          step: '04',
          title: 'Publikacja',
          copy: 'Twój produkt trafia online i jest gotowy na realnych klientów oraz codzienne użycie.',
          trust: 'Płatność jest wymagana dopiero wtedy, gdy gotowa strona zostanie ukończona i zaakceptowana.',
        },
      ],
    },
    projects: {
      section: {
        eyebrow: 'Projekty',
        title: 'Przykładowe realizacje',
        description:
          'Wybrane przykłady nowoczesnych stron, które jasno komunikują ofertę, budują zaufanie i pomagają zamieniać odwiedzających w klientów.',
        subcopy: 'Te przykłady pokazują, jaki typ stron i produktów mogę zaprojektować oraz wdrożyć dla Twojego biznesu.',
      },
      items: [
        {
          label: 'Usługi lokalne',
          title: 'VoltFix',
          description:
            'Przykładowa strona dla marki usług elektrycznych, skupiona na zaufaniu, czytelności i prostym kontakcie.',
          tags: ['Strona firmowa', 'Podstrony usług', 'Lead generation'],
          demoUrl: 'https://voltfix.prytdanstudio.com',
        },
        {
          label: 'Studio beauty',
          title: 'LunaNail',
          description:
            'Przykładowa strona salonu stworzona tak, by pięknie prezentować usługi i ułatwiać rezerwację.',
          tags: ['Strona beauty', 'Branding', 'Ścieżka rezerwacji'],
          demoUrl: 'https://lunanail.prytdanstudio.com',
        },
        {
          label: 'Strona kawiarni',
          title: 'Moka Cafe',
          description:
            'Przykładowa strona restauracji i kawiarni z ciepłym klimatem, wyeksponowanym menu i mocną atmosferą marki.',
          tags: ['Strona restauracji', 'Układ menu', 'Projekt wizualny'],
          demoUrl: 'https://mokacafe.prytdanstudio.com',
        },
        {
          label: 'Aplikacja mobilna',
          title: 'HarmonyFit',
          description:
            'Przykładowa aplikacja mobilna skupiona na śledzeniu nawyków i postępów, z czytelnym flow produktu i prezentacją app-first.',
          tags: ['Aplikacja mobilna', 'Product design', 'Tracking UX'],
          demoUrl: 'https://harmonyfit.prytdanstudio.com',
        },
      ],
      livePreview: 'Podgląd strony',
      demoCta: 'Zobacz demo',
    },
    benefits: {
      section: {
        eyebrow: 'Dlaczego Prytdan Studio',
        title: 'Dlaczego firmy wybierają Prytdan Studio',
        description: 'Skupione studio developerskie z nowoczesnym podejściem, jasną komunikacją i stronami tworzonymi do realnego użycia w biznesie.',
      },
      items: [
        {
          title: 'Nowoczesny design',
          copy: 'Czyste, profesjonalne strony internetowe zaprojektowane tak, by pomóc Twojej firmie wyróżnić się online.',
        },
        {
          title: 'Szybka realizacja',
          copy: 'Większość stron może zostać zaprojektowana i uruchomiona w ciągu kilku dni.',
        },
        {
          title: 'Pełna responsywność',
          copy: 'Twoja strona będzie wyglądać świetnie na telefonach, tabletach i komputerach.',
        },
        {
          title: 'Bezpośrednia współpraca',
          copy: 'Pracujesz bezpośrednio z developerem, który projektuje i buduje Twoją stronę.',
        },
      ],
    },
    trust: {
      eyebrow: 'Zaufanie',
      title: 'Dlaczego współpraca ze mną jest bezpieczna',
      items: [
        'Płacisz dopiero wtedy, gdy projekt jest ukończony i zaakceptowany',
        'Jasny proces bez niespodzianek',
        'Szybka komunikacja i regularne aktualizacje',
        'Projektowane z myślą o wydajności i skalowalności',
        'Elastyczne podejście dopasowane do Twoich potrzeb',
      ],
      calloutEyebrow: 'Proces bez ryzyka',
      calloutCopy:
        'Płacisz dopiero wtedy, gdy strona jest ukończona i zaakceptowana. Moim celem jest dostarczenie rozwiązania, z którego będziesz w pełni zadowolony.',
    },
    pricing: {
      section: {
        eyebrow: 'Cennik',
        title: 'Prosty cennik dla nowoczesnych stron firmowych',
        description: 'Oferuję jasny cennik, dzięki któremu od początku wiesz, czego spodziewać się przed startem projektu.',
      },
      plans: [
        {
          title: 'Strona Startowa',
          price: 'od 1000 zł',
          description: 'Idealna dla małych firm, które potrzebują czystej i profesjonalnej obecności online.',
          features: [
            'Nowoczesny responsywny design',
            'Układ dopasowany do mobile',
            'Formularz kontaktowy',
            'Podstawowa struktura SEO',
            'Szybkie ładowanie',
            'Wsparcie przy wdrożeniu i starcie',
          ],
          cta: 'Omów swój projekt',
        },
        {
          title: 'Strona Biznesowa',
          price: 'od 1500 zł',
          description: 'Kompletna strona firmowa z większą liczbą sekcji i mocniejszym brandingiem.',
          features: [
            'Indywidualny projekt strony głównej',
            'Wiele sekcji lub podstron',
            'Sekcje usług lub produktów',
            'Formularze kontaktowe i leadowe',
            'Struktura gotowa pod SEO',
            'Optymalizacja wydajności',
          ],
          cta: 'Omów swój projekt',
        },
        {
          title: 'Strona + Stałe Wsparcie',
          label: 'Opcja Abonamentowa',
          price: '200 zł / miesiąc',
          description: 'Dla firm, które wolą stałe wsparcie i bieżące utrzymanie strony internetowej.',
          features: [
            'Hosting strony',
            'Aktualizacje techniczne',
            'Drobne zmiany w razie potrzeby',
            'Monitoring i wsparcie',
            'Ciągłe ulepszenia',
          ],
          cta: 'Omów swój projekt',
          badge: 'Bez dużej płatności na start',
        },
      ],
    },
    includes: {
      eyebrow: 'Co Otrzymasz',
      title: 'Co będzie zawierać Twoja strona',
      description: 'Każdy projekt obejmuje wszystko, co potrzebne do stworzenia nowoczesnej i profesjonalnej strony internetowej.',
      items: [
        'Nowoczesny projekt strony głównej',
        'Responsywny układ na wszystkie urządzenia',
        'Sekcje usług lub produktów',
        'Formularz kontaktowy',
        'Szybkie ładowanie',
        'Struktura gotowa pod SEO',
        'Czysty i łatwy w utrzymaniu kod',
        'Formularz zapytań e-mail',
      ],
    },
    contact: {
      eyebrow: 'Rozpocznij projekt',
      title: 'Gotowy, by uruchomić nowoczesną stronę dla swojego biznesu?',
      description: 'Podaj kilka informacji o swojej firmie i celach projektu, a wrócę do Ciebie z kolejnymi krokami.',
      emailLabel: 'E-mail:',
      phoneLabel: 'Telefon:',
      responseTime: 'Zwykle odpowiadam w ciągu 24 godzin.',
    },
    form: {
      labels: {
        name: 'Imię',
        email: 'E-mail',
        business: 'Firma / marka',
        projectType: 'Czego potrzebujesz?',
        details: 'Szczegóły projektu',
      },
      placeholders: {
        name: 'Twoje imię',
        email: 'twoj@email.com',
        business: 'Nazwa firmy lub projektu',
        projectType: 'Wybierz typ projektu',
        details: 'Opisz, co chcesz zbudować, jaki masz termin i wszystkie ważne szczegóły.',
      },
      options: ['Strona firmowa', 'Landing page', 'Dedykowane oprogramowanie', 'Aplikacja mobilna'],
      submitIdle: 'Wyślij zapytanie projektowe',
      submitSending: 'Wysyłanie...',
      validation: {
        name: 'Podaj swoje imię.',
        emailRequired: 'Podaj adres e-mail.',
        emailInvalid: 'Podaj poprawny adres e-mail.',
        business: 'Podaj nazwę firmy lub marki.',
        projectType: 'Wybierz, czego potrzebujesz.',
        detailsRequired: 'Opisz swój projekt.',
        detailsShort: 'Dodaj proszę trochę więcej szczegółów o projekcie.',
        formInvalid: 'Popraw zaznaczone pola i spróbuj ponownie.',
        configMissing: 'Wysyłka e-maili nie jest jeszcze skonfigurowana. Dodaj klucze EmailJS do zmiennych środowiskowych Vite.',
        success: 'Twoje zapytanie zostało wysłane. Odezwę się do Ciebie wkrótce.',
        sendErrorPrefix: 'Błąd EmailJS: ',
      },
    },
    footer: {
      tagline: 'Strony internetowe, oprogramowanie i aplikacje mobilne dla nowoczesnych firm.',
      location: 'Niezależne studio developerskie z siedzibą w Polsce.',
      contact: 'Kontakt',
    },
  },
} as const;
const founderPhoto = '/danylo-photo.jpg';
const emailJsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID ?? '';
const emailJsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? '';
const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? '';

type ContactFormValues = {
  name: string;
  email: string;
  business: string;
  projectType: string;
  details: string;
};

type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;
type FormCopy = {
  labels: Record<keyof ContactFormValues, string>;
  placeholders: Record<keyof ContactFormValues, string>;
  options: readonly string[];
  submitIdle: string;
  submitSending: string;
  validation: {
    name: string;
    emailRequired: string;
    emailInvalid: string;
    business: string;
    projectType: string;
    detailsRequired: string;
    detailsShort: string;
    formInvalid: string;
    configMissing: string;
    success: string;
    sendErrorPrefix: string;
  };
};

function Shell({ children, id, className = '' }: { children: ReactNode; id?: string; className?: string }) {
  return (
    <section id={id} className={`relative z-10 mx-auto w-full max-w-7xl px-6 py-24 md:px-10 md:py-32 ${className}`}>
      {children}
    </section>
  );
}

function GlowButton({ children, showArrow = true }: { children: ReactNode; showArrow?: boolean }) {
  return (
    <motion.a
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      href="#contact"
      className="group inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-aurora via-cyan-400 to-pulse px-6 py-3 font-semibold text-slate-950 shadow-neon ring-1 ring-inset ring-white/20 transition-shadow duration-300 hover:shadow-[0_0_45px_rgba(120,247,255,0.45)]"
    >
      {children}
      {showArrow ? (
        <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
      ) : null}
    </motion.a>
  );
}

const previewFrameStyle: CSSProperties = {
  width: '1440px',
  height: '1024px',
  border: 0,
  transform: 'scale(0.38)',
  transformOrigin: 'top left',
  pointerEvents: 'none',
};

function WebsitePreview({ title, url, livePreviewLabel }: { title: string; url: string; livePreviewLabel: string }) {
  return (
    <div className="relative h-[380px] overflow-hidden bg-[#050816]">
      <div className="absolute inset-x-0 top-0 z-10 flex items-center gap-2 border-b border-white/10 bg-slate-950/80 px-4 py-3 backdrop-blur-xl">
        <span className="h-3 w-3 rounded-full bg-rose-400/80" />
        <span className="h-3 w-3 rounded-full bg-amber-300/80" />
        <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
        <div className="ml-2 truncate rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
          {url}
        </div>
      </div>
      <div className="absolute left-0 top-[57px] h-[1024px] w-[1440px] origin-top-left">
        <iframe
          title={`${title} live preview`}
          src={url}
          loading="lazy"
          className="bg-white"
          style={previewFrameStyle}
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,22,0)_35%,rgba(2,6,23,0.18)_62%,rgba(2,6,23,0.88)_100%)]" />
      <div className="absolute right-4 top-16 z-10 rounded-full border border-aurora/25 bg-slate-950/60 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-aurora/90 backdrop-blur-xl">
        {livePreviewLabel}
      </div>
    </div>
  );
}

function ContactForm({ copy }: { copy: FormCopy }) {
  const [formValues, setFormValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    business: '',
    projectType: '',
    details: '',
  });
  const [formErrors, setFormErrors] = useState<ContactFormErrors>({});
  const [submitState, setSubmitState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');

  const handleFormChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;

    setFormValues((current) => ({
      ...current,
      [name]: value,
    }));

    setFormErrors((current) => ({
      ...current,
      [name]: undefined,
    }));
  };

  const validateForm = (values: ContactFormValues): ContactFormErrors => {
    const errors: ContactFormErrors = {};

    if (!values.name.trim()) errors.name = copy.validation.name;
    if (!values.email.trim()) {
      errors.email = copy.validation.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      errors.email = copy.validation.emailInvalid;
    }
    if (!values.business.trim()) errors.business = copy.validation.business;
    if (!values.projectType) errors.projectType = copy.validation.projectType;
    if (!values.details.trim()) {
      errors.details = copy.validation.detailsRequired;
    } else if (values.details.trim().length < 20) {
      errors.details = copy.validation.detailsShort;
    }

    return errors;
  };

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const errors = validateForm(formValues);
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setSubmitState('error');
      setSubmitMessage(copy.validation.formInvalid);
      return;
    }

    if (!emailJsServiceId || !emailJsTemplateId || !emailJsPublicKey) {
      setSubmitState('error');
      setSubmitMessage(copy.validation.configMissing);
      return;
    }

    setSubmitState('sending');
    setSubmitMessage('');

    try {
      await emailjs.send(
        emailJsServiceId,
        emailJsTemplateId,
        {
          name: formValues.name,
          email: formValues.email,
          business: formValues.business,
          project_type: formValues.projectType,
          details: formValues.details,
          reply_to: formValues.email,
        },
        emailJsPublicKey,
      );

      setSubmitState('success');
      setSubmitMessage(copy.validation.success);
      setFormValues({
        name: '',
        email: '',
        business: '',
        projectType: '',
        details: '',
      });
      setFormErrors({});
    } catch (error) {
      const message =
        typeof error === 'object' && error !== null && 'text' in error
          ? String(error.text)
          : error instanceof Error
            ? error.message
            : 'Unknown EmailJS error.';

      console.error('EmailJS send failed:', error);
      setSubmitState('error');
      setSubmitMessage(`${copy.validation.sendErrorPrefix}${message}`);
    }
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      noValidate
      className="grid gap-4 rounded-[2rem] border border-white/10 bg-slate-950/35 p-6 backdrop-blur-2xl"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-slate-200">
          <span>{copy.labels.name}</span>
          <input
            type="text"
            name="name"
            value={formValues.name}
            onChange={handleFormChange}
            placeholder={copy.placeholders.name}
            className={`rounded-2xl border bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:bg-white/10 ${
              formErrors.name ? 'border-rose-400/60' : 'border-white/10 focus:border-aurora/40'
            }`}
          />
          {formErrors.name ? <span className="text-xs text-rose-300">{formErrors.name}</span> : null}
        </label>
        <label className="grid gap-2 text-sm text-slate-200">
          <span>{copy.labels.email}</span>
          <input
            type="email"
            name="email"
            value={formValues.email}
            onChange={handleFormChange}
            placeholder={copy.placeholders.email}
            className={`rounded-2xl border bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:bg-white/10 ${
              formErrors.email ? 'border-rose-400/60' : 'border-white/10 focus:border-aurora/40'
            }`}
          />
          {formErrors.email ? <span className="text-xs text-rose-300">{formErrors.email}</span> : null}
        </label>
      </div>
      <label className="grid gap-2 text-sm text-slate-200">
        <span>{copy.labels.business}</span>
        <input
          type="text"
          name="business"
          value={formValues.business}
          onChange={handleFormChange}
          placeholder={copy.placeholders.business}
          className={`rounded-2xl border bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:bg-white/10 ${
            formErrors.business ? 'border-rose-400/60' : 'border-white/10 focus:border-aurora/40'
          }`}
        />
        {formErrors.business ? <span className="text-xs text-rose-300">{formErrors.business}</span> : null}
      </label>
      <label className="grid gap-2 text-sm text-slate-200">
        <span>{copy.labels.projectType}</span>
        <select
          name="projectType"
          value={formValues.projectType}
          onChange={handleFormChange}
          className={`rounded-2xl border bg-white/5 px-4 py-3 text-white outline-none transition focus:bg-white/10 ${
            formErrors.projectType ? 'border-rose-400/60' : 'border-white/10 focus:border-aurora/40'
          }`}
        >
          <option value="" disabled className="bg-slate-950 text-slate-400">
            {copy.placeholders.projectType}
          </option>
          {copy.options.map((option) => (
            <option key={option} value={option} className="bg-slate-950 text-white">
              {option}
            </option>
          ))}
        </select>
        {formErrors.projectType ? <span className="text-xs text-rose-300">{formErrors.projectType}</span> : null}
      </label>
      <label className="grid gap-2 text-sm text-slate-200">
        <span>{copy.labels.details}</span>
        <textarea
          name="details"
          value={formValues.details}
          onChange={handleFormChange}
          rows={5}
          placeholder={copy.placeholders.details}
          className={`resize-none rounded-2xl border bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:bg-white/10 ${
            formErrors.details ? 'border-rose-400/60' : 'border-white/10 focus:border-aurora/40'
          }`}
        />
        {formErrors.details ? <span className="text-xs text-rose-300">{formErrors.details}</span> : null}
      </label>
      {submitMessage ? (
        <p className={`text-sm ${submitState === 'success' ? 'text-emerald-300' : 'text-rose-300'}`}>
          {submitMessage}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={submitState === 'sending'}
        className="inline-flex items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-aurora via-cyan-400 to-pulse px-6 py-3 font-semibold text-slate-950 shadow-neon ring-1 ring-inset ring-white/20 transition hover:shadow-[0_0_45px_rgba(120,247,255,0.45)]"
      >
        {submitState === 'sending' ? copy.submitSending : copy.submitIdle}
      </button>
    </form>
  );
}

function App() {
  const [locale, setLocale] = useState<Locale>('pl');
  const content = siteContent[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-night font-body text-white">
      <Suspense fallback={<div className="pointer-events-none fixed inset-0 z-0 bg-night" />}>
        <CosmicBackground />
      </Suspense>
      <div className="pointer-events-none fixed inset-0 z-[2] bg-[radial-gradient(circle_at_top,rgba(114,107,255,0.18),transparent_35%),linear-gradient(to_bottom,rgba(4,3,15,0.2),rgba(4,3,15,0.9))]" />
      <div className="pointer-events-none fixed inset-0 z-[2] bg-grid bg-[size:72px_72px] opacity-[0.06]" />

      <div className="relative z-[300] mx-auto w-full max-w-7xl px-4 pt-4 xl:fixed xl:left-1/2 xl:top-4 xl:z-[999] xl:-translate-x-1/2 xl:px-8 xl:pt-0">
        <header className="pointer-events-auto rounded-[1.5rem] border border-white/10 bg-black/60 px-4 py-3 shadow-[0_16px_45px_rgba(0,0,0,0.28)] backdrop-blur-md md:rounded-[2rem] md:px-5">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-6">
              <div className="flex items-center justify-between gap-4">
                <p className="font-display text-base font-bold tracking-[0.18em] text-white sm:text-lg">PRYTDAN STUDIO</p>
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] uppercase tracking-[0.24em] text-slate-400/80 lg:hidden">
                  <button type="button" onClick={() => setLocale('pl')} className={locale === 'pl' ? 'text-white' : 'text-slate-500'}>
                    PL
                  </button>
                  <span className="text-slate-500">|</span>
                  <button type="button" onClick={() => setLocale('en')} className={locale === 'en' ? 'text-white' : 'text-slate-500'}>
                    EN
                  </button>
                </div>
              </div>
              <nav className="flex flex-wrap items-center gap-x-4 gap-y-3 text-sm text-slate-300 sm:gap-x-5">
                <a href="#services" className="shrink-0 transition hover:text-white">{content.nav.services}</a>
                <a href="#process" className="shrink-0 transition hover:text-white">{content.nav.process}</a>
                <a href="#projects" className="shrink-0 transition hover:text-white">{content.nav.projects}</a>
                <a href="#pricing" className="shrink-0 transition hover:text-white">{content.nav.pricing}</a>
                <a
                  href="#contact"
                  className="inline-flex w-full shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-r from-aurora via-cyan-400 to-pulse px-4 py-2 text-xs font-semibold text-slate-950 shadow-neon ring-1 ring-inset ring-white/20 sm:w-auto xl:hidden"
                >
                  {content.nav.cta}
                </a>
              </nav>
            </div>
            <div className="hidden flex-col gap-3 xl:flex xl:flex-row xl:flex-wrap xl:items-center xl:justify-end">
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] uppercase tracking-[0.24em] text-slate-400/80">
                <button type="button" onClick={() => setLocale('pl')} className={locale === 'pl' ? 'text-white' : 'text-slate-500'}>
                  PL
                </button>
                <span className="text-slate-500">|</span>
                <button type="button" onClick={() => setLocale('en')} className={locale === 'en' ? 'text-white' : 'text-slate-500'}>
                  EN
                </button>
              </div>
              <GlowButton>{content.nav.cta}</GlowButton>
            </div>
          </div>
        </header>
      </div>

      <Shell className="min-h-screen pt-8 md:pt-12 xl:pt-32">

        <div className="relative grid items-center gap-14 pb-12 pt-8 xl:grid-cols-[1.08fr_0.92fr] xl:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="relative z-10"
          >
            <div className="mb-6 inline-flex max-w-full rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.18em] text-aurora/80 backdrop-blur-xl sm:tracking-[0.3em]">
              {content.hero.eyebrow}
            </div>
            <p className="mb-4 font-display text-base text-white/70 md:text-lg">{content.hero.intro}</p>
            <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.02] tracking-tight text-white sm:text-5xl md:text-6xl xl:text-7xl">
              {content.hero.title}
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-[1.9] text-slate-300 md:text-xl">{content.hero.description}</p>
            <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-start">
              <div>
                <GlowButton showArrow={false}>{content.hero.primaryCtaWithArrow}</GlowButton>
                <p className="mt-2 text-xs text-slate-400/80 md:text-sm">
                  {content.hero.primaryMicro}
                </p>
              </div>
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-medium text-slate-100 backdrop-blur-xl transition hover:border-aurora/40 hover:bg-white/10"
              >
                {content.hero.secondaryCta}
              </a>
            </div>
            <p className="mt-5 text-sm text-slate-400/85 md:text-base">
              {content.hero.credibility}
            </p>
            <p className="mt-5 text-sm text-slate-400 md:text-base">
              {content.hero.featuresLine}
            </p>
            <div className="mt-12 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {content.hero.capabilities.map((label) => (
                <div key={label} className="flex min-h-[78px] items-center rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                  <p className="text-base font-semibold leading-6 text-white/90">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div className="relative mx-auto w-full max-w-xl">
            <div className="absolute inset-10 rounded-full bg-[radial-gradient(circle,rgba(114,107,255,0.24),transparent_55%)] blur-3xl" />
            <div className="absolute left-10 top-12 h-28 w-28 animate-pulseGlow rounded-full bg-[radial-gradient(circle,rgba(120,247,255,0.18),transparent_65%)] blur-2xl" />
            <motion.div
              animate={{ y: [0, -14, 0], rotate: [0, 0.8, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="relative overflow-hidden rounded-[2.2rem] border border-white/10 bg-white/9 p-3 shadow-[0_24px_70px_rgba(5,4,16,0.4)] backdrop-blur-2xl"
            >
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(120,247,255,0.1),rgba(251,76,255,0.07),transparent_60%)]" />
              <div className="relative overflow-hidden rounded-[1.7rem]">
                <img
                  src={founderPhoto}
                  alt="Portrait representing Prytdan Studio founder"
                  className="h-[520px] w-full object-cover object-center sm:h-[620px] xl:h-[560px]"
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(120,247,255,0.18),transparent_30%),linear-gradient(180deg,rgba(6,5,16,0) 22%,rgba(6,5,16,0.18) 58%,rgba(6,5,16,0.82) 100%)]" />
                <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#050410]/70 to-transparent" />
              </div>
              <div className="absolute left-5 top-5 max-w-[70%] rounded-full border border-white/10 bg-slate-950/55 px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-aurora/80 backdrop-blur-2xl sm:left-6 sm:top-6 sm:px-4 sm:text-xs sm:tracking-[0.3em]">
                Prytdan Studio
              </div>
              <div className="absolute right-5 top-5 max-w-[45%] rounded-full border border-white/10 bg-white/10 px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-2xl sm:right-6 sm:top-6 sm:px-4 sm:text-xs sm:tracking-[0.3em]">
                {content.hero.portrait.role}
              </div>
              <div className="absolute inset-x-5 bottom-5 rounded-[1.6rem] border border-white/10 bg-slate-950/54 p-4 backdrop-blur-2xl sm:inset-x-6 sm:bottom-6 sm:p-5">
                <div className="mb-4 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-aurora/75 sm:text-sm sm:tracking-[0.3em]">{content.hero.portrait.studio}</p>
                    <p className="mt-2 text-2xl font-semibold leading-snug text-white sm:text-3xl xl:text-2xl">{content.hero.portrait.categories}</p>
                  </div>
                  <div className="w-fit rounded-full border border-aurora/30 bg-aurora/10 px-3 py-1 text-sm leading-5 text-aurora">{content.hero.portrait.status}</div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {content.hero.portrait.cards.map((item) => (
                    <div key={item} className="flex min-h-[70px] items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-3 py-4 text-center text-sm leading-5 text-slate-200 sm:text-base">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 16, 0], x: [0, -10, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-10 top-24 hidden max-w-[17rem] rounded-[1.6rem] border border-white/8 bg-white/[0.06] p-3.5 shadow-[0_14px_36px_rgba(8,11,28,0.22)] backdrop-blur-xl xl:block"
            >
              <p className="text-[11px] uppercase tracking-[0.16em] text-cyan-300/60">{content.hero.portrait.floatingRightEyebrow}</p>
              <p className="mt-2 text-base font-semibold text-white/90">{content.hero.portrait.floatingRightTitle}</p>
              <p className="mt-1 text-sm text-slate-400">{content.hero.portrait.floatingRightCopy}</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, -10, 0], x: [0, 6, 0] }}
              transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-10 top-64 hidden max-w-[17rem] rounded-[1.6rem] border border-white/8 bg-white/[0.06] p-3.5 shadow-[0_14px_36px_rgba(8,11,28,0.22)] backdrop-blur-xl xl:block"
            >
              <p className="text-[11px] uppercase tracking-[0.16em] text-cyan-300/60">{content.hero.portrait.floatingLeftEyebrow}</p>
              <p className="mt-2 text-base font-semibold text-white/90">{content.hero.portrait.floatingLeftTitle}</p>
              <p className="mt-1 text-sm text-slate-400">{content.hero.portrait.floatingLeftCopy}</p>
            </motion.div>
          </motion.div>
        </div>
      </Shell>

      <Shell>
        <div id="services" className="scroll-mt-20">
          <SectionHeading
            eyebrow={content.services.section.eyebrow}
            title={content.services.section.title}
            description={content.services.section.description}
          />
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {content.services.items.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: index * 0.1 }}
              whileHover={{ y: -10, rotateX: -5, rotateY: 4 }}
              className="group relative mt-6 overflow-visible"
            >
              {service.popular ? (
                <div className="subscription-option-float absolute -top-4 right-6 z-20 inline-flex rounded-full border border-aurora/25 bg-slate-950 px-3 py-1 text-xs uppercase tracking-[0.24em] text-aurora shadow-[0_10px_30px_rgba(0,0,0,0.28)]">
                  {content.services.popularLabel}
                </div>
              ) : null}
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(120,247,255,0.12),transparent_45%,rgba(251,76,255,0.08))] opacity-0 transition duration-300 group-hover:opacity-100" />
                <div className="relative">
                  <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.3em] text-aurora/80">
                    {service.accent}
                  </div>
                  <h3 className="text-2xl font-semibold text-white">{service.title}</h3>
                  <p className="mt-4 leading-7 text-slate-300">{service.copy}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Shell>

      <Shell>
        <SectionHeading
          eyebrow={content.audience.eyebrow}
          title={content.audience.title}
          description={content.audience.description}
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {content.audience.items.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              className="rounded-[1.7rem] border border-white/10 bg-white/5 px-5 py-5 text-center text-sm font-medium text-slate-200 backdrop-blur-2xl transition duration-300 hover:border-aurora/25 hover:bg-white/[0.08] md:text-base"
            >
              {item}
            </motion.div>
          ))}
        </div>
      </Shell>

      <Shell>
        <div id="process" className="scroll-mt-20">
          <SectionHeading
            eyebrow={content.process.section.eyebrow}
            title={content.process.section.title}
            description={content.process.section.description}
          />
        </div>
        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-aurora/30 to-transparent lg:block" />
          <div className="grid gap-6 lg:grid-cols-4">
            {content.process.items.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative rounded-[2rem] border border-white/10 bg-white/5 p-6 text-center backdrop-blur-2xl"
              >
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-aurora/30 bg-aurora/10 text-lg font-semibold text-aurora shadow-neon">
                  {item.step}
                </div>
                <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 leading-7 text-slate-300">{item.copy}</p>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mx-auto mt-8 max-w-3xl rounded-[1.75rem] border border-aurora/20 bg-aurora/10 px-6 py-4 text-center text-sm font-semibold leading-6 text-aurora backdrop-blur-2xl"
          >
            {content.process.items.find((item) => 'trust' in item)?.trust}
          </motion.div>
        </div>
      </Shell>

      <Shell>
        <div id="projects" className="scroll-mt-20">
          <SectionHeading
            eyebrow={content.projects.section.eyebrow}
            title={content.projects.section.title}
            description={content.projects.section.description}
          />
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-base leading-7 text-slate-300 md:text-lg">
          {content.projects.section.subcopy}
        </p>
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {content.projects.items.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-panel backdrop-blur-xl"
            >
              <div className="transition duration-700 group-hover:scale-[1.02]">
                <WebsitePreview title={project.title} url={project.demoUrl} livePreviewLabel={content.projects.livePreview} />
              </div>
              <div className="relative z-20 border-t border-white/10 bg-slate-950/85 p-6 backdrop-blur-xl md:p-7">
                <p className="text-xs uppercase tracking-[0.24em] text-aurora/80 sm:text-sm">{project.label}</p>
                <h3 className="mt-3 text-2xl font-semibold text-white md:text-3xl">{project.title}</h3>
                <p className="mt-4 max-w-xl text-sm leading-7 text-slate-200 md:text-base">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-slate-100 backdrop-blur-xl"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-aurora/30 bg-aurora/10 px-5 py-2.5 text-sm font-semibold text-aurora transition hover:bg-aurora/20 hover:text-white"
                  >
                    {content.projects.demoCta}
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Shell>

      <Shell>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            eyebrow={content.benefits.section.eyebrow}
            title={content.benefits.section.title}
            description={content.benefits.section.description}
          />
          <div className="grid gap-4">
            {content.benefits.items.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="flex items-start gap-4 rounded-[1.75rem] border border-white/10 bg-white/5 p-5 backdrop-blur-2xl"
              >
                <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-aurora to-plasma text-sm font-semibold text-slate-950">
                  +
                </div>
                <div>
                  <p className="text-lg font-semibold text-white">{benefit.title}</p>
                  <p className="mt-2 text-base leading-7 text-slate-200">{benefit.copy}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Shell>

      <Shell className="pt-0">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="rounded-[2.2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl md:p-10"
        >
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.35em] text-aurora/80">{content.trust.eyebrow}</p>
            <h2 className="mt-4 font-display text-3xl font-semibold text-white md:text-5xl">{content.trust.title}</h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {content.trust.items.map((item) => (
              <div key={item} className="rounded-[1.6rem] border border-white/10 bg-white/5 px-5 py-4 text-slate-200">
                <span className="text-aurora">✓</span> {item}
              </div>
            ))}
          </div>
        </motion.div>
      </Shell>

      <Shell className="pt-0">
        <div id="pricing" className="scroll-mt-20">
          <SectionHeading
            eyebrow={content.pricing.section.eyebrow}
            title={content.pricing.section.title}
            description={content.pricing.section.description}
          />
        </div>
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {content.pricing.plans.map((plan, index) => (
            <motion.article
              key={plan.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className="relative mt-6 h-full overflow-visible"
            >
              <div className="relative h-full">
                {'label' in plan ? (
                  <div className="subscription-option-float absolute -top-4 left-6 z-20 inline-flex w-fit rounded-full border border-aurora/25 bg-slate-950 px-3 py-1 text-xs uppercase tracking-[0.3em] text-aurora shadow-[0_10px_30px_rgba(0,0,0,0.28)]">
                    {plan.label}
                  </div>
                ) : null}
                <div
                  className="relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-aurora/35 bg-white/5 p-6 shadow-[0_0_40px_rgba(120,247,255,0.16)] backdrop-blur-2xl"
                >
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(120,247,255,0.1),transparent_45%,rgba(251,76,255,0.08))]" />
                <div className="relative flex flex-1 flex-col">
                <h3 className="text-2xl font-semibold text-white">{plan.title}</h3>
                <p className="mt-4 text-3xl font-semibold text-white">{plan.price}</p>
                <p className="mt-4 leading-7 text-slate-300">{plan.description}</p>
                <div className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3 text-slate-200">
                      <span className="mt-0.5 text-aurora">&bull;</span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                {'badge' in plan ? (
                  <div className="mt-5 inline-flex w-fit rounded-full border border-aurora/25 bg-aurora/10 px-3 py-1 text-xs font-medium text-aurora">
                    {plan.badge}
                  </div>
                ) : null}
                <div className="mt-auto pt-8">
                  <a
                    href="#contact"
                    className="inline-flex w-full items-center justify-center rounded-full border border-aurora/30 bg-aurora/10 px-5 py-2.5 text-sm font-semibold text-aurora transition hover:bg-aurora/20 hover:text-white"
                  >
                    {plan.cta}
                  </a>
                </div>
              </div>
              </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65 }}
          className="mx-auto mt-10 max-w-3xl rounded-[2rem] border border-white/10 bg-white/5 p-6 text-center backdrop-blur-2xl"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-aurora/80">{content.trust.calloutEyebrow}</p>
          <p className="mt-4 text-base leading-8 text-slate-300 md:text-lg">
            {content.trust.calloutCopy}
          </p>
        </motion.div>
      </Shell>

      <Shell className="pt-0">
        <SectionHeading
          eyebrow={content.includes.eyebrow}
          title={content.includes.title}
          description={content.includes.description}
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {content.includes.items.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
              className="rounded-[1.7rem] border border-white/10 bg-white/5 px-5 py-5 text-sm font-medium text-slate-200 backdrop-blur-2xl md:text-base"
            >
              {item}
            </motion.div>
          ))}
        </div>
      </Shell>

      <Shell id="contact" className="pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/10 p-10 shadow-panel backdrop-blur-2xl md:p-14"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(120,247,255,0.22),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(251,76,255,0.18),transparent_35%)]" />
          <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.35em] text-aurora/80">{content.contact.eyebrow}</p>
              <h2 className="mt-4 font-display text-4xl font-semibold text-white md:text-6xl">{content.contact.title}</h2>
              <p className="mt-5 text-lg leading-8 text-slate-300">{content.contact.description}</p>
              <div className="mt-8 space-y-4 text-sm text-slate-300">
                <p className="flex flex-wrap items-center gap-3">
                  <span className="text-slate-400">{content.contact.emailLabel}</span>
                  <a
                    href={emailHref}
                    className="inline-flex items-center rounded-full border border-aurora/30 bg-aurora/10 px-4 py-2 font-medium text-aurora underline decoration-aurora/60 underline-offset-4 transition hover:border-aurora/50 hover:bg-aurora/20 hover:text-white"
                  >
                    {email}
                  </a>
                </p>
                <p className="flex flex-wrap items-center gap-3">
                  <span className="text-slate-400">{content.contact.phoneLabel}</span>
                  <a
                    href={phoneHref}
                    className="inline-flex items-center rounded-full border border-aurora/30 bg-aurora/10 px-4 py-2 font-medium text-aurora underline decoration-aurora/60 underline-offset-4 transition hover:border-aurora/50 hover:bg-aurora/20 hover:text-white"
                  >
                    {phoneDisplay}
                  </a>
                </p>
                <p className="text-slate-400">{content.contact.responseTime}</p>
              </div>
            </div>

            <ContactForm copy={content.form} />
          </div>
        </motion.div>
      </Shell>

      <footer className="relative z-10 border-t border-white/10 px-6 py-8 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-slate-400">
          <div>
            <p className="font-display text-base font-semibold tracking-[0.2em] text-white">Prytdan Studio</p>
            <p className="mt-2">{content.footer.tagline}</p>
            <p className="mt-2">{content.footer.location}</p>
            <p className="mt-2">{content.footer.contact}: prytdanstudio@gmail.com</p>
            <p className="mt-2">&copy; 2026 Prytdan Studio</p>
          </div>
        </div>
      </footer>
      <a
        href="#contact"
        className="fixed inset-x-4 bottom-4 z-[999] inline-flex items-center justify-center rounded-full bg-gradient-to-r from-aurora via-cyan-400 to-pulse px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_14px_38px_rgba(0,0,0,0.38)] ring-1 ring-inset ring-white/20 xl:hidden"
      >
        {content.nav.cta}
      </a>
    </div>
  );
}

export default App;
