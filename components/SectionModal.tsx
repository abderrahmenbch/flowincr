import React from 'react';
import { BMCSection } from '../types';
import { GlassCard } from './GlassCard';
import { X, CheckCircle2 } from 'lucide-react';

interface SectionModalProps {
  section: BMCSection | null;
  onClose: () => void;
}

export const SectionModal: React.FC<SectionModalProps> = ({ section, onClose }) => {
  if (!section) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <GlassCard className="w-full max-w-2xl max-h-[80vh] overflow-y-auto" hoverEffect={false}>
        <div className={`h-2 w-full bg-gradient-to-r from-${section.color}-500 to-${section.color}-300 opacity-80`} />
        
        <div className="p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">{section.title}</h2>
              <p className="text-gray-300 text-lg">{section.description}</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/10 transition-colors text-white"
            >
              <X size={24} />
            </button>
          </div>

          <div className="space-y-4">
            {section.items.map((item) => (
              <div key={item.id} className="group flex items-start p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <CheckCircle2 className={`w-6 h-6 mr-4 mt-1 text-${section.color}-400 shrink-0`} />
                <div>
                  <h3 className="text-xl font-semibold text-white">{item.text}</h3>
                  {item.subtext && (
                    <p className="text-gray-400 mt-1">{item.subtext}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
             <button onClick={onClose} className="px-6 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium transition-colors">
                Close
             </button>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};