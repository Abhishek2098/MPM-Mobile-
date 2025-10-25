// // src/app/c/[token]/AlbumGallery.tsx
// "use client";

// import { useMemo, useState } from "react";

// type Img = { id: string; name?: string; mimeType?: string };
// export default function AlbumGallery({
//   token,
//   images,
// }: {
//   token: string;
//   images: Img[];
// }) {
//   const [previewIdx, setPreviewIdx] = useState<number | null>(null);

//   const items = useMemo(
//     () =>
//       images.map((img) => {
//         const heic = /image\/hei(c|f)/i.test(img.mimeType || "");
//         // Grid thumb (fast)
//         const thumbUrl = `/api/drive/thumbnail?id=${img.id}&size=400`;
//         // Full view:
//         // - Non-HEIC → original bytes (jpeg/png/webp/gif)
//         // - HEIC → big Drive JPEG preview (renders in all browsers)
//         const fullUrl = heic
//           ? `/api/drive/thumbnail?id=${img.id}&size=2048`
//           : `/api/drive/file?id=${img.id}`;
//         // Download url (for HEIC we’ll download the big JPEG preview)
//         const downloadUrl = heic
//           ? `/api/drive/thumbnail?id=${img.id}&size=2048`
//           : `/api/drive/file?id=${img.id}&download=1`;

//         return { ...img, thumbUrl, fullUrl, downloadUrl, heic };
//       }),
//     [images]
//   );

//   return (
//     <>
//       {/* Filter bar can be extended; keeping simple */}
//       <div className="mb-3 flex items-center gap-2 text-sm">
//         <span className="text-zinc-400">All ({items.length})</span>
//       </div>

//       {/* Grid */}
//       <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
//         {items.map((it, i) => (
//           <button
//             key={it.id}
//             className="aspect-[4/3] overflow-hidden rounded-xl bg-black/20"
//             onClick={() => setPreviewIdx(i)}
//             aria-label="Open preview"
//             title={it.name || ""}
//           >
//             <img
//               src={it.thumbUrl}
//               alt={it.name || ""}
//               className="h-full w-full object-cover"
//               loading="lazy"
//             />
//           </button>
//         ))}
//       </div>

//       {/* Lightbox */}
//       {previewIdx !== null && items[previewIdx] && (
//         <div
//           className="fixed inset-0 z-50 bg-black/90"
//           onClick={() => setPreviewIdx(null)}
//         >
//           <div
//             className="absolute inset-0 flex items-center justify-center p-4"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <img
//               src={items[previewIdx].fullUrl}
//               alt={items[previewIdx].name || ""}
//               className="max-h-[88vh] max-w-[92vw] object-contain"
//             />
//           </div>

//           {/* Controls */}
//           <div className="absolute top-4 right-4 flex gap-2">
//             <a
//               href={items[previewIdx].downloadUrl}
//               target="_blank"
//               rel="noreferrer"
//               className="rounded-md border border-white/20 bg-white/10 px-3 py-1.5 text-sm hover:bg-white/20"
//             >
//               Download
//             </a>
//             <button
//               className="rounded-md border border-white/20 bg-white/10 px-3 py-1.5 text-sm hover:bg-white/20"
//               onClick={() => setPreviewIdx(null)}
//             >
//               Close
//             </button>
//           </div>

//           {/* Prev/Next */}
//           <button
//             className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-3 py-2 hover:bg-white/20"
//             onClick={() =>
//               setPreviewIdx((p) =>
//                 p === null ? null : (p + items.length - 1) % items.length
//               )
//             }
//           >
//             ‹
//           </button>
//           <button
//             className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-3 py-2 hover:bg-white/20"
//             onClick={() =>
//               setPreviewIdx((p) => (p === null ? null : (p + 1) % items.length))
//             }
//           >
//             ›
//           </button>
//         </div>
//       )}
//     </>
//   );
// }


"use client";

import { useEffect, useMemo, useState } from "react";

type Img = { id: string; name?: string; mimeType?: string };

