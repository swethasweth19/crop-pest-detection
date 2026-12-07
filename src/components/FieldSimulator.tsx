import { useMemo, useState } from 'react';
import { Play, RefreshCw, UploadCloud } from 'lucide-react';
import {
  INITIAL_TIMESERIES,
  TRAP_SCENARIOS,
  type TimeSeriesPoint,
  type TrapScenario,
} from '../data/caseStudyData';

type ArchitectureMode = 'edge' | 'cloud';
type LinkState = 'offline' | 'intermittent' | 'connected';

interface FlashPacket {
  id: string;
  timestamp: string;
  scenarioLabel: string;
  pestCount: number;
  payloadLabel: string;
  status: 'Synced' | 'Queued in Flash' | 'Dropped (No Link)';
  alertTriggered: boolean;
}

const ALERT_THRESHOLD = 12;

export function FieldSimulator() {
  const [archMode, setArchMode] = useState<ArchitectureMode>('edge');
  const [linkState, setLinkState] = useState<LinkState>('offline');
  const [scenarioId, setScenarioId] = useState<TrapScenario['id']>('outbreak');
  const [selectedDetectionId, setSelectedDetectionId] = useState<string | null>(null);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [cycleHour, setCycleHour] = useState<number>(108);

  const [packets, setPackets] = useState<FlashPacket[]>([
    {
      id: 'pkt-101',
      timestamp: 'Day 4 · 12:00',
      scenarioLabel: 'Outbreak (15)',
      pestCount: 15,
      payloadLabel: '48 B',
      status: 'Synced',
      alertTriggered: true,
    },
    {
      id: 'pkt-102',
      timestamp: 'Day 4 · 18:00',
      scenarioLabel: 'Moderate (9)',
      pestCount: 9,
      payloadLabel: '48 B',
      status: 'Queued in Flash',
      alertTriggered: false,
    },
  ]);

  const [series, setSeries] = useState<TimeSeriesPoint[]>(INITIAL_TIMESERIES);

  const scenario = TRAP_SCENARIOS[scenarioId];
  const activeDetection = useMemo(() => {
    if (selectedDetectionId) {
      const found = scenario.detections.find((d) => d.id === selectedDetectionId);
      if (found) return found;
    }
    return scenario.detections[0];
  }, [scenario, selectedDetectionId]);

  const queuedCount = packets.filter((p) => p.status === 'Queued in Flash').length;
  const cloudBlocked = archMode === 'cloud' && linkState !== 'connected';

  function handleRunCapture() {
    const nextHour = cycleHour + 12;
    const dayNum = Math.floor(nextHour / 24) + 1;
    const hourOfDay = String(nextHour % 24).padStart(2, '0');
    const timestamp = `Day ${dayNum} · ${hourOfDay}:00`;

    let status: FlashPacket['status'];
    let detectedCount = scenario.totalCount;
    let alertTriggered = scenario.totalCount >= ALERT_THRESHOLD;

    if (archMode === 'edge') {
      status = linkState === 'connected' ? 'Synced' : 'Queued in Flash';
    } else {
      if (linkState === 'connected') {
        status = 'Synced';
      } else {
        status = 'Dropped (No Link)';
        detectedCount = 0;
        alertTriggered = false;
      }
    }

    const newPacket: FlashPacket = {
      id: `pkt-${Date.now()}`,
      timestamp,
      scenarioLabel:
        scenario.id === 'baseline'
          ? 'Baseline (3)'
          : scenario.id === 'moderate'
            ? 'Moderate (9)'
            : 'Outbreak (15)',
      pestCount: detectedCount,
      payloadLabel: archMode === 'edge' ? '48 B' : '2.4 MB raw',
      status,
      alertTriggered,
    };

    setPackets((prev) => [newPacket, ...prev].slice(0, 6));
    setCycleHour(nextHour);
    setSeries((prev) => [
      ...prev.slice(-8),
      {
        hour: nextHour,
        label: `Day ${dayNum} · ${hourOfDay}h`,
        edgeCount: detectedCount,
        manualCheckCount: dayNum % 5 === 0 ? scenario.totalCount : null,
        syncedViaLoRa: status === 'Synced',
      },
    ]);
  }

  function handleFlushQueue() {
    if (linkState === 'offline') return;
    setPackets((prev) =>
      prev.map((pkt) =>
        pkt.status === 'Queued in Flash' ? { ...pkt, status: 'Synced' } : pkt
      )
    );
  }

  function handleReset() {
    setArchMode('edge');
    setLinkState('offline');
    setScenarioId('outbreak');
    setSelectedDetectionId(null);
    setCycleHour(108);
    setSeries(INITIAL_TIMESERIES);
    setPackets([
      {
        id: 'pkt-101',
        timestamp: 'Day 4 · 12:00',
        scenarioLabel: 'Outbreak (15)',
        pestCount: 15,
        payloadLabel: '48 B',
        status: 'Synced',
        alertTriggered: true,
      },
      {
        id: 'pkt-102',
        timestamp: 'Day 4 · 18:00',
        scenarioLabel: 'Moderate (9)',
        pestCount: 9,
        payloadLabel: '48 B',
        status: 'Queued in Flash',
        alertTriggered: false,
      },
    ]);
  }

  const chartWidth = 540;
  const chartHeight = 190;
  const padLeft = 36;
  const padRight = 16;
  const padTop = 18;
  const padBottom = 30;
  const plotW = chartWidth - padLeft - padRight;
  const plotH = chartHeight - padTop - padBottom;
  const maxY = 24;

  const points = series.map((pt, idx) => {
    const x = padLeft + (idx / Math.max(1, series.length - 1)) * plotW;
    const y = padTop + plotH - (Math.min(maxY, pt.edgeCount) / maxY) * plotH;
    return { ...pt, x, y };
  });

  const polylinePath = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const thresholdY = padTop + plotH - (ALERT_THRESHOLD / maxY) * plotH;
  const hoveredPoint = hoverIndex !== null ? points[hoverIndex] ?? null : null;

  return (
    <section id="simulator" className="border-b border-slate-200 bg-white py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Interactive Verification · Offline Resilience
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
              Field Pipeline &amp; Connectivity Simulator
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600">
            Compare standalone on-device ML against cloud-dependent detection when rural
            LoRaWAN links drop.
          </p>
        </div>

        <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-5 border-b border-slate-200 pb-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-4">
              <span className="block text-xs font-medium text-slate-600">
                1. Detection Architecture
              </span>
              <div
                role="group"
                aria-label="Detection Architecture"
                className="mt-2 inline-flex w-full rounded-lg border border-slate-200 bg-slate-100 p-1"
              >
                <button
                  type="button"
                  onClick={() => setArchMode('edge')}
                  className={`flex-1 rounded-md px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-emerald-700 ${
                    archMode === 'edge'
                      ? 'bg-white text-emerald-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Edge ML (Standalone)
                </button>
                <button
                  type="button"
                  onClick={() => setArchMode('cloud')}
                  className={`flex-1 rounded-md px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-emerald-700 ${
                    archMode === 'cloud'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Cloud-Only (Legacy)
                </button>
              </div>
            </div>

            <div className="lg:col-span-4">
              <span className="block text-xs font-medium text-slate-600">
                2. Rural LoRaWAN Connectivity
              </span>
              <div
                role="group"
                aria-label="Rural LoRaWAN Connectivity"
                className="mt-2 inline-flex w-full rounded-lg border border-slate-200 bg-slate-100 p-1"
              >
                {(['offline', 'intermittent', 'connected'] as LinkState[]).map((state) => (
                  <button
                    key={state}
                    type="button"
                    onClick={() => setLinkState(state)}
                    className={`flex-1 rounded-md px-2.5 py-2 text-xs font-semibold capitalize whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-emerald-700 ${
                      linkState === state
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {state === 'offline'
                      ? 'Offline (0%)'
                      : state === 'intermittent'
                        ? 'Intermittent'
                        : 'Connected'}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4">
              <span className="block text-xs font-medium text-slate-600">
                3. Field Trap Capture Sample
              </span>
              <div
                role="group"
                aria-label="Field Trap Capture Sample"
                className="mt-2 inline-flex w-full rounded-lg border border-slate-200 bg-slate-100 p-1"
              >
                {(['baseline', 'moderate', 'outbreak'] as TrapScenario['id'][]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setScenarioId(id);
                      setSelectedDetectionId(null);
                    }}
                    className={`flex-1 rounded-md px-2.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-emerald-700 ${
                      scenarioId === id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {id === 'baseline'
                      ? 'Low (3)'
                      : id === 'moderate'
                        ? 'Moderate (9)'
                        : 'Outbreak (15)'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleRunCapture}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-800 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Run Capture Cycle</span>
              </button>

              <button
                type="button"
                onClick={handleFlushQueue}
                disabled={linkState === 'offline' || queuedCount === 0}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-400 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                <UploadCloud className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sync Queued Packets ({queuedCount})</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-600 whitespace-nowrap shrink-0 hover:bg-slate-200/70 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-emerald-700"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Simulation</span>
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-3">
                <div>
                  <p className="text-xs font-medium text-slate-500">{scenario.captureWindow}</p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    {cloudBlocked
                      ? 'Cloud Inference Halted — Link Required'
                      : `Local Object Detection Active · ${scenario.totalCount} Pests Counted`}
                  </p>
                </div>
                <span
                  className={`font-mono text-xs font-semibold whitespace-nowrap ${
                    cloudBlocked
                      ? 'text-rose-700'
                      : scenario.thresholdExceeded
                        ? 'text-orange-700'
                        : 'text-emerald-800'
                  }`}
                >
                  {cloudBlocked
                    ? '✖ Detection Failed'
                    : scenario.thresholdExceeded
                      ? '▲ Threshold Alert'
                      : '● Local Count OK'}
                </span>
              </div>

              <div className="relative my-4 aspect-[16/10] w-full overflow-hidden rounded-lg border border-slate-300 bg-[#F2DF8D] cursor-crosshair">
                <svg
                  viewBox="0 0 640 400"
                  className="h-full w-full"
                  role="img"
                  aria-label="Simulated camera trap detection surface"
                >
                  <defs>
                    <pattern
                      id="simTrapGrid"
                      width="40"
                      height="40"
                      patternUnits="userSpaceOnUse"
                    >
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
                  <rect width="640" height="400" fill="url(#simTrapGrid)" />

                  {scenario.detections.map((det) => {
                    const x = (det.xPct / 100) * 640;
                    const y = (det.yPct / 100) * 400;
                    const w = (det.wPct / 100) * 640;
                    const h = (det.hPct / 100) * 400;
                    const isSelected = det.id === activeDetection.id;

                    return (
                      <g
                        key={det.id}
                        className="cursor-pointer"
                        onClick={() => setSelectedDetectionId(det.id)}
                      >
                        <ellipse
                          cx={x + w / 2}
                          cy={y + h / 2}
                          rx={w * 0.23}
                          ry={h * 0.16}
                          fill="#272115"
                          opacity="0.9"
                        />
                        {!cloudBlocked && (
                          <>
                            <rect
                              x={x}
                              y={y}
                              width={w}
                              height={h}
                              rx="3"
                              fill={
                                isSelected
                                  ? 'rgba(27, 107, 58, 0.16)'
                                  : 'rgba(15, 23, 42, 0.04)'
                              }
                              stroke={
                                det.severity === 'high'
                                  ? '#C2410C'
                                  : isSelected
                                    ? '#1B6B3A'
                                    : '#1E293B'
                              }
                              strokeWidth={isSelected ? '2.5' : '1.5'}
                            />
                            <rect
                              x={x}
                              y={Math.max(4, y - 15)}
                              width="44"
                              height="14"
                              rx="2"
                              fill={det.severity === 'high' ? '#C2410C' : '#1B6B3A'}
                            />
                            <text
                              x={x + 5}
                              y={Math.max(14, y - 5)}
                              className="fill-white font-mono text-[9px] font-medium"
                            >
                              {Math.round(det.confidence * 100)}%
                            </text>
                          </>
                        )}
                      </g>
                    );
                  })}
                </svg>

                {cloudBlocked && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/75 p-6 text-center text-white">
                    <p className="font-display text-base font-semibold">
                      Cloud-Dependent Pipeline Stalled
                    </p>
                    <p className="mt-2 max-w-sm text-xs leading-relaxed text-slate-200">
                      Uploading 2.4 MB raw trap imagery requires a steady cellular or gateway
                      uplink. Under {linkState} rural connectivity, no pest counts are generated
                      and farmers receive zero early alerts.
                    </p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-3 border-t border-slate-200 pt-3 text-xs">
                <div>
                  <span className="text-slate-500">Inspected Species</span>
                  <p className="mt-0.5 font-semibold text-slate-900 truncate">
                    {cloudBlocked ? 'Unavailable' : activeDetection.species}
                  </p>
                </div>
                <div>
                  <span className="text-slate-500">Compute Latency</span>
                  <p className="mt-0.5 font-mono tabular-nums font-medium text-slate-900">
                    {cloudBlocked ? 'Timed out' : `${scenario.inferenceMs} ms local`}
                  </p>
                </div>
                <div>
                  <span className="text-slate-500">Solar / Battery</span>
                  <p className="mt-0.5 font-mono tabular-nums font-medium text-slate-900">
                    {scenario.solarHarvestW} W · {scenario.batteryPct}%
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Multi-Day Detection Trajectory
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900">
                      On-Device Count vs. Manual Trap Check (Day 5)
                    </p>
                  </div>
                  {hoveredPoint ? (
                    <div className="text-right font-mono text-xs tabular-nums text-slate-700">
                      <div>{hoveredPoint.label}</div>
                      <div className="font-semibold text-emerald-800">
                        {hoveredPoint.edgeCount} pests
                      </div>
                    </div>
                  ) : (
                    <div className="text-right font-mono text-xs tabular-nums text-slate-500">
                      Alert threshold: {ALERT_THRESHOLD}
                    </div>
                  )}
                </div>

                <div className="mt-3">
                  <svg
                    viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                    className="w-full overflow-visible"
                    role="img"
                    aria-label="Pest detection count over time comparing edge vision against manual scouting"
                    onMouseLeave={() => setHoverIndex(null)}
                  >
                    {[0, 6, 12, 18, 24].map((tick) => {
                      const y = padTop + plotH - (tick / maxY) * plotH;
                      return (
                        <g key={tick}>
                          <line
                            x1={padLeft}
                            y1={y}
                            x2={chartWidth - padRight}
                            y2={y}
                            stroke="#E2E8F0"
                            strokeWidth="1"
                          />
                          <text
                            x={padLeft - 8}
                            y={y + 3}
                            textAnchor="end"
                            className="fill-slate-400 font-mono text-[10px]"
                          >
                            {tick}
                          </text>
                        </g>
                      );
                    })}

                    <line
                      x1={padLeft}
                      y1={thresholdY}
                      x2={chartWidth - padRight}
                      y2={thresholdY}
                      stroke="#C2410C"
                      strokeWidth="1.25"
                      strokeDasharray="4 4"
                    />
                    <text
                      x={chartWidth - padRight}
                      y={thresholdY - 5}
                      textAnchor="end"
                      className="fill-orange-700 font-mono text-[10px] font-medium"
                    >
                      Alert Threshold ({ALERT_THRESHOLD})
                    </text>

                    <polyline
                      fill="none"
                      stroke="#1B6B3A"
                      strokeWidth="2.5"
                      strokeLinejoin="round"
                      points={polylinePath}
                    />

                    {points.map((pt, idx) => (
                      <g
                        key={`${pt.hour}-${idx}`}
                        onMouseEnter={() => setHoverIndex(idx)}
                        className="cursor-pointer"
                      >
                        <rect
                          x={pt.x - 16}
                          y={padTop}
                          width="32"
                          height={plotH}
                          fill="transparent"
                        />
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={hoverIndex === idx ? 5 : 3.5}
                          fill={pt.syncedViaLoRa ? '#1B6B3A' : '#475569'}
                          stroke="#FFFFFF"
                          strokeWidth="1.5"
                        />
                        {pt.manualCheckCount !== null && (
                          <g>
                            <rect
                              x={pt.x - 4}
                              y={pt.y - 4}
                              width="8"
                              height="8"
                              fill="none"
                              stroke="#C2410C"
                              strokeWidth="2"
                            />
                            <text
                              x={pt.x}
                              y={chartHeight - 10}
                              textAnchor="middle"
                              className="fill-orange-700 font-mono text-[9px] font-medium"
                            >
                              Manual Check
                            </text>
                          </g>
                        )}
                      </g>
                    ))}

                    {hoveredPoint && (
                      <line
                        x1={hoveredPoint.x}
                        y1={padTop}
                        x2={hoveredPoint.x}
                        y2={padTop + plotH}
                        stroke="#94A3B8"
                        strokeWidth="1"
                        strokeDasharray="2 2"
                      />
                    )}
                  </svg>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-800" aria-hidden="true" />
                    <span>Synced via LoRaWAN</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-slate-600" aria-hidden="true" />
                    <span>Stored Locally (Offline)</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 border-2 border-orange-700" aria-hidden="true" />
                    <span>Manual Scouting Baseline</span>
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-3">
                  <p className="text-sm font-semibold text-slate-900">
                    Local Flash Buffer &amp; LoRaWAN Sync Log
                  </p>
                  <span className="font-mono text-xs tabular-nums text-slate-500">
                    {packets.length} recent records
                  </span>
                </div>

                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="py-2 pr-3 font-medium">Window</th>
                        <th className="py-2 pr-3 font-medium">Count</th>
                        <th className="py-2 pr-3 font-medium">Payload</th>
                        <th className="py-2 pr-3 font-medium">Sync State</th>
                        <th className="py-2 font-medium">Farmer Alert</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                      {packets.map((pkt) => (
                        <tr key={pkt.id} className="text-slate-700">
                          <td className="py-2.5 pr-3 whitespace-nowrap font-sans font-medium text-slate-900">
                            {pkt.timestamp}
                          </td>
                          <td className="py-2.5 pr-3 font-semibold text-slate-900">
                            {pkt.pestCount}
                          </td>
                          <td className="py-2.5 pr-3 whitespace-nowrap">{pkt.payloadLabel}</td>
                          <td className="py-2.5 pr-3 whitespace-nowrap">
                            <span
                              className={
                                pkt.status === 'Synced'
                                  ? 'text-emerald-800 font-medium'
                                  : pkt.status === 'Queued in Flash'
                                    ? 'text-slate-700 font-medium'
                                    : 'text-rose-700 font-medium'
                              }
                            >
                              {pkt.status === 'Synced'
                                ? '● Synced'
                                : pkt.status === 'Queued in Flash'
                                  ? '▲ Queued'
                                  : '✖ Dropped'}
                            </span>
                          </td>
                          <td className="py-2.5 whitespace-nowrap">
                            {pkt.alertTriggered ? (
                              <span className="font-sans font-semibold text-orange-700">
                                Dispatched
                              </span>
                            ) : (
                              <span className="font-sans text-slate-400">Below threshold</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
