import { useEffect, useState } from "react";
import { ArrowUp, Expand, MapPin, X } from "lucide-react";
import { FIELD_GALLERY, type FieldGalleryItem } from "../data/bundledAssets";

export function StudioChrome() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 440);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className={`press-cta fixed left-4 bottom-4 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0E131B]/95 text-[#EAB308] backdrop-blur-md transition-all duration-200 ease-out hover:border-[#EAB308]/70 cursor-pointer ${
        showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}

export function FieldPhotoAccordion() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightbox, setLightbox] = useState<FieldGalleryItem | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  return (
    <div>
      <div className="photo-accordion">
        {FIELD_GALLERY.map((item, idx) => {
          const expanded = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
              onClick={() => setLightbox(item)}
              className={`photo-accordion-item group text-left cursor-pointer ${
                expanded ? "is-expanded" : ""
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
              <div
                className={`absolute inset-0 transition-opacity duration-200 ease-out ${
                  expanded
                    ? "bg-gradient-to-t from-[#070A0F]/92 via-[#070A0F]/25 to-transparent"
                    : "bg-gradient-to-t from-[#070A0F]/88 via-[#070A0F]/45 to-[#070A0F]/20"
                }`}
              />
              <div className="absolute top-3 right-3">
                {expanded && (
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#070A0F]/80 border border-[#EAB308]/50 text-[#EAB308]">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                )}
              </div>

              <div className="absolute bottom-3.5 left-3.5 right-3.5">
                <p className="font-mono text-[11px] text-[#EAB308] truncate">{item.spec}</p>
                <h3 className="text-lg sm:text-xl font-bold uppercase text-white leading-tight mt-0.5 truncate">
                  {item.title}
                </h3>
                <p
                  className={`mt-1 inline-flex items-center gap-1 text-xs text-slate-300 transition-opacity duration-200 ease-out ${
                    expanded ? "opacity-100" : "opacity-75 md:opacity-0"
                  }`}
                >
                  <MapPin className="h-3 w-3 text-[#EAB308]" />
                  {item.location}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="modal-enter control-panel relative max-w-3xl w-full rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close photo"
              className="absolute right-3 top-3 z-10 rounded-full bg-[#070A0F]/85 border border-white/15 p-2 text-slate-200 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="bg-black flex items-center justify-center max-h-[75vh] overflow-hidden">
              <img
                src={lightbox.image}
                alt={lightbox.title}
                loading="eager"
                decoding="sync"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="p-4 sm:p-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-[#EAB308]">{lightbox.spec}</p>
                <h4 className="text-xl font-bold uppercase text-white mt-0.5">{lightbox.title}</h4>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-[#EAB308]" />
                {lightbox.location}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
