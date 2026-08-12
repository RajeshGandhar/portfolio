import Image from "next/image";
import type { ProjectMedia, PendingMedia } from "@/data/projects";

/**
 * Renders a project's real screenshots.
 *
 * Two rules this component enforces:
 *
 *  1. It only ever renders images that exist. There is no placeholder
 *     art and no mockup — if a capture has not been taken, the
 *     component says so in words rather than showing something that
 *     looks like the product but isn't.
 *
 *  2. Captions describe what the image *proves*, not what it depicts.
 *     "Cart drawer" is useless to a recruiter; "cart state persisted
 *     to localStorage and re-validated server-side" is the point.
 */

interface Props {
  media: ProjectMedia[];
  pending: PendingMedia[];
  projectName: string;
  /** Where these can be seen live, if anywhere. */
  liveUrl?: string;
  liveNote?: string;
}

export function ProjectGallery({ media, pending, projectName, liveUrl, liveNote }: Props) {
  const shots = [...media].sort((a, b) => a.order - b.order);
  const wide = shots.filter((m) => !m.mobile);
  const phones = shots.filter((m) => m.mobile);

  return (
    <div>
      {shots.length > 0 ? (
        <>
          <p className="text-sm text-[#8b95a1] leading-relaxed mb-8">
            Captured from the running product — not mockups.{" "}
            {liveUrl && (
              <>
                You can check any of it against{" "}
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a8ff3e] hover:underline"
                >
                  the live site
                </a>
                {liveNote ? ` — ${liveNote.toLowerCase()}.` : "."}
              </>
            )}
          </p>

          {/* Full-width captures */}
          <div className="space-y-10">
            {wide.map((m, i) => (
              <figure key={m.src}>
                <div className="rounded-xl overflow-hidden border border-[rgba(255,255,255,0.08)] bg-[#0f1318]">
                  <Image
                    src={m.src}
                    alt={m.alt}
                    width={m.width}
                    height={m.height}
                    sizes="(max-width: 768px) 100vw, 900px"
                    className="w-full h-auto"
                    // The first capture is the strongest proof on the
                    // page, so it is eager; the rest load lazily.
                    priority={i === 0}
                    loading={i === 0 ? undefined : "lazy"}
                  />
                </div>
                <figcaption className="text-sm text-[#8b95a1] leading-relaxed mt-3">
                  {m.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Phone captures, shown side by side */}
          {phones.length > 0 && (
            <div className="mt-10">
              <p className="text-xs font-mono text-[#4a5568] uppercase tracking-wider mb-4">
                On a phone
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {phones.map((m) => (
                  <figure key={m.src}>
                    <div className="rounded-xl overflow-hidden border border-[rgba(255,255,255,0.08)] bg-[#0f1318]">
                      <Image
                        src={m.src}
                        alt={m.alt}
                        width={m.width}
                        height={m.height}
                        sizes="(max-width: 640px) 100vw, 400px"
                        className="w-full h-auto"
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="text-sm text-[#8b95a1] leading-relaxed mt-3">
                      {m.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        // No captures yet. Say so plainly — a mocked-up UI here would
        // be worth less than nothing.
        <div className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.02)] p-6">
          <p className="text-sm text-[#8b95a1] leading-relaxed">
            <span className="font-semibold text-[#f0f4f8]">
              No screenshots yet.
            </span>{" "}
            There are no captures of {projectName} yet, and I would rather show
            nothing than show a mockup. The code is public and reviewable in the
            meantime — the schema, the Row-Level Security policies and the test
            suite are all in the repository.
          </p>
        </div>
      )}

      {/* Tracked gaps — honest about what is not shown */}
      {pending.length > 0 && (
        <details className="mt-8 group">
          <summary className="cursor-pointer text-xs font-mono text-[#4a5568] uppercase tracking-wider hover:text-[#8b95a1] transition-colors">
            {shots.length > 0 ? "Not shown here" : "What still needs capturing"} (
            {pending.length})
          </summary>
          <ul className="mt-4 space-y-2">
            {pending.map((p) => (
              <li
                key={p.label}
                className="flex flex-wrap items-baseline gap-x-2 text-xs text-[#4a5568]"
              >
                <span className="text-[#8b95a1]">{p.label}</span>
                <span aria-hidden="true">·</span>
                <span>{p.blockedBy}</span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
