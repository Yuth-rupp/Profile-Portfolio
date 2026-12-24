import { useEffect, useState } from "react";
import { useLanguage, type Language } from "./useLanguage";

interface PhnomPenhTime {
  formatted: string;
  compact: string;
  dayPhase: string;
}

function getPhnomPenhSnapshot(lang: Language): PhnomPenhTime {
  const isKhmer = lang === "km";
  const now = new Date();
  try {
    const timeStr = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Phnom_Penh",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(now);

    const hour24 = Number(
      new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Phnom_Penh",
        hour: "numeric",
        hour12: false,
      }).format(now),
    );

    const dayPhase =
      hour24 >= 5 && hour24 < 12
        ? isKhmer
          ? "ពេលព្រឹក · ម៉ោងសិក្សា"
          : "Morning · Campus Track"
        : hour24 >= 12 && hour24 < 18
          ? isKhmer
            ? "ពេលរសៀល · ផ្តោតលើការងារ"
            : "Afternoon · Deep Work"
          : hour24 >= 18 && hour24 < 22
            ? isKhmer
              ? "ពេលល្ងាច · សរសេរកូដ & ML"
              : "Evening · Building & ML"
            : isKhmer
              ? "ពេលយប់ · សម្រាក"
              : "Late Night · Offline";

    return {
      formatted: `${timeStr} UTC+7`,
      compact: timeStr,
      dayPhase,
    };
  } catch {
    return {
      formatted: "UTC+7",
      compact: "UTC+7",
      dayPhase: isKhmer ? "ភ្នំពេញ · ICT" : "Phnom Penh · ICT",
    };
  }
}

export function usePhnomPenhClock(): PhnomPenhTime {
  const { lang } = useLanguage();
  const [snapshot, setSnapshot] = useState<PhnomPenhTime>(() =>
    getPhnomPenhSnapshot(lang),
  );

  useEffect(() => {
    const update = () => setSnapshot(getPhnomPenhSnapshot(lang));
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, [lang]);

  return snapshot;
}
