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
      'Watched physical print circulation fuse with interactive smartphone 3D motion stories.',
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
  const [atelierEntered, setAtelierEntered] = useState<boolean>(false);
  const [portalTransitioning, setPortalTransitioning] = useState<boolean>(false);
  const [navOpened, setNavOpened] = useState<boolean>(false);
  const [portalHover, setPortalHover] = useState<boolean>(false);
  const [portalPointer, setPortalPointer] = useState<{ rx: number; ry: number; px: number; py: number }>({
    rx: 0,
    ry: 0,
    px: 50,
    py: 50,
  });

  const [heroLensMode, setHeroLensMode] = useState<'silver' | 'chroma' | 'fibonacci'>('chroma');
  const [heroShowcaseIdx, setHeroShowcaseIdx] = useState<number>(0);
  const [heroAutoRotate, setHeroAutoRotate] = useState<boolean>(true);
  const [heroPointer, setHeroPointer] = useState<{ x: number; y: number; rx: number; ry: number; active: boolean }>({
    x: 50,
    y: 50,
    rx: 0,
    ry: 0,
    active: false,
  });
  const [inspectedStudyIds, setInspectedStudyIds] = useState<Record<string, boolean>>({});

  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [heroMotionHovered, setHeroMotionHovered] = useState<boolean>(false);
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

  // Hero curates 5 flagship examples of Jonathan Coke's real commercial & award-nominated work
  const HERO_FEATURED_WORKS = [
    FEATURED_CASE_STUDIES[0], // Dietetics Today AR Magazine
    FEATURED_CASE_STUDIES[2], // Geoscientist PPA Cover Finalist
    FEATURED_CASE_STUDIES[1], // Heart Neuro AI Sensory Dating
    FEATURED_CASE_STUDIES[5], // DeWalt & Stanley 3D Launch Motion
    FEATURED_CASE_STUDIES[8], // Executive Services & Motorsport Network
  ];
  const activeHeroStudy = HERO_FEATURED_WORKS[heroShowcaseIdx] || FEATURED_CASE_STUDIES[0];

  useEffect(() => {
    QRCode.toDataURL('https://jonnycoke.com/', {
      width: 240,
      margin: 1,
      color: {
        dark: '#0f172a',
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

  useEffect(() => {
    if (!atelierEntered || !heroAutoRotate || heroMotionHovered || activeCaseStudy || reducedMotion) {
      return;
    }
    const timer = window.setInterval(() => {
      setHeroShowcaseIdx(prev => (prev + 1) % 5);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [atelierEntered, heroAutoRotate, heroMotionHovered, activeCaseStudy, reducedMotion]);

  const handleOpenStudy = (study: FeaturedCaseStudy) => {
    soundEngine.playClick();
    setInspectedStudyIds(prev => ({ ...prev, [study.id]: true }));
    setActiveCaseStudy(study);
    setActiveSlideIdx(0);
  };

  const handleCopy = (field: 'email' | 'phone', val: string) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2000);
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

  const handleOpenAtelier = () => {
    if (portalTransitioning || atelierEntered) return;
    onPortalEnter?.();
    soundEngine.playClick();
    if (reducedMotion) {
      setAtelierEntered(true);
      setNavOpened(true);
      return;
    }
    setPortalTransitioning(true);
    window.setTimeout(() => {
      setAtelierEntered(true);
      setPortalTransitioning(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setNavOpened(true);
        });
      });
    }, 520);
  };

  const handlePortalPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
    setPortalPointer({
      rx: (0.5 - ny) * 14,
      ry: (nx - 0.5) * 14,
      px: nx * 100,
      py: ny * 100,
    });
  };

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
    setHeroPointer({
      x: nx * 100,
      y: ny * 100,
      rx: (0.5 - ny) * 3.5,
      ry: (nx - 0.5) * 3.5,
      active: true,
    });
  };

  const isHeroFullChroma = heroLensMode !== 'silver';
  const showFibonacciOverlay = heroLensMode === 'fibonacci' || heroMotionHovered;
  const inspectedCount = Object.keys(inspectedStudyIds).length;
  const totalStudiesCount = FEATURED_CASE_STUDIES.length;

  if (!atelierEntered) {
    return (
      <div
        onPointerMove={handlePortalPointerMove}
        onPointerLeave={() => setPortalPointer({ rx: 0, ry: 0, px: 50, py: 50 })}
        className={`min-h-[100dvh] w-full max-w-full bg-white text-[#0f172a] font-sans-clean antialiased flex flex-col justify-between px-4 sm:px-8 lg:px-12 py-6 sm:py-10 relative overflow-hidden select-none transition-all duration-500 ${
          portalTransitioning ? 'opacity-0 scale-[1.03]' : 'opacity-100 scale-100'
        }`}
      >
        {/* Whisper Studio Background Monogram Film */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <video
            src="./assets/aistudio/background-loop_61a5c01d.mp4"
            autoPlay
            loop
            muted
            playsInline
            className={`w-full h-full object-cover transition-all duration-1000 ${
              portalHover ? 'opacity-[0.12] grayscale-0 contrast-105' : 'opacity-[0.05] grayscale contrast-125'
            }`}
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.62)_0%,rgba(255,255,255,0.95)_68%,#ffffff_100%)]" />
        </div>

        {/* Cursor-Reactive Studio Sheen */}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-0 pointer-events-none transition-opacity duration-500"
            style={{
              background: `radial-gradient(560px circle at ${portalPointer.px}% ${portalPointer.py}%, rgba(190, 18, 60, 0.065), rgba(2, 132, 199, 0.035) 38%, transparent 72%)`,
            }}
          />
        )}

        {/* Architectural Perimeter Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 sm:inset-6 lg:inset-8 border border-slate-200/80 rounded-2xl"
        />

        {/* Quiet Corner Signatures — Clean, no London Atelier text; navigation stays closed until clicked */}
        <div className="atelier-fade-up relative z-10 flex items-center justify-between gap-4 px-2 sm:px-4 pt-1 text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase text-slate-500">
          <span className="text-[#0f172a] font-semibold">Jonathan Coke</span>
          <span>Design · Motion · AR</span>
        </div>

        {/* Center Focal Interactive Sculptural Emblem Button */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center py-8 sm:py-12">
          <button
            id="atelier-entrance-emblem-btn"
            type="button"
            onClick={handleOpenAtelier}
            onMouseEnter={() => setPortalHover(true)}
            onMouseLeave={() => setPortalHover(false)}
            aria-label="Enter Jonathan Coke portfolio and open navigation"
            className="group relative flex flex-col items-center justify-center focus-visible:outline-2 focus-visible:outline-[#0284c7] cursor-pointer active:scale-[0.985] transition-transform duration-150"
          >
            {/* Precision 3D Perspective Medallion */}
            <div className={reducedMotion ? '' : 'atelier-float-gentle'}>
              <div
                style={
                  reducedMotion
                    ? undefined
                    : {
                        transform: `perspective(1000px) rotateX(${portalPointer.rx}deg) rotateY(${portalPointer.ry}deg) scale(${
                          portalTransitioning ? 1.18 : portalHover ? 1.04 : 1
                        })`,
                        transition: 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1)',
                      }
                }
                className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-full flex items-center justify-center"
              >
                {/* Outer Orbiting Gauge Ring */}
                <svg
                  viewBox="0 0 260 260"
                  className="atelier-orbit-slow absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  <circle
                    cx="130"
                    cy="130"
                    r="125"
                    fill="none"
                    stroke={portalHover ? '#be123c' : '#cbd5e1'}
                    strokeWidth="1"
                    strokeDasharray="4 8"
                    className="transition-colors duration-500"
                  />
                  <circle cx="130" cy="5" r="2.5" fill={portalHover ? '#be123c' : '#0f172a'} />
                  <circle cx="130" cy="255" r="2.5" fill={portalHover ? '#0284c7' : '#94a3b8'} />
                </svg>

                {/* Inner Counter-Rotating Fibonacci Ring */}
                <svg
                  viewBox="0 0 260 260"
                  className="atelier-orbit-reverse absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)] pointer-events-none"
                  aria-hidden="true"
                >
                  <circle
                    cx="130"
                    cy="130"
                    r="122"
                    fill="none"
                    stroke={portalHover ? '#0284c7' : '#e2e8f0'}
                    strokeWidth="1"
                    strokeDasharray="64 18 12 18"
                    className="transition-colors duration-500"
                  />
                </svg>

                {/* Sculpted Optical Glass Aperture Disc */}
                <div
                  className={`relative w-36 h-36 sm:w-44 sm:h-44 rounded-full border bg-white/95 backdrop-blur-xl flex items-center justify-center transition-all duration-500 ${
                    portalHover
                      ? 'border-[#0f172a] shadow-[0_32px_70px_-20px_rgba(190,18,60,0.28)]'
                      : 'border-slate-200 shadow-[0_24px_60px_-22px_rgba(15,23,42,0.16)]'
                  }`}
                >
                  {/* Specular Surface Sheen */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-gradient-to-tr from-slate-100/80 via-transparent to-white pointer-events-none"
                  />

                  <img
                    src="./image.png?v=3"
                    alt="Jonathan Coke Official C/J Monogram"
                    className={`relative z-10 w-16 h-20 sm:w-20 sm:h-24 object-contain transition-all duration-700 ease-out ${
                      portalHover
                        ? 'grayscale-0 scale-108 drop-shadow-[0_12px_20px_rgba(15,23,42,0.18)]'
                        : 'grayscale contrast-125 scale-100'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            {/* Typographic Signature & Click-to-Open Trigger */}
            <div className="mt-8 sm:mt-10 text-center space-y-3 max-w-md px-4">
              <p
                style={{ animationDelay: '90ms' }}
                className="atelier-fade-up text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-slate-500"
              >
                25 Years · Design, Motion &amp; Augmented Reality
              </p>
              <h1
                style={{ animationDelay: '170ms' }}
                className="atelier-fade-up text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0f172a]"
              >
                Jonathan{' '}
                <span className="font-editorial italic font-semibold text-slate-600 group-hover:text-[#be123c] transition-colors duration-500">
                  Coke
                </span>
              </h1>
              <div style={{ animationDelay: '250ms' }} className="atelier-fade-up pt-2 flex justify-center">
                <span className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#0f172a] group-hover:bg-[#be123c] text-white text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 shadow-sm group-hover:shadow-lg whitespace-nowrap">
                  <span>Enter Portfolio &amp; Open Navigation</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>
          </button>
        </div>

        {/* Quiet Footer Credential Line */}
        <div
          style={{ animationDelay: '300ms' }}
          className="atelier-fade-up relative z-10 flex flex-wrap items-center justify-between gap-2 px-2 sm:px-4 pb-1 text-[11px] sm:text-xs text-slate-500"
        >
          <span>2x PPA Awards Finalist · UK Sector-First AR</span>
          <span className="text-slate-400">Select emblem to unveil exhibition</span>
        </div>
      </div>
    );
  }

  return (
    <div
      onClickCapture={() => onRegisterClick()}
      className="min-h-screen w-full max-w-full bg-white text-[#0f172a] font-sans-clean antialiased selection:bg-[#be123c]/15 selection:text-[#0f172a] relative overflow-x-clip"
    >
      {/* Subtle Top Scroll Progress Hairline */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-slate-100 pointer-events-none">
        <div
          className="h-full origin-left bg-gradient-to-r from-[#0f172a] via-[#be123c] to-[#0284c7] transition-transform duration-150"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* 3-ZONE LUXURY EDITORIAL TOP BAR — UNFOLDS OPEN AFTER CLICKING ENTRANCE EMBLEM */}
      <header
        className={`sticky top-0 z-40 bg-white/94 backdrop-blur-xl border-b border-slate-200/80 transition-all duration-700 ease-out ${
          navOpened ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-3 sm:gap-8">
          {/* Zone 1 (Top Left): Brand Logo + Wordmark */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })}
            className="group flex items-center gap-2.5 sm:gap-3.5 text-left whitespace-nowrap shrink-0 min-w-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0284c7]"
          >
            <img
              src="./image.png?v=3"
              alt="Jonathan Coke Monogram"
              className="w-6 h-8 sm:w-7 sm:h-9 object-contain transition-all duration-500 grayscale group-hover:grayscale-0 shrink-0"
              referrerPolicy="no-referrer"
            />
            <span className="text-base sm:text-xl font-extrabold tracking-tight text-[#0f172a] whitespace-nowrap shrink-0">
              Jonathan Coke
            </span>
          </button>

          {/* Top Right Cluster: Zone 2 (Staggered Opening Nav Links) + Zone 3 (Primary CTA) */}
          <div className="flex items-center gap-4 sm:gap-8 ml-auto shrink-0">
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
            >
              <button
                type="button"
                onClick={() => scrollToSection('cv-selected-works')}
                style={{ transitionDelay: navOpened ? '80ms' : '0ms' }}
                className={`relative py-1 whitespace-nowrap shrink-0 hover:text-[#0f172a] transition-all duration-500 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#be123c] hover:after:w-full after:transition-all after:duration-200 cursor-pointer ${
                  navOpened ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
                }`}
              >
                Selected Work
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('cv-heart-neuro')}
                style={{ transitionDelay: navOpened ? '140ms' : '0ms' }}
                className={`relative py-1 whitespace-nowrap shrink-0 hover:text-[#0f172a] transition-all duration-500 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#be123c] hover:after:w-full after:transition-all after:duration-200 cursor-pointer ${
                  navOpened ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
                }`}
              >
                Heart Neuro
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('cv-dossier')}
                style={{ transitionDelay: navOpened ? '200ms' : '0ms' }}
                className={`relative py-1 whitespace-nowrap shrink-0 hover:text-[#0f172a] transition-all duration-500 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#0284c7] hover:after:w-full after:transition-all after:duration-200 cursor-pointer ${
                  navOpened ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
                }`}
              >
                Curriculum Vitae
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('cv-capabilities')}
                style={{ transitionDelay: navOpened ? '260ms' : '0ms' }}
                className={`relative py-1 whitespace-nowrap shrink-0 hover:text-[#0f172a] transition-all duration-500 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#0284c7] hover:after:w-full after:transition-all after:duration-200 cursor-pointer ${
                  navOpened ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
                }`}
              >
                Credentials
              </button>
            </nav>

            <a
              href="./assets/aistudio/JONNY_COKE_-_CV_ec387706.pdf"
              download="JONNY_COKE_CV.pdf"
              style={{ transitionDelay: navOpened ? '320ms' : '0ms' }}
              className={`inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-lg bg-[#0f172a] hover:bg-[#be123c] text-white text-xs font-semibold tracking-wide transition-all duration-500 whitespace-nowrap shrink-0 ${
                navOpened ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </header>

      <main className="w-full max-w-full">
        {/* Compact Mobile Quick-Navigation Row */}
        <nav
          aria-label="Mobile sections"
          className={`md:hidden border-b border-slate-100 bg-white px-4 py-2.5 flex items-center justify-between gap-2 text-xs font-medium text-slate-600 overflow-x-auto transition-all duration-500 ${
            navOpened ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
          }`}
        >
          <button
            type="button"
            onClick={() => scrollToSection('cv-selected-works')}
            className="py-1 px-1.5 whitespace-nowrap shrink-0 hover:text-[#be123c]"
          >
            Works
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('cv-heart-neuro')}
            className="py-1 px-1.5 whitespace-nowrap shrink-0 hover:text-[#be123c]"
          >
            Heart Neuro
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('cv-dossier')}
            className="py-1 px-1.5 whitespace-nowrap shrink-0 hover:text-[#0284c7]"
          >
            CV Dossier
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('cv-capabilities')}
            className="py-1 px-1.5 whitespace-nowrap shrink-0 hover:text-[#0284c7]"
          >
            Credentials
          </button>
        </nav>

        {/* SECTION 1A: INTERACTIVE REAL-WORK EXHIBITION HERO STAGE (GAMING-CALIBER COMMISSION SELECTOR + OPTICAL LENS) */}
        <section
          onMouseEnter={() => setHeroMotionHovered(true)}
          onMouseLeave={() => {
            setHeroMotionHovered(false);
            setHeroPointer(prev => ({ ...prev, active: false }));
          }}
          className="bg-white pt-4 sm:pt-7 lg:pt-8 pb-8 sm:pb-12 lg:pb-14 w-full"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-4">
            <div
              onPointerMove={handleHeroPointerMove}
              onPointerLeave={() => setHeroPointer(prev => ({ ...prev, active: false }))}
              style={
                reducedMotion || !heroPointer.active
                  ? undefined
                  : {
                      transform: `perspective(1800px) rotateX(${heroPointer.rx * 0.45}deg) rotateY(${heroPointer.ry * 0.45}deg)`,
                      transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }
              }
              className="atelier-hero-curtain group/hero relative w-full rounded-xl sm:rounded-2xl overflow-hidden border border-slate-200 bg-slate-950 min-h-[460px] sm:min-h-[520px] lg:min-h-[580px] flex flex-col justify-between shadow-[0_36px_100px_-34px_rgba(15,23,42,0.42)]"
            >
              {/* Primary Authentic Work Media Stage (Video for AR/3D reels, High-Res Print/UI Photography for editorial/apps) */}
              {activeHeroStudy.previewVideoUrl ? (
                <video
                  key={`hero-vid-${activeHeroStudy.id}`}
                  src={activeHeroStudy.previewVideoUrl}
                  poster={activeHeroStudy.imageUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  style={
                    reducedMotion || !heroPointer.active
                      ? undefined
                      : {
                          transform: `scale(1.04) translate3d(${(50 - heroPointer.x) * 0.14}px, ${(50 - heroPointer.y) * 0.14}px, 0)`,
                        }
                  }
                  className={`atelier-panel-swap absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out ${
                    isHeroFullChroma
                      ? 'grayscale-0 contrast-105 brightness-95'
                      : 'grayscale contrast-[1.1] brightness-[0.95]'
                  }`}
                />
              ) : (
                <img
                  key={`hero-img-${activeHeroStudy.id}`}
                  src={activeHeroStudy.imageUrl}
                  alt={activeHeroStudy.title}
                  style={
                    reducedMotion || !heroPointer.active
                      ? undefined
                      : {
                          transform: `scale(1.04) translate3d(${(50 - heroPointer.x) * 0.14}px, ${(50 - heroPointer.y) * 0.14}px, 0)`,
                        }
                  }
                  className={`atelier-panel-swap absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out ${
                    isHeroFullChroma
                      ? 'grayscale-0 contrast-105 brightness-95'
                      : 'grayscale contrast-[1.1] brightness-[0.95]'
                  }`}
                  referrerPolicy="no-referrer"
                />
              )}

              {/* Interactive Optical Colour-Aperture Lens in Silver Film mode */}
              {!isHeroFullChroma && !reducedMotion && heroPointer.active && !activeHeroStudy.previewVideoUrl && (
                <>
                  <img
                    src={activeHeroStudy.imageUrl}
                    alt=""
                    aria-hidden="true"
                    style={{
                      transform: `scale(1.04) translate3d(${(50 - heroPointer.x) * 0.14}px, ${(50 - heroPointer.y) * 0.14}px, 0)`,
                      clipPath: `circle(165px at ${heroPointer.x}% ${heroPointer.y}%)`,
                    }}
                    className="hidden md:block absolute inset-0 w-full h-full object-cover object-center pointer-events-none contrast-110 brightness-105 transition-transform duration-200 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      left: `${heroPointer.x}%`,
                      top: `${heroPointer.y}%`,
                      transform: 'translate3d(-50%, -50%, 0)',
                    }}
                    className="hidden md:block absolute w-[330px] h-[330px] rounded-full border border-white/40 pointer-events-none"
                  />
                </>
              )}

              {/* Cursor Spotlight Specular Glow */}
              {!reducedMotion && heroPointer.active && (
                <div
                  aria-hidden="true"
                  style={{
                    background: `radial-gradient(520px circle at ${heroPointer.x}% ${heroPointer.y}%, rgba(255,255,255,0.12), transparent 65%)`,
                  }}
                  className="hidden md:block absolute inset-0 pointer-events-none"
                />
              )}

              {/* Subtle Fibonacci Golden Spiral Architectural Overlay */}
              <svg
                viewBox="0 0 1300 600"
                fill="none"
                preserveAspectRatio="xMidYMid slice"
                className={`absolute inset-0 w-full h-full pointer-events-none select-none transition-opacity duration-700 ${
                  showFibonacciOverlay ? 'opacity-65' : 'opacity-20'
                }`}
                aria-hidden="true"
              >
                <line x1="803" y1="0" x2="803" y2="600" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1" />
                <line x1="803" y1="371" x2="1300" y2="371" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1" />
                <circle
                  cx="803"
                  cy="371"
                  r="142"
                  stroke={heroLensMode === 'fibonacci' ? '#fb7185' : '#ffffff'}
                  strokeOpacity="0.35"
                  strokeDasharray="4 6"
                  strokeWidth="1"
                />
                <path
                  d="M 803 600 A 600 600 0 0 1 203 0 M 803 0 A 371 371 0 0 1 1174 371 A 229 229 0 0 1 945 600 A 142 142 0 0 1 803 458"
                  stroke={showFibonacciOverlay ? '#fb7185' : '#ffffff'}
                  strokeOpacity={heroLensMode === 'fibonacci' ? '0.85' : '0.35'}
                  strokeWidth={heroLensMode === 'fibonacci' ? '1.75' : '1.25'}
                />
              </svg>

              {/* High-Contrast Measured Gradient Scrim across real artwork */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/94 via-black/60 to-black/35 pointer-events-none" />
              <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-black/82 via-black/40 to-black/15 pointer-events-none" />

              {/* Top Exhibition Telemetry & Interactive Studio Lens Configurator (London Atelier removed) */}
              <div
                style={{ animationDelay: '100ms' }}
                className="atelier-fade-up relative z-10 p-4 sm:px-8 sm:pt-7 lg:px-10 lg:pt-8 flex flex-wrap items-center justify-between gap-3 text-[11px] sm:text-xs text-white/90"
              >
                <div className="flex items-center gap-3 font-medium tracking-wide">
                  <span className="font-mono tabular-nums text-white font-bold">
                    0{heroShowcaseIdx + 1} / 0{HERO_FEATURED_WORKS.length}
                  </span>
                  <span className="text-white/40" aria-hidden="true">·</span>
                  <span className="text-slate-200 truncate max-w-[200px] sm:max-w-xs">
                    {activeHeroStudy.organisation}
                  </span>
                </div>

                <div
                  role="group"
                  aria-label="Studio optical finish"
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-black/50 backdrop-blur-md border border-white/20 max-w-full overflow-x-auto"
                >
                  {[
                    { id: 'chroma', label: 'Studio Colour' },
                    { id: 'silver', label: 'Silver Lens' },
                    { id: 'fibonacci', label: 'Golden Ratio φ' },
                  ].map(mode => {
                    const active = heroLensMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setHeroLensMode(mode.id as typeof heroLensMode);
                        }}
                        className={`px-2.5 sm:px-3 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.97] cursor-pointer ${
                          active
                            ? 'bg-white text-[#0f172a] shadow-xs'
                            : 'text-white/80 hover:text-white'
                        }`}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Center / Bottom Interactive Showcase Split: Active Work Focal Copy + Interactive 3D Fanned Work Deck */}
              <div className="relative z-10 p-5 sm:p-8 lg:p-10 pt-10 sm:pt-14 space-y-6">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10">
                  <div key={`copy-${activeHeroStudy.id}`} className="atelier-panel-swap max-w-2xl space-y-3 sm:space-y-4 min-w-0">
                    <p className="text-xs sm:text-sm font-medium text-rose-300 tracking-wide">
                      {activeHeroStudy.discipline}
                      {activeHeroStudy.awardNote ? ` · ${activeHeroStudy.awardNote}` : ''}
                    </p>
                    <h1
                      style={{ textWrap: 'balance' }}
                      className="text-[1.8rem] sm:text-4xl lg:text-[3.25rem] font-extrabold tracking-[-0.03em] text-white leading-[1.07]"
                    >
                      {activeHeroStudy.title}
                    </h1>
                    <p className="text-xs sm:text-base text-slate-200/95 leading-relaxed max-w-xl font-normal">
                      {activeHeroStudy.summary}
                    </p>

                    {/* Action Triggers */}
                    <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                      <button
                        type="button"
                        onClick={() => handleOpenStudy(activeHeroStudy)}
                        className="group/cta w-full sm:w-auto px-5 sm:px-6 py-3 rounded-xl bg-white hover:bg-[#be123c] text-[#0f172a] hover:text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap shadow-lg"
                      >
                        {activeHeroStudy.videoUrl ? (
                          <Play className="w-3.5 h-3.5 fill-current" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                        <span>Inspect This Work</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollToSection('cv-selected-works')}
                        className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 backdrop-blur-md transition-all duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap"
                      >
                        <span>Explore All 9 Commissions</span>
                      </button>
                    </div>
                  </div>

                  {/* Interactive Real-Work Floating Framing Card on Desktop (Tactile Gaming-Style Preview Deck) */}
                  <div className="hidden lg:flex items-center justify-end shrink-0">
                    <button
                      type="button"
                      onClick={() => handleOpenStudy(activeHeroStudy)}
                      className="group/deck relative w-[300px] h-[200px] rounded-2xl border border-white/25 bg-black/55 backdrop-blur-md p-2.5 shadow-2xl cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-rose-400/70 focus-visible:outline-2 focus-visible:outline-white text-left"
                    >
                      <div className="relative w-full h-full rounded-xl overflow-hidden bg-slate-900">
                        <img
                          src={activeHeroStudy.imageUrl}
                          alt={activeHeroStudy.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover/deck:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white">
                          <span className="text-[11px] font-semibold truncate pr-2">
                            {activeHeroStudy.gallerySlides.length} Plates · Click to Open
                          </span>
                          <span className="w-7 h-7 rounded-full bg-white text-[#0f172a] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover/deck:scale-110">
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* AAA Gaming-Style Interactive Work Selector Deck inside Hero Bottom */}
                <div className="pt-4 border-t border-white/15">
                  <div className="flex items-center justify-between gap-2 mb-2.5 text-[11px] text-white/75">
                    <span className="font-semibold tracking-[0.12em] uppercase">
                      Interactive Commission Deck · Click Any Work to Load Stage
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setHeroAutoRotate(prev => !prev);
                      }}
                      className="text-white/80 hover:text-white font-medium transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {heroAutoRotate ? 'Auto-Cycle: On' : 'Auto-Cycle: Paused'}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {HERO_FEATURED_WORKS.map((work, idx) => {
                      const isCurrent = idx === heroShowcaseIdx;
                      return (
                        <button
                          key={work.id}
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setHeroShowcaseIdx(idx);
                            setHeroAutoRotate(false);
                          }}
                          className={`group/thumb relative rounded-xl overflow-hidden border text-left transition-all duration-300 active:scale-[0.97] cursor-pointer min-w-0 ${
                            isCurrent
                              ? 'border-white bg-white/15 shadow-lg -translate-y-0.5'
                              : 'border-white/20 bg-black/45 hover:bg-black/65 hover:border-white/50 hover:-translate-y-0.5'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 p-2 min-w-0">
                            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg overflow-hidden bg-slate-800 shrink-0 border border-white/15">
                              <img
                                src={work.imageUrl}
                                alt={work.title}
                                className={`w-full h-full object-cover transition-all duration-500 ${
                                  isCurrent ? 'grayscale-0 scale-105' : 'grayscale group-hover/thumb:grayscale-0'
                                }`}
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-[10px] font-mono text-rose-300 tabular-nums">
                                0{idx + 1}
                              </div>
                              <div className="text-xs font-semibold text-white truncate">
                                {work.title.split('—')[0].trim()}
                              </div>
                              <div className="text-[10px] text-slate-300 truncate">
                                {work.discipline}
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1B: SEAMLESS CV EXTENSION MASTHEAD & ANIMATED MONOGRAM MOTION STAGE (8 : 5 FIBONACCI SPLIT) */}
        <section
          onMouseEnter={() => setHeroMotionHovered(true)}
          onMouseLeave={() => setHeroMotionHovered(false)}
          className="relative border-b border-slate-200 bg-white overflow-hidden"
        >
          {/* Subtle White-Studio Monogram Animation Loop behind Masthead */}
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
            <video
              src="./assets/aistudio/background-loop_61a5c01d.mp4"
              autoPlay
              loop
              muted
              playsInline
              className={`w-full h-full object-cover transition-all duration-1000 ease-out ${
                chromaUnlockedAll || heroMotionHovered
                  ? 'opacity-[0.14] grayscale-0 contrast-105'
                  : 'opacity-[0.08] grayscale contrast-125'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/75" />
            <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-13 gap-8 lg:gap-12 items-stretch">
              {/* Fibonacci 8 Columns: Exact CV Page 1 Profile Family Block */}
              <div className="lg:col-span-8 min-w-0 flex flex-col justify-between space-y-6 sm:space-y-8">
                <div className="space-y-5 sm:space-y-6">
                  {/* Editorial Profile Bar matching CV Page 1 */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
                    <div
                      className={`w-16 h-16 sm:w-24 sm:h-24 rounded-full overflow-hidden border transition-all duration-700 shrink-0 ${
                        chromaUnlockedAll || heroMotionHovered
                          ? 'border-rose-300 bg-[#be123c] grayscale-0 scale-[1.03]'
                          : 'border-slate-300 bg-slate-200 grayscale'
                      }`}
                    >
                      <img
                        src="./assets/cv/cv_img_9.jpg"
                        alt="Jonathan Coke portrait"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="space-y-1.5 min-w-0">
                      <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0f172a]">
                        Jonathan Coke
                      </h2>
                      <p
                        className={`text-xs sm:text-sm font-semibold transition-colors duration-500 ${
                          chromaUnlockedAll || heroMotionHovered ? 'text-[#0284c7]' : 'text-slate-600'
                        }`}
                      >
                        Senior Graphic &amp; Digital Designer | Accessibility &amp; Motion Specialist
                      </p>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-slate-600">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          Wembley, London, UK
                        </span>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                        <a
                          href="https://heartneuro.love"
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`font-semibold transition-colors ${
                            chromaUnlockedAll || heroMotionHovered ? 'text-[#be123c]' : 'text-slate-700'
                          } hover:underline`}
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

                  <p className="text-sm sm:text-base text-slate-600 leading-[1.75] max-w-3xl font-normal">
                    Currently leading product design and development for{' '}
                    <span className="text-[#0f172a] font-semibold">Heart Neuro</span> (Jun 2026 – Present), an
                    AI-driven neurodivergent dating platform pairing members across eight sensory and compatibility
                    vectors. Proven track record across the{' '}
                    <span className="text-[#0f172a] font-semibold">Commonwealth Secretariat</span>,{' '}
                    <span className="text-[#0f172a] font-semibold">Transport for London</span>,{' '}
                    <span className="text-[#0f172a] font-semibold">DeWalt &amp; Stanley</span>,{' '}
                    <span className="text-[#0f172a] font-semibold">Motorsport Network</span>, and{' '}
                    <span className="text-[#0f172a] font-semibold">Brent Council</span>.
                  </p>
                </div>

                {/* Clickable Recruiter Action & Direct Copy Row */}
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToSection('cv-dossier')}
                    className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl border border-slate-200 bg-white hover:border-[#0284c7] text-[#0f172a] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-200 cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-slate-500" />
                    <span>Jump to Interactive CV</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy('email', 'info@jonnycoke.com')}
                    className="px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:bg-white hover:border-slate-400 text-slate-700 text-xs font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Mail className="w-3.5 h-3.5 text-slate-500" />
                    )}
                    <span>{copiedField === 'email' ? 'Copied Email' : 'info@jonnycoke.com'}</span>
                    <Copy className="w-3 h-3 text-slate-400" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopy('phone', '07886 006469')}
                    className="px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:bg-white hover:border-slate-400 text-slate-700 text-xs font-medium inline-flex items-center gap-2 transition-colors cursor-pointer tabular-nums"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Phone className="w-3.5 h-3.5 text-slate-500" />
                    )}
                    <span>{copiedField === 'phone' ? 'Copied' : '07886 006469'}</span>
                  </button>
                </div>
              </div>

              {/* Fibonacci 5 Columns: Signature Animated Motion Reel & CV Page 1 AR QR Plate */}
              <div className="lg:col-span-5 min-w-0 flex">
                <div className="group/stage w-full min-w-0 rounded-2xl border border-slate-200 bg-[#F6F7F9] hover:bg-white transition-colors duration-500 p-4 sm:p-6 flex flex-col justify-between gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                      φ 1 : 1.618 · Monogram &amp; AR
                    </span>
                    <div className="flex items-center gap-1 p-1 rounded-lg bg-white border border-slate-200">
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setHeroStageTab('motion');
                        }}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          heroStageTab === 'motion'
                            ? 'bg-[#0f172a] text-white'
                            : 'text-slate-600 hover:text-[#0f172a]'
                        }`}
                      >
                        Identity Film
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setHeroStageTab('qr');
                        }}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1 ${
                          heroStageTab === 'qr'
                            ? 'bg-[#0f172a] text-white'
                            : 'text-slate-600 hover:text-[#0f172a]'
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
                      className="atelier-panel-swap relative w-full min-w-0 h-[210px] sm:h-[240px] lg:h-auto lg:flex-1 rounded-xl overflow-hidden border border-slate-200 bg-white text-left cursor-pointer group/video focus-visible:outline-2 focus-visible:outline-[#0284c7]"
                    >
                      <video
                        src="./assets/aistudio/background-loop_61a5c01d.mp4"
                        autoPlay
                        loop
                        muted
                        playsInline
                        className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out group-hover/video:scale-[1.03] ${
                          chromaUnlockedAll ? 'grayscale-0' : 'grayscale group-hover/stage:grayscale-0 group-hover/video:grayscale-0'
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent opacity-80 group-hover/video:opacity-90 transition-opacity" />
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3 text-white">
                        <div className="min-w-0">
                          <div className="text-[11px] font-medium text-slate-200 truncate">
                            Monogram Animation · Hover for Colour
                          </div>
                          <div className="text-sm font-semibold mt-0.5 truncate">
                            Watch Sector-First AR Magazine
                          </div>
                        </div>
                        <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center shrink-0 group-hover/video:bg-white group-hover/video:text-[#0f172a] transition-all duration-200 group-hover/video:scale-105">
                          <Play className="w-3.5 h-3.5 fill-current" />
                        </span>
                      </div>
                    </button>
                  ) : (
                    <div
                      key="stage-qr"
                      className="atelier-panel-swap w-full min-w-0 min-h-[210px] lg:flex-1 rounded-xl border border-slate-200 bg-white p-5 flex flex-col items-center justify-center text-center"
                    >
                      <div className="p-2.5 rounded-xl border border-slate-200 bg-[#FAFAFB] mb-3 transition-transform duration-300 hover:scale-105">
                        {qrCodeUrl ? (
                          <img
                            src={qrCodeUrl}
                            alt="QR Code for Jonathan Coke 3D AR Portfolio"
                            className="w-28 h-28 object-contain"
                          />
                        ) : (
                          <div className="w-28 h-28 bg-slate-100 rounded-lg animate-pulse" />
                        )}
                      </div>
                      <div className="text-sm font-semibold text-[#0284c7]">
                        3D AR Experience · Scan with Phone
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        Synced with CV Page 1 · jonnycoke.com
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* FULL-WIDTH 4-COLUMN FIBONACCI IMPACT STRIP MATCHING CV PAGE 1 */}
            <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 border border-slate-200 rounded-2xl bg-[#F6F7F9] divide-y lg:divide-y-0 lg:divide-x divide-slate-200 overflow-hidden">
              {[
                { value: '25+ YRS', label: 'Graphic & Digital Design', accent: 'group-hover:text-[#0f172a]' },
                { value: '2x Finalist', label: 'PPA Magazine Awards', accent: 'group-hover:text-[#be123c]' },
                { value: '45%', label: 'Email Open Rates & Uplift', accent: 'group-hover:text-[#0284c7]' },
                { value: '1st in Sector', label: 'Augmented Reality Print', accent: 'group-hover:text-[#be123c]' },
              ].map((stat, i) => (
                <div
                  key={stat.label}
                  style={{ animationDelay: `${160 + i * 70}ms` }}
                  className={`atelier-fade-up group p-4 sm:p-7 min-w-0 transition-all duration-300 hover:bg-white hover:-translate-y-0.5 ${
                    i % 2 === 1 ? 'border-l border-slate-200 lg:border-l' : ''
                  }`}
                >
                  <div
                    className={`text-xl sm:text-3xl font-extrabold tracking-tight text-[#0f172a] tabular-nums transition-colors duration-300 ${stat.accent}`}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* QUIET EDITORIAL MARQUEE DIVIDER */}
        <div className="py-4 border-b border-slate-200 bg-[#FAFAFB] overflow-hidden select-none" aria-hidden="true">
          <div className="cv-marquee-track text-xs tracking-[0.2em] uppercase text-slate-400 font-medium">
            {[0, 1].map(loop => (
              <div key={loop} className="flex items-center gap-8 pr-8 whitespace-nowrap">
                <span>Selected Global Exhibition</span>
                <span className="text-slate-300">·</span>
                <span>PPA Cover of the Year Finalist</span>
                <span className="text-slate-300">·</span>
                <span>UK Sector-First AR Magazine</span>
                <span className="text-slate-300">·</span>
                <span>Commonwealth Secretariat</span>
                <span className="text-slate-300">·</span>
                <span>Transport for London</span>
                <span className="text-slate-300">·</span>
                <span>DeWalt &amp; Stanley Workwear</span>
                <span className="text-slate-300">·</span>
                <span>Heart Neuro</span>
                <span className="text-slate-300">·</span>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 2: FIBONACCI VISUAL EXHIBITION — MONOCHROME GREY BECOMING VIVID COLOUR */}
        <section id="cv-selected-works" className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-24 lg:py-32 border-b border-slate-200 scroll-mt-20">
          <RevealBlock reducedMotion={reducedMotion}>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 sm:mb-14">
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Fibonacci Portfolio Exhibition · 01 — 09
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="text-2xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0f172a]"
                >
                  Groundbreaking &amp; Award-Nominated{' '}
                  <span className="font-editorial italic font-semibold text-slate-600">
                    Selected Works
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
                  Presented in archival monochrome slate; hover or click any panel to illuminate full studio colour
                  and inspect spreads, AR films, and commercial deliverables.
                </p>

                {/* Crisp Unboxed Portfolio Discovery Meter */}
                <div className="pt-2 max-w-sm space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-semibold tracking-wide text-slate-500 tabular-nums">
                    <span>
                      {inspectedCount === totalStudiesCount
                        ? 'Full Exhibition Unlocked ✓'
                        : 'Exhibition Discovery'}
                    </span>
                    <span className={inspectedCount > 0 ? 'text-[#be123c]' : 'text-slate-400'}>
                      {inspectedCount} / {totalStudiesCount} Explored
                    </span>
                  </div>
                  <div className="h-[2px] w-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full origin-left bg-[#be123c] transition-transform duration-500 ease-out"
                      style={{ transform: `scaleX(${Math.max(0.04, inspectedCount / totalStudiesCount)})` }}
                    />
                  </div>
                </div>
              </div>

              {/* Filter Tabs + Monochrome/Chroma Toggle */}
              <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto max-w-full">
                <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F5F7] rounded-xl border border-slate-200 max-w-full">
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
                        soundEngine.playClick();
                        setActiveWorkFilter(tab.id as typeof activeWorkFilter);
                      }}
                      className={`px-3 sm:px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                        activeWorkFilter === tab.id
                          ? 'bg-white text-[#0f172a] shadow-xs'
                          : 'text-slate-600 hover:text-[#0f172a]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setChromaUnlockedAll(prev => !prev);
                  }}
                  className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                    chromaUnlockedAll
                      ? 'bg-[#be123c] border-[#be123c] text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{chromaUnlockedAll ? 'Colour Active' : 'Reveal All Colour'}</span>
                </button>
              </div>
            </div>
          </RevealBlock>

          {/* FIBONACCI 13-COLUMN BENTO EXHIBITION GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-13 gap-6 lg:gap-8">
            {filteredStudies.map((study, idx) => {
              const spanClass = getFibonacciGridClass(study, idx);
              const isLeadOrWide = study.fibonacciSpan === 'lead' || study.fibonacciSpan === 'wide';
              const isInspected = !!inspectedStudyIds[study.id];
              const isIlluminated = chromaUnlockedAll || isInspected;

              return (
                <RevealBlock
                  key={`${activeWorkFilter}-${study.id}`}
                  delayMs={(idx % 3) * 60}
                  reducedMotion={reducedMotion}
                  className={`${spanClass} min-w-0 atelier-panel-swap`}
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
                    className={`group h-full rounded-2xl border border-slate-200 transition-all duration-500 ease-out overflow-hidden flex flex-col cursor-pointer hover:-translate-y-1.5 active:scale-[0.992] focus-visible:outline-2 focus-visible:outline-[#0284c7] ${
                      isIlluminated
                        ? 'bg-white hover:border-[#be123c]/40 hover:shadow-[0_28px_70px_-24px_rgba(15,23,42,0.16)]'
                        : 'bg-[#F5F6F8] hover:bg-white hover:border-slate-300 hover:shadow-[0_28px_70px_-24px_rgba(15,23,42,0.16)]'
                    }`}
                  >
                    {/* Visual Media Frame: Monochrome Grey -> Vivid Full Colour */}
                    <div
                      className={`relative w-full overflow-hidden bg-slate-900 ${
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
                              : 'grayscale contrast-[1.08] group-hover:grayscale-0 group-hover:contrast-100 group-focus-visible:grayscale-0'
                          }`}
                        />
                      ) : failedImages[study.id] ? (
                        <div className="w-full h-full bg-slate-200 flex flex-col items-center justify-center p-6 text-center text-slate-600">
                          <FileText className="w-8 h-8 mb-2" />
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
                              : 'grayscale contrast-[1.08] group-hover:grayscale-0 group-hover:contrast-100 group-focus-visible:grayscale-0'
                          }`}
                          referrerPolicy="no-referrer"
                        />
                      )}

                      {/* Contrast Scrim & Floating Typographic Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                      {/* Top Clean Unboxed Index & Slide Count */}
                      <div className="absolute top-4 left-5 right-5 flex items-center justify-between text-xs text-white/90">
                        <span className="font-mono font-semibold tabular-nums tracking-wider">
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
                        <div>
                          <div className="text-xs font-medium text-slate-200/90">
                            {study.discipline}
                            {study.awardNote ? ` · ${study.awardNote}` : ''}
                          </div>
                          <h3 className="text-lg sm:text-2xl font-bold tracking-tight mt-0.5 leading-snug">
                            {study.title}
                          </h3>
                        </div>
                        <span className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-[#0f172a] transition-colors duration-300">
                          {study.videoUrl ? (
                            <Play className="w-4 h-4 fill-current" />
                          ) : (
                            <ArrowUpRight className="w-4 h-4" />
                          )}
                        </span>
                      </div>
                    </div>

                    {/* Crisp Structural Copy & Metrics Panel */}
                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                      <div className="space-y-2.5">
                        <div
                          className={`text-xs font-semibold transition-colors duration-500 ${
                            isIlluminated
                              ? 'text-[#0284c7]'
                              : 'text-slate-600 group-hover:text-[#0284c7]'
                          }`}
                        >
                          {study.organisation} · {study.role}
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">{study.summary}</p>
                      </div>

                      <div className="space-y-4">
                        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200/70">
                          {study.metrics.map(m => (
                            <div key={m.label}>
                              <div className="text-sm sm:text-base font-bold text-[#0f172a] tabular-nums">
                                {m.value}
                              </div>
                              <div className="text-[11px] text-slate-500 mt-0.5">{m.label}</div>
                            </div>
                          ))}
                        </div>

                        <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between gap-2 text-xs text-slate-500">
                          <span className="truncate">{study.tagsLine}</span>
                          <span
                            className={`font-semibold whitespace-nowrap shrink-0 transition-all duration-300 ${
                              isIlluminated
                                ? 'text-[#be123c]'
                                : 'text-slate-700 group-hover:text-[#be123c] group-hover:translate-x-0.5'
                            }`}
                          >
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

        {/* SECTION 3: HEART NEURO — GREY-TO-CRIMSON PRODUCT ARCHITECTURE PANEL */}
        <section id="cv-heart-neuro" className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-24 lg:py-32 border-b border-slate-200 scroll-mt-20">
          <RevealBlock reducedMotion={reducedMotion}>
            <div
              className={`group/hn rounded-2xl border p-5 sm:p-10 lg:p-12 space-y-8 sm:space-y-10 transition-all duration-700 ${
                chromaUnlockedAll
                  ? 'border-rose-200 bg-[#FFF9FA]'
                  : 'border-slate-200 bg-[#F6F7F9] hover:border-rose-200 hover:bg-[#FFF9FA]'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/80 group-hover/hn:border-rose-200/80 pb-6 transition-colors duration-500">
                <div className="space-y-1.5">
                  <div
                    className={`text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-500 ${
                      chromaUnlockedAll
                        ? 'text-[#be123c]'
                        : 'text-slate-500 group-hover/hn:text-[#be123c]'
                    }`}
                  >
                    Heart Neuro · Sole Creator &amp; Lead · Jun 2026 – Present
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
                    Sensory-First{' '}
                    <span className="font-editorial italic font-semibold text-slate-600">
                      Product Architecture
                    </span>
                  </h2>
                  <p className="text-sm text-slate-600">
                    Sole Product Designer &amp; Developer · AI-Driven Neurodivergent Compatibility
                  </p>
                </div>
                <a
                  href="https://heartneuro.love"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold hover:underline whitespace-nowrap shrink-0 transition-colors duration-500 ${
                    chromaUnlockedAll
                      ? 'text-[#be123c]'
                      : 'text-slate-700 group-hover/hn:text-[#be123c]'
                  }`}
                >
                  <span>heartneuro.love</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Fibonacci 5 : 8 Split: Architectural Comparison & Visual UI Preview */}
              <div className="grid grid-cols-1 lg:grid-cols-13 gap-6 items-stretch">
                <div className="lg:col-span-5 min-w-0 rounded-xl bg-white border border-slate-200 p-5 sm:p-6 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Industry Problem vs. Engineered Solution
                    </div>
                    <ul className="space-y-3 text-sm text-slate-600">
                      <li>
                        <span className="font-semibold text-slate-800">× Generic Swipe Apps:</span> Superficial
                        bio stickers induce swipe-burnout and Rejection Sensitive Dysphoria.
                      </li>
                      <li>
                        <span
                          className={`font-semibold transition-colors duration-500 ${
                            chromaUnlockedAll
                              ? 'text-[#be123c]'
                              : 'text-[#0f172a] group-hover/hn:text-[#be123c]'
                          }`}
                        >
                          + 8-Vector Sensory Matching:
                        </span>{' '}
                        Pairs singles via sound, light, touch, crowd thresholds, and neuro-type.
                      </li>
                      <li>
                        <span
                          className={`font-semibold transition-colors duration-500 ${
                            chromaUnlockedAll
                              ? 'text-[#be123c]'
                              : 'text-[#0f172a] group-hover/hn:text-[#be123c]'
                          }`}
                        >
                          + 60-Min Timer &amp; Parallel Play:
                        </span>{' '}
                        Code-enforced boundaries relieving social stamina anxiety.
                      </li>
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenStudy(FEATURED_CASE_STUDIES[1])}
                    className="w-full py-2.5 px-4 rounded-lg border border-slate-200 hover:border-[#be123c] bg-[#F8FAFC] hover:bg-white text-xs font-semibold text-[#0f172a] inline-flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <span>Inspect Live App UI Screens</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Fibonacci 8 Columns: Interactive 8-Vector Grid mirroring CV Page 1 */}
                <div className="lg:col-span-8 min-w-0 flex flex-col justify-between space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {HEART_NEURO_VECTORS.map((vec, i) => {
                      const isSelected = selectedVectorIdx === i;
                      return (
                        <button
                          key={vec.title}
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setSelectedVectorIdx(i);
                          }}
                          className={`text-left p-4 rounded-xl border transition-all duration-200 active:scale-[0.98] cursor-pointer ${
                            isSelected
                              ? 'bg-white border-[#be123c] shadow-sm -translate-y-0.5'
                              : 'bg-white/80 border-slate-200 hover:bg-white hover:border-rose-300 hover:-translate-y-0.5'
                          }`}
                        >
                          <div className="text-xs font-bold text-[#0f172a]">{vec.title}</div>
                          <div className="text-xs text-slate-500 mt-1 leading-snug">{vec.desc}</div>
                        </button>
                      );
                    })}
                  </div>

                  <div
                    key={selectedVectorIdx}
                    className="atelier-panel-swap p-4 rounded-xl bg-white border border-slate-200 group-hover/hn:border-rose-200/80 text-xs sm:text-sm text-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors duration-500"
                  >
                    <div>
                      <span
                        className={`font-semibold transition-colors duration-500 ${
                          chromaUnlockedAll
                            ? 'text-[#be123c]'
                            : 'text-[#0f172a] group-hover/hn:text-[#be123c]'
                        }`}
                      >
                        {HEART_NEURO_VECTORS[selectedVectorIdx].title}:
                      </span>{' '}
                      {HEART_NEURO_VECTORS[selectedVectorIdx].detail}
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 whitespace-nowrap shrink-0 tabular-nums">
                      Vector 0{selectedVectorIdx + 1} / 08
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </RevealBlock>
        </section>

        {/* SECTION 4: UNIFIED CURRICULUM VITAE EXTENSION (EXACT BRAND FAMILY) */}
        <section id="cv-dossier" className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-24 lg:py-32 border-b border-slate-200 scroll-mt-20 space-y-14 sm:space-y-20">
          {/* CV Masthead Strip matching PDF Page 1 */}
          <RevealBlock reducedMotion={reducedMotion}>
            <div className="grid grid-cols-1 lg:grid-cols-13 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-5 min-w-0 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Curriculum Vitae · Integrated Dossier
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
                  Verified Impact &amp;{' '}
                  <span className="font-editorial italic font-semibold text-slate-600">
                    Career Ledger
                  </span>
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Every metric, role, and archival link on this portfolio maps 1:1 to Jonathan Coke’s official
                  4-page Curriculum Vitae. Download the print edition or explore every engagement interactively.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="./assets/aistudio/JONNY_COKE_-_CV_ec387706.pdf"
                    download="JONNY_COKE_CV.pdf"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0f172a] hover:bg-[#0284c7] text-white text-xs font-semibold transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download 4-Page PDF CV</span>
                  </a>
                  <a
                    href="./assets/aistudio/JONNY_COKE_-_CV_ec387706.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0f172a] transition-colors"
                  >
                    <span>Open PDF in Browser</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Key Career Achievements in Fibonacci 8 Columns */}
              <div className="lg:col-span-8 min-w-0 rounded-2xl border border-slate-200 bg-[#F6F7F9] p-5 sm:p-8 space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Key Career Achievements
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  {KEY_ACHIEVEMENTS.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 py-2 border-b border-slate-200/70">
                      <span
                        className={`font-bold text-sm leading-6 shrink-0 transition-colors ${
                          chromaUnlockedAll ? 'text-[#0284c7]' : 'text-[#0f172a]'
                        }`}
                      >
                        +
                      </span>
                      <p className="text-sm text-slate-600 leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealBlock>

          {/* Interactive 10-Role Experience Timeline */}
          <RevealBlock reducedMotion={reducedMotion}>
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 tabular-nums">
                    2014 – Present
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight mt-1">
                    Professional Experience &amp; Leadership
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F5F7] rounded-xl border border-slate-200 self-start md:self-auto">
                  {[
                    { id: 'all', label: 'All Roles (10)' },
                    { id: 'leadership', label: 'Leadership & Product' },
                    { id: 'global_civic', label: 'Global & Civic' },
                    { id: 'editorial_brand', label: 'Editorial & Brand' },
                  ].map(tab => (
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setActiveRoleFilter(tab.id as typeof activeRoleFilter);
                        }}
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
                      <div key={role.id} className="py-5 sm:py-6 transition-colors">
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setExpandedRoles(prev => ({ ...prev, [role.id]: !prev[role.id] }));
                          }}
                        className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer group"
                      >
                        <div>
                          <h4 className="text-base sm:text-lg font-bold text-[#0f172a] group-hover:text-[#be123c] transition-colors">
                            {role.title}
                          </h4>
                          <div className="text-sm font-semibold text-[#0284c7] mt-0.5">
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

                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <ul className="mt-4 pl-4 space-y-2 text-sm text-slate-600">
                            {role.bullets.map((b, i) => (
                              <li key={i} className="leading-relaxed flex items-start gap-2.5">
                                <span className="text-slate-400 font-bold">·</span>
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

        {/* SECTION 5: CORE CAPABILITIES, SOFTWARE & PPA CREDENTIALS */}
        <section id="cv-capabilities" className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-24 lg:py-32 scroll-mt-20 space-y-12 sm:space-y-14">
          <RevealBlock reducedMotion={reducedMotion}>
            <div className="space-y-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Craft &amp; Technical Architecture
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight mt-1">
                  Core Expertise &amp; Academic Credentials
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {CREATOR_PROFILE.skills.map(skill => (
                  <div
                    key={skill.category}
                    className="p-6 sm:p-7 rounded-2xl border border-slate-200 bg-[#F6F7F9] hover:bg-white transition-colors duration-300 space-y-3"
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

          <RevealBlock reducedMotion={reducedMotion}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl border border-slate-200 bg-white space-y-1.5">
                <div className="text-sm font-bold text-[#0f172a]">BA (Hons) Graphic Design</div>
                <div className="text-xs text-slate-500 tabular-nums">
                  University of Bedfordshire (2001 – 2005)
                </div>
              </div>
              <div className="p-6 rounded-2xl border border-slate-200 bg-white space-y-1.5">
                <div className="text-sm font-bold text-[#0f172a]">
                  BTEC National Diploma in Graphic Design
                </div>
                <div className="text-xs text-slate-500 tabular-nums">
                  Camberwell College of Art (1996 – 1998)
                </div>
              </div>
              <div
                className={`p-6 rounded-2xl border transition-colors duration-500 space-y-1.5 ${
                  chromaUnlockedAll
                    ? 'border-sky-200 bg-[#F4FAFE]'
                    : 'border-slate-200 bg-[#F6F7F9] hover:border-sky-200 hover:bg-[#F4FAFE]'
                }`}
              >
                <div className="text-sm font-bold text-[#0284c7]">PPA Awards Recognition</div>
                <div className="text-xs text-slate-600">
                  Finalist: Cover of the Year (Business, 2017) &amp; Membership Magazine of the Year (2016)
                </div>
              </div>
            </div>
          </RevealBlock>
        </section>
      </main>

      {/* QUIET EDITORIAL FOOTER */}
      <footer className="border-t border-slate-200 bg-[#F8FAFC] py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-xs text-slate-500">
          <div className="flex items-center gap-3.5">
            <img
              src="./image.png?v=3"
              alt="Jonathan Coke Monogram"
              className="w-6 h-8 object-contain grayscale hover:grayscale-0 transition-all duration-300"
              referrerPolicy="no-referrer"
            />
            <div className="space-y-0.5">
              <div className="text-sm font-bold text-[#0f172a]">Jonathan Coke</div>
              <div>Wembley, London, UK · info@jonnycoke.com · 07886 006469</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="./assets/aistudio/JONNY_COKE_-_CV_ec387706.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-700 hover:text-[#be123c] font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Original CV PDF</span>
            </a>
            <a
              href="https://heartneuro.love"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-700 hover:text-[#be123c] font-semibold transition-colors"
            >
              heartneuro.love
            </a>
            <a
              href="https://jonnycoke.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-700 hover:text-[#0284c7] font-semibold transition-colors"
            >
              jonnycoke.com
            </a>
            <button
              type="button"
              onClick={() => {
                setNavOpened(false);
                setAtelierEntered(false);
                window.scrollTo({ top: 0, behavior: 'auto' });
              }}
              className="text-slate-500 hover:text-[#0f172a] font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              Replay Entrance
            </button>
          </div>
        </div>
      </footer>

      {/* EXHIBITION LIGHTBOX MODAL (FULL-CHROMA MULTI-SLIDE & VIDEO VIEWER) */}
      {activeCaseStudy && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveCaseStudy(null)}
          className="fixed inset-0 z-[70] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-150"
        >
          <div
            onClick={e => e.stopPropagation()}
            className="atelier-modal-in max-w-4xl w-full bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden text-[#0f172a] max-h-[92vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#0284c7]">
                  {activeCaseStudy.indexNum} · {activeCaseStudy.discipline} · {activeCaseStudy.timeframe}
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#0f172a] mt-0.5">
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

            {/* Body */}
            <div className="overflow-y-auto p-6 space-y-6">
              {(() => {
                const slides = activeCaseStudy.gallerySlides;
                const currentSlide = slides[activeSlideIdx] || slides[0];
                return (
                  <div className="space-y-3">
                    <div
                      key={`${activeCaseStudy.id}-${activeSlideIdx}`}
                      className="atelier-panel-swap rounded-xl overflow-hidden border border-slate-200 bg-slate-950 aspect-[16/9]"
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
                          className="w-full h-full object-contain bg-slate-950"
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
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                              activeSlideIdx === idx
                                ? 'bg-[#0f172a] text-white border-[#0f172a]'
                                : 'bg-[#F8FAFC] text-slate-600 border-slate-200 hover:border-slate-400'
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

              <div className="grid grid-cols-3 gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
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
                      <span className="text-[#be123c] font-bold">+</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer with Prev / Next Navigation + External Link */}
            <div className="px-6 py-4 border-t border-slate-200 bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-3">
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
                  className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:border-slate-400 text-xs font-semibold text-slate-700 inline-flex items-center gap-1 cursor-pointer"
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
                  className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:border-slate-400 text-xs font-semibold text-slate-700 inline-flex items-center gap-1 cursor-pointer"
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
                  className="px-4 py-2 rounded-lg bg-[#0f172a] hover:bg-[#be123c] text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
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
