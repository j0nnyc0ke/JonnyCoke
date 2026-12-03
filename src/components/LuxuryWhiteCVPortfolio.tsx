import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Mail,
  MapPin,
  Phone,
  Play,
  QrCode,
  Sparkles,
  X,
} from 'lucide-react';
import { CREATOR_PROFILE } from '../data/portfolioData';
import { soundEngine } from '../game/audio';
import {
  GenerativeWireframeSculpture,
  SculptureFormMode,
} from './GenerativeWireframeSculpture';

interface LuxuryWhiteCVPortfolioProps {
  onRegisterClick: () => void;
  onPortalEnter?: () => void;
  reducedMotion?: boolean;
}

interface GalleryMediaSlide {
  label: string;
  imageUrl?: string;
  videoUrl?: string;
}

interface FeaturedCaseStudy {
  id: string;
  indexNum: string;
  fibonacciSpan: 'lead' | 'tall' | 'wide' | 'standard';
  discipline: string;
  filterGroup: 'product_ar' | 'global_civic' | 'editorial_ppa' | 'brand_motion';
  title: string;
  organisation: string;
  timeframe: string;
  role: string;
  awardNote?: string;
  summary: string;
  imageUrl: string;
  previewVideoUrl?: string;
  videoUrl?: string;
  externalUrl?: string;
  gallerySlides: GalleryMediaSlide[];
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
    id: 'dietetics-ar',
    indexNum: '01',
    fibonacciSpan: 'lead',
    discipline: 'Augmented Reality & Print',
    filterGroup: 'product_ar',
    title: 'Dietetics Today — UK Sector-First AR Magazine',
    organisation: 'Century One Publishing · British Dietetic Association',
    timeframe: '2018 – 2019',
    role: 'Lead Editorial Designer & AR Pioneer',
    awardNote: '1st in UK Membership & Trade Union Sector',
    summary:
      'Spearheaded the design and technical deployment of the UK membership and trade union publishing sector’s first-ever Augmented Reality enabled print magazine. Physical covers unlock live 3D motion graphics, video interviews, and interactive editorial layers.',
    imageUrl: './portfolio/dt_magazine_cover.png',
    previewVideoUrl: './videos/dtcover1-ar.mp4',
    videoUrl: './videos/dtcover1-ar.mp4',
    externalUrl: 'https://youtube.com/shorts/FWwvsqd4Gcg?si=779uiQqzg0WxBYoi',
    gallerySlides: [
      { label: 'AR Live Motion Cover', videoUrl: './videos/dtcover1-ar.mp4', imageUrl: './portfolio/dt_magazine_cover.png' },
      { label: 'Print Master Cover', imageUrl: './portfolio/dt_magazine_cover.png' },
    ],
    metrics: [
      { value: '1st in Sector', label: 'AR Print Milestone' },
      { value: '15,000+', label: 'Social Reach Built' },
      { value: '2x Finalist', label: 'PPA Portfolio' },
    ],
    tagsLine: 'Augmented Reality · InDesign · Photoshop · After Effects',
    highlights: [
      'Pioneered the UK membership & trade union publishing sector’s first AR-enabled print cover.',
      'Embedded optical recognition targets seamlessly inside Swiss editorial typography grids.',
      'Merged physical print circulation with interactive smartphone 3D motion stories.',
    ],
  },
  {
    id: 'heart-neuro',
    indexNum: '02',
    fibonacciSpan: 'tall',
    discipline: 'Digital Product & AI UX',
    filterGroup: 'product_ar',
    title: 'Heart Neuro — AI Sensory Dating Architecture',
    organisation: 'Heart Neuro (heartneuro.love)',
    timeframe: 'Jun 2026 – Present',
    role: 'Sole Creator, Lead Product Designer & Developer',
    awardNote: '8-Vector Sensory Algorithm',
    summary:
      'Solely architecting and designing an AI-powered dating platform pairing neurodivergent singles across eight compatibility dimensions: sensory tolerances, neuro-type, pacing, communication style, and core values.',
    imageUrl: './assets/heartneuro/og-image.jpg',
    externalUrl: 'https://heartneuro.love',
    gallerySlides: [
      { label: 'Brand & Sensory Identity', imageUrl: './assets/heartneuro/og-image.jpg' },
      { label: 'Discovery Interface', imageUrl: './assets/heartneuro/screenshot-discover.jpg' },
      { label: 'Quiet Venues & Safety', imageUrl: './assets/heartneuro/screenshot-venues.jpg' },
      { label: 'Calm Communication UI', imageUrl: './assets/heartneuro/screenshot-chat.jpg' },
    ],
    metrics: [
      { value: '8-Vector', label: 'Compatibility Model' },
      { value: 'WCAG AAA', label: 'Sensory UX' },
      { value: '60-Min', label: 'Date Boundaries' },
    ],
    tagsLine: 'Product Architecture · Sensory AI Matching · WCAG AAA',
    highlights: [
      'Matches Autistic, ADHD, AuDHD, Dyspraxic, and HSP singles by real sensory thresholds.',
      'Eliminates dopamine swipe-burnout with code-enforced 60-minute timers and parallel-play dates.',
      'Designed calm visual contrast and zero-masking onboarding flows from scratch.',
    ],
  },
  {
    id: 'geoscientist-ppa',
    indexNum: '03',
    fibonacciSpan: 'standard',
    discipline: 'Scientific Editorial Systems',
    filterGroup: 'editorial_ppa',
    title: 'Geoscientist — 28+ Issues & PPA Cover Finalist',
    organisation: 'Geological Society of London',
    timeframe: 'May 2015 – Dec 2017',
    role: 'Editorial Art Director & Production Lead',
    awardNote: 'PPA Finalist · Cover of the Year 2017',
    summary:
      'Sole monthly art direction, scientific infographic systems, and colorblind-safe cartography for the Geological Society of London—shortlisted for PPA Cover of the Year (Business, 2017).',
    imageUrl: './assets/aistudio/IMG_5996_7f12e8e4.jpeg',
    externalUrl: 'https://geoscientist.online/wp-content/uploads/2025/05/Geoscientist-2017_27_04-May.pdf',
    gallerySlides: [
      { label: 'Blowing Hot & Cold (PPA Nominee)', imageUrl: './assets/aistudio/IMG_5996_7f12e8e4.jpeg' },
      { label: 'Hardstoft First Oilfield', imageUrl: './portfolio/pages/page_06.png' },
      { label: 'Game of Drones Surveys', imageUrl: './portfolio/pages/page_07.png' },
      { label: 'UN Sustainable Futures', imageUrl: './portfolio/pages/page_09.png' },
      { label: '50+ Cover Retrospective', imageUrl: './assets/aistudio/Geoscientist_magazine_covers_as_cake_topper_sugarsheets_9180e218.jpeg' },
    ],
    metrics: [
      { value: 'PPA Finalist', label: 'Cover of the Year' },
      { value: '28+ Issues', label: 'Sole Art Direction' },
      { value: '29 PDFs', label: 'Digital Archives' },
    ],
    tagsLine: 'Editorial Grids · Scientific Cartography · PPA Shortlisted',
    highlights: [
      'Shortlisted for PPA Cover of the Year (Business, 2017) for "Blowing Hot & Cold".',
      'Translated dense seismic, glacial, and climate telemetry into clear visual narratives.',
      'Delivered 29 consecutive accessible digital PDF issues archived by the Fellowship.',
    ],
  },
  {
    id: 'commonwealth-secretariat',
    indexNum: '04',
    fibonacciSpan: 'standard',
    discipline: 'Global Diplomatic Campaigns',
    filterGroup: 'global_civic',
    title: 'Commonwealth Secretariat Global Summits',
    organisation: 'Commonwealth Secretariat · Marlborough House',
    timeframe: 'Jul 2023 – Mar 2024',
    role: 'Digital Content Designer',
    summary:
      'Crafted high-profile visual communications for landmark summits attended by members of the Royal Family and High Commissioners across 56 member nations, including "Commonwealth Says No MORE" and Blue Charter newsletters.',
    imageUrl: './assets/cv/cv_img_8.jpg',
    externalUrl: 'https://thecommonwealth.org/our-work/commonwealth-says-no-more',
    gallerySlides: [
      { label: 'Commonwealth Global Campaign', imageUrl: './assets/cv/cv_img_8.jpg' },
      { label: 'Diplomatic Assembly Visuals', imageUrl: './portfolio/pages/page_01.png' },
    ],
    metrics: [
      { value: '45%', label: 'Email Open Rate' },
      { value: '56 Nations', label: 'Global Reach' },
      { value: 'Royal Events', label: 'Dignitary Summits' },
    ],
    tagsLine: 'HTML Email UX · After Effects Motion · WCAG Digital Systems',
    highlights: [
      'Engineered responsive HTML email newsletters sustaining 45% verified open rates.',
      'Delivered visual collateral for Royal Family assemblies and international summits.',
      'Produced captioned accessible video and editorial systems across 56 member states.',
    ],
  },
  {
    id: 'tfl-on-route',
    indexNum: '05',
    fibonacciSpan: 'standard',
    discipline: 'Accessible Public Publishing',
    filterGroup: 'global_civic',
    title: "TfL 'On Route' Issue 25 & Metro Press",
    organisation: 'Transport for London (TfL)',
    timeframe: 'Jan 2022 – Mar 2022',
    role: 'Lead Graphic Designer (Freelance)',
    summary:
      'Served as sole Lead Designer for Issue 25 of TfL’s official Taxi & Private Hire publication—engineering a strictly WCAG-compliant 32-page PDF alongside Metro commuter newspaper features.',
    imageUrl: './portfolio/pages/page_04.png',
    externalUrl: 'https://content.tfl.gov.uk/on-route-issue-25.pdf',
    gallerySlides: [
      { label: 'On Route Issue 25 Cover', imageUrl: './portfolio/pages/page_04.png' },
      { label: 'Metro Commuter Spread', imageUrl: './portfolio/pages/page_05.png' },
      { label: 'TfL Campaign Layout', imageUrl: './assets/cv/cv_img_7.jpg' },
    ],
    metrics: [
      { value: 'WCAG 2.1', label: 'Tagged PDF Spec' },
      { value: '1M+ Daily', label: 'Metro Readers' },
      { value: '32 Pages', label: 'Issue 25 Lead' },
    ],
    tagsLine: 'Accessible PDF Architecture · Johnston Typeface · Commuter Press',
    highlights: [
      'Built full semantic screen-reader tag trees and verified contrast across 32 pages.',
      'Designed full-page Metro commuter spreads reaching Greater London transit riders.',
      'Upheld Transport for London’s iconic typographic and wayfinding heritage.',
    ],
  },
  {
    id: 'dewalt-dragonfly',
    indexNum: '06',
    fibonacciSpan: 'wide',
    discipline: 'Global Licensing & 3D Motion',
    filterGroup: 'brand_motion',
    title: 'DeWalt & Stanley Workwear Launch & POS',
    organisation: 'Dragonfly Venture / WIP · St Albans',
    timeframe: 'Aug 2022 – Oct 2022',
    role: 'Digital Content Executive',
    summary:
      'Multi-channel retail launch assets for globally licensed power-tool apparel leaders DeWalt and Stanley Workwear—spanning 1080p 3D product animations, Howdens POS displays, and packaging engineering.',
    imageUrl: './assets/aistudio/dewalt_dragonfly_video_thumb.jpg',
    previewVideoUrl: './assets/aistudio/DeWalt_Dragonfly_95f16727.mp4',
    videoUrl: './assets/aistudio/DeWalt_Dragonfly_95f16727.mp4',
    gallerySlides: [
      { label: '3D Motion Commercial (1080p)', videoUrl: './assets/aistudio/DeWalt_Dragonfly_95f16727.mp4', imageUrl: './assets/aistudio/dewalt_dragonfly_video_thumb.jpg' },
      { label: 'Howdens Retail POS Display', imageUrl: './assets/aistudio/image_6d5c3406.jpeg' },
    ],
    metrics: [
      { value: 'Tier-1 Global', label: 'Licensed Brands' },
      { value: '1080p 3D', label: 'Launch Film' },
      { value: 'UK & EU', label: 'Trade Retail POS' },
    ],
    tagsLine: '3D Motion Direction · Point-of-Sale Displays · Vector Pre-Flight',
    highlights: [
      'Directed 1080p 3D launch motion highlighting steel-toe and midsole protection.',
      'Executed national retail POS merchandising headers and packaging artwork.',
      'Pre-flighted complex industrial photography and vector technical dielines.',
    ],
  },
  {
    id: 'scope-ppa',
    indexNum: '07',
    fibonacciSpan: 'tall',
    discipline: 'Membership Publishing',
    filterGroup: 'editorial_ppa',
    title: 'Scope Magazine — PPA Finalist Art Direction',
    organisation: 'Century One · IPEM Biomedical Engineering',
    timeframe: '2015 – 2019',
    role: 'Production & Editorial Designer',
    awardNote: 'PPA Finalist · Membership Magazine of the Year',
    summary:
      'Designed clinical oncology and biomedical engineering flagship editions for IPEM, bridging print craft with tablet editions—recognised as a PPA Awards Finalist for Membership Magazine of the Year (2016).',
    imageUrl: './assets/aistudio/c7josnyu0aiyfrb_cd4a47ae.jpeg',
    gallerySlides: [
      { label: 'PPA Finalist Print & Digital Edition', imageUrl: './assets/aistudio/c7josnyu0aiyfrb_cd4a47ae.jpeg' },
      { label: 'Clinical Brachytherapy Spread', imageUrl: './assets/aistudio/drabsdcxuaazuza-1_6f3fa271.jpeg' },
    ],
    metrics: [
      { value: 'PPA Finalist', label: 'Magazine of Year' },
      { value: 'Print + iPad', label: 'Dual Edition' },
      { value: 'Clinical', label: 'Research Clarity' },
    ],
    tagsLine: 'PPA Shortlisted · Biomedical Infographics · Tablet Publishing',
    highlights: [
      'Shortlisted at the 2016 PPA Awards for Membership Magazine of the Year.',
      'Structured peer-reviewed oncology tables and modular multi-column layouts.',
      'Unified tactile print typography with interactive digital tablet editions.',
    ],
  },
  {
    id: 'brent-civic',
    indexNum: '08',
    fibonacciSpan: 'standard',
    discipline: 'Civic Culture & Public Health',
    filterGroup: 'global_civic',
    title: 'London Borough of Brent — Civic & Mayoral',
    organisation: 'Brent Council · London Borough of Culture',
    timeframe: 'Jan 2020 – Mar 2020',
    role: 'Communications Graphic Designer',
    summary:
      'Delivered high-impact municipal campaigns for 330,000+ residents—spanning "Brent’s Reggae Roots" Borough of Culture spreads, Mayor of Brent Wembley Stadium ceremonial collateral, and public health campaigns.',
    imageUrl: './assets/aistudio/IMG_6001_6f94d77f.jpeg',
    gallerySlides: [
      { label: 'No Bass Like Home — Reggae Roots', imageUrl: './assets/aistudio/IMG_6001_6f94d77f.jpeg' },
      { label: 'Mayor of Brent Wembley VIP Invite', imageUrl: './assets/aistudio/image_e4980fe9.png' },
      { label: 'Shisha: The Facts Public Health', imageUrl: './assets/aistudio/shisha_campaign_cover.png' },
    ],
    metrics: [
      { value: '330K+', label: 'Residents Served' },
      { value: 'Culture 2020', label: 'Borough Editorial' },
      { value: 'Mayoral', label: 'Ceremonial Suite' },
    ],
    tagsLine: 'Civic Campaigns · Editorial Spreads · Mayoral Collateral',
    highlights: [
      'Designed double-page Borough of Culture editorial features celebrating musical heritage.',
      'Crafted ceremonial VIP invitations for the Office of the Mayor of Brent at Wembley.',
      'Produced high-legibility public health print and environmental awareness campaigns.',
    ],
  },
  {
    id: 'luxury-brand-motorsport',
    indexNum: '09',
    fibonacciSpan: 'standard',
    discipline: 'Commercial & Prestige Identity',
    filterGroup: 'brand_motion',
    title: 'Motorsport Network, Luxury Fleet & Packaging',
    organisation: 'Autosport · Executive Services · MySheaButter',
    timeframe: '2018 – 2022',
    role: 'Marketing & Commercial Brand Designer',
    summary:
      'High-conversion sports marketing for Autosport & Formula 1 alongside prestige automotive brochures, luxury skincare packaging systems, and sustainable bespoke craftsmanship.',
    imageUrl: './assets/aistudio/Blaaize_Carr-03_de6d5a0e.jpg',
    gallerySlides: [
      { label: 'Executive Services Prestige Fleet', imageUrl: './assets/aistudio/Blaaize_Carr-03_de6d5a0e.jpg' },
      { label: 'Porsche GT2 Editorial Spread', imageUrl: './assets/aistudio/Blaize_Carr11_a14fa813.png' },
      { label: 'Autosport F1 National Campaign', imageUrl: './portfolio/MSN-3.png' },
      { label: 'MySheaButter Packaging', imageUrl: './assets/aistudio/Mysheabutter2-01_8ead0e58.jpg' },
      { label: 'Laying to Rest Bespoke Craft', imageUrl: './assets/laying_to_rest/images/L2R2.png' },
    ],
    metrics: [
      { value: 'A/B CTR+', label: 'Autosport Conversion' },
      { value: 'Luxury Fleet', label: 'Print Brochures' },
      { value: '3D + Print', label: 'Retail Packaging' },
    ],
    tagsLine: 'Prestige Print · Motorsport Conversion · Packaging Systems',
    highlights: [
      'Improved subscription click-through rates across Motorsport Network F1 titles via A/B creative.',
      'Designed metallic-palette prestige fleet brochures for Executive Services London.',
      'Engineered commercial retail packaging, POS labels, and sustainable product identities.',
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
    id: 'role-dewalt',
    title: 'Digital Content Executive',
    organisation: 'Dragonfly Venture / WIP (DeWalt & Stanley Workwear)',
    period: 'Aug 2022 – Oct 2022',
    location: 'St Albans, Hertfordshire',
    group: 'editorial_brand',
    bullets: [
      'Managed creative elements and digital marketing execution for globally licensed brands DeWalt and Stanley workwear.',
      'Produced retail Point-of-Sale displays, 3D animated promotional launch videos, HTML emails, and branded labels.',
      'Pre-flighted production artwork, retouched product photography, and converted bitmap assets to clean vectors.',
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
      'Lead Designer for Issue 25 of On Route, TfL’s official publication for London’s Taxi and Private Hire industry.',
      'Partnered with editorial leads and accessibility specialists to engineer a fully WCAG-compliant accessible PDF edition.',
      'Designed TfL’s Metro commuter newspaper travel spreads viewed by hundreds of thousands of daily London riders.',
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
      'Designed responsive HTML email campaigns, commercial product labels, and motion graphics for automotive tech accessories.',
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
      'Designed Mayor of Brent ceremonial collateral, Library Services leaflets, and public health campaigns (Shisha: The Facts).',
      'Created multi-page editorial spreads for Your Brent Magazine, large-format exhibition banners, and civic infographics.',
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
      'Produced high-conversion digital adverts, motion graphics, and print subscription collateral across international motorsport media titles.',
      'Conducted A/B creative testing to systematically lift CTR and paid subscription conversions.',
    ],
  },
  {
    id: 'role-century-one',
    title: 'Production / Editorial Graphic Designer',
    organisation: 'Century One Publishing',
    period: 'May 2015 – May 2019',
    location: 'St Albans, Hertfordshire',
    group: 'editorial_brand',
    bullets: [
      'Pioneered the UK membership & trade union sector’s first-ever Augmented Reality (AR) enabled magazine in 2018/19.',
      'PPA Awards Finalist for Cover of the Year (2017, Geoscientist) and Membership Magazine of the Year (2016, Scope).',
      'Art-directed Geoscientist magazine for the Geological Society of London across 28+ monthly issues (May 2015 – Dec 2017).',
      'Founded and grew social channels to 15,000+ followers while establishing brand templates and pre-press QA.',
    ],
  },
  {
    id: 'role-jt-holiday',
    title: 'Web / Graphic Designer',
    organisation: 'JT Holiday Group',
    period: 'Nov 2014 – May 2015',
    location: 'London',
    group: 'editorial_brand',
    bullets: [
      'Redesigned corporate travel websites, responsive HTML emails, national press adverts, and luxury holiday brochures.',
    ],
  },
];

