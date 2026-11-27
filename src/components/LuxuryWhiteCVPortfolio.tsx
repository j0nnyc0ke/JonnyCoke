import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import { CREATOR_PROFILE } from '../data/portfolioData';

interface LuxuryWhiteCVPortfolioProps {
  onRegisterClick: () => void;
  reducedMotion?: boolean;
}

interface FeaturedCaseStudy {
  id: string;
  discipline: string;
  filterGroup: 'product_ar' | 'global_civic' | 'editorial_brand';
  title: string;
  organisation: string;
  timeframe: string;
  role: string;
  summary: string;
  imageUrl: string;
  videoUrl?: string;
  pdfUrl?: string;
  externalUrl?: string;
  metrics: { value: string; label: string }[];
  tagsLine: string;
  highlights: string[];
}

interface ExperienceRole {
  id: string;
  title: string;
  organisation: string;
  period: string;
  location: string;
  group: 'leadership' | 'global_civic' | 'editorial_brand';
  bullets: string[];
}

const FEATURED_CASE_STUDIES: FeaturedCaseStudy[] = [
  {
    id: 'heart-neuro',
    discipline: 'Digital Product & AI UX',
    filterGroup: 'product_ar',
    title: 'Heart Neuro — AI Neurodivergent Dating Platform',
    organisation: 'Heart Neuro (heartneuro.love)',
    timeframe: 'Jun 2026 – Present',
    role: 'Sole Creator, Lead Product Designer & Developer',
    summary:
      'Designing and engineering an AI-powered dating platform pairing neurodivergent singles (Autistic, ADHD, AuDHD, Dyspraxic, HSP) across 8 deep compatibility vectors including sensory thresholds, communication style, lifestyle pacing, and core values.',
    imageUrl: './assets/heartneuro/og-image.jpg',
    externalUrl: 'https://heartneuro.love',
    metrics: [
      { value: '8-Vector', label: 'Sensory Algorithm' },
      { value: 'WCAG AAA', label: 'Sensory UX' },
      { value: '60-Min', label: 'Pre-Agreed Timers' },
    ],
    tagsLine: 'UI/UX Architecture · Sensory Compatibility Matching · Zero Tracking Bloat',
    highlights: [
      'Engineered 8-vector sensory compatibility matching across decibel, light, touch, and crowd thresholds.',
      'Built low-anxiety social boundaries including code-enforced 60-minute date timers and parallel-play activity formats.',
      'Designed calm, predictable visual hierarchy eliminating dopamine swipe-burnout and masking fatigue.',
    ],
  },
  {
    id: 'dietetics-ar',
    discipline: 'Augmented Reality & Print',
    filterGroup: 'product_ar',
    title: 'Pioneering AR Membership Publication',
    organisation: 'Century One Publishing · British Dietetic Association',
    timeframe: '2018 – 2019',
    role: 'Lead Editorial Designer & AR Pioneer',
    summary:
      'Spearheaded the design and technical rollout of the UK membership and trade union publishing sector’s first-ever Augmented Reality enabled magazine. Scanning physical covers launched live 3D motion graphics, video interviews, and digital overlays.',
    imageUrl: './portfolio/dt_magazine_cover.png',
    externalUrl: 'https://youtube.com/shorts/FWwvsqd4Gcg?si=779uiQqzg0WxBYoi',
    metrics: [
      { value: '1st in Sector', label: 'AR Print Milestone' },
      { value: '2x Finalist', label: 'PPA Awards' },
      { value: '15,000+', label: 'Audience Scaled' },
    ],
    tagsLine: 'Augmented Reality · InDesign · Photoshop · After Effects',
    highlights: [
      'First Augmented Reality enabled print publication in the UK membership & trade union sector.',
      'Integrated scannable optical markers seamlessly into high-craft editorial typography and layouts.',
      'Recognised alongside Century One’s PPA Award Finalist portfolio (2016 & 2017).',
    ],
  },
  {
    id: 'commonwealth-secretariat',
    discipline: 'Global Diplomatic Campaigns',
    filterGroup: 'global_civic',
    title: 'Commonwealth Secretariat Global Campaigns',
    organisation: 'Commonwealth Secretariat · Marlborough House, London',
    timeframe: 'Jul 2023 – Mar 2024',
    role: 'Digital Content Designer',
    summary:
      'Crafted visual communications for landmark international summits attended by members of the Royal Family and Commonwealth High Commissioners across 56 member nations, including "Commonwealth Says No MORE" and the Blue Charter newsletters.',
    imageUrl: './assets/cv/cv_img_8.jpg',
    externalUrl: 'https://thecommonwealth.org/our-work/commonwealth-says-no-more',
    metrics: [
      { value: '45%', label: 'Email Open Rate' },
      { value: '56 Nations', label: 'Global Reach' },
      { value: 'Royal Events', label: 'Dignitary Summits' },
    ],
    tagsLine: 'HTML Email UX · After Effects Video · Accessible Digital Design',
    highlights: [
      'Delivered responsive HTML email campaigns consistently achieving 45% verified open rates.',
      'Coordinated visual assets for international summits attended by Royal Family members and High Commissioners.',
      'Produced captioned accessible video and editorial collateral for the Commonwealth Says No MORE campaign.',
    ],
  },
  {
    id: 'tfl-on-route',
    discipline: 'Accessible Public Publishing',
    filterGroup: 'global_civic',
    title: "TfL 'On Route' Issue 25 & Metro Commuter Media",
    organisation: 'Transport for London (TfL)',
    timeframe: 'Jan 2022 – Mar 2022',
    role: 'Lead Graphic Designer (Freelance)',
    summary:
      "Served as Lead Designer for Issue 25 of On Route—TfL's official Taxi & Private Hire publication—engineering a fully WCAG-compliant accessible PDF edition alongside high-visibility Metro newspaper travel spreads reaching over 1M daily commuters.",
    imageUrl: './portfolio/pages/page_04.png',
    externalUrl: 'https://content.tfl.gov.uk/on-route-issue-25.pdf',
    metrics: [
      { value: 'WCAG 2.1', label: 'Accessibility Spec' },
      { value: '1M+ Readers', label: 'Metro Circulation' },
      { value: 'Issue 25', label: '32-Page Publication' },
    ],
    tagsLine: 'InDesign Accessible PDF · Acrobat Pro Accessibility · Johnston Identity',
    highlights: [
      'Engineered full screen-reader tag trees, semantic reading order, and WCAG contrast across all 32 pages.',
      'Designed full-page Metro commuter newspaper spreads distributed across Greater London.',
      'Collaborated directly with TfL editorial leads and public sector accessibility auditors.',
    ],
  },
  {
    id: 'geoscientist-ppa',
    discipline: 'Scientific Editorial & PPA Nominee',
    filterGroup: 'editorial_brand',
    title: 'Geoscientist Fellowship Magazine (28+ Issues)',
    organisation: 'Geological Society of London',
    timeframe: 'May 2015 – Dec 2017',
    role: 'Editorial Art Director & Production Lead',
    summary:
      'Sole monthly art direction, scientific infographic systems, and colorblind-safe cartography for the Geological Society of London—culminating in a prestigious PPA Awards Cover of the Year nomination in 2017.',
    imageUrl: './assets/aistudio/IMG_5996_7f12e8e4.jpeg',
    externalUrl: 'https://geoscientist.online/wp-content/uploads/2025/05/Geoscientist-2017_27_04-May.pdf',
    metrics: [
      { value: 'PPA Finalist', label: 'Cover of the Year 2017' },
      { value: '28+ Issues', label: 'Consecutive Art Direction' },
      { value: '300 DPI', label: 'Scientific Pre-Press' },
    ],
    tagsLine: 'Editorial Systems · Scientific Cartography · PPA Cover Nominee',
    highlights: [
      'Shortlisted for PPA Cover of the Year (Business, 2017) for "Blowing Hot & Cold" (Vol 27 No 4).',
      'Translated complex seismic, climate, and stratigraphic data into high-legibility infographics.',
      'Produced 29 consecutive accessible digital PDF issues archived by the Geological Society.',
    ],
  },
  {
    id: 'dewalt-dragonfly',
    discipline: 'Global Licensing & 3D Motion',
    filterGroup: 'editorial_brand',
    title: 'DeWalt & Stanley Workwear Launch & POS',
    organisation: 'Dragonfly Venture / WIP · St Albans',
    timeframe: 'Aug 2022 – Oct 2022',
    role: 'Digital Content Executive',
    summary:
      'Multi-channel retail launch assets for globally licensed power-tool apparel brands DeWalt and Stanley Workwear—spanning 3D commercial launch animations, retail point-of-sale displays, and precision packaging die-lines.',
    imageUrl: './assets/aistudio/image_6d5c3406.jpeg',
    videoUrl: './assets/aistudio/DeWalt_Dragonfly_95f16727.mp4',
    metrics: [
      { value: 'Tier-1 Global', label: 'Licensed Brands' },
      { value: '1080p 3D', label: 'Motion Launch' },
      { value: 'UK & EU', label: 'Retail POS Rollout' },
    ],
    tagsLine: '3D Motion Direction · Retail Point-of-Sale · Vector Packaging',
    highlights: [
      'Directed 1080p 3D commercial product animation highlighting steel-toe engineering and leather treatments.',
      'Delivered Howdens trade merchant retail POS display headers and packaging die-lines.',
      'Pre-flighted artwork and converted complex industrial photography into clean vector assets.',
    ],
  },
];

