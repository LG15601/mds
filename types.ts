import type React from 'react';

export interface Role {
  id: 'ceo' | 'finance' | 'operations' | 'technical' | 'operator' | 'technician';
  name: string;
  title: string;
  avatar: string;
  icon: React.ReactNode;
  agent: Agent;
}

export interface Agent {
  name: string;
  persona: string;
  welcomeMessage: string;
  quickActions: QuickAction[];
  model: 'gemini-2.5-pro' | 'gemini-2.5-flash';
}

export interface QuickAction {
  label: string;
  prompt: string;
  tool?: 'googleMaps';
}

export interface ChatMessage {
  id: string;
  text: string | React.ReactNode;
  sender: 'user' | 'agent';
  isTyping?: boolean;
  image?: string;
  groundingChunks?: any[];
}

export interface Metric {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
  icon: React.ReactNode;
}

export interface Technician {
  id: string;
  name: string;
  avatar: string;
  location: {
    lat: number;
    lng: number;
  };
  status: 'available' | 'on-job' | 'offline';
}

export interface Job {
  id: string;
  customerName: string;
  address: string;
  issue: string;
  priority: 'urgent' | 'high' | 'medium';
  status: 'pending' | 'assigned' | 'in-progress' | 'completed';
  assignedTechnicianId?: string;
  location: {
    lat: number;
    lng: number;
  };
  aiNotes: string;
}