const HEART_NEURO_VECTORS = [
  {
    title: 'Sensory Needs',
    desc: 'Sound, light, touch & crowd thresholds',
    detail: 'Matches partners across acoustic, lighting, tactile, and social-density tolerances.',
  },
  {
    title: 'Neuro-Type',
    desc: 'Autism, ADHD, AuDHD, Dyspraxia, HSP',
    detail: 'Supports explicit communication preferences without forcing neurotypical masking.',
  },
  {
    title: 'Lifestyle Choices',
    desc: 'Sensory routines & low-stress dating',
    detail: 'Aligns recovery needs, daily rhythm, and quiet parallel-play meetup pacing.',
  },
  {
    title: 'Entertainment',
    desc: 'Special interests, hyperfixations & arts',
    detail: 'Celebrates deep-dive passions and shared curiosity over generic small talk.',
  },
  {
    title: 'Music Tastes',
    desc: 'Auditory comforts & acoustic pacing',
    detail: 'Curates compatible soundscapes and concert/venue volume boundaries.',
  },
  {
    title: 'Dietary Needs',
    desc: 'Sensory food textures & comfort foods',
    detail: 'Respects safe foods, texture sensitivities, and thoughtful restaurant selection.',
  },
  {
    title: 'Cultural Roots',
    desc: 'Shared traditions & background',
    detail: 'Honours family rhythms, cultural nuance, and lived community values.',
  },
  {
    title: 'Core Values',
    desc: 'Zero masking & mutual emotional safety',
    detail: 'Prioritises direct kindness, clear boundaries, and authentic long-term trust.',
  },
];