const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'role-heart-neuro',
    title: 'Lead Digital Product Designer & Developer',
    organisation: 'Heart Neuro (heartneuro.love)',
    period: 'Jun 2026 – Present',
    location: 'London & Remote',
    group: 'leadership',
    bullets: [
      'Leading end-to-end design and architecture of Heart Neuro, a dedicated neurodivergent dating platform facilitating unmasked long-term connections.',
      'Architected 8-vector compatibility matching across sensory tolerances, neuro-type (Autistic, ADHD, AuDHD, Dyspraxic, HSP), communication styles, and core values.',
      'Engineered low-anxiety dating safeguards including 60-minute pre-agreed date timers, parallel-play meetup formats, and low-sensory venue guides.',
      'Crafted WCAG 2.1 AA/AAA sensory-friendly UI/UX with calm contrast ratios and predictable typographic hierarchy.',
    ],
  },
  {
    id: 'role-freelance-senior',
    title: 'Freelance Senior Designer & Creative Consultant',
    organisation: 'Commercial Clients & Charities',
    period: 'Mar 2024 – May 2026',
    location: 'London & Remote',
    group: 'leadership',
    bullets: [
      'Delivered end-to-end brand identity systems, multi-channel digital campaigns, and motion collateral across commercial and non-profit sectors.',
      'Increased client campaign engagement by up to 45% and grew social audiences by up to 32% through consistent motion storytelling.',
      'Engineered WCAG 2.1 AA compliant websites, accessible publications, and senior creative direction.',
    ],
  },
  {
    id: 'role-commonwealth',
    title: 'Digital Content Assistant',
    organisation: 'Commonwealth Secretariat',
    period: 'Jul 2023 – Mar 2024',
    location: 'Marlborough House, London',
    group: 'global_civic',
    bullets: [
      'Coordinated digital visual communications for summits attended by members of the Royal Family and Commonwealth High Commissioners.',
      'Collaborated on the global "Commonwealth Says No MORE" human rights campaign and authored the Blue Charter newsletters.',
      'Achieved 45% open rates on responsive HTML email campaigns while mentoring junior team members in vector artworking and accessibility.',
    ],
  },
  {
    id: 'role-dragonfly',
    title: 'Digital Content Executive',
    organisation: 'Dragonfly Venture / WIP (DeWalt & Stanley Workwear)',
    period: 'Aug 2022 – Oct 2022',
    location: 'St Albans, Hertfordshire',
    group: 'editorial_brand',
    bullets: [
      'Managed digital marketing creative for globally licensed DeWalt and Stanley workwear ranges.',
      'Produced Point-of-Sale displays, animated promotional videos, HTML emails, and pre-flighted retail packaging labels.',
    ],
  },
  {
    id: 'role-tfl',
    title: 'Lead Graphic Designer (Freelance)',
    organisation: 'Transport for London (TfL)',
    period: 'Jan 2022 – Mar 2022',
    location: 'London',
    group: 'global_civic',
    bullets: [
      'Lead Designer for Issue 25 of On Route magazine, collaborating with accessibility auditors to deliver a fully WCAG-compliant PDF edition.',
      'Designed TfL’s high-visibility travel pages for Metro commuter newspaper viewed by 1M+ daily Londoners.',
    ],
  },
  {
    id: 'role-daltec',
    title: 'Freelance Graphic Designer',
    organisation: 'Daltec Ltd',
    period: 'Apr 2022 – May 2022',
    location: 'Watford, Hertfordshire',
    group: 'editorial_brand',
    bullets: [
      'Designed responsive HTML email campaigns, ECE-compliant automotive product labels, and motion graphics for commercial vehicle lighting.',
    ],
  },
  {
    id: 'role-brent',
    title: 'Communications Graphic Designer (Freelance)',
    organisation: 'Brent Council',
    period: 'Jan 2020 – Mar 2020',
    location: 'London Borough of Brent',
    group: 'global_civic',
    bullets: [
      'Designed civic communications including Mayor of Brent ceremonial collateral, Library Services leaflets, and "Shisha: The Facts" public health campaigns.',
      'Created spreads for Your Brent Magazine, large-format exhibition banners, and borough-wide infographics.',
    ],
  },
  {
    id: 'role-motorsport',
    title: 'Marketing Graphic Designer',
    organisation: 'Motorsport Network',
    period: 'May 2019 – Nov 2019',
    location: 'Richmond upon Thames, London',
    group: 'editorial_brand',
    bullets: [
      'Produced digital advertising, motion graphics, and print subscription creative across Autosport, F1, and Motorsport.com.',
      'Executed continuous A/B testing on digital MPUs and campaign landing assets to elevate click-through rates and paid conversions.',
    ],
  },
  {
    id: 'role-century-one',
    title: 'Production / Editorial Graphic Designer',
    organisation: 'Century One Publishing',
    period: 'May 2015 – May 2019',
    location: 'St Albans, Hertfordshire',
    group: 'leadership',
    bullets: [
      'Pioneered the UK sector’s first-ever Augmented Reality (AR) enabled membership magazine in 2018/19.',
      'Finalist at the PPA Awards for Cover of the Year (Business, 2017) and Membership Magazine of the Year (2016).',
      'Art-directed Geoscientist magazine for the Geological Society of London (2015–2017) and scaled social followings to 15,000+ followers.',
    ],
  },
  {
    id: 'role-jetline',
    title: 'Web / Graphic Designer',
    organisation: 'JT Holiday Group',
    period: 'Nov 2014 – May 2015',
    location: 'London',
    group: 'editorial_brand',
    bullets: [
      'Redesigned corporate travel websites, responsive HTML email campaigns, national press adverts, and luxury ocean cruise brochures.',
    ],
  },
];

