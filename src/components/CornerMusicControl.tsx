import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useLanguage } from "../hooks/useLanguage";
import { AURA_PLAYLIST } from "./MusicPlayer";

interface CornerMusicControlProps {
  isPlaying: boolean;
  trackIndex: number;
  volume: number;
  isMuted: boolean;
  unavailable: boolean;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onVolumeChange: (vol: number) => void;
  onToggleMute: () => void;
}

export default function CornerMusicControl({
  isPlaying,
  trackIndex,
  volume,
  isMuted,
  unavailable,
  onTogglePlay,
  onPrev,
  onNext,
  onVolumeChange,
  onToggleMute,
}: CornerMusicControlProps) {
  const [expanded, setExpanded] = useState(false);
  const { isKhmer } = useLanguage();
  const track = AURA_PLAYLIST[trackIndex] ?? AURA_PLAYLIST[0];

  if (unavailable) {
    return null;
  }

  return (
    <aside
      aria-label={isKhmer ? "កម្មវិធីចាក់ភ្លេងផ្ទៃខាងក្រោយ" : "Background music player"}
      className="relative"
    >
      <div className="bg-ink/90 backdrop-blur-md text-white border border-white/25 hover:border-gold/55 rounded-full overflow-hidden shadow-[0_10px_28px_rgba(18,11,10,0.42)] transition-colors">
        {expanded && (
          <div className="fixed bottom-[72px] right-5 z-50 w-[min(260px,calc(100vw-2rem))] rounded-[12px] bg-ink/95 backdrop-blur-md border border-white/25 p-3.5 space-y-3 shadow-[0_20px_48px_rgba(18,11,10,0.48)]">
            <div className="min-w-0">
              <p className="font-semibold text-[14px] text-white truncate">
                {track.title}
              </p>
              <p className="text-[13px] text-white/70 truncate">
                {track.artist}
              </p>
            </div>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={onPrev}
                aria-label={isKhmer ? "បទមុន" : "Previous track"}
                className="inline-flex items-center justify-center w-9 h-9 rounded-[4px] border border-white/20 text-white hover:border-gold hover:text-gold transition-colors"
              >
                <SkipBack className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={
                  isPlaying
                    ? isKhmer
                      ? "ផ្អាកភ្លេង"
                      : "Pause music"
                    : isKhmer
                      ? "ចាក់ភ្លេង"
                      : "Play music"
                }
                className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 rounded-[4px] bg-gold text-ink hover:bg-gold-hover text-[13px] font-semibold transition-colors"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isKhmer ? "ផ្អាក" : "Pause"}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isKhmer ? "ចាក់" : "Play"}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onNext}
                aria-label={isKhmer ? "បទបន្ទាប់" : "Next track"}
                className="inline-flex items-center justify-center w-9 h-9 rounded-[4px] border border-white/20 text-white hover:border-gold hover:text-gold transition-colors"
              >
                <SkipForward className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={
                  isMuted
                    ? isKhmer
                      ? "បើកសំឡេង"
                      : "Unmute"
                    : isKhmer
                      ? "បិទសំឡេង"
                      : "Mute"
                }
                className="text-white/80 hover:text-gold transition-colors"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={100}
                value={isMuted ? 0 : volume}
                aria-label={isKhmer ? "កម្រិតសំឡេងភ្លេង" : "Music volume"}
                onChange={(e) => onVolumeChange(Number(e.target.value))}
                className="w-full accent-[#D9A032] cursor-pointer"
              />
            </div>
          </div>
        )}

        {/* Compact Corner Pill Row */}
        <div className="flex items-center h-11">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={
              isPlaying
                ? isKhmer
                  ? "ផ្អាកភ្លេង"
                  : "Pause music"
                : isKhmer
                  ? "ចាក់ភ្លេង"
                  : "Play music"
            }
            className="inline-flex items-center gap-2 pl-4 pr-3 h-11 text-[13px] font-semibold text-white hover:text-gold transition-colors whitespace-nowrap"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
            ) : (
              <Play className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
            )}
            <span>
              {isPlaying
                ? isKhmer
                  ? "កំពុងចាក់"
                  : "Playing"
                : isKhmer
                  ? "ភ្លេង"
                  : "Sound"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-label={
              expanded
                ? isKhmer
                  ? "បិទផ្ទាំងគ្រប់គ្រងភ្លេង"
                  : "Collapse music controls"
                : isKhmer
                  ? "បើកផ្ទាំងគ្រប់គ្រងភ្លេង"
                  : "Expand music controls"
            }
            className="inline-flex items-center justify-center w-9 h-11 border-l border-white/15 text-white/80 hover:text-gold transition-colors"
          >
            {expanded ? (
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ChevronUp className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </aside>
  );
}
