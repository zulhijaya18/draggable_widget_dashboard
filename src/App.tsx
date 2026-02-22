import React, { useState } from 'react';
import { DashboardProvider } from './context/DashboardContext';
import DashboardHeader from './components/Dashboard/DashboardHeader';
import DashboardGrid from './components/Dashboard/DashboardGrid';
import AddWidgetModal from './components/Dashboard/AddWidgetModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <DashboardProvider>
      <div className="min-h-screen bg-gray-50 flex flex-col w-full overflow-x-hidden">
        <DashboardHeader onAddWidget={() => setIsModalOpen(true)} />
        
        <main className="flex-1">
          <DashboardGrid />
        </main>

        <AddWidgetModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
        />
      </div>
    </DashboardProvider>
  );
}

export default App;
