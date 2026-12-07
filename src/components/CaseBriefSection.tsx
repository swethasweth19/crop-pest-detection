import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { CASE_STUDY_NARRATIVE } from '../data/caseStudyData';

export function CaseBriefSection() {
  const [orgName, setOrgName] = useState('');
  const [email, setEmail] = useState('');
  const [connectivity, setConnectivity] = useState('no-cellular');
  const [trapCount, setTrapCount] = useState('25');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedOrg = orgName.trim();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedOrg) {
      setErrorMsg('Please enter your farm cooperative or organization name.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid work or field operations email address.');
      return;
    }

    setErrorMsg('');
    setSubmitted(true);
  }

  return (
    <>
      <section id="outcomes" className="border-b border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-slate-500">
              Complete Field Record · Case Study 9.2
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
              Context, Architecture &amp; Field Outcomes
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
            {CASE_STUDY_NARRATIVE.map((entry) => (
              <article
                key={entry.index}
                className="border-t border-slate-200 pt-5"
              >
                <h3 className="font-display text-base font-semibold text-slate-900">
                  <span className="mr-2 font-mono text-sm font-medium text-emerald-800">
                    {entry.index}.
                  </span>
                  {entry.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {entry.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="deployment-inquiry" className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-slate-500">
                Pilot Evaluation
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
                Request Edge Trap Deployment Brief
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Receive hardware bill-of-materials, quantized pest model benchmarks, and
                LoRaWAN gateway sizing tailored to your agricultural region.
              </p>

              <dl className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-slate-500">Target Pest Classes</dt>
                  <dd className="font-mono text-xs font-medium text-slate-900">
                    Lepidoptera, Aphids, Whiteflies
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-slate-500">Minimum Link Requirement</dt>
                  <dd className="font-mono text-xs font-medium text-slate-900">
                    Standalone (0 kbps baseline)
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-slate-500">Typical Alert Window</dt>
                  <dd className="font-mono text-xs font-medium text-slate-900">
                    2–4 hours post-capture
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
                {submitted ? (
                  <div className="py-6">
                    <div className="flex items-center gap-3 text-emerald-800">
                      <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <h3 className="font-display text-lg font-semibold text-slate-900">
                        Deployment Brief Request Recorded
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      Prepared specifications for{' '}
                      <span className="font-semibold text-slate-900">{orgName}</span> (
                      <span className="font-mono">{trapCount}</span> solar camera traps ·{' '}
                      <span className="font-mono">{email}</span>).
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setOrgName('');
                        setEmail('');
                      }}
                      className="mt-6 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-slate-400 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-emerald-700"
                    >
                      Submit Another Request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="org-name"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Farm Cooperative or Organization
                        </label>
                        <input
                          id="org-name"
                          type="text"
                          value={orgName}
                          onChange={(e) => setOrgName(e.target.value)}
                          placeholder="e.g., Valley Growers Co-op"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="work-email"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Operations Email
                        </label>
                        <input
                          id="work-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="agronomy@cooperative.org"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="connectivity-profile"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Field Connectivity Profile
                        </label>
                        <select
                          id="connectivity-profile"
                          value={connectivity}
                          onChange={(e) => setConnectivity(e.target.value)}
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
                        >
                          <option value="no-cellular">No Cellular (Standalone + LoRaWAN)</option>
                          <option value="intermittent">Intermittent Rural Coverage</option>
                          <option value="gateway">Existing LoRaWAN Gateway Nearby</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="trap-count"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Estimated Camera Trap Nodes
                        </label>
                        <input
                          id="trap-count"
                          type="number"
                          min={1}
                          max={5000}
                          value={trapCount}
                          onChange={(e) => setTrapCount(e.target.value)}
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-sm tabular-nums text-slate-900 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
                        />
                      </div>
                    </div>

                    {errorMsg && (
                      <p role="alert" className="text-xs font-medium text-rose-700">
                        {errorMsg}
                      </p>
                    )}

                    <div className="flex items-center justify-between gap-4 pt-1">
                      <p className="text-xs text-slate-500">
                        Includes hardware schematic &amp; offline sync guidelines.
                      </p>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center rounded-lg bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                      >
                        Request Deployment Brief
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
