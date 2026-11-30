import { cn } from "@/lib/cn";

function splitAyahs(arabic: string): string[] {
  const raw = arabic.includes("\n") ? arabic.split("\n") : arabic.replace(/([ۚۗۖ])/g, "$1\n").split("\n");
  const lines = raw.map((line) => line.trim()).filter(Boolean);
  return lines.length ? lines : [arabic.trim()];
}

function splitRead(name: string): string[] {
  const parts = name.split(/\.\s+/).map((line) => line.trim()).filter(Boolean);
  if (parts.length < 2) return [name];
  return parts.map((line, index) => (index < parts.length - 1 && !/[.!?]$/.test(line) ? `${line}.` : line));
}

export function AzkarRead({ arabic, name, title }: { arabic: string; name: string; title?: string }) {
  const ayahs = splitAyahs(arabic);
  const lines = splitRead(name);
  return (
    <div className="surah-read">
      {title ? <p className="surah-kicker">{title}</p> : null}
      {ayahs.map((line, index) => (
        <p
          key={`${index}-${line.slice(0, 12)}`}
          className={cn("surah-ayah", line.startsWith("بِسْمِ") && "surah-bism")}
          dir="rtl"
          lang="ar"
        >
          {line}
        </p>
      ))}
      <div className="surah-reads">
        {lines.map((line, index) => (
          <p key={`${index}-${line.slice(0, 12)}`} className="surah-tr" dir="ltr">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
