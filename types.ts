export interface BMCItem {
  id: string;
  text: string;
  subtext?: string;
}

export interface BMCSection {
  id: string;
  title: string;
  icon: string; // Icon name from Lucide
  description: string;
  items: BMCItem[];
  color: string; // Tailwind color class snippet (e.g., 'blue')
}

export interface BMCData {
  keyPartners: BMCSection;
  keyActivities: BMCSection;
  keyResources: BMCSection;
  valuePropositions: BMCSection;
  customerRelationships: BMCSection;
  channels: BMCSection;
  customerSegments: BMCSection;
  costStructure: BMCSection;
  revenueStreams: BMCSection;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
