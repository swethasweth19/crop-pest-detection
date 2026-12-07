import { useState } from 'react';
import { ArrowRight, Maximize2, X } from 'lucide-react';
import { HERO_METRICS, TRAP_SCENARIOS } from '../data/caseStudyData';

export function HeroSection() {
  const [plateModalOpen, setPlateModalOpen] = useState(false);
  const [selectedPestId, setSelectedPestId] = useState<string>('det-m1');
  const previewScenario = TRAP_SCENARIOS.moderate;
  const activePest =
    previewScenario.detections.find((d) => d.id === selectedPestId) ??
    previewScenario.detections[0];

  return (
    <section id="overview" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-14 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span>Case Study 9.2</span>
                <span aria-hidden="true">·</span>
                <span>Agri-Tech Edge Vision</span>
                <span aria-hidden="true">·</span>
                <span>Solar Camera Traps</span>
              </div>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-slate-900 text-balance"
                style={{ fontSize: 'clamp(2.25rem, 3.6vw, 3.25rem)', lineHeight: 1.12 }}
              >
                Crop Pest Detection with Edge Vision Cameras
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
                Rural farms often lack reliable internet, ruling out cloud-dependent crop
                monitoring. Solar-powered camera traps run lightweight object detection directly
                on-device—counting target pests locally and syncing compact alerts over LoRaWAN
                only when connectivity allows.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#simulator"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                <span>Open Field Simulator</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setPlateModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-400 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                <Maximize2 className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <span>Inspect Original Figure 9.2</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-3">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Optical Trap Node · Sector B-04
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    On-Device Inference Viewport
                  </p>
                </div>
                <div className="text-right font-mono text-xs tabular-nums text-slate-600">
                  <div>142 ms inference</div>
                  <div className="text-emerald-800 font-medium">Local Flash Active</div>
                </div>
              </div>

              <div className="relative my-4 aspect-[16/10] w-full overflow-hidden rounded-lg border border-slate-300 bg-[#F4E39C]">
                <svg
                  viewBox="0 0 640 400"
                  className="h-full w-full"
                  role="img"
                  aria-label="Simulated yellow sticky pheromone trap plate with edge object detection bounding boxes"
                >
                  <defs>
                    <pattern id="trapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path
                        d="M 40 0 L 0 0 0 40"
                        fill="none"
                        stroke="#D4BE67"
                        strokeWidth="1"
                        opacity="0.65"
                      />
                    </pattern>
                  </defs>
                  <rect width="640" height="400" fill="#F2DF8D" />
                  <rect width="640" height="400" fill="url(#trapGrid)" />

                  <circle cx="320" cy="200" r="22" fill="#9A853E" opacity="0.25" />
                  <circle cx="320" cy="200" r="9" fill="#5E5228" opacity="0.45" />
                  <text
                    x="320"
                    y="236"
                    textAnchor="middle"
                    className="fill-amber-950/60 font-mono text-[10px]"
                  >
                    PHEROMONE LURE CAPSULE
                  </text>

                  {previewScenario.detections.map((det) => {
                    const x = (det.xPct / 100) * 640;
                    const y = (det.yPct / 100) * 400;
                    const w = (det.wPct / 100) * 640;
                    const h = (det.hPct / 100) * 400;
                    const isSelected = det.id === activePest.id;

                    return (
                      <g
                        key={det.id}
                        className="cursor-pointer"
                        onClick={() => setSelectedPestId(det.id)}
                      >
                        <ellipse
                          cx={x + w / 2}
                          cy={y + h / 2}
                          rx={w * 0.24}
                          ry={h * 0.16}
                          fill="#2B2518"
                          opacity="0.88"
                        />
                        <line
                          x1={x + w * 0.28}
                          y1={y + h * 0.45}
                          x2={x + w * 0.72}
                          y2={y + h * 0.55}
                          stroke="#3B3322"
                          strokeWidth="1.5"
                        />
                        <rect
                          x={x}
                          y={y}
                          width={w}
                          height={h}
                          rx="3"
                          fill={isSelected ? 'rgba(27, 107, 58, 0.14)' : 'transparent'}
                          stroke={isSelected ? '#1B6B3A' : '#1E293B'}
                          strokeWidth={isSelected ? '2.5' : '1.5'}
                          strokeDasharray={isSelected ? undefined : '4 2'}
                        />
                        <rect
                          x={x}
                          y={Math.max(4, y - 16)}
                          width="52"
                          height="15"
                          rx="2"
                          fill={isSelected ? '#1B6B3A' : '#1E293B'}
                        />
                        <text
                          x={x + 5}
                          y={Math.max(15, y - 5)}
                          className="fill-white font-mono text-[10px] font-medium"
                        >
                          {Math.round(det.confidence * 100)}%
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-3 text-xs">
                <div>
                  <span className="text-slate-500">Selected Detection: </span>
                  <span className="font-semibold text-slate-900">{activePest.species}</span>
                  <span className="ml-1.5 italic text-slate-500">
                    ({activePest.scientificName})
                  </span>
                </div>
                <div className="font-mono tabular-nums text-slate-700">
                  Count: <span className="font-semibold text-slate-900">9</span> · Confidence:{' '}
                  <span className="font-semibold text-emerald-800">
                    {Math.round(activePest.confidence * 100)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_METRICS.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-4"
            >
              <p className="text-xs font-medium text-slate-500">{item.label}</p>
              <p className="mt-1.5 font-mono text-2xl font-semibold tabular-nums text-slate-900">
                {item.value}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.context}</p>
            </div>
          ))}
        </div>
      </div>

      {plateModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reference-plate-title"
          onClick={() => setPlateModalOpen(false)}
        >
          <div
            className="max-w-4xl w-full rounded-xl border border-slate-200 bg-white p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h2
                  id="reference-plate-title"
                  className="font-display text-lg font-semibold text-slate-900"
                >
                  Case Study 9.2 — Original Reference Plate
                </h2>
                <p className="text-xs text-slate-500">
                  Crop Pest Detection with Edge Vision Cameras · Solar Camera Traps
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPlateModalOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-emerald-700"
                aria-label="Close reference plate modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 bg-slate-50 p-2">
              <img
                src="/assets/aistudio/image_4ecc0370.png"
                alt="Case Study 9.2 Crop Pest Detection with Edge Vision Cameras architecture block diagram and technical summary"
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[72vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