const HEART_NEURO_VECTORS = [
  {
    title: 'Sensory Needs',
    desc: 'Sound, light, touch & crowd thresholds',
    detail: 'Matches partners around explicit acoustic, lighting, and social density comfort zones before a first date ever happens.',
  },
  {
    title: 'Neuro-Type',
    desc: 'Autism, ADHD, AuDHD, Dyspraxia, HSP',
    detail: 'Celebrates authentic neurodivergent communication pacing without expecting neurotypical small talk or forced eye contact.',
  },
  {
    title: 'Lifestyle Choices',
    desc: 'Sensory routines & low-stress dating',
    detail: 'Respects daily energy spoons, recovery windows, and low-friction scheduling habits.',
  },
  {
    title: 'Entertainment',
    desc: 'Special interests, hyperfixations & arts',
    detail: 'Connects members through genuine deep passions and shared creative or analytical obsessions.',
  },
  {
    title: 'Music Tastes',
    desc: 'Auditory comforts & acoustic pacing',
    detail: 'Surfaces shared sonic landscapes—from quiet ambient sanctuaries to trusted live gigs.',
  },
  {
    title: 'Dietary Needs',
    desc: 'Sensory food textures & comfort foods',
    detail: 'Removes awkward dining anxiety by aligning texture preferences, safe foods, and non-food parallel dates.',
  },
  {
    title: 'Cultural Roots',
    desc: 'Shared traditions & background',
    detail: 'Honours intersectional cultural identity alongside neurodivergent lived experience.',
  },
  {
    title: 'Core Values',
    desc: 'Zero masking & mutual emotional safety',
    detail: 'Code-enforced 60-minute date boundaries and transparent check-ins protect emotional stamina.',
  },
];