const KEY_ACHIEVEMENTS = [
  'Leading product design & development of Heart Neuro (heartneuro.love) — AI neurodivergent platform pairing by sensory thresholds and core values.',
  'Pioneered the UK membership & trade union sector’s first Augmented Reality (AR) enabled print publication (Century One / BDA, 2018/19).',
  'Two-time PPA Awards Finalist: Cover of the Year (Business, 2017 · Geoscientist) and Membership Magazine of the Year (2016 · Scope).',
  'Crafted digital visual assets for Commonwealth Secretariat summits attended by members of the Royal Family and High Commissioners.',
  'Delivered responsive HTML email campaigns consistently achieving 45% open rates and scaled audiences to 15,000+ followers.',
  'Spearheaded public-sector WCAG accessibility compliance for Transport for London’s On Route (Issue 25) and Metro commuter spreads.',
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
    if (!el) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -28px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div
      ref={ref}
      style={
        reducedMotion
          ? undefined
          : {
              transitionDelay: `${delayMs}ms`,
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }
      }
      className={`cv-reveal-item transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } ${className}`}
    >
      {children}
    </div>
  );
};

export const LuxuryWhiteCVPortfolio: React.FC<LuxuryWhiteCVPortfolioProps> = ({
  onRegisterClick,
  onPortalEnter,
  reducedMotion = false,
}) => {
  const [sculptureMode, setSculptureMode] = useState<SculptureFormMode>('helix');
  const [inspectedStudyIds, setInspectedStudyIds] = useState<Record<string, boolean>>({});
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [heroStageTab, setHeroStageTab] = useState<'motion' | 'qr'>('motion');
  const [chromaUnlockedAll, setChromaUnlockedAll] = useState<boolean>(false);
  const [activeWorkFilter, setActiveWorkFilter] = useState<
    'all' | 'product_ar' | 'global_civic' | 'editorial_ppa' | 'brand_motion'
  >('all');
  const [activeRoleFilter, setActiveRoleFilter] = useState<
    'all' | 'leadership' | 'global_civic' | 'editorial_brand'
  >('all');
  const [expandedRoles, setExpandedRoles] = useState<Record<string, boolean>>({
    'role-heart-neuro': true,
    'role-commonwealth': true,
    'role-century-one': true,
  });
  const [activeCaseStudy, setActiveCaseStudy] = useState<FeaturedCaseStudy | null>(null);
  const [activeSlideIdx, setActiveSlideIdx] = useState<number>(0);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [selectedVectorIdx, setSelectedVectorIdx] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const audioUnlockedOnceRef = useRef<boolean>(false);

  const ensureEntryAudio = () => {
    if (!audioUnlockedOnceRef.current) {
      audioUnlockedOnceRef.current = true;
      onPortalEnter?.();
    }
  };

  useEffect(() => {
    QRCode.toDataURL('https://jonnycoke.com/', {
      width: 240,
      margin: 1,
      color: {
        dark: '#0a0a0b',
        light: '#ffffff',
      },
    })
      .then(url => setQrCodeUrl(url))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!activeCaseStudy) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveCaseStudy(null);
      } else if (e.key === 'ArrowRight') {
        const idx = FEATURED_CASE_STUDIES.findIndex(s => s.id === activeCaseStudy.id);
        const next = FEATURED_CASE_STUDIES[(idx + 1) % FEATURED_CASE_STUDIES.length];
        setActiveCaseStudy(next);
        setActiveSlideIdx(0);
      } else if (e.key === 'ArrowLeft') {
        const idx = FEATURED_CASE_STUDIES.findIndex(s => s.id === activeCaseStudy.id);
        const prev =
          FEATURED_CASE_STUDIES[(idx - 1 + FEATURED_CASE_STUDIES.length) % FEATURED_CASE_STUDIES.length];
        setActiveCaseStudy(prev);
        setActiveSlideIdx(0);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCaseStudy]);

  const handleOpenStudy = (study: FeaturedCaseStudy) => {
    ensureEntryAudio();
    soundEngine.playClick();
    setInspectedStudyIds(prev => ({ ...prev, [study.id]: true }));
    setActiveCaseStudy(study);
    setActiveSlideIdx(0);
  };

  const handleCopy = (field: 'email' | 'phone', val: string) => {
    ensureEntryAudio();
    soundEngine.playClick();
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2000);
  };

  const scrollToSection = (id: string) => {
    ensureEntryAudio();
    soundEngine.playClick();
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

  const getFibonacciGridClass = (_study: FeaturedCaseStudy, index: number) => {
    if (activeWorkFilter !== 'all') {
      if (filteredStudies.length === 1) return 'lg:col-span-13';
      if (filteredStudies.length === 3) {
        return index === 1 ? 'lg:col-span-5' : 'lg:col-span-4';
      }
      return index % 2 === 0 ? 'lg:col-span-8' : 'lg:col-span-5';
    }
    if (index === 0) return 'lg:col-span-8';
    if (index === 1) return 'lg:col-span-5';
    if (index === 2) return 'lg:col-span-4';
    if (index === 3) return 'lg:col-span-5';
    if (index === 4) return 'lg:col-span-4';
    if (index === 5) return 'lg:col-span-8';
    if (index === 6) return 'lg:col-span-5';
    if (index === 7) return 'lg:col-span-5';
    return 'lg:col-span-8';
  };

  const inspectedCount = Object.keys(inspectedStudyIds).length;
  const totalStudiesCount = FEATURED_CASE_STUDIES.length;

  return (
    <div
      onClickCapture={() => {
        ensureEntryAudio();
        onRegisterClick();
      }}
      className="min-h-screen w-full max-w-full bg-[#f8f8f6] text-[#0a0a0b] font-sans-clean antialiased selection:bg-[#ff4d00]/20 selection:text-[#0a0a0b] relative overflow-x-clip"
    >
      {/* Top Scroll Progress Hairline */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-black/5 pointer-events-none">
        <div
          className="h-full origin-left bg-[#ff4d00] transition-transform duration-150"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* STRICT 3-ZONE ARCHITECTURAL HEADER */}
      <header className="sticky top-0 z-40 bg-[#f8f8f6]/95 border-b border-black/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand Wordmark & Official Monogram */}
          <button
            type="button"
            onClick={() => {
              ensureEntryAudio();
              soundEngine.playClick();
              window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
            }}
            className="group flex items-center gap-3 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ff4d00]"
          >
            <img
              src="./image.png?v=3"
              alt="Jonny Coke Monogram"
              className="w-6 h-8 sm:w-7 sm:h-9 object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <span className="font-architectural-display text-base sm:text-xl font-extrabold tracking-[-0.03em] text-[#0a0a0b] whitespace-nowrap shrink-0">
              jonnycoke.com
            </span>
          </button>

          {/* Zone 2: Minimal Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#4a4a50]"
          >
            <button
              type="button"
              onClick={() => scrollToSection('cv-selected-works')}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#0a0a0b] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#ff4d00] hover:after:w-full after:transition-all after:duration-200 cursor-pointer"
            >
              Selected Work
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('cv-heart-neuro')}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#0a0a0b] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#ff4d00] hover:after:w-full after:transition-all after:duration-200 cursor-pointer"
            >
              Heart Neuro
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('cv-dossier')}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#0a0a0b] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#ff4d00] hover:after:w-full after:transition-all after:duration-200 cursor-pointer"
            >
              Curriculum Vitae
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('cv-capabilities')}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#0a0a0b] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#ff4d00] hover:after:w-full after:transition-all after:duration-200 cursor-pointer"
            >
              Credentials
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <a
              href="./assets/aistudio/JONNY_COKE_-_CV_ec387706.pdf"
              download="JONNY_COKE_CV.pdf"
              onClick={() => {
                ensureEntryAudio();
                soundEngine.playClick();
              }}
              className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-[#0a0a0b] hover:bg-[#ff4d00] text-white text-xs font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV</span>
            </a>
          </div>
        </div>

        {/* Compact Mobile Sub-Navigation */}
        <nav
          aria-label="Mobile sections"
          className="md:hidden border-t border-black/10 px-4 py-2 flex items-center justify-between gap-2 text-xs font-medium text-[#4a4a50] overflow-x-auto"
        >
          <button
            type="button"
            onClick={() => scrollToSection('cv-selected-works')}
            className="py-1 px-1.5 whitespace-nowrap shrink-0 hover:text-[#ff4d00]"
          >
            Work
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('cv-heart-neuro')}
            className="py-1 px-1.5 whitespace-nowrap shrink-0 hover:text-[#ff4d00]"
          >
            Heart Neuro
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('cv-dossier')}
            className="py-1 px-1.5 whitespace-nowrap shrink-0 hover:text-[#ff4d00]"
          >
            CV
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('cv-capabilities')}
            className="py-1 px-1.5 whitespace-nowrap shrink-0 hover:text-[#ff4d00]"
          >
            Credentials
          </button>
        </nav>
      </header>

      <main className="w-full max-w-full">
        {/* SECTION 1: GENERATIVE 3D WIREFRAME HERO ARCHITECTURE */}
        <section className="relative w-full min-h-[calc(100dvh-5rem)] flex flex-col justify-between border-b border-black/10 overflow-hidden bg-[#f8f8f6]">
          {/* Subtle Warm Radial Gradients */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 68% 42%, rgba(255, 77, 0, 0.14) 0%, rgba(255, 168, 102, 0.08) 32%, rgba(248, 248, 246, 0) 68%), radial-gradient(circle at 18% 82%, rgba(255, 115, 56, 0.07) 0%, transparent 52%)',
            }}
          />

          {/* Fine Vertical Structural Gridlines */}
          <div aria-hidden="true" className="absolute inset-0 max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 pointer-events-none">
            <div className="h-full w-full grid grid-cols-2 lg:grid-cols-4 border-x border-black/[0.06]">
              <div className="border-r border-black/[0.06]" />
              <div className="border-r border-black/[0.06] hidden lg:block" />
              <div className="border-r border-black/[0.06] hidden lg:block" />
            </div>
          </div>

          {/* LAYER 1: Mid-Depth Architectural Display Wordmark fading behind 3D sculpture */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-[14%] sm:top-[11%] lg:top-[8%] z-0 pointer-events-none select-none overflow-hidden px-4 sm:px-8 lg:px-12"
          >
            <div className="max-w-[1380px] mx-auto">
              <div
                style={{
                  maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.92) 15%, rgba(0,0,0,0.18) 88%, rgba(0,0,0,0) 100%)',
                  WebkitMaskImage:
                    'linear-gradient(180deg, rgba(0,0,0,0.92) 15%, rgba(0,0,0,0.18) 88%, rgba(0,0,0,0) 100%)',
                }}
                className="font-architectural-display font-extrabold uppercase tracking-[-0.055em] leading-[0.84] text-[#0a0a0b]/[0.11] text-[15vw] sm:text-[13.5vw] lg:text-[9.2rem] xl:text-[10.8rem]"
              >
                JONNY
                <br />
                COKE
              </div>
            </div>
          </div>

          {/* LAYER 2: REAL-TIME THREE.JS GENERATIVE ORANGE WIREFRAME SCULPTURE */}
          <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center lg:justify-end">
            <div className="w-full h-[54vh] sm:h-[64vh] lg:w-[66%] lg:h-[82vh] max-w-[920px] -mt-12 sm:-mt-8 lg:mt-0 lg:mr-4">
              <GenerativeWireframeSculpture
                mode={sculptureMode}
                scrollProgress={scrollProgress}
                reducedMotion={reducedMotion}
              />
            </div>
          </div>

          {/* LAYER 3: CRISP FOREGROUND EDITORIAL THESIS & BESPOKE INTERACTIVE CONTROLS */}
          <div className="relative z-20 max-w-[1380px] w-full mx-auto px-4 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-6 flex-1 flex flex-col justify-between gap-10 pointer-events-none">
            {/* Top Editorial Spec Line */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#4a4a50] pointer-events-auto">
              <span className="font-mono tracking-wide">
                Jonathan Coke · Senior Graphic, Digital &amp; Motion Designer
              </span>
              <span className="font-mono tabular-nums text-[#0a0a0b]">
                London, UK · 25+ Years
              </span>
            </div>

            {/* Bottom Split: Dominant Display Headline + Distinct Work Reel & Sculpture Selector */}
            <div className="pt-28 sm:pt-36 lg:pt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-5 pointer-events-auto min-w-0">
                <h1
                  style={{ textWrap: 'balance' }}
                  className="font-architectural-display text-[2.15rem] sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-[-0.04em] leading-[0.98] text-[#0a0a0b]"
                >
                  Visual systems shaped for{' '}
                  <span className="text-[#ff4d00]">perception</span>, motion &amp; clarity.
                </h1>

                <p className="text-sm sm:text-base text-[#3f3f46] leading-relaxed max-w-xl font-normal">
                  Twenty-five years directing editorial print, Augmented Reality publications, public-sector
                  accessibility for Transport for London and the Commonwealth, and neurodivergent AI product design.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection('cv-selected-works')}
                    className="group px-6 py-3 rounded-full bg-[#0a0a0b] hover:bg-[#ff4d00] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2.5 transition-all duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap"
                  >
                    <span>Explore Selected Works</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenStudy(FEATURED_CASE_STUDIES[0])}
                    className="px-5 py-3 rounded-full border border-black/15 bg-white/90 hover:bg-white hover:border-[#ff4d00] text-[#0a0a0b] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5 fill-current text-[#ff4d00]" />
                    <span>Watch AR Print Film</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Bespoke Featured Plate Card + 3D Geometry Controls */}
              <div className="lg:col-span-5 flex flex-col lg:items-end justify-end gap-3.5 pointer-events-auto min-w-0">
                <button
                  type="button"
                  onClick={() => handleOpenStudy(FEATURED_CASE_STUDIES[0])}
                  className="group/peek hidden sm:flex items-center gap-3.5 p-2.5 pr-4 rounded-2xl bg-white/90 border border-black/10 hover:border-[#ff4d00] transition-all duration-200 cursor-pointer max-w-[340px] text-left"
                >
                  <div className="w-16 h-12 rounded-xl overflow-hidden bg-[#121214] shrink-0 border border-black/10">
                    <video
                      src="./videos/dtcover1-ar.mp4"
                      poster="./portfolio/dt_magazine_cover.png"
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-mono text-[#ff4d00] font-semibold">
                      Featured · 01 AR Print
                    </div>
                    <div className="text-xs font-bold text-[#0a0a0b] truncate">
                      Dietetics Today Live Cover
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#71717a] group-hover/peek:text-[#ff4d00] shrink-0 transition-colors" />
                </button>

                <div
                  role="group"
                  aria-label="Generative 3D sculpture form"
                  className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white/90 border border-black/10 max-w-full"
                >
                  {[
                    { id: 'helix', label: 'Golden Helix' },
                    { id: 'mobius', label: 'Möbius Fold' },
                    { id: 'sensory', label: 'Sensory Field' },
                  ].map(opt => {
                    const active = sculptureMode === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          ensureEntryAudio();
                          soundEngine.playClick();
                          setSculptureMode(opt.id as SculptureFormMode);
                        }}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                          active
                            ? 'bg-[#ff4d00] text-white'
                            : 'text-[#4a4a50] hover:text-[#0a0a0b]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Full-Width Hairline Impact Ledger */}
          <div className="relative z-20 border-t border-black/10 bg-[#f8f8f6]/85">
            <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-black/10">
              {[
                { value: '25+ YRS', label: 'Graphic, Digital & Motion Craft' },
                { value: '2x Finalist', label: 'PPA Magazine Awards' },
                { value: '45%', label: 'Commonwealth Email Open Uplift' },
                { value: '1st in Sector', label: 'UK AR Print Publication' },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  className={`py-4 sm:py-5 ${i > 0 ? 'lg:pl-8' : ''} ${
                    i % 2 === 1 ? 'pl-4 border-l border-black/10 lg:border-l' : 'pr-4'
                  } min-w-0`}
                >
                  <div className="font-architectural-display text-lg sm:text-2xl font-extrabold tracking-tight text-[#0a0a0b] tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[#52525b] mt-0.5 truncate">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* QUIET EDITORIAL MARQUEE DIVIDER */}
        <div className="py-3.5 border-b border-black/10 bg-white overflow-hidden select-none" aria-hidden="true">
          <div className="cv-marquee-track text-xs tracking-[0.18em] uppercase text-[#52525b] font-medium">
            {[0, 1].map(loop => (
              <div key={loop} className="flex items-center gap-8 pr-8 whitespace-nowrap">
                <span>Heart Neuro Sensory AI</span>
                <span className="text-[#ff4d00]">·</span>
                <span>PPA Cover of the Year Finalist</span>
                <span className="text-[#ff4d00]">·</span>
                <span>UK Sector-First AR Magazine</span>
                <span className="text-[#ff4d00]">·</span>
                <span>Commonwealth Secretariat</span>
                <span className="text-[#ff4d00]">·</span>
                <span>Transport for London</span>
                <span className="text-[#ff4d00]">·</span>
                <span>DeWalt &amp; Stanley Workwear</span>
                <span className="text-[#ff4d00]">·</span>
                <span>Motorsport Network</span>
                <span className="text-[#ff4d00]">·</span>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: SELECTED WORKS EXHIBITION (ARCHITECTURAL BENTO + MONOCHROME-TO-CHROMA REVEAL) */}
        <section
          id="cv-selected-works"
          className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-24 lg:py-28 border-b border-black/10 scroll-mt-20"
        >
          <RevealBlock reducedMotion={reducedMotion}>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 sm:mb-14">
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs font-mono tracking-wider text-[#ff4d00] font-semibold">
                  01 / Selected Commissions · 01 — 09
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="font-architectural-display text-2xl sm:text-5xl font-extrabold tracking-[-0.035em] text-[#0a0a0b]"
                >
                  Groundbreaking &amp; award-nominated works.
                </h2>
                <p className="text-sm sm:text-base text-[#52525b] leading-relaxed">
                  Archival monochrome frames ignite into full studio colour on hover or inspection. Select any
                  plate to view motion reels, spreads, and verified metrics.
                </p>

                {/* Crisp Unboxed Portfolio Discovery Meter */}
                <div className="pt-2 max-w-sm space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono text-[#52525b] tabular-nums">
                    <span>
                      {inspectedCount === totalStudiesCount
                        ? 'Full Portfolio Explored ✓'
                        : 'Commission Discovery'}
                    </span>
                    <span className={inspectedCount > 0 ? 'text-[#ff4d00] font-semibold' : 'text-[#71717a]'}>
                      {inspectedCount} / {totalStudiesCount} Explored
                    </span>
                  </div>
                  <div className="h-[2px] w-full bg-black/10 overflow-hidden">
                    <div
                      className="h-full origin-left bg-[#ff4d00] transition-transform duration-500 ease-out"
                      style={{ transform: `scaleX(${Math.max(0.05, inspectedCount / totalStudiesCount)})` }}
                    />
                  </div>
                </div>
              </div>

              {/* Filter Tabs + Monochrome/Chroma Toggle */}
              <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto max-w-full">
                <div className="flex flex-wrap items-center gap-1 p-1 bg-white rounded-full border border-black/10 max-w-full">
                  {[
                    { id: 'all', label: 'All Works (9)' },
                    { id: 'product_ar', label: 'AR & Product' },
                    { id: 'global_civic', label: 'Global & Civic' },
                    { id: 'editorial_ppa', label: 'Editorial & PPA' },
                    { id: 'brand_motion', label: 'Brand & Motion' },
                  ].map(tab => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        ensureEntryAudio();
                        soundEngine.playClick();
                        setActiveWorkFilter(tab.id as typeof activeWorkFilter);
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                        activeWorkFilter === tab.id
                          ? 'bg-[#0a0a0b] text-white'
                          : 'text-[#52525b] hover:text-[#0a0a0b]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    ensureEntryAudio();
                    soundEngine.playClick();
                    setChromaUnlockedAll(prev => !prev);
                  }}
                  className={`px-4 py-2 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                    chromaUnlockedAll
                      ? 'bg-[#ff4d00] border-[#ff4d00] text-white'
                      : 'bg-white border-black/15 text-[#0a0a0b] hover:border-[#ff4d00]'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{chromaUnlockedAll ? 'Colour Active' : 'Illuminate Colour'}</span>
                </button>
              </div>
            </div>
          </RevealBlock>

          {/* FIBONACCI 13-COLUMN ARCHITECTURAL BENTO GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-13 gap-6 lg:gap-7">
            {filteredStudies.map((study, idx) => {
              const spanClass = getFibonacciGridClass(study, idx);
              const isLeadOrWide = study.fibonacciSpan === 'lead' || study.fibonacciSpan === 'wide';
              const isInspected = !!inspectedStudyIds[study.id];
              const isIlluminated = chromaUnlockedAll || isInspected;

              return (
                <RevealBlock
                  key={`${activeWorkFilter}-${study.id}`}
                  delayMs={(idx % 3) * 55}
                  reducedMotion={reducedMotion}
                  className={`${spanClass} min-w-0`}
                >
                  <article
                    onClick={() => handleOpenStudy(study)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleOpenStudy(study);
                      }
                    }}
                    className={`group h-full rounded-2xl border transition-all duration-500 ease-out overflow-hidden flex flex-col cursor-pointer hover:-translate-y-1 active:scale-[0.992] focus-visible:outline-2 focus-visible:outline-[#ff4d00] ${
                      isIlluminated
                        ? 'bg-white border-black/15 hover:border-[#ff4d00]/60 shadow-[0_24px_60px_-28px_rgba(10,10,11,0.16)]'
                        : 'bg-white border-black/10 hover:border-[#ff4d00]/50 hover:shadow-[0_24px_60px_-28px_rgba(10,10,11,0.16)]'
                    }`}
                  >
                    {/* Visual Media Frame */}
                    <div
                      className={`relative w-full overflow-hidden bg-[#121214] ${
                        isLeadOrWide ? 'aspect-[16/9]' : 'aspect-[16/10]'
                      }`}
                    >
                      {study.previewVideoUrl ? (
                        <video
                          src={study.previewVideoUrl}
                          poster={study.imageUrl}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] ${
                            isIlluminated
                              ? 'grayscale-0 contrast-100'
                              : 'grayscale contrast-[1.06] group-hover:grayscale-0 group-hover:contrast-100 group-focus-visible:grayscale-0'
                          }`}
                        />
                      ) : failedImages[study.id] ? (
                        <div className="w-full h-full bg-[#f0efe9] flex flex-col items-center justify-center p-6 text-center text-[#52525b]">
                          <FileText className="w-8 h-8 mb-2 text-[#ff4d00]" />
                          <span className="text-sm font-semibold">{study.title}</span>
                        </div>
                      ) : (
                        <img
                          src={study.imageUrl}
                          alt={study.title}
                          loading="lazy"
                          onError={() => setFailedImages(prev => ({ ...prev, [study.id]: true }))}
                          className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] ${
                            isIlluminated
                              ? 'grayscale-0 contrast-100'
                              : 'grayscale contrast-[1.06] group-hover:grayscale-0 group-hover:contrast-100 group-focus-visible:grayscale-0'
                          }`}
                          referrerPolicy="no-referrer"
                        />
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                      {/* Top Unboxed Metadata Row */}
                      <div className="absolute top-4 left-5 right-5 flex items-center justify-between text-xs text-white/90">
                        <span className="font-mono font-semibold tabular-nums tracking-wide">
                          {study.indexNum} · {study.timeframe}
                          {isInspected ? ' · Inspected ✓' : ''}
                        </span>
                        <span className="font-medium text-white/80">
                          {study.gallerySlides.length > 1
                            ? `${study.gallerySlides.length} Views`
                            : study.videoUrl
                            ? 'Motion Film'
                            : 'Case Study'}
                        </span>
                      </div>

                      {/* Bottom Title & Affordance Icon */}
                      <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4 text-white">
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-orange-200/95 truncate">
                            {study.discipline}
                            {study.awardNote ? ` · ${study.awardNote}` : ''}
                          </div>
                          <h3 className="font-architectural-display text-lg sm:text-xl font-bold tracking-tight mt-0.5 leading-snug">
                            {study.title}
                          </h3>
                        </div>
                        <span className="w-10 h-10 rounded-full bg-white/15 border border-white/25 flex items-center justify-center shrink-0 group-hover:bg-[#ff4d00] group-hover:border-[#ff4d00] group-hover:text-white transition-colors duration-300">
                          {study.videoUrl ? (
                            <Play className="w-4 h-4 fill-current" />
                          ) : (
                            <ArrowUpRight className="w-4 h-4" />
                          )}
                        </span>
                      </div>
                    </div>

                    {/* Structural Copy & Metrics */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-2">
                        <div
                          className={`text-xs font-semibold transition-colors duration-300 ${
                            isIlluminated
                              ? 'text-[#ff4d00]'
                              : 'text-[#52525b] group-hover:text-[#ff4d00]'
                          }`}
                        >
                          {study.organisation} · {study.role}
                        </div>
                        <p className="text-sm text-[#52525b] leading-relaxed">{study.summary}</p>
                      </div>

                      <div className="space-y-4">
                        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-black/10">
                          {study.metrics.map(m => (
                            <div key={m.label}>
                              <div className="text-sm sm:text-base font-bold text-[#0a0a0b] tabular-nums">
                                {m.value}
                              </div>
                              <div className="text-[11px] text-[#71717a] mt-0.5">{m.label}</div>
                            </div>
                          ))}
                        </div>

                        <div className="pt-3 border-t border-black/10 flex items-center justify-between gap-2 text-xs text-[#71717a]">
                          <span className="truncate">{study.tagsLine}</span>
                          <span className="font-semibold text-[#0a0a0b] group-hover:text-[#ff4d00] whitespace-nowrap shrink-0 transition-colors">
                            {isInspected ? 'Revisit Work →' : 'Inspect Monograph →'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                </RevealBlock>
              );
            })}
          </div>
        </section>

        {/* SECTION 3: HEART NEURO — PRODUCT ARCHITECTURE MATRIX */}
        <section
          id="cv-heart-neuro"
          className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-24 border-b border-black/10 scroll-mt-20"
        >
          <RevealBlock reducedMotion={reducedMotion}>
            <div className="rounded-2xl border border-black/10 bg-gradient-to-br from-white via-[#fcfbf9] to-[#fff4ee] p-6 sm:p-10 lg:p-12 space-y-8 sm:space-y-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-black/10 pb-6">
                <div className="space-y-1.5">
                  <div className="text-xs font-mono font-semibold text-[#ff4d00]">
                    02 / Product &amp; AI Architecture · Jun 2026 – Present
                  </div>
                  <h2 className="font-architectural-display text-2xl sm:text-4xl font-extrabold text-[#0a0a0b] tracking-tight">
                    Heart Neuro · Sensory-First Compatibility
                  </h2>
                  <p className="text-sm text-[#52525b]">
                    Sole Product Designer &amp; Developer · 8-Vector Neurodivergent Dating System
                  </p>
                </div>
                <a
                  href="https://heartneuro.love"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0a0a0b] hover:text-[#ff4d00] whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>heartneuro.love</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-13 gap-6 items-stretch">
                <div className="lg:col-span-5 min-w-0 rounded-xl bg-white border border-black/10 p-5 sm:p-6 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="text-xs font-mono font-semibold text-[#52525b]">
                      Architectural Thesis
                    </div>
                    <ul className="space-y-3 text-sm text-[#52525b]">
                      <li>
                        <span className="font-semibold text-[#0a0a0b]">× Generic Swipe Apps:</span> Bio
                        stickers induce swipe-burnout and Rejection Sensitive Dysphoria.
                      </li>
                      <li>
                        <span className="font-semibold text-[#ff4d00]">+ 8-Vector Sensory Matching:</span>{' '}
                        Pairs members via sound, light, touch, crowd thresholds, and neuro-type.
                      </li>
                      <li>
                        <span className="font-semibold text-[#ff4d00]">+ 60-Min Timer &amp; Parallel Play:</span>{' '}
                        Code-enforced boundaries relieving social stamina anxiety.
                      </li>
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenStudy(FEATURED_CASE_STUDIES[1])}
                    className="w-full py-2.5 px-4 rounded-full border border-black/15 bg-[#f8f8f6] hover:bg-[#0a0a0b] hover:text-white text-xs font-semibold text-[#0a0a0b] inline-flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <span>Inspect Live App UI Screens</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="lg:col-span-8 min-w-0 flex flex-col justify-between space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {HEART_NEURO_VECTORS.map((vec, i) => {
                      const isSelected = selectedVectorIdx === i;
                      return (
                        <button
                          key={vec.title}
                          type="button"
                          onClick={() => {
                            ensureEntryAudio();
                            soundEngine.playClick();
                            setSelectedVectorIdx(i);
                          }}
                          className={`text-left p-4 rounded-xl border transition-all duration-200 active:scale-[0.98] cursor-pointer ${
                            isSelected
                              ? 'bg-white border-[#ff4d00] shadow-xs -translate-y-0.5'
                              : 'bg-white/80 border-black/10 hover:bg-white hover:border-black/25 hover:-translate-y-0.5'
                          }`}
                        >
                          <div className="text-xs font-bold text-[#0a0a0b]">{vec.title}</div>
                          <div className="text-xs text-[#52525b] mt-1 leading-snug">{vec.desc}</div>
                        </button>
                      );
                    })}
                  </div>

                  <div
                    key={selectedVectorIdx}
                    className="atelier-panel-swap p-4 rounded-xl bg-white border border-black/10 text-xs sm:text-sm text-[#3f3f46] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <span className="font-semibold text-[#ff4d00]">
                        {HEART_NEURO_VECTORS[selectedVectorIdx].title}:
                      </span>{' '}
                      {HEART_NEURO_VECTORS[selectedVectorIdx].detail}
                    </div>
                    <span className="text-[11px] font-mono text-[#71717a] whitespace-nowrap shrink-0 tabular-nums">
                      Vector 0{selectedVectorIdx + 1} / 08
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </RevealBlock>
        </section>

        {/* SECTION 4: INTEGRATED CURRICULUM VITAE LEDGER & AR QR STAGE */}
        <section
          id="cv-dossier"
          className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-24 border-b border-black/10 scroll-mt-20 space-y-14 sm:space-y-16"
        >
          {/* Profile Masthead + Monogram Motion / AR QR Split */}
          <RevealBlock reducedMotion={reducedMotion}>
            <div className="grid grid-cols-1 lg:grid-cols-13 gap-8 lg:gap-10 items-stretch">
              <div className="lg:col-span-8 min-w-0 flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border border-black/15 bg-white shrink-0">
                      <img
                        src="./assets/cv/cv_img_9.jpg"
                        alt="Jonathan Coke portrait"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <p className="text-xs font-mono font-semibold text-[#ff4d00]">
                        03 / Curriculum Vitae · Integrated Dossier
                      </p>
                      <h2 className="font-architectural-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0a0a0b]">
                        Jonathan Coke
                      </h2>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#52525b]">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#71717a] shrink-0" />
                          Wembley, London, UK
                        </span>
                        <span aria-hidden="true">·</span>
                        <a
                          href="https://heartneuro.love"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#ff4d00] hover:underline"
                        >
                          heartneuro.love
                        </a>
                        <span aria-hidden="true">·</span>
                        <a
                          href="https://jonnycoke.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[#0a0a0b] hover:text-[#ff4d00] transition-colors"
                        >
                          jonnycoke.com
                        </a>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-[#52525b] leading-relaxed max-w-3xl">
                    Every role, metric, and archival citation maps 1:1 to Jonathan Coke’s official 4-page
                    Curriculum Vitae—spanning Heart Neuro, the Commonwealth Secretariat, Transport for London,
                    DeWalt &amp; Stanley, Motorsport Network, and Century One Publishing.
                  </p>
                </div>

                {/* Recruiter Action & Direct Contact Row */}
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <a
                    href="./assets/aistudio/JONNY_COKE_-_CV_ec387706.pdf"
                    download="JONNY_COKE_CV.pdf"
                    onClick={() => {
                      ensureEntryAudio();
                      soundEngine.playClick();
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0a0a0b] hover:bg-[#ff4d00] text-white text-xs font-semibold transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download 4-Page PDF CV</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy('email', 'info@jonnycoke.com')}
                    className="px-4 py-2.5 rounded-full border border-black/15 bg-white hover:border-[#ff4d00] text-[#0a0a0b] text-xs font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Mail className="w-3.5 h-3.5 text-[#71717a]" />
                    )}
                    <span>{copiedField === 'email' ? 'Copied Email' : 'info@jonnycoke.com'}</span>
                    <Copy className="w-3 h-3 text-[#71717a]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy('phone', '07886 006469')}
                    className="px-4 py-2.5 rounded-full border border-black/15 bg-white hover:border-[#ff4d00] text-[#0a0a0b] text-xs font-medium inline-flex items-center gap-2 transition-colors cursor-pointer tabular-nums"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Phone className="w-3.5 h-3.5 text-[#71717a]" />
                    )}
                    <span>{copiedField === 'phone' ? 'Copied' : '07886 006469'}</span>
                  </button>
                </div>
              </div>

              {/* Fibonacci 5 Columns: Identity Film & AR QR Plate */}
              <div className="lg:col-span-5 min-w-0 flex">
                <div className="w-full min-w-0 rounded-2xl border border-black/10 bg-white p-4 sm:p-5 flex flex-col justify-between gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-[#52525b] tabular-nums">
                      Monogram Reel &amp; AR QR
                    </span>
                    <div className="flex items-center gap-1 p-1 rounded-full bg-[#f8f8f6] border border-black/10">
                      <button
                        type="button"
                        onClick={() => {
                          ensureEntryAudio();
                          soundEngine.playClick();
                          setHeroStageTab('motion');
                        }}
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          heroStageTab === 'motion'
                            ? 'bg-[#0a0a0b] text-white'
                            : 'text-[#52525b] hover:text-[#0a0a0b]'
                        }`}
                      >
                        Identity Film
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          ensureEntryAudio();
                          soundEngine.playClick();
                          setHeroStageTab('qr');
                        }}
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1 ${
                          heroStageTab === 'qr'
                            ? 'bg-[#0a0a0b] text-white'
                            : 'text-[#52525b] hover:text-[#0a0a0b]'
                        }`}
                      >
                        <QrCode className="w-3 h-3" />
                        <span>AR QR</span>
                      </button>
                    </div>
                  </div>

                  {heroStageTab === 'motion' ? (
                    <button
                      key="stage-motion"
                      type="button"
                      onClick={() => handleOpenStudy(FEATURED_CASE_STUDIES[0])}
                      className="atelier-panel-swap relative w-full min-w-0 h-[210px] sm:h-[230px] lg:flex-1 rounded-xl overflow-hidden border border-black/10 bg-[#121214] text-left cursor-pointer group/video focus-visible:outline-2 focus-visible:outline-[#ff4d00]"
                    >
                      <video
                        src="./assets/aistudio/background-loop_61a5c01d.mp4"
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover/video:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3 text-white">
                        <div className="min-w-0">
                          <div className="text-[11px] font-medium text-orange-200 truncate">
                            Monogram Motion Loop
                          </div>
                          <div className="text-sm font-semibold mt-0.5 truncate">
                            Watch Sector-First AR Magazine
                          </div>
                        </div>
                        <span className="w-9 h-9 rounded-full bg-white/15 border border-white/30 flex items-center justify-center shrink-0 group-hover/video:bg-[#ff4d00] group-hover/video:border-[#ff4d00] transition-colors">
                          <Play className="w-3.5 h-3.5 fill-current" />
                        </span>
                      </div>
                    </button>
                  ) : (
                    <div
                      key="stage-qr"
                      className="atelier-panel-swap w-full min-w-0 min-h-[210px] lg:flex-1 rounded-xl border border-black/10 bg-[#f8f8f6] p-5 flex flex-col items-center justify-center text-center"
                    >
                      <div className="p-2.5 rounded-xl border border-black/10 bg-white mb-3">
                        {qrCodeUrl ? (
                          <img
                            src={qrCodeUrl}
                            alt="QR Code for Jonathan Coke 3D AR Portfolio"
                            className="w-28 h-28 object-contain"
                          />
                        ) : (
                          <div className="w-28 h-28 bg-black/5 rounded-lg animate-pulse" />
                        )}
                      </div>
                      <div className="text-sm font-semibold text-[#ff4d00]">
                        3D AR Experience · Scan with Phone
                      </div>
                      <p className="text-xs text-[#52525b] mt-1">
                        Synced with CV Page 1 · jonnycoke.com
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </RevealBlock>

          {/* Key Career Achievements Ledger */}
          <RevealBlock reducedMotion={reducedMotion}>
            <div className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8 space-y-4">
              <div className="text-xs font-mono font-semibold text-[#52525b]">
                Key Career Achievements
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                {KEY_ACHIEVEMENTS.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 py-2 border-b border-black/10">
                    <span className="font-bold text-sm leading-6 shrink-0 text-[#ff4d00]">+</span>
                    <p className="text-sm text-[#52525b] leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </RevealBlock>

          {/* Interactive 10-Role Experience Timeline */}
          <RevealBlock reducedMotion={reducedMotion}>
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <p className="text-xs font-mono font-semibold text-[#ff4d00] tabular-nums">
                    2014 – Present
                  </p>
                  <h3 className="font-architectural-display text-2xl sm:text-3xl font-extrabold text-[#0a0a0b] tracking-tight mt-1">
                    Professional Experience &amp; Leadership
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-1 p-1 bg-white rounded-full border border-black/10 self-start md:self-auto">
                  {[
                    { id: 'all', label: 'All Roles (10)' },
                    { id: 'leadership', label: 'Leadership & Product' },
                    { id: 'global_civic', label: 'Global & Civic' },
                    { id: 'editorial_brand', label: 'Editorial & Brand' },
                  ].map(tab => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        ensureEntryAudio();
                        soundEngine.playClick();
                        setActiveRoleFilter(tab.id as typeof activeRoleFilter);
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                        activeRoleFilter === tab.id
                          ? 'bg-[#0a0a0b] text-white'
                          : 'text-[#52525b] hover:text-[#0a0a0b]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-black/10 border-t border-b border-black/10">
                {filteredRoles.map(role => {
                  const isOpen = !!expandedRoles[role.id];
                  return (
                    <div key={role.id} className="py-5 sm:py-6 transition-colors">
                      <button
                        type="button"
                        onClick={() => {
                          ensureEntryAudio();
                          soundEngine.playClick();
                          setExpandedRoles(prev => ({ ...prev, [role.id]: !prev[role.id] }));
                        }}
                        className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer group"
                      >
                        <div>
                          <h4 className="text-base sm:text-lg font-bold text-[#0a0a0b] group-hover:text-[#ff4d00] transition-colors">
                            {role.title}
                          </h4>
                          <div className="text-sm font-semibold text-[#52525b] mt-0.5">
                            {role.organisation}
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-xs text-[#71717a] shrink-0">
                          <span className="tabular-nums font-mono">
                            {role.period} · {role.location}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#71717a] transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#ff4d00]' : ''
                            }`}
                          />
                        </div>
                      </button>

                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <ul className="mt-4 pl-4 space-y-2 text-sm text-[#52525b]">
                            {role.bullets.map((b, i) => (
                              <li key={i} className="leading-relaxed flex items-start gap-2.5">
                                <span className="text-[#ff4d00] font-bold">·</span>
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </RevealBlock>
        </section>

        {/* SECTION 5: CAPABILITIES & ACADEMIC CREDENTIALS */}
        <section
          id="cv-capabilities"
          className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-24 scroll-mt-20 space-y-12"
        >
          <RevealBlock reducedMotion={reducedMotion}>
            <div className="space-y-8">
              <div>
                <p className="text-xs font-mono font-semibold text-[#ff4d00]">
                  04 / Craft &amp; Technical Architecture
                </p>
                <h2 className="font-architectural-display text-3xl sm:text-4xl font-extrabold text-[#0a0a0b] tracking-tight mt-1">
                  Core Expertise &amp; Academic Credentials
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {CREATOR_PROFILE.skills.map(skill => (
                  <div
                    key={skill.category}
                    className="p-6 sm:p-7 rounded-2xl border border-black/10 bg-white space-y-3"
                  >
                    <h3 className="text-sm font-bold text-[#0a0a0b]">{skill.category}</h3>
                    <p className="text-sm text-[#52525b] leading-relaxed">
                      {skill.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </RevealBlock>

          <RevealBlock reducedMotion={reducedMotion}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl border border-black/10 bg-white space-y-1.5">
                <div className="text-sm font-bold text-[#0a0a0b]">BA (Hons) Graphic Design</div>
                <div className="text-xs text-[#71717a] font-mono tabular-nums">
                  University of Bedfordshire (2001 – 2005)
                </div>
              </div>
              <div className="p-6 rounded-2xl border border-black/10 bg-white space-y-1.5">
                <div className="text-sm font-bold text-[#0a0a0b]">
                  BTEC National Diploma in Graphic Design
                </div>
                <div className="text-xs text-[#71717a] font-mono tabular-nums">
                  Camberwell College of Art (1996 – 1998)
                </div>
              </div>
              <div className="p-6 rounded-2xl border border-[#ff4d00]/30 bg-gradient-to-br from-white to-[#fff4ee] space-y-1.5">
                <div className="text-sm font-bold text-[#ff4d00]">PPA Awards Recognition</div>
                <div className="text-xs text-[#52525b]">
                  Finalist: Cover of the Year (Business, 2017) &amp; Membership Magazine of the Year (2016)
                </div>
              </div>
            </div>
          </RevealBlock>
        </section>
      </main>

      {/* QUIET ARCHITECTURAL FOOTER */}
      <footer className="border-t border-black/10 bg-white py-12">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-xs text-[#71717a]">
          <div className="flex items-center gap-3.5">
            <img
              src="./image.png?v=3"
              alt="Jonathan Coke Monogram"
              className="w-6 h-8 object-contain"
              referrerPolicy="no-referrer"
            />
            <div className="space-y-0.5">
              <div className="font-architectural-display text-sm font-bold text-[#0a0a0b]">jonnycoke.com</div>
              <div>Wembley, London, UK · info@jonnycoke.com · 07886 006469</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="./assets/aistudio/JONNY_COKE_-_CV_ec387706.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0a0a0b] hover:text-[#ff4d00] font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Original CV PDF</span>
            </a>
            <a
              href="https://heartneuro.love"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0a0a0b] hover:text-[#ff4d00] font-semibold transition-colors"
            >
              heartneuro.love
            </a>
            <a
              href="https://jonnycoke.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0a0a0b] hover:text-[#ff4d00] font-semibold transition-colors"
            >
              jonnycoke.com
            </a>
          </div>
        </div>
      </footer>

      {/* EXHIBITION LIGHTBOX MODAL (MULTI-SLIDE & VIDEO VIEWER) */}
      {activeCaseStudy && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveCaseStudy(null)}
          className="fixed inset-0 z-[70] bg-black/75 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={e => e.stopPropagation()}
            className="atelier-modal-in max-w-4xl w-full bg-white border border-black/15 rounded-2xl shadow-2xl overflow-hidden text-[#0a0a0b] max-h-[92vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-black/10">
              <div>
                <div className="text-[11px] font-mono font-semibold text-[#ff4d00]">
                  {activeCaseStudy.indexNum} · {activeCaseStudy.discipline} · {activeCaseStudy.timeframe}
                </div>
                <h3 className="font-architectural-display text-lg sm:text-xl font-extrabold text-[#0a0a0b] mt-0.5">
                  {activeCaseStudy.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveCaseStudy(null)}
                className="p-2 rounded-full text-[#71717a] hover:text-[#0a0a0b] hover:bg-black/5 transition-colors cursor-pointer"
                aria-label="Close case study modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto p-6 space-y-6">
              {(() => {
                const slides = activeCaseStudy.gallerySlides;
                const currentSlide = slides[activeSlideIdx] || slides[0];
                return (
                  <div className="space-y-3">
                    <div
                      key={`${activeCaseStudy.id}-${activeSlideIdx}`}
                      className="atelier-panel-swap rounded-xl overflow-hidden border border-black/10 bg-[#0a0a0b] aspect-[16/9]"
                    >
                      {currentSlide?.videoUrl ? (
                        <video
                          key={currentSlide.videoUrl}
                          src={currentSlide.videoUrl}
                          controls
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="w-full h-full object-contain bg-black"
                        />
                      ) : (
                        <img
                          src={currentSlide?.imageUrl || activeCaseStudy.imageUrl}
                          alt={currentSlide?.label || activeCaseStudy.title}
                          className="w-full h-full object-contain bg-[#0a0a0b]"
                          referrerPolicy="no-referrer"
                        />
                      )}
                    </div>

                    {slides.length > 1 && (
                      <div className="flex flex-wrap items-center gap-2">
                        {slides.map((s, idx) => (
                          <button
                            key={s.label}
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              setActiveSlideIdx(idx);
                            }}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                              activeSlideIdx === idx
                                ? 'bg-[#0a0a0b] text-white border-[#0a0a0b]'
                                : 'bg-[#f8f8f6] text-[#52525b] border-black/10 hover:border-black/30'
                            }`}
                          >
                            {idx + 1}. {s.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })()}

              <div className="grid grid-cols-3 gap-4 p-4 rounded-xl bg-[#f8f8f6] border border-black/10">
                {activeCaseStudy.metrics.map(m => (
                  <div key={m.label}>
                    <div className="text-base font-bold text-[#0a0a0b] tabular-nums">{m.value}</div>
                    <div className="text-xs text-[#71717a]">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <p className="text-sm text-[#3f3f46] leading-relaxed">{activeCaseStudy.summary}</p>
                <ul className="space-y-2 pt-2 border-t border-black/10 text-sm text-[#52525b]">
                  {activeCaseStudy.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#ff4d00] font-bold">+</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-black/10 bg-[#f8f8f6] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const idx = FEATURED_CASE_STUDIES.findIndex(s => s.id === activeCaseStudy.id);
                    const prev =
                      FEATURED_CASE_STUDIES[
                        (idx - 1 + FEATURED_CASE_STUDIES.length) % FEATURED_CASE_STUDIES.length
                      ];
                    handleOpenStudy(prev);
                  }}
                  className="px-3.5 py-1.5 rounded-full border border-black/15 bg-white hover:border-black/35 text-xs font-semibold text-[#0a0a0b] inline-flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = FEATURED_CASE_STUDIES.findIndex(s => s.id === activeCaseStudy.id);
                    const next = FEATURED_CASE_STUDIES[(idx + 1) % FEATURED_CASE_STUDIES.length];
                    handleOpenStudy(next);
                  }}
                  className="px-3.5 py-1.5 rounded-full border border-black/15 bg-white hover:border-black/35 text-xs font-semibold text-[#0a0a0b] inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Next Work</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {activeCaseStudy.externalUrl && (
                <a
                  href={activeCaseStudy.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-[#0a0a0b] hover:bg-[#ff4d00] text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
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
