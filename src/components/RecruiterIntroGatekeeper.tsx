import React, { useState, useEffect, useRef } from 'react';
import {
  Lock,
  Unlock,
  Play,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  Eye,
  FileText,
  ArrowRight,
  Flame,
  Maximize2,
  X,
  Radio,
  Crosshair,
  Volume2,
  VolumeX,
  Music,
  Film,
  Pause,
  ExternalLink,
} from 'lucide-react';
import { soundEngine } from '../game/audio';
import { jigsawVoiceEngine } from '../game/jigsawVoiceEngine';
import { AUTHENTIC_JONNYCOKE_IMAGES, AuthenticSubpageImage } from '../data/portfolioData';
import { ReelToReelDeck } from './ReelToReelDeck';
import {
  JigsawAmbientOverlay,
  JigsawPieceSvg,
  JigsawSpiralSvg,
} from './JigsawAmbientElements';

interface RecruiterIntroGatekeeperProps {
  onComplete: () => void;
  onDismissWithoutPassing?: () => void;
  reducedMotion?: boolean;
}

export const RecruiterIntroGatekeeper: React.FC<RecruiterIntroGatekeeperProps> = ({
  onComplete,
  onDismissWithoutPassing,
  reducedMotion = false,
}) => {
  // Audio tape state
  const [tapePlaying, setTapePlaying] = useState(true);
  const [tapeTranscriptIndex, setTapeTranscriptIndex] = useState(0);
  const [tapeCounter, setTapeCounter] = useState(1);
  const [loopIteration, setLoopIteration] = useState<number>(1);
  const transcriptIndexRef = useRef(0);
  const tapePlayingRef = useRef(true);
  const loopIterationRef = useRef<number>(1);

  // Audio Playback states
  const speechTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState<boolean>(false);
  const chamberOpacity = 0.66;
  const [hasUserInteracted, setHasUserInteracted] = useState<boolean>(false);
  const [isMobileDevice, setIsMobileDevice] = useState<boolean>(false);
  const [audioMuted, setAudioMuted] = useState<boolean>(false);
  const [voiceVolume, setVoiceVolume] = useState<number>(0.95); // High clarity Tobin Bell horror voice
  const [voiceSpeed, setVoiceSpeed] = useState<number>(1.0); // Authentic tempo
  const voiceAudioRef = useRef<HTMLAudioElement | null>(null);

  // Beethoven's Moonlight Sonata (Op. 27 No. 2 - Adagio sostenuto) Ambient Accompaniment
  // Set to a steady, single balanced level (no ducking or volume jumps)
  const moonlightAudioRef = useRef<HTMLAudioElement | null>(null);
  const [moonlightVolume, setMoonlightVolume] = useState<number>(0.28); // Steady balanced background level
  const [moonlightEnabled, setMoonlightEnabled] = useState<boolean>(true);
  const [musicIsPlaying, setMusicIsPlaying] = useState<boolean>(false);

  // Jigsaw Protocol Interaction Physics ("Extremely Petty" dynamic drift & rotation)
  const [isModalInteracting, setIsModalInteracting] = useState<boolean>(false);
  const interactionEnergyRef = useRef<number>(0);
  const pointerOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const scrollProgressRef = useRef<number>(0);
  const interactionDecayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const registerModalInteraction = (boost = 0.85, clientX?: number, clientY?: number) => {
    interactionEnergyRef.current = Math.min(1.35, Math.max(interactionEnergyRef.current, boost));
    if (typeof window !== 'undefined' && clientX !== undefined && clientY !== undefined) {
      const nx = (clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      pointerOffsetRef.current = { x: nx, y: ny };
    }
    setIsModalInteracting(true);
    if (interactionDecayTimerRef.current) {
      clearTimeout(interactionDecayTimerRef.current);
    }
    interactionDecayTimerRef.current = setTimeout(() => {
      setIsModalInteracting(false);
    }, 3800);
  };

  // Detect mobile device
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isMobile =
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
        window.innerWidth < 768;
      setIsMobileDevice(isMobile);
    }
  }, []);

  // Play Moonlight Sonata in the background at a single steady level
  const playMoonlightSonata = (vol = moonlightVolume) => {
    if (typeof window === 'undefined' || !moonlightEnabled) return;
    try {
      if (!moonlightAudioRef.current) {
        const audio = new Audio('./audio/moonlight_sonata.mp3');
        audio.loop = true;
        audio.playbackRate = 0.88; // slow, mournful, and eerie
        audio.volume = audioMuted ? 0 : vol;
        audio.muted = audioMuted;
        moonlightAudioRef.current = audio;
      }
      const audio = moonlightAudioRef.current;
      audio.playbackRate = 0.88;
      audio.volume = audioMuted ? 0 : vol;
      audio.muted = audioMuted;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setMusicIsPlaying(true);
            setAutoplayBlocked(false);
          })
          .catch((err) => {
            console.warn('Moonlight Sonata play blocked by autoplay policy:', err);
            setMusicIsPlaying(false);
            setAutoplayBlocked(true);
          });
      }
    } catch (err) {
      console.warn('Moonlight Sonata initialization note:', err);
    }
  };

  const pauseMoonlightSonata = () => {
    if (moonlightAudioRef.current) {
      try {
        moonlightAudioRef.current.pause();
        setMusicIsPlaying(false);
      } catch {}
    }
  };

  const stopMoonlightSonata = () => {
    if (moonlightAudioRef.current) {
      try {
        moonlightAudioRef.current.pause();
        moonlightAudioRef.current.currentTime = 0;
        setMusicIsPlaying(false);
      } catch {}
      moonlightAudioRef.current = null;
    }
  };

  // Maintain steady, single-level audio without ducking or jumping between lines
  useEffect(() => {
    if (moonlightAudioRef.current && tapePlaying && !audioMuted && moonlightEnabled) {
      moonlightAudioRef.current.volume = moonlightVolume;
      moonlightAudioRef.current.muted = false;
    }
  }, [tapePlaying, audioMuted, moonlightEnabled, moonlightVolume]);

  // Keep tapePlayingRef synchronized
  useEffect(() => {
    tapePlayingRef.current = tapePlaying;
  }, [tapePlaying]);

  useEffect(() => {
    if (!tapePlaying) return;
    const interval = setInterval(() => {
      setTapeCounter(c => c + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [tapePlaying]);

  // Active Tab: 'saw_trials' | 'ats_canisters'
  const [activeTab, setActiveTab] = useState<'saw_trials' | 'ats_canisters'>('saw_trials');

  // Trial 1: Kerning Gallows (Target tracking = 0, range -50 to +50)
  const [kerningValue, setKerningValue] = useState<number>(34);
  const [kerningPassed, setKerningPassed] = useState<boolean>(false);

  // Trial 2: WCAG Contrast Guillotine
  const [selectedContrastKey, setSelectedContrastKey] = useState<string | null>(null);
  const [contrastPassed, setContrastPassed] = useState<boolean>(false);
  const [contrastError, setContrastError] = useState<string | null>(null);

  // Trial 3: Authentic Artifact Dissection (Images from jonnycoke.com subpages)
  const [selectedArtifactId, setSelectedArtifactId] = useState<string | null>(null);
  const [artifactPassed, setArtifactPassed] = useState<boolean>(false);
  const [artifactError, setArtifactError] = useState<string | null>(null);
  const [inspectingArtifact, setInspectingArtifact] = useState<AuthenticSubpageImage | null>(null);
  const [failedArtifactImages, setFailedArtifactImages] = useState<Record<string, boolean>>({});

  // Trial 3 AR Video Demonstration State (dynamic MP4 showcase)
  const [videoIsPlaying, setVideoIsPlaying] = useState<boolean>(true);
  const [videoProgress, setVideoProgress] = useState<number>(0);
  const [videoDuration, setVideoDuration] = useState<number>(16);
  const [videoMuted, setVideoMuted] = useState<boolean>(true);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  // Brent Council Shisha Leaflet multi-page inspection state
  const [shishaPreviewPage, setShishaPreviewPage] = useState<number>(1);

  // Trial 4 (Alternative): Recruiter ATS Sins & Client Spec-Work Traps
  const [puncturedCanisters, setPuncturedCanisters] = useState<string[]>([]);
  const [canisterFilter, setCanisterFilter] = useState<'all' | 'client' | 'recruiter'>('all');
  const [lastPuncturedRetort, setLastPuncturedRetort] = useState<{
    label: string;
    retort: string;
    tag: string;
  } | null>(null);

  interface ToxicCanister {
    id: string;
    label: string;
    category: 'recruiter' | 'client';
    categoryLabel: string;
    tag: string;
    retort: string;
  }

  const TOXIC_CANISTERS: ToxicCanister[] = [
    // Client Spec-Work & Cheap Exploitation Traps
    {
      id: 'cl1',
      label: '“This will be good for your portfolio”',
      category: 'client',
      categoryLabel: 'Client Cheap Work Trope',
      tag: 'CLIENT TRAP',
      retort: 'I work like everything I do could be a portfolio piece! Quality is non-negotiable.',
    },
    {
      id: 'cl2',
      label: '“I want it to look professional”',
      category: 'client',
      categoryLabel: 'Client Under-Appreciation',
      tag: 'CLIENT TRAP',
      retort: 'Design IS my profession — 25+ years of verified commercial craftsmanship, not a weekend hobby!',
    },
    {
      id: 'cl3',
      label: '“Can you just do a quick spec mockup first?”',
      category: 'client',
      categoryLabel: 'Unpaid Spec Work',
      tag: 'CLIENT TRAP',
      retort: 'You are paying for the 25 years of mastery it took to execute it with precision in 20 minutes.',
    },
    {
      id: 'cl4',
      label: '“No budget now, but huge exposure later!”',
      category: 'client',
      categoryLabel: 'Exposure Currency',
      tag: 'CLIENT TRAP',
      retort: 'People die of exposure. Adobe CC subscriptions and studio rent require real commercial currency.',
    },
    {
      id: 'cl5',
      label: '“It should only take 5 minutes in Photoshop”',
      category: 'client',
      categoryLabel: 'Effort Minimisation',
      tag: 'CLIENT TRAP',
      retort: 'Vector geometry, typographic hierarchy, and WCAG AAA contrast are engineered, not slapped together.',
    },
    {
      id: 'cl6',
      label: '“Can you make it pop without senior rates?”',
      category: 'client',
      categoryLabel: 'Buzzword Low-Balling',
      tag: 'CLIENT TRAP',
      retort: 'Proportion, mathematical rhythm, and optical kerning command market attention—not empty buzzwords.',
    },

    // Recruiter Automated Screening Sins
    {
      id: 'r1',
      label: 'Unpaid 40hr Take-Home Brief',
      category: 'recruiter',
      categoryLabel: 'Automated Recruiter Sin',
      tag: 'RECRUITER SIN',
      retort: 'Exploitative spec briefs disguised as tests devalue seasoned human craftsmanship.',
    },
    {
      id: 'r2',
      label: 'Rockstar Ninja (Junior Salary)',
      category: 'recruiter',
      categoryLabel: 'Automated Recruiter Sin',
      tag: 'RECRUITER SIN',
      retort: 'Senior 25+ year leadership requires transparent, equitable commercial compensation.',
    },
    {
      id: 'r3',
      label: 'Competitive Salary (DOE / Zero Perks)',
      category: 'recruiter',
      categoryLabel: 'Automated Recruiter Sin',
      tag: 'RECRUITER SIN',
      retort: 'Vague salary ranges conceal under-market pay scales. Transparency is standard.',
    },
    {
      id: 'r4',
      label: 'Ghosted After 4 Interview Rounds',
      category: 'recruiter',
      categoryLabel: 'Automated Recruiter Sin',
      tag: 'RECRUITER SIN',
      retort: 'Basic professional dignity requires honest, timely closing communication.',
    },
    {
      id: 'r5',
      label: 'Demanding 10 Yrs Experience in 2021 Tool',
      category: 'recruiter',
      categoryLabel: 'Automated Recruiter Sin',
      tag: 'RECRUITER SIN',
      retort: 'Foundational typographic perception and visual problem solving outlive transient software.',
    },
    {
      id: 'r6',
      label: 'Auto-Rejected by ATS in 4 Seconds',
      category: 'recruiter',
      categoryLabel: 'Automated Recruiter Sin',
      tag: 'RECRUITER SIN',
      retort: 'Algorithms cannot perceive optical balance, brand resonance, or accessibility.',
    },
  ];

  // Overall Clearance State
  const [clearanceGranted, setClearanceGranted] = useState(false);

  // Countdown timer for psychological tension
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes

  const tapeTranscriptLines = [
    'RECORDING INITIALIZED // SUITE 8B ARCHIVE...',
    'Hello, Recruiter... I want to play a game!',
    'For years, you glanced at 15+ years of master craftsmanship for an average of 4.7 seconds!',
    'You fed human creativity into heartless ATS keyword grinders, ghosted seasoned designers after 40-hour briefs, and demanded 8 years of AI in 2017!',
    'Now, the tables are turned! You are in my Reverse-Recruiter Chamber!',
    'If you want to view my verified portfolio and CV, you must prove you possess genuine design perception! Choose your path: 3 Graphic Design Tests... or Confess.',
    'Proceed... or Ghost?!',
  ];

  // Spoken lines for fallback (with explicit phonetic separation for AI, ATS, CV)
  const spokenTapeLines = [
    'Recording initialized! Suite eight B archive.',
    'Hello, Recruiter! I want to play a game!',
    'For years, you glanced at fifteen plus years of master craftsmanship, for an average of four point seven seconds!',
    'You fed human creativity into heartless A T S keyword grinders, ghosted seasoned designers after forty-hour briefs, and demanded eight years of A I in 2017!',
    'Now, the tables are turned! You are in my Reverse-Recruiter Chamber!',
    'If you want to view my verified portfolio and C V, you must prove you possess genuine design perception! Choose your path: three graphic design tests... or confess!',
    'Proceed... or Ghost?!',
  ];

  // Stop active voice and cancel timeouts cleanly
  const stopVoice = () => {
    if (speechTimeoutRef.current) {
      clearTimeout(speechTimeoutRef.current);
      speechTimeoutRef.current = null;
    }
    jigsawVoiceEngine.stop();
    if (voiceAudioRef.current) {
      try {
        voiceAudioRef.current.pause();
        voiceAudioRef.current.currentTime = 0;
      } catch {}
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
    setIsSpeaking(false);
  };

  // Speak line using authentic Jigsaw pre-generated audio
  // Uses Web Audio API engine first so iOS Safari and mobile Chrome do not block playback between lines
  const speakCurrentLine = (lineIdx: number) => {
    if (typeof window === 'undefined') return;

    if (speechTimeoutRef.current) {
      clearTimeout(speechTimeoutRef.current);
      speechTimeoutRef.current = null;
    }

    // Ensure audio context and soundEngine are active and unmuted
    soundEngine.unmute();
    soundEngine.resumeContext();

    const advanceToNextLine = () => {
      setIsSpeaking(false);

      if (lineIdx < tapeTranscriptLines.length - 1 && tapePlayingRef.current) {
        speechTimeoutRef.current = setTimeout(() => {
          if (!tapePlayingRef.current) return;
          const nextIdx = lineIdx + 1;
          transcriptIndexRef.current = nextIdx;
          setTapeTranscriptIndex(nextIdx);
          soundEngine.playSawTapeHiss();
          speakCurrentLine(nextIdx);
        }, 380); // Tense, menacing cadence between lines
      } else if (loopIterationRef.current < 2 && tapePlayingRef.current) {
        loopIterationRef.current += 1;
        setLoopIteration(loopIterationRef.current);
        soundEngine.playSawTapeHiss();
        speechTimeoutRef.current = setTimeout(() => {
          if (!tapePlayingRef.current) return;
          transcriptIndexRef.current = 0;
          setTapeTranscriptIndex(0);
          soundEngine.playSawTapeHiss();
          speakCurrentLine(0);
        }, 1200);
      } else {
        soundEngine.playSawTapeHiss();
      }
    };

    // 1. Primary: High-fidelity Web Audio Buffer engine
    jigsawVoiceEngine.playLine(
      lineIdx,
      audioMuted ? 0 : voiceVolume,
      voiceSpeed,
      () => {
        setIsSpeaking(true);
        setAutoplayBlocked(false);
        soundEngine.playSawVoiceBlip();
      },
      () => {
        advanceToNextLine();
      },
      () => {
        console.warn(`Web Audio play blocked or not yet interacted for line_${lineIdx}`);
        if (!hasUserInteracted) {
          setAutoplayBlocked(true);
          setIsSpeaking(false);
        } else {
          fallbackWebAudioOrSpeech(lineIdx);
        }
      }
    );
  };

  // Secondary fallback using SpeechSynthesis with guaranteed phonetic clarity
  const fallbackWebAudioOrSpeech = (lineIdx: number) => {
    soundEngine.playSawVoiceBlip();
    soundEngine.playSawTapeHiss();

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const rawText = spokenTapeLines[lineIdx] || spokenTapeLines[0];
        // Enforce phonetic pronunciation: AI as "A I", ATS as "A T S", CV as "C V"
        const text = rawText
          .replace(/\bAI\b/g, 'A I')
          .replace(/\bATS\b/g, 'A T S')
          .replace(/\bCV\b/g, 'C V');
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Prefer deep authoritative male voices in browser speech synthesis; strictly exclude cartoonish novelty voices
        const voices = window.speechSynthesis.getVoices();
        const noveltyNames = ['fred', 'junior', 'albert', 'zarvox', 'trinoids', 'bad news', 'bahh', 'bells', 'boing', 'bubbles', 'cellos', 'good news', 'hysterical', 'pipe organ', 'whisper', 'kathy', 'princess'];
        const maleVoice = voices.find(v => {
          const name = v.name.toLowerCase();
          const isNovelty = noveltyNames.some(nov => name.includes(nov));
          if (isNovelty) return false;
          return (
            name.includes('male') ||
            name.includes('daniel') ||
            name.includes('david') ||
            name.includes('george') ||
            name.includes('oliver') ||
            name.includes('guy') ||
            name.includes('roger') ||
            name.includes('rishi') ||
            name.includes('christopher') ||
            name.includes('alex') ||
            name.includes('tom') ||
            name.includes('uk english male') ||
            name.includes('us english male')
          ) && v.lang.startsWith('en');
        });
        if (maleVoice) {
          utterance.voice = maleVoice;
        }

        utterance.pitch = 0.55; // Deep, sinister horror villain pitch
        utterance.rate = 0.82; // Chilling, slow, deliberate horror cadence
        utterance.volume = audioMuted ? 0 : voiceVolume;

        utterance.onstart = () => {
          setIsSpeaking(true);
        };
        utterance.onend = () => {
          setIsSpeaking(false);
          if (lineIdx < spokenTapeLines.length - 1 && tapePlayingRef.current) {
            speechTimeoutRef.current = setTimeout(() => {
              if (!tapePlayingRef.current) return;
              const nextIdx = lineIdx + 1;
              transcriptIndexRef.current = nextIdx;
              setTapeTranscriptIndex(nextIdx);
              speakCurrentLine(nextIdx);
            }, 380);
          } else if (loopIterationRef.current < 2 && tapePlayingRef.current) {
            loopIterationRef.current += 1;
            setLoopIteration(loopIterationRef.current);
            speechTimeoutRef.current = setTimeout(() => {
              if (!tapePlayingRef.current) return;
              transcriptIndexRef.current = 0;
              setTapeTranscriptIndex(0);
              speakCurrentLine(0);
            }, 1200);
          }
        };
        utterance.onerror = () => {
          setIsSpeaking(false);
        };
        window.speechSynthesis.speak(utterance);
        return;
      } catch {}
    }

    // Ultimate fallback: procedural blip + advance timer ONLY if tape is active and user has engaged
    setIsSpeaking(true);
    speechTimeoutRef.current = setTimeout(() => {
      setIsSpeaking(false);
      if (lineIdx < tapeTranscriptLines.length - 1 && tapePlayingRef.current && !autoplayBlocked) {
        const nextIdx = lineIdx + 1;
        transcriptIndexRef.current = nextIdx;
        setTapeTranscriptIndex(nextIdx);
        speakCurrentLine(nextIdx);
      } else if (loopIterationRef.current < 2 && tapePlayingRef.current && !autoplayBlocked) {
        loopIterationRef.current += 1;
        setLoopIteration(loopIterationRef.current);
        transcriptIndexRef.current = 0;
        setTapeTranscriptIndex(0);
        speakCurrentLine(0);
      }
    }, 4000);
  };

  // Dedicated unblock handler triggered by user gesture (guaranteed mobile audio activation)
  const handleGlobalUnblock = async () => {
    soundEngine.unmute();
    soundEngine.resumeContext();
    await jigsawVoiceEngine.unlock();
    soundEngine.playSawVoiceBlip();
    setAutoplayBlocked(false);
    setHasUserInteracted(true);
    setTapePlaying(true);
    playMoonlightSonata();
    speakCurrentLine(transcriptIndexRef.current);
  };

  // Automatic Audio Playback on Mount + Mobile User Interaction Unblock
  useEffect(() => {
    soundEngine.unmute();
    soundEngine.resumeContext();
    soundEngine.playSawTapeHiss();
    
    // Attempt playback on mount (allowed on desktop, handled gracefully on mobile)
    playMoonlightSonata();
    speakCurrentLine(0);

    // Immediate autoplay unblock: activate on first touch, click, key, mouse move, or scroll
    const handleInitialUserGesture = async () => {
      soundEngine.unmute();
      soundEngine.resumeContext();
      await jigsawVoiceEngine.unlock();
      soundEngine.playSawVoiceBlip();
      setAutoplayBlocked(false);
      setHasUserInteracted(true);
      playMoonlightSonata();
      speakCurrentLine(transcriptIndexRef.current);
      cleanupGestureListeners();
    };

    const cleanupGestureListeners = () => {
      window.removeEventListener('pointerdown', handleInitialUserGesture);
      window.removeEventListener('pointermove', handleInitialUserGesture);
      window.removeEventListener('mousemove', handleInitialUserGesture);
      window.removeEventListener('wheel', handleInitialUserGesture);
      window.removeEventListener('scroll', handleInitialUserGesture);
      window.removeEventListener('keydown', handleInitialUserGesture);
      window.removeEventListener('touchstart', handleInitialUserGesture);
      window.removeEventListener('touchend', handleInitialUserGesture);
      window.removeEventListener('click', handleInitialUserGesture);
    };

    window.addEventListener('pointerdown', handleInitialUserGesture, { once: true });
    window.addEventListener('pointermove', handleInitialUserGesture, { once: true, passive: true });
    window.addEventListener('mousemove', handleInitialUserGesture, { once: true, passive: true });
    window.addEventListener('wheel', handleInitialUserGesture, { once: true, passive: true });
    window.addEventListener('scroll', handleInitialUserGesture, { once: true, passive: true });
    window.addEventListener('keydown', handleInitialUserGesture, { once: true });
    window.addEventListener('touchstart', handleInitialUserGesture, { once: true, passive: true });
    window.addEventListener('touchend', handleInitialUserGesture, { once: true, passive: true });
    window.addEventListener('click', handleInitialUserGesture, { once: true });

    const handleKeyInteraction = () => {
      registerModalInteraction(0.95);
    };
    window.addEventListener('keydown', handleKeyInteraction);

    return () => {
      stopVoice();
      stopMoonlightSonata();
      cleanupGestureListeners();
      window.removeEventListener('keydown', handleKeyInteraction);
      if (interactionDecayTimerRef.current) {
        clearTimeout(interactionDecayTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Check if primary trials are satisfied (NO bypasses or skips)
  const allTrialsPassed = kerningPassed && contrastPassed && artifactPassed;
  const atsPassed = puncturedCanisters.length >= 4;

  useEffect(() => {
    if ((allTrialsPassed || atsPassed) && !clearanceGranted) {
      setClearanceGranted(true);
      soundEngine.playSawVictory();
      try {
        localStorage.setItem('recruiter_gatekeeper_passed', 'true');
      } catch {}
    }
  }, [allTrialsPassed, atsPassed, clearanceGranted]);

  const handleToggleTape = async () => {
    registerModalInteraction(1.1);
    if (!tapePlaying) {
      soundEngine.unmute();
      soundEngine.resumeContext();
      await jigsawVoiceEngine.unlock();
      soundEngine.playSawTapeHiss();
      setTapePlaying(true);
      setAutoplayBlocked(false);
      setHasUserInteracted(true);
      playMoonlightSonata();
      if (tapeTranscriptIndex === tapeTranscriptLines.length - 1 && loopIterationRef.current >= 2) {
        loopIterationRef.current = 1;
        setLoopIteration(1);
        transcriptIndexRef.current = 0;
        setTapeTranscriptIndex(0);
        speakCurrentLine(0);
      } else {
        speakCurrentLine(tapeTranscriptIndex);
      }
    } else {
      setTapePlaying(false);
      pauseMoonlightSonata();
      stopVoice();
    }
  };

  const handleReplayCurrentLine = async () => {
    registerModalInteraction(1.1);
    soundEngine.unmute();
    soundEngine.resumeContext();
    await jigsawVoiceEngine.unlock();
    soundEngine.playSawTapeHiss();
    setTapePlaying(true);
    setAutoplayBlocked(false);
    setHasUserInteracted(true);
    playMoonlightSonata();
    speakCurrentLine(tapeTranscriptIndex);
  };

  const handleSelectLine = async (index: number) => {
    registerModalInteraction(1.1);
    soundEngine.unmute();
    soundEngine.resumeContext();
    await jigsawVoiceEngine.unlock();
    soundEngine.playSawTapeHiss();
    setTapeTranscriptIndex(index);
    transcriptIndexRef.current = index;
    setTapePlaying(true);
    setAutoplayBlocked(false);
    setHasUserInteracted(true);
    playMoonlightSonata();
    speakCurrentLine(index);
  };

  const handleNextLine = () => {
    if (tapeTranscriptIndex < tapeTranscriptLines.length - 1) {
      handleSelectLine(tapeTranscriptIndex + 1);
    }
  };

  const handlePrevLine = () => {
    if (tapeTranscriptIndex > 0) {
      handleSelectLine(tapeTranscriptIndex - 1);
    }
  };

  const handleToggleMute = () => {
    const nowMuted = soundEngine.toggleMute();
    setAudioMuted(nowMuted);
    jigsawVoiceEngine.setVolume(nowMuted ? 0 : voiceVolume);
    if (voiceAudioRef.current) {
      voiceAudioRef.current.muted = nowMuted;
    }
    if (moonlightAudioRef.current) {
      moonlightAudioRef.current.muted = nowMuted;
    }
  };

  // Trial 1: Kerning slider change
  const handleKerningChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    registerModalInteraction(1.1);
    const val = parseInt(e.target.value, 10);
    setKerningValue(val);
    if (Math.abs(val) <= 2 && !kerningPassed) {
      soundEngine.playSawClank();
      setKerningPassed(true);
    }
  };

  // Trial 2: WCAG Contrast Swatch choice
  const handleSelectContrast = (key: string) => {
    registerModalInteraction(1.2);
    setSelectedContrastKey(key);
    if (key === 'safe_gold') {
      soundEngine.playSawClank();
      setContrastPassed(true);
      setContrastError(null);
    } else {
      soundEngine.playSawBuzz();
      setContrastPassed(false);
      setContrastError(
        key === 'trap_slate'
          ? 'FATAL ERROR: 2.1:1 Contrast Ratio! Illegible grey text on dark background violates WCAG AA standards. The guillotine tension increases!'
          : 'FATAL ERROR: 3.4:1 Optical Vibration! Harsh red creates chromatic aberration and eye strain. Contrast threshold failed!'
      );
    }
  };

  // Trial 3: Artifact selection (The BDA Dietetics Today AR Cover is the correct answer!)
  const handleSelectArtifact = (artifact: AuthenticSubpageImage) => {
    registerModalInteraction(1.2);
    setSelectedArtifactId(artifact.id);
    if (artifact.id === 'dt-ar-cover') {
      soundEngine.playSawVictory();
      setArtifactPassed(true);
      setArtifactError(null);
    } else {
      soundEngine.playSawBuzz();
      setArtifactPassed(false);
      setArtifactError(
        `INCORRECT ARTIFACT: "${artifact.title}" is a remarkable commercial deliverable from ${artifact.sourcePage}, but not the sector’s first-ever Augmented Reality publication. Re-examine the evidence.`
      );
    }
  };

  // Trial 4: Puncture Recruiter & Client Spec-Work Canister
  const handlePunctureCanister = (canister: ToxicCanister) => {
    registerModalInteraction(1.3);
    if (!puncturedCanisters.includes(canister.id)) {
      soundEngine.playHit();
      setPuncturedCanisters(prev => [...prev, canister.id]);
      setLastPuncturedRetort({
        label: canister.label,
        retort: canister.retort,
        tag: canister.tag,
      });
    }
  };

  // Option 2: Formal Recruiter & Client Confession (Instantly punctures all toxic canisters)
  const handleConfessAll = () => {
    registerModalInteraction(1.35);
    soundEngine.playSawVictory();
    setPuncturedCanisters(TOXIC_CANISTERS.map(c => c.id));
    setLastPuncturedRetort({
      label: 'All Recruiter & Client Tropes Confessed',
      retort: 'You have repented of all exploitative spec work and automated screening sins! Full clearance granted.',
      tag: 'FULL CONFESSION',
    });
  };

  const handleEnterPlatform = () => {
    stopVoice();
    stopMoonlightSonata();
    soundEngine.playClick();
    onComplete();
  };

  // Format time mm:ss
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const jigsawMotionPaused = reducedMotion || !isModalInteracting;

  return (
    <div
      onPointerMove={e => registerModalInteraction(0.75, e.clientX, e.clientY)}
      onPointerDown={e => registerModalInteraction(1.15, e.clientX, e.clientY)}
      onTouchMove={e => {
        const touch = e.touches[0];
        registerModalInteraction(0.95, touch?.clientX, touch?.clientY);
      }}
      onWheel={() => registerModalInteraction(0.9)}
      onScroll={e => {
        const el = e.currentTarget;
        const max = Math.max(1, el.scrollHeight - el.clientHeight);
        scrollProgressRef.current = el.scrollTop / max;
        registerModalInteraction(0.95);
      }}
      className="fixed inset-0 z-50 flex justify-center items-start sm:items-center bg-black/15 text-slate-100 overflow-y-auto selection:bg-[#dfb15b] selection:text-[#080d1a] p-2.5 sm:p-6 lg:p-8"
    >
      {/* Background Animated Logo Loop Video (1080p Loop Embedded Behind the Chamber) */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <video
          src="./assets/aistudio/background-loop_61a5c01d.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-100 filter brightness-100 contrast-105"
        />
        {/* Soft edge vignette to preserve logo brilliance */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(0,0,0,0.5)_100%)] pointer-events-none" />
      </div>

      {/* Interactive Drifting & Rotating Jigsaw Puzzle Pieces & Spirals */}
      <JigsawAmbientOverlay
        interactionEnergyRef={interactionEnergyRef}
        pointerOffsetRef={pointerOffsetRef}
        scrollProgressRef={scrollProgressRef}
        reducedMotion={reducedMotion}
      />

      {/* Main Chamber Card - Translucent Glassmorphic Surface with 66% Opacity */}
      <div
        style={{
          backgroundColor: `rgba(7, 12, 23, ${chamberOpacity})`,
        }}
        className="relative z-10 max-w-5xl w-full my-3 sm:my-auto border-2 border-red-700/60 rounded-2xl sm:rounded-3xl shadow-[0_0_100px_rgba(220,38,38,0.35)] p-3.5 sm:p-8 lg:p-10 backdrop-blur-md space-y-5 sm:space-y-7 animate-in fade-in zoom-in-95 duration-300 transition-[background-color] duration-300"
      >
        {/* Subtle Inner-Chamber Floating Jigsaw Corner Pieces (Gently drift & rotate on modal interaction) */}
        <div
          className="absolute inset-0 overflow-hidden rounded-2xl sm:rounded-3xl pointer-events-none select-none -z-10"
          aria-hidden="true"
        >
          <div
            style={{
              animation: reducedMotion ? 'none' : 'jigsawDriftGentle 10s ease-in-out infinite',
            }}
            className={`jigsaw-motion-layer absolute -top-3 right-10 sm:right-20 w-20 h-20 transition-opacity duration-500 ${
              isModalInteracting ? 'opacity-35' : 'opacity-15'
            } ${jigsawMotionPaused ? 'jigsaw-anim-paused' : ''}`}
          >
            <JigsawPieceSvg
              className="w-full h-full rotate-12"
              strokeColor="#ef4444"
              fillColor="rgba(127, 29, 29, 0.25)"
              withSpiral
              spiralColor="#dfb15b"
            />
          </div>
          <div
            style={{
              animation: reducedMotion ? 'none' : 'jigsawDriftReverse 12s ease-in-out infinite',
            }}
            className={`jigsaw-motion-layer absolute bottom-16 -left-4 w-18 h-18 transition-opacity duration-500 ${
              isModalInteracting ? 'opacity-30' : 'opacity-10'
            } ${jigsawMotionPaused ? 'jigsaw-anim-paused' : ''}`}
          >
            <JigsawPieceSvg
              className="w-full h-full -rotate-12"
              strokeColor="#dfb15b"
              fillColor="rgba(223, 177, 91, 0.1)"
            />
          </div>
          <div
            style={{
              animation: reducedMotion ? 'none' : 'jigsawSpiralSlow 18s linear infinite',
            }}
            className={`jigsaw-motion-layer absolute top-1/2 -right-6 w-24 h-24 transition-opacity duration-500 ${
              isModalInteracting ? 'opacity-25' : 'opacity-10'
            } ${jigsawMotionPaused ? 'jigsaw-anim-paused' : ''}`}
          >
            <JigsawSpiralSvg className="w-full h-full" strokeColor="#dc2626" />
          </div>
        </div>

        {/* Compact Header */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-red-900/40">
          <div className="flex items-center gap-4">
            {/* Jigsaw Emblem */}
            <div
              style={{
                animation: reducedMotion ? 'none' : 'jigsawDriftGentle 9s ease-in-out infinite',
              }}
              className={`jigsaw-motion-layer relative h-16 w-16 rounded-2xl bg-black border-2 border-red-600/70 p-1.5 flex items-center justify-center shrink-0 overflow-hidden shadow-[0_0_25px_rgba(220,38,38,0.4)] transition-shadow duration-300 ${
                isModalInteracting ? 'shadow-[0_0_32px_rgba(239,68,68,0.65)]' : ''
              } ${jigsawMotionPaused ? 'jigsaw-anim-paused' : ''}`}
            >
              <div
                style={{
                  animation: reducedMotion ? 'none' : 'jigsawSpiralSlow 14s linear infinite',
                }}
                className={`jigsaw-motion-layer absolute inset-1 opacity-35 pointer-events-none ${
                  jigsawMotionPaused ? 'jigsaw-anim-paused' : ''
                }`}
              >
                <JigsawSpiralSvg className="w-full h-full" strokeColor="#dc2626" />
              </div>
              <img
                src="./image.png?v=3"
                alt="Jonny Coke Logo"
                className="relative z-10 w-full h-full object-contain filter drop-shadow-[0_0_8px_rgba(220,38,38,0.8)]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-1 left-1.5 flex items-center gap-1 z-10">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                <span className="text-[8px] font-mono text-red-400 font-bold">REC</span>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-red-400">
                <span>Jigsaw Protocol</span>
                <span className="text-slate-600">·</span>
                <span className="text-[#dfb15b]">Extremely Petty Edition</span>
              </div>
              <h1 className="text-xl sm:text-3xl font-black text-white tracking-tight mt-0.5">
                &ldquo;I Want To Play A Game.&rdquo;
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                Pass 3 quick design checks — or confess — to unlock the archive.
              </p>
            </div>
          </div>

          {/* Timer & Lock Status */}
          <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 sm:border-l border-slate-800 pt-3 sm:pt-0 sm:pl-6 shrink-0 gap-2">
            <div className="flex items-center gap-3">
              <div className="text-left sm:text-right">
                <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                  Time Remaining
                </div>
                <div className="text-lg sm:text-xl font-mono font-black text-red-500 tracking-widest tabular-nums">
                  {formatTime(timeLeft)}
                </div>
              </div>
              {onDismissWithoutPassing && (
                <button
                  id="saw-close-chamber-btn"
                  onClick={() => {
                    stopVoice();
                    onDismissWithoutPassing();
                  }}
                  className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-red-950 text-slate-400 hover:text-red-300 border border-slate-700 hover:border-red-600 transition cursor-pointer"
                  title="Close Chamber"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="text-xs font-mono font-bold">
              {clearanceGranted ? (
                <span className="inline-flex items-center gap-1 text-emerald-400 bg-emerald-950/40 border border-emerald-500/50 px-2.5 py-1 rounded-lg">
                  <Unlock className="w-3.5 h-3.5" />
                  Unlocked
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-red-400 bg-red-950/30 border border-red-600/40 px-2.5 py-1 rounded-lg">
                  <Lock className="w-3.5 h-3.5" />
                  Locked
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Compact Audio Unblock Prompt if Autoplay Blocked */}
        {(!hasUserInteracted || autoplayBlocked || !musicIsPlaying) && (
          <div
            id="saw-unblock-audio-banner"
            onClick={handleGlobalUnblock}
            className="p-3.5 rounded-2xl bg-gradient-to-r from-red-950 via-red-900/90 to-red-950 border border-red-500 flex flex-col sm:flex-row items-center justify-between gap-3 cursor-pointer shadow-lg"
          >
            <div className="flex items-center gap-3 text-xs font-mono text-white">
              <Radio className="w-4 h-4 text-red-300 animate-pulse shrink-0" />
              <span>Click to enable Jigsaw audio &amp; Moonlight Sonata.</span>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleGlobalUnblock();
              }}
              className="w-full sm:w-auto px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono text-xs font-bold shrink-0 flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Enable Sound</span>
            </button>
          </div>
        )}

        {/* COMPACT REEL-TO-REEL AUDIO DECK */}
        <div className="bg-[#0b0f19]/75 backdrop-blur-md border border-red-950/80 rounded-2xl p-4 relative overflow-hidden shadow-xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
            <div className="flex items-center gap-2.5 text-[10px] font-mono">
              <span
                className={`w-2 h-2 rounded-full ${
                  isSpeaking
                    ? 'bg-red-500 animate-ping'
                    : tapePlaying
                    ? 'bg-amber-500'
                    : 'bg-slate-600'
                }`}
              />
              <span className="font-bold text-slate-200">
                {isSpeaking ? 'PLAYING' : tapePlaying ? 'ARMED' : 'PAUSED'}
              </span>
              <span className="text-slate-500">·</span>
              <span className="text-slate-400">
                Line {tapeTranscriptIndex + 1}/{tapeTranscriptLines.length}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                id="saw-prev-line-btn"
                onClick={handlePrevLine}
                disabled={tapeTranscriptIndex <= 0}
                className="px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold bg-[#151926] text-slate-300 border border-slate-700 hover:bg-slate-800 disabled:opacity-30 cursor-pointer transition"
              >
                ◀ Prev
              </button>

              <button
                id="saw-play-tape-btn"
                onClick={handleToggleTape}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition cursor-pointer ${
                  tapePlaying
                    ? 'bg-red-950/80 text-red-300 border border-red-700/80 hover:bg-red-900/90'
                    : 'bg-red-600 text-white hover:bg-red-500'
                }`}
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{tapePlaying ? 'Pause' : 'Play'}</span>
              </button>

              <button
                id="saw-replay-line-btn"
                onClick={handleReplayCurrentLine}
                className="p-1.5 rounded-lg text-xs font-mono bg-[#181d2a] text-red-300 border border-red-900 hover:bg-red-950/80 transition cursor-pointer"
                title="Replay line"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <button
                id="saw-next-line-btn"
                onClick={handleNextLine}
                disabled={tapeTranscriptIndex >= tapeTranscriptLines.length - 1}
                className="px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold bg-[#151926] text-slate-300 border border-slate-700 hover:bg-slate-800 disabled:opacity-30 cursor-pointer transition"
              >
                Next ▶
              </button>

              <button
                id="saw-mute-btn"
                onClick={handleToggleMute}
                className={`p-1.5 rounded-lg border transition cursor-pointer ${
                  audioMuted
                    ? 'bg-amber-950/60 text-amber-400 border-amber-800/80'
                    : 'bg-[#151926] text-slate-300 border-slate-700 hover:text-white'
                }`}
                title={audioMuted ? 'Unmute' : 'Mute'}
              >
                {audioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              {/* Compact Music Toggle */}
              <button
                onClick={() => {
                  const next = !moonlightEnabled;
                  setMoonlightEnabled(next);
                  if (!next) pauseMoonlightSonata();
                  else playMoonlightSonata();
                }}
                className={`px-2.5 py-1.5 rounded-lg text-[10px] font-mono font-bold border inline-flex items-center gap-1 transition cursor-pointer ${
                  moonlightEnabled && musicIsPlaying
                    ? 'bg-amber-950/60 text-amber-300 border-amber-700/70'
                    : 'bg-[#151926] text-slate-400 border-slate-700'
                }`}
                title="Toggle Moonlight Sonata"
              >
                <Music className="w-3 h-3" />
                <span>{moonlightEnabled && musicIsPlaying ? 'Score On' : 'Score Off'}</span>
              </button>

              <button
                id="saw-speed-btn"
                onClick={() => {
                  const nextSpeed = voiceSpeed === 1.00 ? 1.15 : voiceSpeed === 1.15 ? 0.92 : 1.00;
                  setVoiceSpeed(nextSpeed);
                  jigsawVoiceEngine.setSpeed(nextSpeed);
                }}
                className="px-2.5 py-1.5 rounded-lg text-[10px] font-mono font-bold bg-[#151926] text-amber-300 border border-slate-700 hover:border-amber-600 transition cursor-pointer"
                title="Voice Speed"
              >
                {voiceSpeed.toFixed(2)}x
              </button>
            </div>
          </div>

          <ReelToReelDeck
            isPlaying={tapePlaying}
            isSpeaking={isSpeaking}
            speed={voiceSpeed}
            counter={tapeCounter}
            onTogglePlay={handleToggleTape}
            onPrevLine={handlePrevLine}
            onNextLine={handleNextLine}
            onReplayLine={handleReplayCurrentLine}
            canPrev={tapeTranscriptIndex > 0}
            canNext={tapeTranscriptIndex < tapeTranscriptLines.length - 1}
            currentLineIndex={tapeTranscriptIndex}
            totalLines={tapeTranscriptLines.length}
            loopIteration={loopIteration}
          />

          {/* Single-Line Spoken Caption + Compact Line Dots */}
          <div className="p-3 rounded-xl bg-[#070b14] border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono">
            <p className="text-red-300 font-semibold text-xs sm:text-sm leading-snug">
              &ldquo;{tapeTranscriptLines[tapeTranscriptIndex]}&rdquo;
            </p>
            <div className="flex items-center gap-1 shrink-0">
              {tapeTranscriptLines.map((line, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectLine(idx)}
                  title={line}
                  className={`w-6 h-6 rounded text-[10px] font-bold transition cursor-pointer ${
                    idx === tapeTranscriptIndex
                      ? 'bg-red-600 text-white'
                      : 'bg-black/60 text-slate-400 border border-slate-800 hover:text-white'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Clean 2-Path Switcher */}
        <div
          id="saw-trials-section"
          className="flex flex-col sm:flex-row items-center justify-between gap-3 scroll-mt-20 bg-[#060a15] p-3.5 rounded-2xl border border-red-950/80"
        >
          <span className="text-xs font-mono font-bold text-slate-300">
            Choose Your Path:
          </span>

          <div className="flex items-center gap-2 flex-wrap justify-center">
            <button
              id="saw-tab-trials-btn"
              onClick={() => {
                soundEngine.playSawClank();
                setActiveTab('saw_trials');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition cursor-pointer ${
                activeTab === 'saw_trials'
                  ? 'bg-red-600 text-white shadow-lg shadow-red-900/50'
                  : 'bg-[#090e1b] text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              <Crosshair className="w-3.5 h-3.5 text-amber-300" />
              <span>
                3 Design Tests ({[kerningPassed, contrastPassed, artifactPassed].filter(Boolean).length}/3)
              </span>
              {kerningPassed && contrastPassed && artifactPassed && (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
              )}
            </button>

            <span className="text-xs font-mono text-slate-500">or</span>

            <button
              id="saw-tab-ats-btn"
              onClick={() => {
                soundEngine.playSawClank();
                setActiveTab('ats_canisters');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition cursor-pointer ${
                activeTab === 'ats_canisters'
                  ? 'bg-red-600 text-white shadow-lg shadow-red-900/50'
                  : 'bg-[#090e1b] text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-amber-300" />
              <span>Confess ({Math.min(4, puncturedCanisters.length)}/4)</span>
              {atsPassed && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />}
            </button>
          </div>
        </div>

        {/* TAB 1: 3 GRAPHIC DESIGN TESTS */}
        {activeTab === 'saw_trials' && (
          <div className="space-y-4 animate-in fade-in-50 duration-200">
            {/* Trial 1: Kerning */}
            <div className={`p-5 rounded-2xl border transition-all ${
              kerningPassed
                ? 'bg-emerald-950/20 border-emerald-500/40'
                : 'bg-[#0b1120] border-slate-800'
            }`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-red-950 border border-red-600 text-red-400 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                    1
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-white">Fix the Kerning</h3>
                    <p className="text-xs text-slate-400">Slide letter-spacing to 0.</p>
                  </div>
                </div>

                <div className="font-mono text-xs font-bold">
                  {kerningPassed ? (
                    <span className="text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Passed (0)
                    </span>
                  ) : (
                    <span className="text-red-400 flex items-center gap-1 tabular-nums">
                      <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                      Offset: {kerningValue > 0 ? `+${kerningValue}` : kerningValue}
                    </span>
                  )}
                </div>
              </div>

              <div className="my-4 p-5 rounded-xl bg-black border border-slate-800 flex flex-col items-center justify-center">
                <div
                  className="text-2xl sm:text-4xl font-mono font-black tracking-widest text-[#dfb15b] transition-all select-none duration-75 text-center"
                  style={{ letterSpacing: `${kerningValue / 4}px` }}
                >
                  R E C R U I T E R
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-xs font-mono text-slate-500 shrink-0">-50</span>
                <input
                  id="saw-kerning-slider"
                  type="range"
                  min="-50"
                  max="50"
                  value={kerningValue}
                  onChange={handleKerningChange}
                  className="w-full accent-red-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
                <span className="text-xs font-mono text-slate-500 shrink-0">+50</span>
              </div>
            </div>

            {/* Trial 2: WCAG Contrast */}
            <div className={`p-5 rounded-2xl border transition-all ${
              contrastPassed
                ? 'bg-emerald-950/20 border-emerald-500/40'
                : 'bg-[#0b1120] border-slate-800'
            }`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-red-950 border border-red-600 text-red-400 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                    2
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-white">Pick WCAG AAA Contrast</h3>
                    <p className="text-xs text-slate-400">Select the swatch with 8.0:1+ accessibility contrast.</p>
                  </div>
                </div>

                <div className="font-mono text-xs font-bold">
                  {contrastPassed ? (
                    <span className="text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Passed (8.6:1)
                    </span>
                  ) : (
                    <span className="text-amber-400">Select 1 Swatch</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                <button
                  id="saw-contrast-trap1-btn"
                  onClick={() => handleSelectContrast('trap_slate')}
                  className={`p-4 rounded-xl border text-left transition relative cursor-pointer ${
                    selectedContrastKey === 'trap_slate'
                      ? 'border-red-600 bg-red-950/30'
                      : 'border-slate-800 bg-[#1e293b] hover:border-slate-700'
                  }`}
                >
                  <div className="text-sm font-bold text-[#475569]">Slate on Charcoal</div>
                  <div className="text-[11px] font-mono text-red-400 mt-1.5">2.1:1</div>
                </button>

                <button
                  id="saw-contrast-trap2-btn"
                  onClick={() => handleSelectContrast('trap_red')}
                  className={`p-4 rounded-xl border text-left transition relative cursor-pointer ${
                    selectedContrastKey === 'trap_red'
                      ? 'border-red-600 bg-red-950/30'
                      : 'border-slate-800 bg-[#171717] hover:border-slate-700'
                  }`}
                >
                  <div className="text-sm font-bold text-[#dc2626]">Crimson on Pitch</div>
                  <div className="text-[11px] font-mono text-amber-400 mt-1.5">3.4:1</div>
                </button>

                <button
                  id="saw-contrast-safe-btn"
                  onClick={() => handleSelectContrast('safe_gold')}
                  className={`p-4 rounded-xl border text-left transition relative cursor-pointer ${
                    selectedContrastKey === 'safe_gold'
                      ? 'border-emerald-500 bg-emerald-950/40 shadow-lg shadow-emerald-950/50'
                      : 'border-amber-500/40 bg-[#080d1a] hover:border-amber-400'
                  }`}
                >
                  <div className="text-sm font-bold text-[#dfb15b]">Gold on Vault</div>
                  <div className="text-[11px] font-mono text-emerald-400 mt-1.5 font-bold">8.6:1 AAA</div>
                  {contrastPassed && (
                    <div className="absolute top-2.5 right-2.5 text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                  )}
                </button>
              </div>

              {contrastError && (
                <div className="mt-3 p-2.5 rounded-xl bg-red-950/50 border border-red-600 text-xs font-mono text-red-200 animate-shake">
                  {contrastError}
                </div>
              )}
            </div>

            {/* Trial 3: Select UK-First AR Magazine */}
            <div className={`p-5 rounded-2xl border transition-all ${
              artifactPassed
                ? 'bg-emerald-950/20 border-emerald-500/40'
                : 'bg-[#0b1120] border-slate-800'
            }`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-red-950 border border-red-600 text-red-400 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                    3
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-white">Find the AR Magazine</h3>
                    <p className="text-xs text-slate-400">
                      Click the project that launched the UK sector&apos;s first Augmented Reality cover.
                    </p>
                  </div>
                </div>

                <div className="font-mono text-xs font-bold">
                  {artifactPassed ? (
                    <span className="text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Passed
                    </span>
                  ) : (
                    <span className="text-amber-400 flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" />
                      Pick 1 of 4
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
                {AUTHENTIC_JONNYCOKE_IMAGES.slice(0, 4).map(artifact => {
                  const isSelected = selectedArtifactId === artifact.id;
                  const isCorrect = artifact.id === 'dt-ar-cover';

                  return (
                    <div
                      key={artifact.id}
                      className={`group relative rounded-xl border p-2 flex flex-col justify-between transition cursor-pointer ${
                        isSelected
                          ? isCorrect
                            ? 'bg-emerald-950/40 border-emerald-500 shadow-lg'
                            : 'bg-red-950/40 border-red-600'
                          : 'bg-[#080d1a] border-slate-800 hover:border-slate-700'
                      }`}
                      onClick={() => handleSelectArtifact(artifact)}
                    >
                      <div className="relative aspect-[3/4] w-full rounded-lg overflow-hidden bg-[#070c18] mb-2 border border-slate-800/80">
                        {artifact.id === 'dt-ar-cover' || artifact.videoUrl ? (
                          <div className="relative w-full h-full bg-black rounded-lg overflow-hidden">
                            <iframe
                              src="https://www.youtube.com/embed/FWwvsqd4Gcg?autoplay=1&mute=1&loop=1&playlist=FWwvsqd4Gcg&playsinline=1&controls=0&rel=0&modestbranding=1"
                              title="Dietetics Today Augmented Reality Cover"
                              className="w-full h-full border-0 pointer-events-none"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              allowFullScreen
                            />
                            <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/90 text-[8px] font-mono text-red-400 border border-red-600/50 flex items-center gap-1 z-10">
                              <Film className="w-2.5 h-2.5 text-red-500" />
                              <span>AR</span>
                            </div>
                          </div>
                        ) : failedArtifactImages[artifact.id] ? (
                          <div className="w-full h-full bg-[#0c1220] flex flex-col items-center justify-center p-2 text-center select-none">
                            <FileText className="w-6 h-6 text-[#dfb15b] mb-1.5" />
                            <span className="text-[10px] font-bold text-white line-clamp-2 leading-tight">
                              {artifact.title}
                            </span>
                          </div>
                        ) : (
                          <img
                            src={artifact.imageUrl}
                            alt={artifact.title}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                            onError={() => setFailedArtifactImages(prev => ({ ...prev, [artifact.id]: true }))}
                          />
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setInspectingArtifact(artifact);
                          }}
                          className="absolute bottom-1.5 right-1.5 p-1 rounded-md bg-black/80 text-white hover:text-[#dfb15b] transition z-10"
                          title="Inspect"
                        >
                          <Maximize2 className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-[11px] font-bold text-white leading-snug line-clamp-1 mb-2">
                        {artifact.title}
                      </div>

                      <button
                        type="button"
                        className={`w-full py-1 rounded text-[10px] font-mono font-bold transition ${
                          isSelected && isCorrect
                            ? 'bg-emerald-600 text-white'
                            : isSelected && !isCorrect
                            ? 'bg-red-800 text-white'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        {isSelected && isCorrect ? '✓ Verified AR' : 'Select'}
                      </button>
                    </div>
                  );
                })}
              </div>

              {artifactError && (
                <div className="mt-3 p-2.5 rounded-xl bg-red-950/50 border border-red-600 text-xs font-mono text-red-200">
                  {artifactError}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: CONFESS */}
        {activeTab === 'ats_canisters' && (
          <div className="space-y-4 p-5 bg-[#0b1120] border border-slate-800 rounded-2xl animate-in fade-in-50 duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                  <Flame className="w-4 h-4 text-red-400" />
                  <span>Confess 4 Industry Sins to Unlock</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Click any 4 cards below — or confess all at once.
                </p>
              </div>

              <div className="flex items-center gap-2.5 self-start sm:self-auto">
                <button
                  id="confess-all-sins-btn"
                  onClick={handleConfessAll}
                  className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-black font-mono font-black text-xs flex items-center gap-1.5 transition cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confess All</span>
                </button>
                <div className="text-xs font-mono font-bold text-[#dfb15b] px-3 py-1.5 rounded-xl bg-[#080d1a] border border-slate-800 shrink-0 tabular-nums">
                  {Math.min(4, puncturedCanisters.length)} / 4
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 bg-black/50 p-1 rounded-xl border border-slate-800 text-xs font-mono w-fit">
              <button
                onClick={() => setCanisterFilter('all')}
                className={`px-3 py-1 rounded-lg transition cursor-pointer font-bold ${
                  canisterFilter === 'all'
                    ? 'bg-red-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                All ({TOXIC_CANISTERS.length})
              </button>
              <button
                onClick={() => setCanisterFilter('client')}
                className={`px-3 py-1 rounded-lg transition cursor-pointer font-bold ${
                  canisterFilter === 'client'
                    ? 'bg-amber-600 text-black'
                    : 'text-amber-400 hover:text-amber-300'
                }`}
              >
                Clients
              </button>
              <button
                onClick={() => setCanisterFilter('recruiter')}
                className={`px-3 py-1 rounded-lg transition cursor-pointer font-bold ${
                  canisterFilter === 'recruiter'
                    ? 'bg-red-800 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Recruiters
              </button>
            </div>

            {lastPuncturedRetort && (
              <div className="p-3 rounded-xl bg-black/60 border border-[#dfb15b]/50 text-xs sm:text-sm font-serif italic text-white">
                <span className="text-[#dfb15b] font-bold not-italic font-mono text-xs mr-2">Jonny:</span>
                &ldquo;{lastPuncturedRetort.retort}&rdquo;
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {TOXIC_CANISTERS.filter(c => canisterFilter === 'all' || c.category === canisterFilter).map(canister => {
                const punctured = puncturedCanisters.includes(canister.id);
                const isClient = canister.category === 'client';
                return (
                  <button
                    key={canister.id}
                    id={`toxic-canister-${canister.id}`}
                    onClick={() => handlePunctureCanister(canister)}
                    className={`p-3.5 rounded-xl border text-left transition flex flex-col justify-between gap-2 cursor-pointer ${
                      punctured
                        ? 'bg-emerald-950/30 border-emerald-500/60 text-emerald-300'
                        : isClient
                        ? 'bg-amber-950/20 border-amber-700/50 text-slate-200 hover:border-amber-400'
                        : 'bg-red-950/20 border-red-700/50 text-slate-200 hover:border-red-500'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono font-bold text-white leading-snug">
                        {canister.label}
                      </span>
                      {punctured ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <Flame className="w-4 h-4 text-red-500 shrink-0" />
                      )}
                    </div>

                    {punctured && (
                      <div className="text-[11px] font-mono text-emerald-300/90 pt-1 border-t border-emerald-900/60 italic leading-snug">
                        &ldquo;{canister.retort}&rdquo;
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* BOTTOM CLEARANCE UNLOCK BAR */}
        <div className="pt-4 border-t border-red-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono">
            {clearanceGranted ? (
              <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Unlocked — ready to enter.
              </span>
            ) : (
              <span className="text-slate-400 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                Finish 3 tests or confess 4 sins to unlock.
              </span>
            )}
          </div>

          <button
            id="saw-enter-site-btn"
            disabled={!clearanceGranted}
            onClick={handleEnterPlatform}
            className={`px-6 py-3 rounded-xl font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition ${
              clearanceGranted
                ? 'bg-emerald-500 text-black hover:bg-emerald-400 shadow-lg shadow-emerald-500/30 cursor-pointer'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed opacity-50'
            }`}
          >
            <span>Enter Arcade &amp; Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ARTIFACT INSPECTION LIGHTBOX MODAL */}
      {inspectingArtifact && (
        <div className="fixed inset-0 z-60 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-3xl w-full bg-[#090e1b] border border-amber-500/40 rounded-2xl p-5 space-y-4 shadow-2xl relative animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <div className="text-[10px] font-mono text-[#dfb15b] uppercase font-bold">
                  EVIDENCE FILE // {inspectingArtifact.sourcePage}
                </div>
                <h3 className="text-base font-bold text-white">{inspectingArtifact.title}</h3>
              </div>
              <button
                onClick={() => setInspectingArtifact(null)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* EVIDENCE MEDIA CONTAINER: VIDEO OR IMAGE */}
            {inspectingArtifact.id === 'dt-ar-cover' || inspectingArtifact.videoUrl ? (
              <div
                className="relative flex flex-col items-center justify-center overflow-hidden rounded-xl bg-black border border-red-900/60 p-3"
              >
                <div className="w-full max-w-sm aspect-[9/16] max-h-[52vh] rounded-2xl overflow-hidden border-2 border-red-800/80 shadow-2xl relative bg-black flex items-center justify-center">
                  <iframe
                    src="https://www.youtube.com/embed/FWwvsqd4Gcg?autoplay=1&mute=0&loop=1&playlist=FWwvsqd4Gcg&playsinline=1&rel=0"
                    title="Dietetics Today AR Cover - YouTube Demonstration"
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                  <div className="absolute top-2 left-2 px-2 py-1 rounded bg-black/85 border border-red-500/60 text-[9px] font-mono text-red-300 flex items-center gap-1.5 backdrop-blur-sm z-10">
                    <Film className="w-3 h-3 text-red-500" />
                    <span>VERIFIED AR VIDEO (BLIPPAR ENGINE)</span>
                  </div>
                  <div className="absolute top-2 right-2 px-2 py-1 rounded bg-black/85 border border-emerald-500/40 text-[9px] font-mono text-emerald-400 flex items-center gap-1.5 backdrop-blur-sm z-10">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>CV VERIFIED WORK</span>
                  </div>
                </div>

                {/* Video Playback & Upload Controls Bar */}
                <div className="w-full mt-3 p-2 rounded-lg bg-[#0b1222] border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <a
                      href="https://youtube.com/shorts/FWwvsqd4Gcg?si=779uiQqzg0WxBYoi"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded-md bg-red-600/30 hover:bg-red-600/50 border border-red-500/40 text-red-200 text-[10px] font-mono flex items-center gap-1.5 transition"
                    >
                      <ExternalLink className="w-3 h-3 text-red-400" />
                      <span>Open YouTube Short</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        if (modalVideoRef.current) {
                          if (modalVideoRef.current.paused) {
                            modalVideoRef.current.play();
                            setVideoIsPlaying(true);
                          } else {
                            modalVideoRef.current.pause();
                            setVideoIsPlaying(false);
                          }
                        }
                      }}
                      className="p-1.5 rounded-md bg-cyan-600/30 hover:bg-cyan-600/50 text-cyan-300 border border-cyan-500/40 transition flex items-center gap-1"
                      title={videoIsPlaying ? 'Pause Video' : 'Play Video'}
                    >
                      {videoIsPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (modalVideoRef.current) {
                          modalVideoRef.current.currentTime = 0;
                          modalVideoRef.current.play();
                          setVideoIsPlaying(true);
                        }
                      }}
                      className="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                      title="Restart Video"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (modalVideoRef.current) {
                          modalVideoRef.current.muted = !videoMuted;
                          setVideoMuted(!videoMuted);
                        }
                      }}
                      className="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                      title={videoMuted ? 'Unmute Audio' : 'Mute Audio'}
                    >
                      {videoMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                    </button>

                    <span className="text-[11px] text-slate-400">
                      {Math.floor(videoProgress)}s / {Math.floor(videoDuration)}s
                    </span>
                  </div>

                  {/* Scrub Slider */}
                  <div className="flex-1 min-w-[120px] max-w-[240px]">
                    <input
                      type="range"
                      min={0}
                      max={videoDuration || 16}
                      step={0.1}
                      value={videoProgress}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        setVideoProgress(val);
                        if (modalVideoRef.current) modalVideoRef.current.currentTime = val;
                      }}
                      className="w-full accent-cyan-400 h-1 bg-slate-700 rounded cursor-pointer"
                    />
                  </div>

                  {/* Verified AR Deliverable Badge */}
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-[10px] font-mono font-bold">
                      VERIFIED AR MP4
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative max-h-[60vh] flex items-center justify-center overflow-hidden rounded-xl bg-black border border-slate-800 p-2">
                {failedArtifactImages[inspectingArtifact.id] ? (
                  <div className="p-8 text-center flex flex-col items-center justify-center bg-[#090f1d] rounded-xl w-full">
                    <FileText className="w-12 h-12 text-[#dfb15b] mb-3" />
                    <h4 className="text-sm font-bold text-white mb-1">{inspectingArtifact.title}</h4>
                    <p className="text-xs text-slate-400 max-w-sm">{inspectingArtifact.description}</p>
                    <div className="mt-3 px-3 py-1 rounded bg-black/60 border border-slate-700 font-mono text-[10px] text-amber-300">
                      Source: {inspectingArtifact.sourcePage}
                    </div>
                  </div>
                ) : (
                  <div className="relative flex flex-col items-center justify-center w-full">
                    <img
                      src={
                        inspectingArtifact.id === 'msn-racing-campaign'
                          ? (inspectingArtifact.imageUrl || './portfolio/MSN-3.png')
                          : inspectingArtifact.id === 'brent-shisha-campaign'
                          ? (shishaPreviewPage === 2
                              ? './assets/aistudio/shisha_campaign_p2.png'
                              : shishaPreviewPage === 3
                              ? './assets/aistudio/shisha_campaign_p3.png'
                              : shishaPreviewPage === 4
                              ? './assets/aistudio/IMG_6001_6f94d77f.jpeg'
                              : shishaPreviewPage === 5
                              ? './assets/aistudio/IMG_5999_15e8dad9.jpeg'
                              : shishaPreviewPage === 6
                              ? './assets/aistudio/image_e4980fe9.png'
                              : './assets/aistudio/shisha_campaign_cover.png')
                          : inspectingArtifact.id === 'geo-mag-cover'
                          ? './assets/aistudio/IMG_5996_7f12e8e4.jpeg'
                          : inspectingArtifact.imageUrl
                      }
                      alt={inspectingArtifact.title}
                      className="max-h-[55vh] w-auto object-contain rounded"
                      referrerPolicy="no-referrer"
                      onError={() => setFailedArtifactImages(prev => ({ ...prev, [inspectingArtifact.id]: true }))}
                    />

                    {/* Brent Council Shisha Leaflet Multi-Page & PDF Bar */}
                    {inspectingArtifact.id === 'brent-shisha-campaign' && (
                      <div className="w-full mt-3 p-2.5 rounded-lg bg-[#0b1222] border border-amber-900/40 flex flex-col gap-2.5 text-xs font-mono">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[10px] text-amber-400 font-bold mr-1">CIVIC PORTFOLIO EXHIBITS:</span>
                            {[
                              { page: 1, label: '1: Shisha Front' },
                              { page: 2, label: '2: Shisha Inside' },
                              { page: 3, label: '3: Shisha Back' },
                              { page: 4, label: '4: Reggae Roots Spread' },
                              { page: 5, label: '5: Grime Crime Page' },
                              { page: 6, label: '6: Mayor Wembley Tour' },
                            ].map(p => (
                              <button
                                key={p.page}
                                type="button"
                                onClick={() => setShishaPreviewPage(p.page)}
                                className={`px-2 py-1 rounded text-[10px] font-bold border transition ${
                                  shishaPreviewPage === p.page
                                    ? 'bg-amber-500 text-black border-amber-400 shadow'
                                    : 'bg-black/60 text-slate-300 border-slate-700 hover:text-white'
                                }`}
                              >
                                {p.label}
                              </button>
                            ))}
                          </div>
                        </div>
                        <a
                          href="./assets/aistudio/7904_Shisha_Leaflet_A5_v12_0497d3ed.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1.5 rounded-md bg-amber-600/30 hover:bg-amber-600/50 border border-amber-500/40 text-amber-200 text-[10px] font-mono flex items-center gap-1.5 transition"
                        >
                          <FileText className="w-3 h-3 text-amber-400" />
                          <span>Open PDF (7904_Shisha_Leaflet_A5_v12)</span>
                        </a>
                      </div>
                    )}

                    {/* Geoscientist Cover High-Res Direct Link Bar */}
                    {inspectingArtifact.id === 'geo-mag-cover' && (
                      <div className="w-full mt-3 p-2.5 rounded-lg bg-[#0b1222] border border-cyan-900/40 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-700/60 font-bold text-[10px]">
                            ★ PPA COVER OF THE YEAR NOMINEE (GSL)
                          </span>
                          <span className="text-[11px] text-slate-300">
                            Vol 27 No 4, May 2017: &ldquo;Blowing Hot &amp; Cold&rdquo; Award-Nominated Physical Print Cover
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <a
                            href="https://geoscientist.online/wp-content/uploads/2025/05/Geoscientist-2017_27_04-May.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2.5 py-1.5 rounded-md bg-amber-600/30 hover:bg-amber-600/50 border border-amber-500/40 text-amber-200 text-[10px] font-mono flex items-center gap-1.5 transition"
                          >
                            <FileText className="w-3 h-3 text-amber-400" />
                            <span>Open May 2017 Issue PDF</span>
                          </a>
                          <a
                            href="./assets/aistudio/IMG_5996_7f12e8e4.jpeg"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2.5 py-1.5 rounded-md bg-cyan-600/30 hover:bg-cyan-600/50 border border-cyan-500/40 text-cyan-200 text-[10px] font-mono flex items-center gap-1.5 transition"
                          >
                            <ExternalLink className="w-3 h-3 text-cyan-400" />
                            <span>View Nominated Cover Scan</span>
                          </a>
                        </div>
                      </div>
                    )}

                    {inspectingArtifact.id === 'msn-racing-campaign' && (
                      <div className="w-full mt-3 p-2.5 rounded-lg bg-[#0b1222] border border-red-900/40 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-700/60 font-bold text-[10px]">
                            MSN-3.PNG AUTOSPORT PRESS
                          </span>
                          <span className="text-[11px] text-slate-300">
                            &ldquo;Just In Time For Father’s Day // Try 6 Issues for £6&rdquo;
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-md bg-red-950/80 border border-red-700/60 text-red-300 text-[10px] font-mono font-bold">
                            VERIFIED PRINT SPEC
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            <p className="text-xs text-slate-300 font-mono leading-relaxed">
              {inspectingArtifact.description}
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-800">
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono">
                <span className="text-[#dfb15b] font-bold">VERIFIED REPOSITORY DELIVERABLE:</span>
                {inspectingArtifact.id === 'geo-mag-cover' && (
                  <span className="text-slate-300">
                    IMG_5996_7f12e8e4.jpeg (PPA Award Nominated Cover // May 2017 Vol 27 No 4)
                  </span>
                )}
                {inspectingArtifact.id === 'brent-shisha-campaign' && (
                  <span className="text-slate-300">
                    7904_Shisha_Leaflet_A5_v12_0497d3ed.pdf
                  </span>
                )}
                {inspectingArtifact.id === 'msn-racing-campaign' && (
                  <span className="text-slate-300">
                    /portfolio/MSN-3.png
                  </span>
                )}
                {inspectingArtifact.id === 'dt-ar-cover' && (
                  <span className="text-slate-300">
                    YouTube AR Demonstration // BDA Century One
                  </span>
                )}
              </div>
              <button
                onClick={() => {
                  handleSelectArtifact(inspectingArtifact);
                  setInspectingArtifact(null);
                }}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono text-xs font-bold transition shrink-0"
              >
                Select This Artifact in Trial III
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
