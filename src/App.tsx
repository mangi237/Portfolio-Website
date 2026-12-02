import { Modals } from './components/Modals';
import { PublicLayout } from './components/PublicLayout';
import { StudioProvider, useStudio } from './context/StudioContext';
import { AdminStudioPage } from './pages/AdminStudioPage';
import { FootballPage } from './pages/FootballPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { StoriesPage } from './pages/StoriesPage';
import { TrophiesPage } from './pages/TrophiesPage';

function AppShell() {
  const { activePage } = useStudio();

  if (activePage === 'admin') {
    return (
      <>
        <AdminStudioPage />
        <Modals />
      </>
    );
  }

  return (
    <>
      <PublicLayout>
        {activePage === 'portfolio' && <PortfolioPage />}
        {activePage === 'stories' && <StoriesPage />}
        {activePage === 'trophies' && <TrophiesPage />}
        {activePage === 'football' && <FootballPage />}
      </PublicLayout>
      <Modals />
    </>
  );
}

export default function App() {
  return (
    <StudioProvider>
      <AppShell />
    </StudioProvider>
  );
}
