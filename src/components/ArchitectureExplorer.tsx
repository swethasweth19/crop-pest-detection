import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PIPELINE_STAGES, type PipelineStageId } from '../data/caseStudyData';

export function ArchitectureExplorer() {
  const [selectedStageId, setSelectedStageId] = useState<PipelineStageId>('on-device-ml');
  const activeStage =
    PIPELINE_STAGES.find((stage) => stage.id === selectedStageId) ?? PIPELINE_STAGES[1];

  return (
    <section id="architecture" className="border-b border-slate-200 bg-slate-50 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">
              System Topology · Figure 9.2
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
              Crop Pest Detection — Solar Camera Traps
            </h2>
          </div>
          <p className="text-sm text-slate-600">
            Select any block to inspect hardware, software, and offline behavior.
          </p>
        </div>

        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-11 lg:items-center">
            {PIPELINE_STAGES.map((stage, index) => {
              const isSelected = stage.id === activeStage.id;
              const isEdgeBlock = stage.id === 'on-device-ml';

              return (
                <div
                  key={stage.id}
                  className={`contents ${isEdgeBlock ? 'lg:col-span-3' : 'lg:col-span-2'}`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedStageId(stage.id)}
                    aria-pressed={isSelected}
                    className={`group flex flex-col justify-between rounded-lg border p-5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
                      isEdgeBlock ? 'lg:col-span-3 lg:min-h-[172px]' : 'lg:col-span-2 lg:min-h-[144px]'
                    } ${
                      isSelected
                        ? 'ring-2 ring-slate-900 ring-offset-2'
                        : 'hover:-translate-y-0.5'
                    } ${stage.badgeBgClass} ${stage.badgeBorderClass} text-white`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-white/80">
                        {stage.index}
                      </span>
                      <span className="text-xs font-medium text-white/85 whitespace-nowrap">
                        {stage.layerCategory}
                      </span>
                    </div>

                    <div className="mt-3">
                      <div className="font-display text-base font-semibold leading-snug text-white">
                        {stage.title}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-white/90">
                        {stage.subtitle}
                      </p>
                    </div>
                  </button>

                  {index < PIPELINE_STAGES.length - 1 && (
                    <div
                      className="flex items-center justify-center py-1 lg:col-span-1 lg:py-0"
                      aria-hidden="true"
                    >
                      <ArrowRight className="h-5 w-5 rotate-90 text-slate-400 lg:rotate-0" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-medium text-slate-700">
              Works standalone — connectivity is enhancement only
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-indigo-700" aria-hidden="true" />
                <span>Sensor / Device</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-emerald-800" aria-hidden="true" />
                <span>Edge Compute</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-slate-600" aria-hidden="true" />
                <span>Network</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-orange-700" aria-hidden="true" />
                <span>Cloud / Farmer Alert</span>
              </span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-slate-200 pt-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="text-xs font-medium text-slate-500">
                Stage {activeStage.index} · {activeStage.layerCategory}
              </div>
              <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900">
                {activeStage.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {activeStage.summary}
              </p>

              <div className="mt-6 border-t border-slate-200 pt-4">
                <p className="text-xs font-semibold text-slate-900">
                  Behavior During Rural Link Loss
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {activeStage.offlineBehavior}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {activeStage.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3.5"
                  >
                    <p className="text-xs font-medium text-slate-500">{spec.label}</p>
                    <p className="mt-1 font-mono text-sm font-medium text-slate-900 tabular-nums">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