const KEY_ACHIEVEMENTS = [
  'Leading product design & development of Heart Neuro (heartneuro.love) — an AI-powered neurodivergent dating app matching singles on sensory needs, neuro-type, lifestyle, and values.',
  'Pioneered the sector’s first-ever Augmented Reality (AR) enabled membership & trade union publication in 2018/19 (Century One Publishing).',
  'Recognized as a Finalist at the prestigious PPA Awards for Cover of the Year (Business, 2017) and Membership Magazine of the Year (2016).',
  'Coordinated and designed digital assets for high-profile events attended by members of the Royal Family and Commonwealth High Commissioners.',
  'Delivered email marketing campaigns consistently achieving 45% open rates through rigorous UX visual design and responsive HTML.',
  'Increased client campaign engagement by up to 45% and scaled digital social audiences to 15,000+ active followers.',
  "Spearheaded public sector WCAG accessibility compliance for Transport for London's On Route magazine (Issue 25) and Metro commuter travel feature.",
];

const RevealBlock: React.FC<{
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  reducedMotion?: boolean;
}> = ({ children, className = '', delayMs = 0, reducedMotion = false }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      entries => {
        if (entries.some(e => e.isIntersecting)) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: reducedMotion ? '0ms' : `${delayMs}ms`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`cv-reveal-item transition-[opacity,transform] duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } ${className}`}
    >
      {children}
    </div>
  );
};

