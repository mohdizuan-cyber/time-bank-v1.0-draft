import React from 'react';
import { AppShell } from './components/AppShell';
import { AdminView } from './components/AdminView';
import { HantarBuktiView } from './components/HantarBuktiView';
import { RekodView } from './components/RekodView';
import { TebusView } from './components/TebusView';
import { UtamaView } from './components/UtamaView';
import { TimeBankProvider, useTimeBank } from './context/TimeBankContext';

const MainContent: React.FC = () => {
  const { activeTab, activeProofTaskId } = useTimeBank();

  if (activeProofTaskId) {
    return <HantarBuktiView />;
  }

  switch (activeTab) {
    case 'utama':
      return <UtamaView />;
    case 'tebus':
      return <TebusView />;
    case 'rekod':
      return <RekodView />;
    case 'admin':
      return <AdminView />;
    default:
      return <UtamaView />;
  }
};

export default function App() {
  return (
    <TimeBankProvider>
      <AppShell>
        <MainContent />
      </AppShell>
    </TimeBankProvider>
  );
}
