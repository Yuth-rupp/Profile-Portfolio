import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ToolMarquee from "./components/ToolMarquee";
import StatsBar from "./components/StatsBar";
import ProjectsSection from "./components/ProjectsSection";
import LabsSection from "./components/LabsSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import MilestonesSection from "./components/MilestonesSection";
import CertificatesSection from "./components/CertificatesSection";
import ContactSection from "./components/ContactSection";
import CaseStudyPage from "./components/CaseStudyPage";
import CornerMusicControl from "./components/CornerMusicControl";
import PortfolioChatbot from "./components/PortfolioChatbot";
import PointerGlow from "./components/PointerGlow";
import MusicPlayer, {
  INITIAL_BGM_VOLUME,
  type MusicPlayerHandle,
} from "./components/MusicPlayer";
import { allCaseStudyProjects } from "./data/projects";

function parseProjectIdFromHash(hash: string): string | null {
  const match = hash.match(/^#\/work\/([^/?#]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

export default function App() {
  const [routeProjectId, setRouteProjectId] = useState<string | null>(() =>
    typeof window !== "undefined"
      ? parseProjectIdFromHash(window.location.hash)
      : null,
  );
  const savedHomeScrollRef = useRef<number | null>(null);
  const pendingRestoreScrollRef = useRef<boolean>(false);

  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [musicVolume, setMusicVolume] = useState(INITIAL_BGM_VOLUME);
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const [musicUnavailable, setMusicUnavailable] = useState(false);
  const musicPlayerRef = useRef<MusicPlayerHandle>(null);

  const activeProject = useMemo(() => {
    if (!routeProjectId) return null;
    return allCaseStudyProjects.find((p) => p.id === routeProjectId) ?? null;
  }, [routeProjectId]);

  // Listen to hashchange for browser back/forward navigation
  useEffect(() => {
    const onHashChange = () => {
      const nextId = parseProjectIdFromHash(window.location.hash);
      setRouteProjectId((prevId) => {
        if (prevId && !nextId) {
          pendingRestoreScrollRef.current = true;
        }
        return nextId;
      });
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Restore saved scroll position when returning to the home page
  useEffect(() => {
    if (routeProjectId === null && pendingRestoreScrollRef.current) {
      pendingRestoreScrollRef.current = false;
      const targetY = savedHomeScrollRef.current ?? 0;
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: targetY, behavior: "auto" });
      });
    }
  }, [routeProjectId]);

  const openProject = useCallback(
    (projectId: string) => {
      if (!routeProjectId) {
        savedHomeScrollRef.current = window.scrollY;
      }
      const targetHash = `#/work/${projectId}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      setRouteProjectId(projectId);
    },
    [routeProjectId],
  );

  const handleBackToWork = useCallback(() => {
    pendingRestoreScrollRef.current = true;
    if (window.location.hash.startsWith("#/work/")) {
      window.history.pushState(null, "", "#/");
    }
    setRouteProjectId(null);
  }, []);

  const handleGoHome = useCallback(() => {
    savedHomeScrollRef.current = 0;
    pendingRestoreScrollRef.current = false;
    if (window.location.hash !== "#/" && window.location.hash !== "") {
      window.history.pushState(null, "", "#/");
    }
    setRouteProjectId(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      const scrollToTarget = () => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      };

      if (routeProjectId) {
        pendingRestoreScrollRef.current = false;
        window.history.pushState(null, "", `#${sectionId}`);
        setRouteProjectId(null);
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(scrollToTarget);
        });
      } else {
        scrollToTarget();
      }
    },
    [routeProjectId],
  );

  return (
    <div className="min-h-screen bg-ink text-white">
      <PointerGlow />
      {/* Persistent Off-Screen YouTube Audio Engine (silent until user clicks Play) */}
      <MusicPlayer
        ref={musicPlayerRef}
        onPlayingChange={setIsMusicPlaying}
        onTrackChange={setCurrentTrackIndex}
        onVolumeChange={setMusicVolume}
        onMutedChange={setIsMusicMuted}
        onUnavailableChange={setMusicUnavailable}
      />

      <Navbar
        isSubPage={Boolean(activeProject)}
        onNavigateSection={handleNavigateSection}
        onGoHome={handleGoHome}
      />

      <main>
        {activeProject ? (
          <CaseStudyPage
            project={activeProject}
            onBack={handleBackToWork}
            onOpenProject={openProject}
          />
        ) : (
          <>
            <HeroSection
              onViewWork={() => handleNavigateSection("work")}
              onContact={() => handleNavigateSection("contact")}
            />
            <ToolMarquee />
            <StatsBar />
            <ProjectsSection onOpenProject={openProject} />
            <LabsSection onOpenProject={openProject} />
            <AboutSection
              isMusicPlaying={isMusicPlaying}
              isMusicMuted={isMusicMuted}
              currentTrackIndex={currentTrackIndex}
              onToggleMusic={() => musicPlayerRef.current?.togglePlay()}
            />
            <SkillsSection />
            <MilestonesSection />
            <CertificatesSection />
          </>
        )}
      </main>

      <ContactSection />

      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5">
        <PortfolioChatbot />
        <CornerMusicControl
          isPlaying={isMusicPlaying}
          trackIndex={currentTrackIndex}
          volume={musicVolume}
          isMuted={isMusicMuted}
          unavailable={musicUnavailable}
          onTogglePlay={() => musicPlayerRef.current?.togglePlay()}
          onPrev={() => musicPlayerRef.current?.prevTrack()}
          onNext={() => musicPlayerRef.current?.nextTrack()}
          onVolumeChange={(v) => musicPlayerRef.current?.setVolume(v)}
          onToggleMute={() => musicPlayerRef.current?.toggleMute()}
        />
      </div>
    </div>
  );
}
