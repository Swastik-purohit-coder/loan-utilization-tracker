import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  Clock, 
  CheckCircle,
  AlertTriangle,
  Target,
  Activity,
  BarChart3
} from 'lucide-react';

export function TransparencyDashboard() {
  // Mock analytics data
  const verificationStats = {
    totalLoans: 1247,
    verified: 892,
    pending: 234,
    rejected: 121,
    totalValue: 62350000,
    averageTime: 3.2,
    fraudPrevented: 15,
    complianceRate: 89.2
  };

  const monthlyData = [
    { month: 'Jan', loans: 120, verified: 95, amount: 6200000 },
    { month: 'Feb', loans: 135, verified: 108, amount: 7100000 },
    { month: 'Mar', loans: 142, verified: 118, amount: 7800000 },
    { month: 'Apr', loans: 158, verified: 135, amount: 8500000 },
    { month: 'May', loans: 163, verified: 142, amount: 8900000 },
    { month: 'Jun', loans: 175, verified: 156, amount: 9200000 },
  ];

  const regionData = [
    { region: 'North', loans: 312, verified: 278, amount: 15600000 },
    { region: 'South', loans: 285, verified: 251, amount: 14200000 },
    { region: 'East', loans: 298, verified: 265, amount: 15800000 },
    { region: 'West', loans: 352, verified: 298, amount: 16750000 },
  ];

  const assetTypeData = [
    { name: 'Agriculture', value: 45, color: '#10B981' },
    { name: 'Dairy', value: 25, color: '#3B82F6' },
    { name: 'Small Business', value: 20, color: '#F59E0B' },
    { name: 'Vehicle', value: 10, color: '#EF4444' },
  ];

  const fraudTrends = [
    { month: 'Jan', detected: 2, prevented: 450000 },
    { month: 'Feb', detected: 1, prevented: 250000 },
    { month: 'Mar', detected: 3, prevented: 780000 },
    { month: 'Apr', detected: 2, prevented: 520000 },
    { month: 'May', detected: 4, prevented: 920000 },
    { month: 'Jun', detected: 3, prevented: 680000 },
  ];

  const getVerificationRate = () => ((verificationStats.verified / verificationStats.totalLoans) * 100).toFixed(1);
  const getPendingRate = () => ((verificationStats.pending / verificationStats.totalLoans) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-green-600" />
              <div>
                <p className="text-lg font-bold">{getVerificationRate()}%</p>
                <p className="text-xs text-muted-foreground">Verified</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-blue-600" />
              <div>
                <p className="text-lg font-bold">{verificationStats.averageTime}d</p>
                <p className="text-xs text-muted-foreground">Avg Time</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-purple-600" />
              <div>
                <p className="text-lg font-bold">₹{(verificationStats.totalValue / 10000000).toFixed(1)}Cr</p>
                <p className="text-xs text-muted-foreground">Total Value</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <div>
                <p className="text-lg font-bold">{verificationStats.fraudPrevented}</p>
                <p className="text-xs text-muted-foreground">Fraud Prevented</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="regions">Regions</TabsTrigger>
          <TabsTrigger value="fraud">Fraud Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Verification Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Verification Progress</CardTitle>
                <CardDescription>Current loan verification status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Verified ({verificationStats.verified})</span>
                    <span>{getVerificationRate()}%</span>
                  </div>
                  <Progress value={parseFloat(getVerificationRate())} className="bg-green-200" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Pending ({verificationStats.pending})</span>
                    <span>{getPendingRate()}%</span>
                  </div>
                  <Progress value={parseFloat(getPendingRate())} className="bg-yellow-200" />
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                  <div className="text-center">
                    <p className="text-xl font-bold text-green-600">{verificationStats.verified}</p>
                    <p className="text-xs text-muted-foreground">Verified</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-bold text-yellow-600">{verificationStats.pending}</p>
                    <p className="text-xs text-muted-foreground">Pending</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-bold text-red-600">{verificationStats.rejected}</p>
                    <p className="text-xs text-muted-foreground">Rejected</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Asset Type Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Asset Distribution</CardTitle>
                <CardDescription>Loans by asset category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={assetTypeData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="value"
                        label={({ name, value }) => `${name} ${value}%`}
                      >
                        {assetTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Compliance Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Compliance Dashboard</CardTitle>
              <CardDescription>Key compliance and impact metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                  </div>
                  <p className="text-2xl font-bold text-green-600">{verificationStats.complianceRate}%</p>
                  <p className="text-sm text-muted-foreground">Compliance Rate</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Activity className="h-5 w-5 text-blue-600" />
                  </div>
                  <p className="text-2xl font-bold text-blue-600">{verificationStats.averageTime}</p>
                  <p className="text-sm text-muted-foreground">Days Avg Review</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Users className="h-5 w-5 text-purple-600" />
                  </div>
                  <p className="text-2xl font-bold text-purple-600">{verificationStats.totalLoans}</p>
                  <p className="text-sm text-muted-foreground">Total Beneficiaries</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  </div>
                  <p className="text-2xl font-bold text-green-600">₹{(verificationStats.fraudPrevented * 50000 / 1000000).toFixed(1)}M</p>
                  <p className="text-sm text-muted-foreground">Fraud Prevented</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Verification Trends</CardTitle>
              <CardDescription>Loan verification progress over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Area type="monotone" dataKey="loans" stackId="1" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="verified" stackId="2" stroke="#10B981" fill="#10B981" fillOpacity={0.8} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="regions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Regional Performance</CardTitle>
              <CardDescription>Verification rates by geographic region</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={regionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="region" />
                    <YAxis />
                    <Bar dataKey="loans" fill="#3B82F6" />
                    <Bar dataKey="verified" fill="#10B981" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="fraud" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Fraud Prevention Impact</CardTitle>
              <CardDescription>AI-powered fraud detection results</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={fraudTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Line type="monotone" dataKey="detected" stroke="#EF4444" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <p className="text-2xl font-bold text-red-600">{verificationStats.fraudPrevented}</p>
                  <p className="text-sm text-muted-foreground">Total Fraud Cases Detected</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-2xl font-bold text-green-600">₹{(fraudTrends.reduce((sum, item) => sum + item.prevented, 0) / 1000000).toFixed(1)}M</p>
                  <p className="text-sm text-muted-foreground">Value Protected</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}