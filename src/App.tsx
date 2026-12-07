/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArchitectureExplorer } from './components/ArchitectureExplorer';
import { CaseBriefSection } from './components/CaseBriefSection';
import { FieldSimulator } from './components/FieldSimulator';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { TopBar } from './components/TopBar';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <TopBar />
      <main>
        <HeroSection />
        <ArchitectureExplorer />
        <FieldSimulator />
        <CaseBriefSection />
      </main>
      <Footer />
    </div>
  );
}
