import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { MapPin, Satellite, Users, AlertTriangle, CheckCircle, Navigation } from 'lucide-react';

interface AssetLocation {
  id: string;
  beneficiaryName: string;
  loanId: string;
  lat: number;
  lng: number;
  address: string;
  assetType: string;
  verificationStatus: 'pending' | 'verified' | 'rejected';
  uploadDate: string;
  amount: number;
}

interface AssetMapProps {
  userType: 'officer' | 'agency';
}

export function AssetMap({ userType }: AssetMapProps) {
  const [selectedLocation, setSelectedLocation] = useState<AssetLocation | null>(null);
  const [mapView, setMapView] = useState<'standard' | 'satellite'>('standard');
  const [isOfflineMode, setIsOfflineMode] = useState(false);

  // Mock asset locations data
  const assetLocations: AssetLocation[] = [
    {
      id: 'AST001',
      beneficiaryName: 'Rajesh Kumar',
      loanId: 'LN001',
      lat: 28.6139,
      lng: 77.2090,
      address: 'Village Rampur, District Meerut, UP',
      assetType: 'Agriculture Equipment',
      verificationStatus: 'verified',
      uploadDate: '2024-10-01',
      amount: 50000
    },
    {
      id: 'AST002',
      beneficiaryName: 'Priya Sharma',
      loanId: 'LN002',
      lat: 28.7041,
      lng: 77.1025,
      address: 'Village Kaithal, District Rohtak, HR',
      assetType: 'Dairy Equipment',
      verificationStatus: 'pending',
      uploadDate: '2024-10-02',
      amount: 75000
    },
    {
      id: 'AST003',
      beneficiaryName: 'Amit Singh',
      loanId: 'LN003',
      lat: 28.5355,
      lng: 77.3910,
      address: 'Village Noida, District Gautam Budh Nagar, UP',
      assetType: 'Small Business Equipment',
      verificationStatus: 'rejected',
      uploadDate: '2024-09-28',
      amount: 40000
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'bg-green-600';
      case 'pending': return 'bg-yellow-600';
      case 'rejected': return 'bg-red-600';
      default: return 'bg-gray-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified': return <CheckCircle className="h-3 w-3" />;
      case 'pending': return <AlertTriangle className="h-3 w-3" />;
      case 'rejected': return <AlertTriangle className="h-3 w-3" />;
    }
  };

  // Calculate statistics
  const totalAssets = assetLocations.length;
  const verifiedAssets = assetLocations.filter(a => a.verificationStatus === 'verified').length;
  const pendingAssets = assetLocations.filter(a => a.verificationStatus === 'pending').length;
  const totalValue = assetLocations.reduce((sum, asset) => sum + asset.amount, 0);

  return (
    <div className="space-y-6">
      {/* Map Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-lg font-bold">{totalAssets}</p>
                <p className="text-xs text-muted-foreground">Total Assets</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <div>
                <p className="text-lg font-bold">{verifiedAssets}</p>
                <p className="text-xs text-muted-foreground">Verified</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
              <div>
                <p className="text-lg font-bold">{pendingAssets}</p>
                <p className="text-xs text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-purple-600" />
              <div>
                <p className="text-lg font-bold">₹{(totalValue / 100000).toFixed(1)}L</p>
                <p className="text-xs text-muted-foreground">Total Value</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Map Interface */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Satellite className="h-5 w-5" />
            Asset Location Intelligence
          </CardTitle>
          <CardDescription>
            Geographic visualization of loan asset utilization
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Map Controls */}
          <div className="flex justify-between items-center">
            <div className="flex gap-2">
              <Button
                variant={mapView === 'standard' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setMapView('standard')}
              >
                Standard
              </Button>
              <Button
                variant={mapView === 'satellite' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setMapView('satellite')}
              >
                Satellite
              </Button>
            </div>
            
            <div className="flex items-center gap-2">
              <Badge variant={isOfflineMode ? 'destructive' : 'default'}>
                {isOfflineMode ? 'Offline Mode' : 'Online'}
              </Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsOfflineMode(!isOfflineMode)}
              >
                <Navigation className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Mock Map Display */}
          <div className="relative h-96 bg-gray-100 rounded-lg overflow-hidden">
            {isOfflineMode && (
              <div className="absolute top-2 left-2 bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">
                Using cached map tiles
              </div>
            )}
            
            {/* Simulated map background */}
            <div className={`w-full h-full ${mapView === 'satellite' ? 'bg-green-900' : 'bg-gray-200'} relative`}>
              {/* Asset markers */}
              {assetLocations.map((asset, index) => (
                <div
                  key={asset.id}
                  className={`absolute w-6 h-6 rounded-full border-2 border-white shadow-lg cursor-pointer transform -translate-x-1/2 -translate-y-1/2 ${getStatusColor(asset.verificationStatus)}`}
                  style={{
                    left: `${20 + index * 15}%`,
                    top: `${30 + index * 10}%`
                  }}
                  onClick={() => setSelectedLocation(asset)}
                >
                  <div className="w-full h-full rounded-full flex items-center justify-center">
                    {getStatusIcon(asset.verificationStatus)}
                  </div>
                </div>
              ))}
              
              {/* Radius circles for location validation */}
              <div className="absolute border-2 border-blue-300 border-dashed rounded-full opacity-50"
                   style={{
                     width: '120px',
                     height: '120px',
                     left: '15%',
                     top: '25%',
                     transform: 'translate(-50%, -50%)'
                   }}>
              </div>
              
              <div className="absolute bottom-4 left-4 bg-white p-2 rounded shadow text-xs">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                  <span>Verified ({verifiedAssets})</span>
                </div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-3 h-3 bg-yellow-600 rounded-full"></div>
                  <span>Pending ({pendingAssets})</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                  <span>Issues ({assetLocations.filter(a => a.verificationStatus === 'rejected').length})</span>
                </div>
              </div>
            </div>
          </div>

          {/* Selected Location Details */}
          {selectedLocation && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Asset Details</span>
                  <Badge className={getStatusColor(selectedLocation.verificationStatus)}>
                    {selectedLocation.verificationStatus}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Beneficiary</p>
                    <p>{selectedLocation.beneficiaryName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Loan ID</p>
                    <p>{selectedLocation.loanId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Asset Type</p>
                    <p>{selectedLocation.assetType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Amount</p>
                    <p>₹{selectedLocation.amount.toLocaleString()}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="text-sm">{selectedLocation.address}</p>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button size="sm" variant="outline">
                    View Details
                  </Button>
                  <Button size="sm" variant="outline">
                    Get Directions
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  );
}