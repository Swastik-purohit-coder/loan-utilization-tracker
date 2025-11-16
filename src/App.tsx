import React, { useState, Suspense, lazy } from 'react';
import { Login } from './components/auth/login';
import { MobileNav } from './components/navigation/mobile-nav';
import { Dashboard } from './components/dashboard/dashboard';
import { UploadEvidence } from './components/beneficiary/upload-evidence';
import { DataEntry } from './components/admin/data-entry';
import { ReviewSubmissions } from './components/officer/review-submissions';
import { LoanStatusTracker } from './components/beneficiary/loan-status-tracker';
import { ImpactStories } from './components/beneficiary/impact-stories';
import { AssetMap } from './components/geo-intelligence/asset-map';
const TransparencyDashboard = lazy(() => import('./components/analytics/transparency-dashboard').then(mod => ({ default: mod.TransparencyDashboard })));
import { Profile } from './components/profile/profile';
import { Toaster } from './components/ui/sonner';

interface User {
  name: string;
  userType: 'beneficiary' | 'agency' | 'officer';
  mobileNumber: string;
  id: string;
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState('dashboard');

  const handleLogin = (userType: 'beneficiary' | 'agency' | 'officer', userData: any) => {
    setCurrentUser({
      name: userData.name,
      userType,
      mobileNumber: userData.mobileNumber,
      id: userData.id
    });
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('dashboard');
  };

  const renderCurrentView = () => {
    if (!currentUser) return null;

    switch (currentView) {
      case 'dashboard':
        return <Dashboard userType={currentUser.userType} userData={currentUser} />;
      
      case 'upload':
        if (currentUser.userType === 'beneficiary') {
          return (
            <UploadEvidence 
              loanDetails={{
                loanId: 'LN001',
                amount: 50000,
                purpose: 'Agriculture Equipment',
                disbursedDate: 'Jan 15, 2024'
              }}
            />
          );
        }
        break;
      
      case 'data-entry':
        if (currentUser.userType === 'agency') {
          return <DataEntry />;
        }
        break;
      
      case 'review':
        if (currentUser.userType === 'officer') {
          return <ReviewSubmissions />;
        }
        break;
      
      case 'loan-status':
        if (currentUser.userType === 'beneficiary') {
          return <LoanStatusTracker />;
        }
        break;
      
      case 'impact-stories':
        return <ImpactStories userType={currentUser.userType} currentUser={currentUser} />;
      
      case 'asset-map':
        if (currentUser.userType === 'officer' || currentUser.userType === 'agency') {
          return <AssetMap userType={currentUser.userType} />;
        }
        break;
      
      case 'analytics':
        if (currentUser.userType === 'officer' || currentUser.userType === 'agency') {
          return (
            <Suspense fallback={<div>Loading analytics...</div>}>
              <TransparencyDashboard />
            </Suspense>
          );
        }
        break;
      
      case 'profile':
        return <Profile currentUser={currentUser} onLogout={handleLogout} />;
      
      default:
        return <Dashboard userType={currentUser.userType} userData={currentUser} />;
    }
  };

  if (!currentUser) {
    return (
      <>
        <Login onLogin={handleLogin} />
        <Toaster />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <MobileNav
        currentUser={currentUser}
        currentView={currentView}
        onViewChange={setCurrentView}
        onLogout={handleLogout}
      />
      
      <main className="p-4">
        {renderCurrentView()}
      </main>
      
      <Toaster />
    </div>
  );
}