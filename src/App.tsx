/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StudioProvider, useStudio } from './context/StudioContext';
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { ScriptGeneratorPage } from './pages/ScriptGeneratorPage';
import { CaptionGeneratorPage } from './pages/CaptionGeneratorPage';
import { IdeasGeneratorPage } from './pages/IdeasGeneratorPage';
import { ThumbnailStudioPage } from './pages/ThumbnailStudioPage';
import { ContentCalendarPage } from './pages/ContentCalendarPage';
import { MyProjectsPage } from './pages/MyProjectsPage';
import { PricingPage } from './pages/PricingPage';
import { ProfileSettingsPage } from './pages/ProfileSettingsPage';
import { MobileExperiencePage } from './pages/MobileExperiencePage';

function AppRouter() {
  const { route } = useStudio();

  switch (route) {
    case 'landing':
      return <LandingPage />;
    case 'auth':
      return <AuthPage />;
    case 'dashboard':
      return <DashboardPage />;
    case 'script':
      return <ScriptGeneratorPage />;
    case 'captions':
      return <CaptionGeneratorPage />;
    case 'ideas':
      return <IdeasGeneratorPage />;
    case 'thumbnail':
      return <ThumbnailStudioPage />;
    case 'calendar':
      return <ContentCalendarPage />;
    case 'projects':
      return <MyProjectsPage />;
    case 'pricing':
      return <PricingPage />;
    case 'profile':
      return <ProfileSettingsPage />;
    case 'mobile':
      return <MobileExperiencePage />;
    default:
      return <LandingPage />;
  }
}

export default function App() {
  return (
    <StudioProvider>
      <AppRouter />
    </StudioProvider>
  );
}
