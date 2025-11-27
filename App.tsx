import React, { useState } from 'react';
import { FLOWIN_BMC_DATA } from './constants';
import { GlassCard } from './components/GlassCard';
import { SectionModal } from './components/SectionModal';
import { ChatAssistant } from './components/ChatAssistant';
import { BMCSection } from './types';
import * as LucideIcons from 'lucide-react';

const App = () => {
  const [selectedSection, setSelectedSection] = useState<BMCSection | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Helper to render icon dynamically
  const renderIcon = (iconName: string, className: string) => {
    const Icon = (LucideIcons as any)[iconName] || LucideIcons.HelpCircle;
    return <Icon className={className} />;
  };

  const SectionBlock = ({ 
    data, 
    className 
  }: { 
    data: BMCSection, 
    className?: string 
  }) => (
    <GlassCard 
      onClick={() => setSelectedSection(data)}
      className={`p-5 flex flex-col h-full group ${className}`}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-lg bg-${data.color}-500/20 text-${data.color}-400 group-hover:text-${data.color}-300 group-hover:bg-${data.color}-500/30 transition-colors`}>
          {renderIcon(data.icon, "w-5 h-5")}
        </div>
        <h3 className="font-bold text-lg text-white/90 uppercase tracking-wide text-xs">{data.title}</h3>
      </div>
      
      <div className="flex-1 space-y-2 overflow-hidden">
        {data.items.slice(0, 3).map(item => (
          <div key={item.id} className="text-sm text-gray-300 truncate border-l-2 border-white/10 pl-2 hover:border-white/40 transition-colors">
            {item.text}
          </div>
        ))}
        {data.items.length > 3 && (
          <div className="text-xs text-gray-500 pt-1">
            + {data.items.length - 3} more...
          </div>
        )}
      </div>
    </GlassCard>
  );

  return (
    <div className="min-h-screen relative selection:bg-emerald-500/30">
      
      {/* Background Blobs - Flowin Brand Colors */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Primary Green Blob */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-600/30 rounded-full blur-[120px] animate-pulse" />
        {/* Slate/Grey Blob */}
        <div className="absolute top-[20%] right-[-5%] w-[400px] h-[400px] bg-slate-600/30 rounded-full blur-[100px]" />
        {/* Sand/Orange Blob */}
        <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-orange-600/20 rounded-full blur-[130px]" />
      </div>

      <div className="relative z-10 p-6 lg:p-10 max-w-[1600px] mx-auto flex flex-col min-h-screen">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-2">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-slate-400">Flowin CRM</span> Canvas
            </h1>
            <p className="text-gray-400">Strategic Overview for the Algerian Market</p>
          </div>
          
          <button 
            onClick={() => setIsChatOpen(!isChatOpen)}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 rounded-xl text-emerald-100 font-medium transition-all hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
          >
            {isChatOpen ? <LucideIcons.X size={20} /> : <LucideIcons.Sparkles size={20} />}
            <span>AI Strategy Assistant</span>
          </button>
        </header>

        {/* BMC Grid Layout */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 lg:grid-rows-3 gap-4 lg:h-[750px]">
          
          {/* Key Partners (Left, spans 2 rows) - SLATE */}
          <div className="lg:row-span-2">
            <SectionBlock data={FLOWIN_BMC_DATA.keyPartners} />
          </div>

          {/* Key Activities (Top Left Mid) - SLATE */}
          <div className="">
            <SectionBlock data={FLOWIN_BMC_DATA.keyActivities} />
          </div>

          {/* Value Propositions (Center, spans 2 rows) - EMERALD */}
          <div className="lg:row-span-2">
            <SectionBlock data={FLOWIN_BMC_DATA.valuePropositions} />
          </div>

          {/* Customer Relationships (Top Right Mid) - ORANGE */}
          <div className="">
            <SectionBlock data={FLOWIN_BMC_DATA.customerRelationships} />
          </div>

          {/* Customer Segments (Right, spans 2 rows) - ORANGE */}
          <div className="lg:row-span-2">
            <SectionBlock data={FLOWIN_BMC_DATA.customerSegments} />
          </div>

          {/* Key Resources (Bottom Left Mid) - SLATE */}
          <div className="">
            <SectionBlock data={FLOWIN_BMC_DATA.keyResources} />
          </div>

          {/* Channels (Bottom Right Mid) - ORANGE */}
          <div className="">
            <SectionBlock data={FLOWIN_BMC_DATA.channels} />
          </div>

          {/* Bottom Row: Cost & Revenue - Split 50/50 */}
          <div className="lg:col-span-5 grid grid-cols-1 md:grid-cols-2 gap-4">
             <SectionBlock data={FLOWIN_BMC_DATA.costStructure} />
             <SectionBlock data={FLOWIN_BMC_DATA.revenueStreams} />
          </div>

        </div>

      </div>

      {/* Interactive Elements */}
      <SectionModal section={selectedSection} onClose={() => setSelectedSection(null)} />
      <ChatAssistant isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      
    </div>
  );
};

export default App;