export const LuxuryWhiteCVPortfolio: React.FC<LuxuryWhiteCVPortfolioProps> = ({
  onRegisterClick,
  reducedMotion = false,
}) => {
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [qrTilt, setQrTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const [activeWorkFilter, setActiveWorkFilter] = useState<
    'all' | 'product_ar' | 'global_civic' | 'editorial_brand'
  >('all');
  const [activeRoleFilter, setActiveRoleFilter] = useState<
    'all' | 'leadership' | 'global_civic' | 'editorial_brand'
  >('all');
  const [selectedVectorIdx, setSelectedVectorIdx] = useState<number>(0);
  const [expandedRoles, setExpandedRoles] = useState<Record<string, boolean>>({
    'role-heart-neuro': true,
    'role-commonwealth': true,
  });
  const [activeCaseStudy, setActiveCaseStudy] = useState<FeaturedCaseStudy | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    QRCode.toDataURL('https://jonnycoke.com/', {
      errorCorrectionLevel: 'H',
      margin: 1,
      width: 360,
      color: {
        dark: '#0f172a',
        light: '#ffffff',
      },
    })
      .then(url => setQrCodeUrl(url))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopy = (field: 'email' | 'phone', val: string) => {
    try {
      navigator.clipboard.writeText(val);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {}
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const filteredStudies =
    activeWorkFilter === 'all'
      ? FEATURED_CASE_STUDIES
      : FEATURED_CASE_STUDIES.filter(s => s.filterGroup === activeWorkFilter);

  const filteredRoles =
    activeRoleFilter === 'all'
      ? EXPERIENCE_ROLES
      : EXPERIENCE_ROLES.filter(r => r.group === activeRoleFilter);

  return (
    <div
      onClickCapture={() => onRegisterClick()}
      className="min-h-screen bg-white text-[#0f172a] font-sans-clean antialiased selection:bg-[#0284c7]/15 selection:text-[#0f172a] relative"
    >
      {/* Subtle Top Scroll Progress Hairline */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-slate-100 pointer-events-none">
        <div
          className="h-full origin-left bg-gradient-to-r from-[#0284c7] via-[#0f172a] to-[#be123c] transition-transform duration-100"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* CLEAN 3-ZONE LUXURY TOP BAR */}
      <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-xl border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })}
            className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-[#0f172a] whitespace-nowrap shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
          >
            Jonathan Coke
          </button>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => scrollToSection('cv-selected-works')}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#0f172a] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#0284c7] hover:after:w-full after:transition-all after:duration-200 cursor-pointer"
            >
              Selected Work
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('cv-heart-neuro')}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#0f172a] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#be123c] hover:after:w-full after:transition-all after:duration-200 cursor-pointer"
            >
              Heart Neuro
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('cv-experience')}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#0f172a] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#0284c7] hover:after:w-full after:transition-all after:duration-200 cursor-pointer"
            >
              Experience
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('cv-capabilities')}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#0f172a] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#0284c7] hover:after:w-full after:transition-all after:duration-200 cursor-pointer"
            >
              Capabilities
            </button>
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="shrink-0">
            <a
              href="./assets/aistudio/JONNY_COKE_-_CV_ec387706.pdf"
              download="JONNY_COKE_CV.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0f172a] hover:bg-[#0284c7] text-white text-xs font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* SECTION 1: EDITORIAL HERO SPLIT MIRRORING CV PAGE 1 */}
        <section className="pt-14 sm:pt-20 pb-14 sm:pb-20 border-b border-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Identity & Editorial Summary */}
            <div className="lg:col-span-8 flex flex-col justify-between space-y-8">
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                  {/* Signature Crimson Portrait from CV Page 1 */}
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-[3px] border-rose-200 shadow-sm shrink-0 bg-[#be123c] transition-transform duration-500 hover:scale-105">
                    <img
                      src="./assets/cv/cv_img_9.jpg"
                      alt="Jonathan Coke editorial portrait"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#0284c7]">
                      Senior Graphic &amp; Digital Designer · Accessibility &amp; Motion Specialist
                    </p>
                    <h1
                      style={{ textWrap: 'balance' }}
                      className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#0f172a] leading-[1.06]"
                    >
                      Jonathan Coke
                    </h1>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-500 pt-1">
                      <span className="inline-flex items-center gap-1.5 text-slate-600">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        Wembley, London, United Kingdom
                      </span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <a
                        href="https://heartneuro.love"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#be123c] hover:underline"
                      >
                        heartneuro.love
                      </a>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <a
                        href="https://jonnycoke.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-slate-700 hover:text-[#0284c7] transition-colors"
                      >
                        jonnycoke.com
                      </a>
                    </div>
                  </div>
                </div>

                <p className="text-base sm:text-lg text-slate-600 leading-[1.75] max-w-3xl font-normal">
                  Senior Graphic &amp; Digital Designer with 25+ years of experience delivering high-impact creative
                  systems across digital, print, and motion platforms for global institutions including the{' '}
                  <span className="text-[#0f172a] font-medium">Commonwealth Secretariat</span>,{' '}
                  <span className="text-[#0f172a] font-medium">Transport for London</span>,{' '}
                  <span className="text-[#0f172a] font-medium">DeWalt &amp; Stanley</span>, and the{' '}
                  <span className="text-[#0f172a] font-medium">Geological Society of London</span>. Currently leading
                  product architecture for <span className="text-[#be123c] font-medium">Heart Neuro</span>, and pioneer
                  of the sector’s first-ever Augmented Reality membership publication.
                </p>
              </div>

              {/* Action Row & Quick Copy Contacts */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('cv-selected-works')}
                  className="px-6 py-3 rounded-lg bg-[#0f172a] hover:bg-[#0284c7] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-200 cursor-pointer"
                >
                  <span>Explore Selected Works</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy('email', 'info@jonnycoke.com')}
                  className="px-4 py-3 rounded-lg border border-slate-200 hover:border-slate-400 bg-white text-slate-700 text-xs font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Mail className="w-3.5 h-3.5 text-[#0284c7]" />
                  )}
                  <span>{copiedField === 'email' ? 'Copied info@jonnycoke.com' : 'info@jonnycoke.com'}</span>
                  <Copy className="w-3 h-3 text-slate-400" />
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy('phone', '07886 006469')}
                  className="px-4 py-3 rounded-lg border border-slate-200 hover:border-slate-400 bg-white text-slate-700 text-xs font-medium inline-flex items-center gap-2 transition-colors cursor-pointer tabular-nums"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Phone className="w-3.5 h-3.5 text-slate-500" />
                  )}
                  <span>{copiedField === 'phone' ? 'Copied 07886 006469' : '07886 006469'}</span>
                </button>
              </div>
            </div>

            {/* Right Column: Matching-Height 3D AR Experience QR Card */}
            <div className="lg:col-span-4 flex">
              <div
                onPointerMove={e => {
                  if (reducedMotion) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  const nx = (e.clientX - rect.left) / rect.width - 0.5;
                  const ny = (e.clientY - rect.top) / rect.height - 0.5;
                  setQrTilt({ rx: -ny * 7, ry: nx * 7 });
                }}
                onPointerLeave={() => setQrTilt({ rx: 0, ry: 0 })}
                style={{
                  transform: reducedMotion
                    ? undefined
                    : `perspective(800px) rotateX(${qrTilt.rx}deg) rotateY(${qrTilt.ry}deg)`,
                }}
                className="w-full rounded-2xl border border-slate-200 bg-[#FAFAFB] p-8 flex flex-col items-center justify-center text-center transition-transform duration-300 ease-out"
              >
                <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs mb-5 relative">
                  {qrCodeUrl ? (
                    <img
                      src={qrCodeUrl}
                      alt="QR Code for Jonathan Coke 3D AR Experience"
                      className="w-36 h-36 object-contain"
                    />
                  ) : (
                    <div className="w-36 h-36 bg-slate-100 rounded-lg animate-pulse" />
                  )}
                </div>
                <div className="text-sm font-semibold text-[#0284c7] tracking-tight">
                  3D AR Experience
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Scan with Phone · jonnycoke.com
                </p>
                <button
                  type="button"
                  onClick={() => scrollToSection('cv-selected-works')}
                  className="mt-5 text-xs font-medium text-slate-600 hover:text-[#0f172a] inline-flex items-center gap-1 border-b border-slate-300 pb-0.5 transition-colors cursor-pointer"
                >
                  <span>Inspect AR Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* FULL-WIDTH 4-COLUMN METRIC STRIP BELOW HERO SPLIT */}
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-2xl bg-[#FAFAFB] divide-y lg:divide-y-0 lg:divide-x divide-slate-200 overflow-hidden">
            {[
              { value: '25+ YRS', label: 'Graphic & Digital Design' },
              { value: '45%', label: 'Email Open Rates & Uplift' },
              { value: '15K+', label: 'Digital Audience Scaled' },
              { value: '1st in Sector', label: 'Augmented Reality Print' },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className={`p-6 sm:p-7 transition-colors hover:bg-white ${
                  i % 2 === 1 ? 'border-l border-slate-200 lg:border-l' : ''
                }`}
              >
                <div className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0f172a] tabular-nums">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-500 mt-1.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* SUBTLE EDITORIAL MARQUEE DIVIDER */}
        <div className="py-5 border-b border-slate-200 overflow-hidden select-none" aria-hidden="true">
          <div className="cv-marquee-track text-xs tracking-[0.2em] uppercase text-slate-400 font-medium">
            {[0, 1].map(loop => (
              <div key={loop} className="flex items-center gap-8 pr-8 whitespace-nowrap">
                <span>Selected Global Works</span>
                <span className="text-slate-300">·</span>
                <span>Commonwealth Secretariat</span>
                <span className="text-slate-300">·</span>
                <span>Transport for London</span>
                <span className="text-slate-300">·</span>
                <span>PPA Awards Finalist</span>
                <span className="text-slate-300">·</span>
                <span>Geological Society of London</span>
                <span className="text-slate-300">·</span>
                <span>DeWalt &amp; Stanley Workwear</span>
                <span className="text-slate-300">·</span>
                <span>Heart Neuro</span>
                <span className="text-slate-300">·</span>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: SELECTED GLOBAL CASE STUDIES (MIRRORS CV PAGE 2) */}
        <section id="cv-selected-works" className="py-20 sm:py-28 border-b border-slate-200 scroll-mt-24">
          <RevealBlock reducedMotion={reducedMotion}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0284c7]">
                  Interactive Spatial &amp; Editorial Portfolio
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#0f172a]">
                  Selected Global Case Studies
                </h2>
                <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
                  Verified commercial, civic, and product design commissions crafted across London and international
                  audiences. Select any commission to inspect full deliverables.
                </p>
              </div>

              {/* Interactive Filter Controls */}
              <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/70 self-start md:self-auto">
                {[
                  { id: 'all', label: 'All Works' },
                  { id: 'product_ar', label: 'Product & AR' },
                  { id: 'global_civic', label: 'Global & Civic' },
                  { id: 'editorial_brand', label: 'Editorial & Brand' },
                ].map(tab => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveWorkFilter(tab.id as typeof activeWorkFilter)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      activeWorkFilter === tab.id
                        ? 'bg-white text-[#0f172a] shadow-xs'
                        : 'text-slate-600 hover:text-[#0f172a]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {filteredStudies.map((study, idx) => (
              <RevealBlock key={study.id} delayMs={idx * 60} reducedMotion={reducedMotion}>
                <article
                  onClick={() => setActiveCaseStudy(study)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveCaseStudy(study);
                    }
                  }}
                  className="group h-full rounded-2xl border border-slate-200 bg-white hover:border-slate-300 hover:shadow-[0_24px_60px_-24px_rgba(15,23,42,0.16)] transition-all duration-300 overflow-hidden flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0284c7]"
                >
                  {/* Visual Media Frame */}
                  <div className="relative aspect-[16/9] w-full bg-slate-950 overflow-hidden">
                    <img
                      src={study.imageUrl}
                      alt={study.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4 text-white">
                      <div>
                        <div className="text-[11px] font-medium text-slate-200/90">
                          {study.discipline} · {study.timeframe}
                        </div>
                        <h3 className="text-lg sm:text-xl font-semibold tracking-tight mt-0.5 leading-snug">
                          {study.title}
                        </h3>
                      </div>
                      <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-[#0f172a] transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-2.5">
                      <div className="text-xs font-semibold text-[#0284c7]">
                        {study.organisation} · {study.role}
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {study.summary}
                      </p>
                    </div>

                    <div className="space-y-4">
                      {/* 3-Column Metrics */}
                      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                        {study.metrics.map(m => (
                          <div key={m.label}>
                            <div className="text-sm sm:text-base font-bold text-[#0f172a] tabular-nums">
                              {m.value}
                            </div>
                            <div className="text-[11px] text-slate-500 mt-0.5">{m.label}</div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="truncate">{study.tagsLine}</span>
                        <span className="font-semibold text-[#be123c] whitespace-nowrap shrink-0 group-hover:translate-x-0.5 transition-transform">
                          Inspect →
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </section>

        {/* SECTION 3: HEART NEURO PROPRIETARY ARCHITECTURE SPOTLIGHT (MIRRORS CV PAGE 1 CRIMSON PANEL) */}
        <section id="cv-heart-neuro" className="py-20 sm:py-28 border-b border-slate-200 scroll-mt-24">
          <RevealBlock reducedMotion={reducedMotion}>
            <div className="rounded-2xl border border-rose-200 bg-[#FFF9FA] p-6 sm:p-10 lg:p-12 space-y-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-rose-200/80 pb-6">
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#be123c]">
                    Heart Neuro · Sole Creator &amp; Lead · Jun 2026 – Present
                  </div>
                  <h2 className="font-editorial text-2xl sm:text-4xl font-semibold text-[#0f172a] tracking-tight">
                    Sensory-First Product Architecture
                  </h2>
                  <p className="text-sm text-slate-600">
                    Sole Product Designer &amp; Developer · Neurodivergent Sensory Dating Platform
                  </p>
                </div>
                <a
                  href="https://heartneuro.love"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#be123c] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>heartneuro.love</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Architectural Comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-xl bg-white border border-slate-200 p-6 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Competing ND Apps (Generic Swipe Models)
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-600">
                    <li>
                      <span className="font-semibold text-slate-800">× Superficial Tagging:</span> Basic bio stickers
                      without algorithmic sensory compatibility or pacing.
                    </li>
                    <li>
                      <span className="font-semibold text-slate-800">× Dopamine Swipe-Burnout:</span> Conventional
                      gamified swiping inducing Rejection Sensitive Dysphoria.
                    </li>
                    <li>
                      <span className="font-semibold text-slate-800">× Unstructured Meetups:</span> Ambiguous date
                      endings and high-pressure dining causing autistic burnout.
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl bg-white border border-rose-200 p-6 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#be123c]">
                    Heart Neuro Proprietary Architecture
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    <li>
                      <span className="font-semibold text-[#be123c]">+ 8-Vector Sensory Algorithm:</span> Pairs singles
                      via decibel, light, touch, and crowd thresholds plus neuro-types.
                    </li>
                    <li>
                      <span className="font-semibold text-[#be123c]">+ Built-In 60-Min Date Timer:</span> Code-enforced
                      date boundaries relieving social stamina anxiety.
                    </li>
                    <li>
                      <span className="font-semibold text-[#be123c]">+ Parallel-Play Meetup Protocol:</span> Low-pressure
                      side-by-side activity matching over eye-contact interviews.
                    </li>
                  </ul>
                </div>
              </div>

              {/* Interactive 8-Vector Grid */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {HEART_NEURO_VECTORS.map((vec, i) => {
                    const isSelected = selectedVectorIdx === i;
                    return (
                      <button
                        key={vec.title}
                        type="button"
                        onClick={() => setSelectedVectorIdx(i)}
                        className={`text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? 'bg-white border-[#be123c] shadow-sm'
                            : 'bg-white/80 border-rose-200/70 hover:bg-white hover:border-rose-300'
                        }`}
                      >
                        <div className="text-xs font-bold text-[#0f172a]">{vec.title}</div>
                        <div className="text-xs text-slate-500 mt-1 leading-snug">{vec.desc}</div>
                      </button>
                    );
                  })}
                </div>

                <div className="p-4 rounded-xl bg-white border border-rose-200/80 text-xs sm:text-sm text-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="font-semibold text-[#be123c]">
                      {HEART_NEURO_VECTORS[selectedVectorIdx].title}:
                    </span>{' '}
                    {HEART_NEURO_VECTORS[selectedVectorIdx].detail}
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 whitespace-nowrap shrink-0">
                    Vector {selectedVectorIdx + 1} / 8
                  </span>
                </div>
              </div>

              <div className="pt-2 text-xs font-medium text-[#be123c]">
                + 100% Sole Full-Stack Architecture · 60-Min Pre-Agreed Date Timers · Parallel Play Date Formats · WCAG
                2.1 AAA Sensory UX · Zero 3rd-Party Tracking Bloat
              </div>
            </div>
          </RevealBlock>
        </section>

        {/* SECTION 4: KEY ACHIEVEMENTS & CAREER PROGRESSION (MIRRORS CV PAGES 1, 3 & 4) */}
        <section id="cv-experience" className="py-20 sm:py-28 border-b border-slate-200 scroll-mt-24 space-y-20">
          {/* Key Career Achievements */}
          <RevealBlock reducedMotion={reducedMotion}>
            <div className="space-y-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0284c7]">
                  Verified Impact
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0f172a] tracking-tight mt-2">
                  Key Career Achievements
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                {KEY_ACHIEVEMENTS.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 py-2 border-b border-slate-100">
                    <span className="text-[#0284c7] font-bold text-sm leading-6 shrink-0">+</span>
                    <p className="text-sm text-slate-600 leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </RevealBlock>

          {/* Career Progression Timeline */}
          <RevealBlock reducedMotion={reducedMotion}>
            <div className="space-y-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0284c7]">
                    2014 – Present
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0f172a] tracking-tight mt-2">
                    Professional Experience &amp; Leadership
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200/70 self-start md:self-auto">
                  {[
                    { id: 'all', label: 'All Roles (10)' },
                    { id: 'leadership', label: 'Leadership & Product' },
                    { id: 'global_civic', label: 'Global & Civic' },
                    { id: 'editorial_brand', label: 'Editorial & Brand' },
                  ].map(tab => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveRoleFilter(tab.id as typeof activeRoleFilter)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                        activeRoleFilter === tab.id
                          ? 'bg-white text-[#0f172a] shadow-xs'
                          : 'text-slate-600 hover:text-[#0f172a]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {filteredRoles.map(role => {
                  const isOpen = !!expandedRoles[role.id];
                  return (
                    <div key={role.id} className="py-6 transition-colors">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedRoles(prev => ({ ...prev, [role.id]: !prev[role.id] }))
                        }
                        className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer group"
                      >
                        <div>
                          <h3 className="text-base sm:text-lg font-semibold text-[#0f172a] group-hover:text-[#0284c7] transition-colors">
                            {role.title}
                          </h3>
                          <div className="text-sm font-medium text-[#0284c7] mt-0.5">
                            {role.organisation}
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-xs text-slate-500 shrink-0">
                          <span className="tabular-nums">
                            {role.period} · {role.location}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#0f172a]' : ''
                            }`}
                          />
                        </div>
                      </button>

                      {isOpen && (
                        <ul className="mt-4 pl-4 space-y-2 border-l border-slate-200 text-sm text-slate-600">
                          {role.bullets.map((b, i) => (
                            <li key={i} className="leading-relaxed">
                              {b}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </RevealBlock>
        </section>

        {/* SECTION 5: CORE CAPABILITIES, SOFTWARE & EDUCATION (MIRRORS CV PAGE 4) */}
        <section id="cv-capabilities" className="py-20 sm:py-28 scroll-mt-24 space-y-16">
          <RevealBlock reducedMotion={reducedMotion}>
            <div className="space-y-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0284c7]">
                  Craft &amp; Technical Stack
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0f172a] tracking-tight mt-2">
                  Core Expertise &amp; Credentials
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {CREATOR_PROFILE.skills.map(skill => (
                  <div
                    key={skill.category}
                    className="p-6 sm:p-7 rounded-2xl border border-slate-200 bg-[#FAFAFB] space-y-3"
                  >
                    <h3 className="text-sm font-bold text-[#0f172a]">{skill.category}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {skill.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </RevealBlock>

          {/* Education & PPA Credentials */}
          <RevealBlock reducedMotion={reducedMotion}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl border border-slate-200 bg-white space-y-1.5">
                <div className="text-sm font-bold text-[#0f172a]">BA (Hons) Graphic Design</div>
                <div className="text-xs text-slate-500">University of Bedfordshire (2001 – 2005)</div>
              </div>
              <div className="p-6 rounded-2xl border border-slate-200 bg-white space-y-1.5">
                <div className="text-sm font-bold text-[#0f172a]">BTEC National Diploma in Graphic Design</div>
                <div className="text-xs text-slate-500">Camberwell College of Art (1996 – 1998)</div>
              </div>
              <div className="p-6 rounded-2xl border border-sky-200 bg-[#F4FAFE] space-y-1.5">
                <div className="text-sm font-bold text-[#0284c7]">PPA Awards Recognition</div>
                <div className="text-xs text-slate-600">
                  Finalist: Cover of the Year (Business, 2017) &amp; Membership Magazine of the Year (2016)
                </div>
              </div>
            </div>
          </RevealBlock>
        </section>
      </main>

      {/* LUXURY EDITORIAL FOOTER */}
      <footer className="border-t border-slate-200 bg-[#FAFAFB] py-12">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div className="space-y-1">
            <div className="font-editorial text-base font-semibold text-[#0f172a]">
              Jonathan Coke
            </div>
            <div>
              Wembley, London, United Kingdom · info@jonnycoke.com · 07886 006469
            </div>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="./assets/aistudio/JONNY_COKE_-_CV_ec387706.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-700 hover:text-[#0284c7] font-medium inline-flex items-center gap-1.5 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View Original CV PDF</span>
            </a>
            <a
              href="https://jonnycoke.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-700 hover:text-[#0284c7] font-medium transition-colors"
            >
              jonnycoke.com
            </a>
          </div>
        </div>
      </footer>

      {/* CASE STUDY INSPECTION LIGHTBOX MODAL */}
      {activeCaseStudy && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveCaseStudy(null)}
          className="fixed inset-0 z-[70] bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-150"
        >
          <div
            onClick={e => e.stopPropagation()}
            className="max-w-3xl w-full bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden text-[#0f172a] max-h-[90vh] flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#0284c7]">
                  {activeCaseStudy.discipline} · {activeCaseStudy.timeframe}
                </div>
                <h3 className="font-editorial text-xl font-semibold text-[#0f172a]">
                  {activeCaseStudy.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveCaseStudy(null)}
                className="p-2 rounded-lg text-slate-400 hover:text-[#0f172a] hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Close case study modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6 space-y-6">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-950 aspect-[16/9]">
                {activeCaseStudy.videoUrl ? (
                  <video
                    src={activeCaseStudy.videoUrl}
                    controls
                    autoPlay
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={activeCaseStudy.imageUrl}
                    alt={activeCaseStudy.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                )}
              </div>

              <div className="grid grid-cols-3 gap-4 p-4 rounded-xl bg-[#FAFAFB] border border-slate-200">
                {activeCaseStudy.metrics.map(m => (
                  <div key={m.label}>
                    <div className="text-base font-bold text-[#0f172a] tabular-nums">{m.value}</div>
                    <div className="text-xs text-slate-500">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <p className="text-sm text-slate-700 leading-relaxed">{activeCaseStudy.summary}</p>
                <ul className="space-y-2 pt-2 border-t border-slate-100 text-sm text-slate-600">
                  {activeCaseStudy.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#0284c7] font-bold">+</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-[#FAFAFB] flex items-center justify-between gap-4">
              <span className="text-xs text-slate-500 truncate">{activeCaseStudy.tagsLine}</span>
              {activeCaseStudy.externalUrl && (
                <a
                  href={activeCaseStudy.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-[#0f172a] hover:bg-[#0284c7] text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                >
                  {activeCaseStudy.videoUrl ? (
                    <Play className="w-3.5 h-3.5" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" />
                  )}
                  <span>Open Live Deliverable</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
