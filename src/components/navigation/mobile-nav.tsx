import { useState } from 'react';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';
import { Badge } from '../ui/badge';
import { 
  Menu, 
  Home, 
  Upload, 
  FileText, 
  ClipboardCheck, 
  LogOut, 
  User,
  Building,
  Shield,
  Wifi,
  WifiOff,
  BarChart2,
  UploadCloud,
  Award
} from 'lucide-react';

interface MobileNavProps {
  currentUser: {
    name: string;
    userType: 'beneficiary' | 'agency' | 'officer';
    mobileNumber: string;
  };
  currentView: string;
  onViewChange: (view: string) => void;
  onLogout: () => void;
}

export function MobileNav({ currentUser, currentView, onViewChange, onLogout }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Simulate offline/online status changes
  const toggleOnlineStatus = () => {
    setIsOnline(!isOnline);
  };

  const getUserIcon = () => {
    switch(currentUser.userType) {
      case 'beneficiary': return <User className="h-5 w-5" />;
      case 'agency': return <Building className="h-5 w-5" />;
      case 'officer': return <Shield className="h-5 w-5" />;
    }
  };

  const getNavItems = () => {
    switch(currentUser.userType) {
      case 'beneficiary':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: Home },
          { id: 'loan-status', label: 'Loan Status', icon: BarChart2 },
          { id: 'upload', label: 'Upload Evidence', icon: UploadCloud },
          { id: 'impact-stories', label: 'Impact Stories', icon: Award },
        ];
      case 'agency':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: Home },
          { id: 'data-entry', label: 'Data Entry', icon: FileText },
          { id: 'analytics', label: 'Analytics', icon: BarChart2 },
          { id: 'asset-map', label: 'Asset Map', icon: Shield },
        ];
      case 'officer':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: Home },
          { id: 'review', label: 'Review Submissions', icon: ClipboardCheck },
          { id: 'analytics', label: 'Analytics', icon: BarChart2 },
          { id: 'asset-map', label: 'Asset Map', icon: Shield },
          { id: 'impact-stories', label: 'Impact Stories', icon: Award },
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  return (
    <div className="flex items-center justify-between p-4 bg-white border-b border-gray-200">
      <div className="flex items-center gap-3">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm">
              <Menu className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80">
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2">
                {getUserIcon()}
                NIDHI SETU
              </SheetTitle>
              <SheetDescription>
                Loan Utilization Tracker
              </SheetDescription>
            </SheetHeader>
            
            <div className="mt-8 space-y-6">
              {/* Redesigned User Profile Area */}
              <div className="px-1">
                <Button
                  variant="ghost"
                  className="w-full p-4 h-auto justify-start hover:bg-gray-50"
                  onClick={() => {
                    onViewChange('profile');
                    setIsOpen(false);
                  }}
                >
                  <div className="flex items-center gap-4 w-full">
                    {/* Circular Avatar with Initials */}
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">
                        <span className="text-white font-bold">
                          {currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                        </span>
                      </div>
                    </div>
                    
                    {/* User Info - Name and Number Stacked */}
                    <div className="flex-1 min-w-0 text-left">
                      <p className="font-bold text-base text-gray-900 truncate">
                        {currentUser.name}
                      </p>
                      <p className="text-sm text-gray-600 mt-0.5">
                        {currentUser.mobileNumber}
                      </p>
                      <Badge variant="secondary" className="text-xs mt-1">
                        {currentUser.userType === 'beneficiary' ? 'Beneficiary' : 
                         currentUser.userType === 'agency' ? 'Agency Staff' : 'Review Officer'}
                      </Badge>
                    </div>
                  </div>
                </Button>
              </div>

              {/* Navigation Menu Items */}
              <div className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentView === item.id;
                  
                  return (
                    <Button
                      key={item.id}
                      variant={isActive ? "default" : "ghost"}
                      className="w-full justify-start h-11"
                      onClick={() => {
                        onViewChange(item.id);
                        setIsOpen(false);
                      }}
                    >
                      <Icon className="h-5 w-5 mr-3" />
                      <span className="text-sm">{item.label}</span>
                    </Button>
                  );
                })}
              </div>

              {/* Logout Button */}
              <div className="pt-4 border-t border-gray-200">
                <Button
                  variant="ghost"
                  className="w-full justify-start h-11 text-red-600 hover:text-red-700 hover:bg-red-50"
                  onClick={onLogout}
                >
                  <LogOut className="h-5 w-5 mr-3 text-red-600" />
                  <span className="text-sm">Logout</span>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
        
        <div>
          <h1 className="text-lg font-medium">
            {currentView === 'profile' ? 'Profile' : navItems.find(item => item.id === currentView)?.label || 'Dashboard'}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleOnlineStatus}
          className={`${isOnline ? 'text-green-600' : 'text-red-600'}`}
        >
          {isOnline ? <Wifi className="h-4 w-4" /> : <WifiOff className="h-4 w-4" />}
        </Button>
        
        <Badge variant={isOnline ? "default" : "destructive"} className="text-xs">
          {isOnline ? 'Online' : 'Offline'}
        </Badge>
      </div>
    </div>
  );
}