export default function AlbumGallery({
  token,
  images,
}: {
  token: string;
  images: Img[];
}) {
  // Derive URLs for each image
  const items = useMemo(
    () =>
      images.map((img) => {
        const heic = /image\/hei(c|f)/i.test(img.mimeType || "");
        const thumbUrl = `/api/drive/thumbnail?id=${img.id}&size=400`;
        const fullUrl = heic
          ? `/api/drive/thumbnail?id=${img.id}&size=2048`
          : `/api/drive/file?id=${img.id}`;
        const downloadUrl = heic
          ? `/api/drive/thumbnail?id=${img.id}&size=2048`
          : `/api/drive/file?id=${img.id}&download=1`;
        return { ...img, heic, thumbUrl, fullUrl, downloadUrl };
      }),
    [images]
  );

  // Persisted state (per album)
  const starKey = `album:${token}:stars`;
  const selKey = `album:${token}:selected`;

  const [stars, setStars] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(starKey) || "[]");
      const t = JSON.parse(localStorage.getItem(selKey) || "[]");
      setStars(new Set(Array.isArray(s) ? s : []));
      setSelected(new Set(Array.isArray(t) ? t : []));
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [starKey, selKey]);

  useEffect(() => {
    localStorage.setItem(starKey, JSON.stringify([...stars]));
  }, [stars, starKey]);

  useEffect(() => {
    localStorage.setItem(selKey, JSON.stringify([...selected]));
  }, [selected, selKey]);

  // Filtering & preview
  const [filter, setFilter] = useState<"all" | "starred" | "selected">("all");
  const [previewIdx, setPreviewIdx] = useState<number | null>(null);

  const view = useMemo(() => {
    if (filter === "starred") return items.filter((it) => stars.has(it.id));
    if (filter === "selected") return items.filter((it) => selected.has(it.id));
    return items;
  }, [items, filter, stars, selected]);

  // Guard preview index when view changes
  useEffect(() => {
    if (previewIdx === null) return;
    if (view.length === 0) setPreviewIdx(null);
    else if (previewIdx > view.length - 1) setPreviewIdx(view.length - 1);
  }, [view, previewIdx]);

  // Mutators
  const toggleStar = (id: string) =>
    setStars((s) => {
      const n = new Set(s);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });

  const toggleSelected = (id: string) =>
    setSelected((s) => {
      const n = new Set(s);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });

  const clearStars = () => setStars(new Set());
  const clearSelected = () => setSelected(new Set());

  const downloadSelected = () => {
    const toDownload = view.filter((it) => selected.has(it.id));
    const list = toDownload.length ? toDownload : view;
    list.forEach((it, i) => {
      setTimeout(() => {
        const a = document.createElement("a");
        a.href = it.downloadUrl;
        a.target = "_blank";
        a.rel = "noreferrer";
        a.download = it.name || "image";
        document.body.appendChild(a);
        a.click();
        a.remove();
      }, i * 350); // stagger so browsers don’t block
    });
  };

  const countStarred = items.reduce((n, it) => n + (stars.has(it.id) ? 1 : 0), 0);
  const countSelected = items.reduce(
    (n, it) => n + (selected.has(it.id) ? 1 : 0),
    0
  );

  return (
    <>
      {/* Toolbar */}
      <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
        <button
          className={btn(filter === "all")}
          onClick={() => setFilter("all")}
        >
          All ({items.length})
        </button>
        <button
          className={btn(filter === "starred")}
          onClick={() => setFilter("starred")}
        >
          Starred ({countStarred})
        </button>
        <button
          className={btn(filter === "selected")}
          onClick={() => setFilter("selected")}
        >
          Selected ({countSelected})
        </button>

        <span className="mx-2 h-4 w-px bg-white/10" />

        <button className={btn(false)} onClick={clearStars}>
          Clear stars
        </button>
        <button className={btn(false)} onClick={clearSelected}>
          Clear selected
        </button>

        <span className="mx-2 h-4 w-px bg-white/10" />

        <button className={btn(false)} onClick={downloadSelected}>
          Download selected / view
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {view.map((it, i) => (
          <button
            key={it.id}
            className="relative aspect-[4/3] overflow-hidden rounded-xl bg-black/20"
            onClick={() => setPreviewIdx(i)}
            aria-label="Open preview"
            title={it.name || ""}
          >
            <img
              src={it.thumbUrl}
              alt={it.name || ""}
              className="h-full w-full object-cover"
              loading="lazy"
            />

            {/* Star */}
            <button
              className="absolute left-2 top-2 rounded-md bg-black/50 px-2 py-1 text-xs text-amber-300"
              onClick={(e) => {
                e.stopPropagation();
                toggleStar(it.id);
              }}
              title="Star"
            >
              {stars.has(it.id) ? "★" : "☆"}
            </button>

            {/* Select */}
            <button
              className="absolute right-2 top-2 rounded-md bg-black/50 px-2 py-1 text-xs text-white"
              onClick={(e) => {
                e.stopPropagation();
                toggleSelected(it.id);
              }}
              title="Select"
            >
              {selected.has(it.id) ? "✓" : "◻︎"}
            </button>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {previewIdx !== null && view[previewIdx] && (
        <div
          className="fixed inset-0 z-50 bg-black/90"
          onClick={() => setPreviewIdx(null)}
        >
          <div
            className="absolute inset-0 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={view[previewIdx].fullUrl}
              alt={view[previewIdx].name || ""}
              className="max-h-[88vh] max-w-[92vw] object-contain"
            />
          </div>

          {/* Controls (stop propagation so overlay doesn’t close) */}
          <div
            className="absolute top-4 right-4 flex gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <a
              href={view[previewIdx].downloadUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-white/20 bg-white/10 px-3 py-1.5 text-sm hover:bg-white/20"
            >
              Download
            </a>
            <button
              className="rounded-md border border-white/20 bg-white/10 px-3 py-1.5 text-sm hover:bg-white/20"
              onClick={() => toggleStar(view[previewIdx].id)}
              title="Star"
            >
              {stars.has(view[previewIdx].id) ? "★ Starred" : "☆ Star"}
            </button>
            <button
              className="rounded-md border border-white/20 bg-white/10 px-3 py-1.5 text-sm hover:bg-white/20"
              onClick={() => setPreviewIdx(null)}
            >
              Close
            </button>
          </div>

          {/* Prev / Next (also stop propagation) */}
          <button
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-3 py-2 hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation();
              setPreviewIdx((p) =>
                p === null ? null : (p + view.length - 1) % view.length
              );
            }}
          >
            ‹
          </button>
          <button
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/10 px-3 py-2 hover:bg-white/20"
            onClick={(e) => {
              e.stopPropagation();
              setPreviewIdx((p) => (p === null ? null : (p + 1) % view.length));
            }}
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}

function btn(active: boolean) {
  return [
    "rounded-md border px-3 py-1.5",
    active
      ? "border-white/20 bg-white/10 text-white"
      : "border-white/10 bg-white/[0.03] text-zinc-300 hover:bg-white/10",
  ].join(" ");
}