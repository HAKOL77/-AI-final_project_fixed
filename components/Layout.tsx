import React from 'react';
import { LayoutDashboard, Database, BrainCircuit, BarChart3, PlayCircle, FileText } from 'lucide-react';
import { AnalysisStep } from '../types';

interface LayoutProps {
  currentStep: AnalysisStep;
  setStep: (step: AnalysisStep) => void;
  children: React.ReactNode;
}

const NavItem = ({ step, icon: Icon, label, currentStep, setStep }: any) => (
  <button
    onClick={() => setStep(step)}
    className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors border-r-2 ${
      currentStep === step
        ? 'border-brand-500 bg-slate-800/50 text-brand-500'
        : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800'
    }`}
  >
    <Icon size={18} />
    {label}
  </button>
);

export const Layout: React.FC<LayoutProps> = ({ currentStep, setStep, children }) => {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex-shrink-0 hidden md:block">
        <div className="p-6">
          <div className="flex items-center gap-2 text-brand-500 mb-8">
            <LayoutDashboard size={28} />
            <h1 className="text-xl font-bold tracking-tight text-white">EV Analytics</h1>
          </div>
          <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-4 px-4">Analysis Pipeline</p>
          <nav className="space-y-1">
            <NavItem step={AnalysisStep.PREPROCESSING} icon={Database} label="1. Data Preprocessing" currentStep={currentStep} setStep={setStep} />
            <NavItem step={AnalysisStep.MODELS} icon={BrainCircuit} label="2. Model Selection" currentStep={currentStep} setStep={setStep} />
            <NavItem step={AnalysisStep.FEATURES} icon={BarChart3} label="3. Feature Importance" currentStep={currentStep} setStep={setStep} />
            <NavItem step={AnalysisStep.SIMULATION} icon={PlayCircle} label="4. Policy Simulation" currentStep={currentStep} setStep={setStep} />
            <NavItem step={AnalysisStep.CONCLUSION} icon={FileText} label="5. Final Report" currentStep={currentStep} setStep={setStep} />
          </nav>
        </div>
        <div className="absolute bottom-0 w-64 p-4 border-t border-slate-800">
          <div className="bg-slate-800/50 rounded-lg p-3 text-xs text-slate-400">
            <p className="font-semibold text-slate-300 mb-1">Project Status</p>
            <p>Phase: Completed</p>
            <p>Target: Feb 2025</p>
          </div>
        </div>
      </aside>

      {/* Mobile Header (visible only on small screens) */}
      <div className="md:hidden fixed top-0 w-full bg-slate-900 border-b border-slate-800 z-10 p-4 flex justify-between items-center">
         <span className="font-bold">EV Analytics</span>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto md:ml-0 mt-14 md:mt-0">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};