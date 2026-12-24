import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";

export interface AuraTrack {
  id: string;
  title: string;
  artist: string;
}

export const AURA_PLAYLIST: readonly AuraTrack[] = [
  { id: "c1RcEXr15z4", title: "MEGALOMANIAC", artist: "KMFDM" },
  { id: "_XhLIXjUtFg", title: "OPR", artist: "Gesaffelstein" },
  { id: "AGsjA1pXajk", title: "THE REBEL PATH (CELLO)", artist: "Cyberpunk 2077" },
  { id: "NS9z2QHcZdY", title: "METAMORPHOSIS", artist: "INTERWORLD" },
  { id: "wL8DVHuWI7Y", title: "MEMORY REBOOT", artist: "VØJ · Narvent" },
];

export const INITIAL_BGM_VOLUME = 30;

interface YTPlayerVars {
  autoplay?: 0 | 1;
  loop?: 0 | 1;
  playlist?: string;
  controls?: 0 | 1;
  modestbranding?: 0 | 1;
  playsinline?: 0 | 1;
  rel?: 0 | 1;
  origin?: string;
}

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  loadVideoById: (videoId: string) => void;
  cueVideoById: (videoId: string) => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  setVolume: (volume: number) => void;
  mute: () => void;
  unMute: () => void;
  isMuted?: () => boolean;
  destroy: () => void;
}

interface YTEvent {
  target: YTPlayerInstance;
  data: number;
}

interface YTPlayerOptions {
  videoId: string;
  width?: string | number;
  height?: string | number;
  playerVars?: YTPlayerVars;
  events?: {
    onReady?: (event: { target: YTPlayerInstance }) => void;
    onStateChange?: (event: YTEvent) => void;
    onError?: (event: YTEvent) => void;
  };
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: YTPlayerOptions,
  ) => YTPlayerInstance;
  PlayerState: {
    UNSTARTED: number;
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeIframeAPI(): Promise<YTNamespace> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Window unavailable"));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousReady?.();
      if (window.YT?.Player) {
        resolve(window.YT);
      } else {
        reject(new Error("YouTube IFrame API failed to initialize"));
      }
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]',
    );
    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => {
        ytApiPromise = null;
        reject(new Error("Failed to load YouTube IFrame API"));
      };
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

