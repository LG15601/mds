import React from 'react';
import type { Role } from '../types';
import ChatInterface from '../components/ChatInterface';

interface TechnicianViewProps {
  role: Role;
}

// NOTE: The previous custom chat implementation with image upload has been replaced
// by the standardized ChatInterface component to ensure visual consistency and
// adhere to the new design system. The image upload functionality can be re-integrated
// into the shared component in a future iteration.

const TechnicianView: React.FC<TechnicianViewProps> = ({ role }) => {
  return (
    <div className="h-full max-w-4xl mx-auto">
      <ChatInterface role={role} />
    </div>
  );
};

export default TechnicianView;