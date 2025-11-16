import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Shield, Building } from 'lucide-react';
import nidhiSetuLogo from '../../assets/1654d2a5a7e9d946c65a8394c19bf3b64ecba770.png';

interface LoginProps {
  onLogin: (userType: 'beneficiary' | 'agency' | 'officer', userData: any) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [mobileNumber, setMobileNumber] = useState('');
  const [userType, setUserType] = useState<'beneficiary' | 'agency' | 'officer'>('beneficiary');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOtp = async () => {
    setIsLoading(true);
    // Simulate OTP sending
    setTimeout(() => {
      setShowOtp(true);
      setIsLoading(false);
    }, 1000);
  };

  const handleVerifyOtp = async () => {
    setIsLoading(true);
    // Simulate OTP verification
    setTimeout(() => {
      const userData = {
        mobileNumber,
        userType,
        name: userType === 'beneficiary' ? 'Rajesh Kumar' : 
              userType === 'agency' ? 'State Bank Officer' : 'Review Officer',
        id: Math.random().toString(36).substr(2, 9)
      };
      onLogin(userType, userData);
      setIsLoading(false);
    }, 1000);
  };

  const getUserTypeIcon = () => {
    switch(userType) {
      case 'beneficiary': return null;
      case 'agency': return <Building className="h-5 w-5" />;
      case 'officer': return <Shield className="h-5 w-5" />;
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background: 'radial-gradient(circle at center, #EAF2FF 0%, #DCE9FA 100%)'
      }}
    >
      <Card className="w-full max-w-md shadow-2xl rounded-2xl">
        <CardHeader className="text-center pt-8 pb-6">
          {/* Nidhi Setu Logo - Transparent */}
          <div className="flex justify-center mb-6">
            <img 
              src={nidhiSetuLogo} 
              alt="Nidhi Setu - Your Money, Under Your Watch" 
              className="h-32 w-auto"
            />
          </div>
          
          <CardTitle className="text-2xl">
            Loan Utilization Tracker
          </CardTitle>
          <CardDescription className="mt-2">
            Secure verification for loan asset tracking
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-5 pb-8">
          <div className="space-y-2">
            <Label htmlFor="userType">Login as</Label>
            <Select value={userType} onValueChange={(value: any) => setUserType(value)}>
              <SelectTrigger className="focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beneficiary">Beneficiary</SelectItem>
                <SelectItem value="agency">State Agency/Bank</SelectItem>
                <SelectItem value="officer">Review Officer</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="mobile">Mobile Number</Label>
            <Input
              id="mobile"
              type="tel"
              placeholder="+91 98765 43210"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              disabled={showOtp}
              className="focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
          </div>

          {!showOtp ? (
            <Button 
              onClick={handleSendOtp} 
              className="w-full h-11 bg-gradient-to-r from-blue-900 to-black hover:from-blue-800 hover:to-gray-900 transition-all hover:scale-105"
              disabled={!mobileNumber || isLoading}
            >
              {isLoading ? 'Sending...' : 'Send OTP'}
            </Button>
          ) : (
            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="otp">Enter OTP</Label>
                <Input
                  id="otp"
                  type="text"
                  placeholder="123456"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={6}
                  className="focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                />
              </div>
              <Button 
                onClick={handleVerifyOtp} 
                className="w-full h-11 bg-gradient-to-r from-blue-900 to-black hover:from-blue-800 hover:to-gray-900 transition-all hover:scale-105"
                disabled={!otp || isLoading}
              >
                {isLoading ? 'Verifying...' : 'Verify & Login'}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}