export interface MusicPlayerHandle {
  togglePlay: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  selectTrack: (index: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
}

interface MusicPlayerProps {
  onPlayingChange: (playing: boolean) => void;
  onTrackChange: (index: number) => void;
  onVolumeChange: (volume: number) => void;
  onMutedChange: (muted: boolean) => void;
  onUnavailableChange: (unavailable: boolean) => void;
}

const MusicPlayer = forwardRef<MusicPlayerHandle, MusicPlayerProps>(
  function MusicPlayer(
    {
      onPlayingChange,
      onTrackChange,
      onVolumeChange,
      onMutedChange,
      onUnavailableChange,
    },
    ref,
  ) {
    const playerMountRef = useRef<HTMLDivElement | null>(null);
    const playerRef = useRef<YTPlayerInstance | null>(null);
    const readyRef = useRef(false);
    const shouldPlayRef = useRef(false);
    const pendingPlayRef = useRef(false);
    const trackIndexRef = useRef(0);
    const volumeRef = useRef(INITIAL_BGM_VOLUME);
    const mutedRef = useRef(false);
    const unavailableRef = useRef(false);
    const consecutiveErrorsRef = useRef(0);
    const switchingTimerRef = useRef<number | null>(null);
    const isSwitchingRef = useRef(false);

    const clearSwitchingGuard = useCallback(() => {
      isSwitchingRef.current = false;
      if (switchingTimerRef.current !== null) {
        window.clearTimeout(switchingTimerRef.current);
        switchingTimerRef.current = null;
      }
    }, []);

    const armSwitchingGuard = useCallback(() => {
      clearSwitchingGuard();
      isSwitchingRef.current = true;
      switchingTimerRef.current = window.setTimeout(() => {
        isSwitchingRef.current = false;
        switchingTimerRef.current = null;
      }, 1500);
    }, [clearSwitchingGuard]);

    const markUnavailable = useCallback(() => {
      clearSwitchingGuard();
      unavailableRef.current = true;
      shouldPlayRef.current = false;
      pendingPlayRef.current = false;
      onPlayingChange(false);
      onUnavailableChange(true);
    }, [clearSwitchingGuard, onPlayingChange, onUnavailableChange]);

    const applyAudioSettings = useCallback((player: YTPlayerInstance) => {
      if (mutedRef.current || volumeRef.current === 0) {
        player.mute();
      } else {
        player.unMute();
        player.setVolume(volumeRef.current);
      }
    }, []);

    const loadTrackAtIndex = useCallback(
      (targetIndex: number, autoPlay: boolean) => {
        const count = AURA_PLAYLIST.length;
        const normalized = ((targetIndex % count) + count) % count;
        trackIndexRef.current = normalized;
        onTrackChange(normalized);

        const track = AURA_PLAYLIST[normalized];
        const player = playerRef.current;

        if (!player || !readyRef.current) {
          pendingPlayRef.current = autoPlay;
          shouldPlayRef.current = autoPlay;
          if (autoPlay) {
            onPlayingChange(true);
          }
          return;
        }

        try {
          unavailableRef.current = false;
          onUnavailableChange(false);

          if (autoPlay) {
            shouldPlayRef.current = true;
            if (mutedRef.current && volumeRef.current > 0) {
              mutedRef.current = false;
              onMutedChange(false);
            }
            applyAudioSettings(player);
            armSwitchingGuard();
            player.loadVideoById(track.id);
            onPlayingChange(true);
          } else {
            shouldPlayRef.current = false;
            clearSwitchingGuard();
            player.cueVideoById(track.id);
            onPlayingChange(false);
          }
        } catch {
          markUnavailable();
        }
      },
      [
        applyAudioSettings,
        armSwitchingGuard,
        clearSwitchingGuard,
        markUnavailable,
        onMutedChange,
        onPlayingChange,
        onTrackChange,
        onUnavailableChange,
      ],
    );

    // Pre-initialize YouTube IFrame API on mount (autoplay=0, silent by default)
    // so the very first click calls player.playVideo() synchronously inside the user gesture.
    useEffect(() => {
      let cancelled = false;

      loadYouTubeIframeAPI()
        .then((YT) => {
          if (cancelled || playerRef.current || !playerMountRef.current) return;

          const player = new YT.Player(playerMountRef.current, {
            videoId: AURA_PLAYLIST[trackIndexRef.current].id,
            width: 200,
            height: 200,
            playerVars: {
              autoplay: 0,
              controls: 0,
              modestbranding: 1,
              playsinline: 1,
              rel: 0,
              ...(window.location.origin.startsWith("http")
                ? { origin: window.location.origin }
                : {}),
            },
            events: {
              onReady: (event) => {
                if (cancelled) return;
                readyRef.current = true;
                applyAudioSettings(event.target);

                if (pendingPlayRef.current) {
                  pendingPlayRef.current = false;
                  shouldPlayRef.current = true;
                  try {
                    const activeTrack = AURA_PLAYLIST[trackIndexRef.current];
                    if (trackIndexRef.current !== 0) {
                      armSwitchingGuard();
                      event.target.loadVideoById(activeTrack.id);
                    } else {
                      event.target.playVideo();
                    }
                  } catch {
                    markUnavailable();
                  }
                }
              },
              onStateChange: (event) => {
                if (cancelled) return;
                const endedCode = window.YT?.PlayerState.ENDED ?? 0;
                const playingCode = window.YT?.PlayerState.PLAYING ?? 1;
                const pausedCode = window.YT?.PlayerState.PAUSED ?? 2;

                if (event.data === playingCode) {
                  clearSwitchingGuard();
                  consecutiveErrorsRef.current = 0;
                  unavailableRef.current = false;
                  onUnavailableChange(false);
                  onPlayingChange(true);
                } else if (event.data === pausedCode) {
                  if (isSwitchingRef.current) return;
                  shouldPlayRef.current = false;
                  onPlayingChange(false);
                } else if (event.data === endedCode) {
                  if (shouldPlayRef.current) {
                    const nextIdx =
                      (trackIndexRef.current + 1) % AURA_PLAYLIST.length;
                    trackIndexRef.current = nextIdx;
                    onTrackChange(nextIdx);
                    try {
                      armSwitchingGuard();
                      event.target.loadVideoById(AURA_PLAYLIST[nextIdx].id);
                    } catch {
                      markUnavailable();
                    }
                  } else {
                    onPlayingChange(false);
                  }
                }
              },
              onError: (event) => {
                if (cancelled) return;
                consecutiveErrorsRef.current += 1;
                if (
                  shouldPlayRef.current &&
                  consecutiveErrorsRef.current < AURA_PLAYLIST.length
                ) {
                  const nextIdx =
                    (trackIndexRef.current + 1) % AURA_PLAYLIST.length;
                  trackIndexRef.current = nextIdx;
                  onTrackChange(nextIdx);
                  try {
                    armSwitchingGuard();
                    event.target.loadVideoById(AURA_PLAYLIST[nextIdx].id);
                    return;
                  } catch {
                    // Fall through to markUnavailable
                  }
                }
                markUnavailable();
              },
            },
          });

          playerRef.current = player;
        })
        .catch(() => {
          if (!cancelled) {
            markUnavailable();
          }
        });

      return () => {
        cancelled = true;
        clearSwitchingGuard();
        try {
          playerRef.current?.destroy();
        } catch {
          // Ignore teardown errors
        }
        playerRef.current = null;
        readyRef.current = false;
      };
    }, [
      applyAudioSettings,
      armSwitchingGuard,
      clearSwitchingGuard,
      markUnavailable,
      onPlayingChange,
      onTrackChange,
      onUnavailableChange,
    ]);

    useImperativeHandle(
      ref,
      () => ({
        togglePlay: () => {
          if (unavailableRef.current) {
            onPlayingChange(false);
            onUnavailableChange(true);
            return;
          }

          const player = playerRef.current;
          if (!player || !readyRef.current) {
            const next = !pendingPlayRef.current;
            pendingPlayRef.current = next;
            shouldPlayRef.current = next;
            onPlayingChange(next);
            return;
          }

          try {
            if (shouldPlayRef.current) {
              clearSwitchingGuard();
              shouldPlayRef.current = false;
              player.pauseVideo();
              onPlayingChange(false);
            } else {
              shouldPlayRef.current = true;
              consecutiveErrorsRef.current = 0;
              if (mutedRef.current && volumeRef.current > 0) {
                mutedRef.current = false;
                onMutedChange(false);
              }
              applyAudioSettings(player);
              player.playVideo();
              onPlayingChange(true);
            }
          } catch {
            markUnavailable();
          }
        },
        nextTrack: () => {
          consecutiveErrorsRef.current = 0;
          loadTrackAtIndex(trackIndexRef.current + 1, true);
        },
        prevTrack: () => {
          consecutiveErrorsRef.current = 0;
          loadTrackAtIndex(trackIndexRef.current - 1, true);
        },
        selectTrack: (index: number) => {
          consecutiveErrorsRef.current = 0;
          const count = AURA_PLAYLIST.length;
          const normalized = ((index % count) + count) % count;

          // Clicking the currently playing track toggles pause cleanly
          if (normalized === trackIndexRef.current && shouldPlayRef.current) {
            const player = playerRef.current;
            clearSwitchingGuard();
            shouldPlayRef.current = false;
            try {
              player?.pauseVideo();
            } catch {
              // Ignore transient pause error
            }
            onPlayingChange(false);
            return;
          }

          loadTrackAtIndex(normalized, true);
        },
        setVolume: (nextVol: number) => {
          const clamped = Math.max(0, Math.min(100, Math.round(nextVol)));
          volumeRef.current = clamped;
          onVolumeChange(clamped);

          const isNowMuted = clamped === 0;
          mutedRef.current = isNowMuted;
          onMutedChange(isNowMuted);

          const player = playerRef.current;
          if (player && readyRef.current) {
            try {
              if (isNowMuted) {
                player.mute();
              } else {
                player.unMute();
                player.setVolume(clamped);
              }
            } catch {
              // Ignore transient player state error
            }
          }
        },
        toggleMute: () => {
          const nextMuted = !mutedRef.current;
          mutedRef.current = nextMuted;
          onMutedChange(nextMuted);

          const player = playerRef.current;
          if (player && readyRef.current) {
            try {
              if (nextMuted) {
                player.mute();
              } else {
                player.unMute();
                if (volumeRef.current === 0) {
                  volumeRef.current = INITIAL_BGM_VOLUME;
                  onVolumeChange(INITIAL_BGM_VOLUME);
                }
                player.setVolume(volumeRef.current);
              }
            } catch {
              // Ignore transient player state error
            }
          }
        },
      }),
      [
        applyAudioSettings,
        clearSwitchingGuard,
        loadTrackAtIndex,
        markUnavailable,
        onMutedChange,
        onPlayingChange,
        onUnavailableChange,
        onVolumeChange,
      ],
    );

    return (
      <div
        aria-hidden="true"
        tabIndex={-1}
        className="fixed -left-[9999px] -top-[9999px] w-[200px] h-[200px] opacity-0 pointer-events-none overflow-hidden"
      >
        <div ref={playerMountRef} className="w-full h-full" />
      </div>
    );
  },
);

export default MusicPlayer;
