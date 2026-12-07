import { useState } from "react";
import { ArrowRightLeft, Pause, Play } from "lucide-react";

const direct = "M30 115H310V58H475V93H615";
const waterfront = "M30 115H155V195H475V93H615";

export function CollectionScene({ interactive = false }: { interactive?: boolean }) {
  const [optimized, setOptimized] = useState(true);
  const [paused, setPaused] = useState(false);
  const route = optimized ? direct : waterfront;

  return (
    <figure className="night-scene night-panel overflow-hidden" data-paused={paused}>
      <div className="relative">
        <svg viewBox="0 0 680 270" className="block w-full" aria-hidden="true">
          <path fill="#467358" d="M0 201Q130 147 302 213T528 228Q611 153 680 174V270H0Z" />
          <path fill="#195558" d="M0 224Q130 170 302 236T528 251Q611 178 680 199V270H0Z" />
          <path className="night-waves" fill="none" stroke="#8abbb1" strokeWidth="2" d="M5 238Q129 189 290 249M545 245Q627 195 671 212M585 247Q630 224 664 227" />
          <g fill="#527b4d">
            <rect x="28" y="26" width="103" height="69" rx="15" />
            <rect x="340" y="84" width="110" height="88" rx="15" />
            <rect x="506" y="122" width="124" height="48" rx="12" />
          </g>
          <g className="night-map-block" fill="#9cb984">
            <circle cx="52" cy="53" r="13" /><circle cx="84" cy="73" r="17" /><circle cx="110" cy="49" r="10" />
            <circle cx="373" cy="122" r="16" /><circle cx="417" cy="145" r="16" /><circle cx="543" cy="144" r="12" />
          </g>
          <g className="night-map-block" fill="#4f7d70" stroke="#8fb6a0" strokeWidth="1">
            <rect x="182" y="36" width="45" height="57" rx="5" /><rect x="243" y="45" width="48" height="41" rx="5" />
            <rect x="188" y="135" width="89" height="33" rx="5" /><rect x="503" y="28" width="90" height="42" rx="5" />
            <rect x="37" y="138" width="88" height="35" rx="5" />
          </g>
          <path d={optimized ? waterfront : direct} fill="none" stroke="#9bc5a6" strokeWidth="3" strokeDasharray="5 8" opacity=".55" />
          <path d={route} fill="none" stroke="#bce39c" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="30" cy="115" r="6" fill="#cdebb7" />
          <circle cx="615" cy="93" r="8" fill="#152e24" stroke="#bce39c" strokeWidth="3" />
          <g key={route} className="night-truck" style={{ offsetPath: `path("${route}")` }}>
            <rect x="-20" y="-10" width="25" height="18" rx="4" fill="#a6d6ad" />
            <path d="M5-7h10l7 7v8H5Z" fill="#78b8a1" />
            <path d="M8-5h6l4 5H8Z" fill="#214a43" />
            <circle cx="-12" cy="9" r="4" fill="#101e19" /><circle cx="15" cy="9" r="4" fill="#101e19" />
          </g>
          <g key={`cleanup-${route}`}>
            <g className="night-litter" fill="#dfc69a"><circle cx="638" cy="90" r="4" /><rect x="645" y="96" width="8" height="6" rx="2" /><circle cx="637" cy="103" r="3" /></g>
            <g className="night-clean"><circle cx="643" cy="94" r="11" fill="#bce39c" /><path d="m638 94 3 3 7-7" fill="none" stroke="#18382a" strokeWidth="2" /></g>
          </g>
        </svg>
        <button type="button" className="night-scene-control night-motion-button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play route animation" : "Pause route animation"}>
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <div>
          <p className="font-semibold">Collection route simulation</p>
          <p className="mt-1 text-sm text-muted-foreground" aria-live="polite">{optimized ? "Shorter route from depot to cleanup stop" : "Original route along the waterfront"}</p>
        </div>
        {interactive && <button type="button" className="night-scene-control" onClick={() => setOptimized(!optimized)}><ArrowRightLeft size={16} /> {optimized ? "Show original route" : "Show optimized route"}</button>}
      </figcaption>
    </figure>
  );
}
