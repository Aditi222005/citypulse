import React, { useState, useMemo, ReactNode } from "react";

// Define chapter type for TypeScript
interface Chapter {
  id: string;
  title: string;
  accent: "navy" | "green" | "orange";
  content: ReactNode;
}

export default function CivicGuide() {
  const chapters: Chapter[] = [
    {
      id: "clean-environment",
      title: "Right to Clean Environment",
      accent: "green",
      content: (
        <>
          <p className="mb-4">
            Every citizen has the right to live in a pollution-free environment. This
            includes access to clean air, safe drinking water, and protection from
            hazardous waste and industrial pollution.
          </p>
          <div className="p-4 rounded-lg border border-gray-200 bg-green-50">
            <h4 className="font-semibold">Key environmental rights</h4>
            <ul className="list-disc pl-5 mt-2">
              <li>Clean air and air-quality monitoring.</li>
              <li>Safe and potable water supply.</li>
              <li>Access to green public spaces.</li>
            </ul>
          </div>
        </>
      ),
    },
    {
      id: "rti",
      title: "Right to Information (RTI)",
      accent: "navy",
      content: (
        <>
          <p className="mb-4">
            Citizens can request government records under the RTI Act. The RTI is a
            powerful tool to promote transparency and accountability in public
            administration.
          </p>
          <div className="p-4 rounded-lg border border-gray-200 bg-white">
            <h4 className="font-semibold">How to file an RTI request</h4>
            <ol className="list-decimal pl-5 mt-2">
              <li>Identify the public information required.</li>
              <li>Submit an application to the Public Information Officer (PIO).</li>
              <li>Pay the prescribed fee where applicable.</li>
            </ol>
          </div>
        </>
      ),
    },
    {
      id: "public-services",
      title: "Right to Public Services",
      accent: "navy",
      content: (
        <>
          <p className="mb-4">
            Access to water, sanitation, and basic civic services is a fundamental
            right. Local bodies must ensure uninterrupted, equitable service
            delivery.
          </p>
          <div className="p-4 rounded-lg border border-gray-200 bg-white">
            <h4 className="font-semibold">Examples of public services</h4>
            <ul className="list-disc pl-5 mt-2">
              <li>Water supply and sewerage.</li>
              <li>Street lighting and road maintenance.</li>
              <li>Waste collection and disposal.</li>
            </ul>
          </div>
        </>
      ),
    },
    {
      id: "complaint-process",
      title: "Complaint Filing Process",
      accent: "orange",
      content: (
        <>
          <p className="mb-4">
            Steps for filing complaints in municipal offices and digital portals. Use
            the prescribed formats, keep records, and note reference numbers.
          </p>
          <div className="p-4 rounded-lg border border-gray-200 bg-orange-50">
            <h4 className="font-semibold">Step-by-step</h4>
            <ol className="list-decimal pl-5 mt-2">
              <li>Gather evidence (photos, location, dates).</li>
              <li>File the complaint online through municipal portal or in-person.</li>
              <li>Note down the complaint reference number and expected timelines.</li>
            </ol>
          </div>
        </>
      ),
    },
    {
      id: "grievance-redressal",
      title: "Grievance Redressal",
      accent: "navy",
      content: (
        <>
          <p className="mb-4">
            How government departments must respond: statutory timelines, escalation
            paths, and the right to appeal to higher authorities or ombudsman bodies.
          </p>
          <div className="p-4 rounded-lg border border-gray-200 bg-white">
            <h4 className="font-semibold">What to expect</h4>
            <ul className="list-disc pl-5 mt-2">
              <li>Initial acknowledgment within a statutory period.</li>
              <li>Resolution or reasoned order within the prescribed timeline.</li>
              <li>Escalation options if unsatisfied with response.</li>
            </ul>
          </div>
        </>
      ),
    },
    {
      id: "community-participation",
      title: "Community Participation",
      accent: "green",
      content: (
        <>
          <p className="mb-4">
            Rights to participate in local governance, ward meetings, and planning
            processes. Community participation strengthens local democracy and
            ensures planning reflects citizen needs.
          </p>
          <div className="p-4 rounded-lg border border-gray-200 bg-white">
            <h4 className="font-semibold">Ways to be involved</h4>
            <ul className="list-disc pl-5 mt-2">
              <li>Attend ward meetings and public consultations.</li>
              <li>Join resident welfare associations and neighbourhood watch groups.</li>
              <li>Participate in budget consultations and public hearings.</li>
            </ul>
          </div>
        </>
      ),
    },
  ];

  const [activeId, setActiveId] = useState<string>(chapters[0].id);
  const [query, setQuery] = useState<string>("");

  const results = useMemo(() => {
    if (!query.trim()) return chapters;
    const q = query.toLowerCase();
    return chapters.filter((c) => c.title.toLowerCase().includes(q));
  }, [query, chapters]);

  const activeChapter = chapters.find((c) => c.id === activeId) || chapters[0];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Sticky header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-gradient-to-br from-sky-700 to-indigo-600 flex items-center justify-center text-white font-bold">CP</div>
            <div>
              <div className="text-sm font-semibold">Civic Rights & Responsibilities</div>
              <div className="text-xs text-gray-500">A Citizen’s Guide — CityPulse</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <label className="relative block">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search the guide..."
                  className="w-72 pl-3 pr-10 py-2 border rounded-md text-sm bg-white"
                />
                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-sm">⌕</span>
              </label>
            </div>
            <div className="text-xs text-gray-500">CityPulse — Empowering Citizens</div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left pane: TOC */}
        <aside className="lg:col-span-3 order-2 lg:order-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden h-full sticky top-20">
            <div className="p-4 border-b">
              <h3 className="font-semibold text-lg">Contents</h3>
              <p className="text-xs text-gray-500 mt-1">Tap to jump to a chapter</p>
            </div>
            <div className="p-3">
              <div className="space-y-2">
                {results.map((ch) => (
                  <button
                    key={ch.id}
                    onClick={() => setActiveId(ch.id)}
                    className={`w-full text-left px-3 py-2 rounded-md transition-all flex items-center justify-between ${
                      ch.id === activeId ? "bg-indigo-50 ring-1 ring-indigo-200" : "hover:bg-gray-50"
                    }`}
                  >
                    <div>
                      <div className="font-medium">{ch.title}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{ch.title.split(" ").slice(0,4).join(" ")}</div>
                    </div>
                    <div className="text-xs text-gray-400">›</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3 border-t bg-gray-50 text-xs text-gray-600">
              <div className="font-semibold">Quick links</div>
              <div className="mt-2 flex flex-col gap-2">
                <a className="text-sm text-indigo-600" href="#" onClick={(e)=>{e.preventDefault(); setActiveId('complaint-process')}}>Complaint Filing Process</a>
                <a className="text-sm text-indigo-600" href="#" onClick={(e)=>{e.preventDefault(); setActiveId('grievance-redressal')}}>Grievance Redressal</a>
              </div>
            </div>
          </div>
        </aside>

        {/* Right pane: Content */}
        <section className="lg:col-span-9 order-1 lg:order-2">
          <article className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold leading-tight">{activeChapter.title}</h1>
                <p className="text-sm text-gray-500 mt-1">A concise civic handbook — practical, readable, authoritative</p>
              </div>
              <div className="hidden md:flex flex-col items-end text-sm text-gray-500">
                <div>Chapter {chapters.findIndex(c=>c.id===activeChapter.id)+1} of {chapters.length}</div>
                <div className="mt-2">Last updated: <span className="font-medium">14 Sep 2025</span></div>
              </div>
            </div>

            <hr className="my-5" />

            <div className="prose prose-lg max-w-none">
              {activeChapter.content}

              <div className="mt-6 p-4 rounded-lg border-l-4 border-indigo-500 bg-indigo-50">
                <strong className="block">Important right</strong>
                <p className="mt-1 text-sm">You have the right to seek timely redressal and a reasoned response from the relevant municipal authority.</p>
              </div>

              <div className="mt-6 grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg border bg-white">
                  <h4 className="font-semibold">How to file a complaint</h4>
                  <ol className="list-decimal pl-5 mt-2 text-sm">
                    <li>Collect supporting documents and photos.</li>
                    <li>Find the right department and portal (municipal, utility, or state portal).</li>
                    <li>Submit and note the complaint ID; follow up if necessary.</li>
                  </ol>
                </div>

                <div className="p-4 rounded-lg border bg-white">
                  <h4 className="font-semibold">Escalation matrix</h4>
                  <p className="text-sm mt-2">If unresolved, escalate to higher municipal officers, state grievance cells, or public ombudsman within the prescribed timelines.</p>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-lg font-bold">Practical tips</h3>
                <ul className="list-disc pl-5 mt-2 text-sm">
                  <li>Keep a digital copy of all submissions and reference numbers.</li>
                  <li>Use geo-tagged photos where possible to establish location.</li>
                  <li>Attend local ward meetings and raise issues publicly — participation matters.</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div className="text-sm text-gray-600">Want this chapter as PDF? (placeholder)</div>
              <div className="flex gap-2">
                <button className="px-3 py-2 text-sm rounded-md border">Print</button>
                <button className="px-3 py-2 text-sm rounded-md bg-indigo-600 text-white">Share</button>
              </div>
            </div>
          </article>

          <footer className="mt-6 text-center text-sm text-gray-500">
            CityPulse — Empowering Citizens
          </footer>
        </section>
      </main>

      <div className="fixed bottom-6 right-6 sm:hidden">
        <details className="bg-white rounded-lg shadow-md">
          <summary className="px-4 py-2 font-medium">Contents</summary>
          <div className="p-3 space-y-2">
            {chapters.map((c) => (
              <button key={c.id} onClick={()=>{setActiveId(c.id); window.scrollTo({top:0, behavior:'smooth'})}} className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100">{c.title}</button>
            ))}
          </div>
        </details>
      </div>
    </div>
  );
}
