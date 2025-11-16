import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Separator } from '../ui/separator';
import { motion } from 'motion/react';
import { 
  Globe, 
  HelpCircle, 
  Phone, 
  CreditCard, 
  User, 
  MapPin, 
  FileText, 
  Camera, 
  Shield, 
  Bell, 
  Key, 
  BookOpen, 
  MessageCircle, 
  LogOut,
  Edit,
  ArrowRight,
  Eye,
  Upload,
  Settings,
  ChevronRight
} from 'lucide-react';
import { toast } from 'sonner';

interface ProfileProps {
  currentUser: {
    name: string;
    userType: 'beneficiary' | 'agency' | 'officer';
    mobileNumber: string;
    id: string;
  };
  onLogout: () => void;
}

export function Profile({ currentUser, onLogout }: ProfileProps) {
  const [isEditing, setIsEditing] = useState<string | null>(null);

  // Mock user data - in real app this would come from API
  const userProfile = {
    avatar: null, // No image for now
    beneficiaryId: 'BEN001234',
    loanId: 'LN001',
    aadhaar: '****-****-1234',
    address: 'Village Rampur, Dist. Bhagalpur, Bihar',
    loanAmount: 50000,
    disbursementDate: '2024-01-15',
    loanStatus: 'In Verification',
    documentsUploaded: 3,
    kycStatus: 'Verified'
  };

  const handleEdit = (field: string) => {
    setIsEditing(field);
    toast.success(`Edit ${field} - Feature coming soon!`);
  };

  const handleLanguageChange = () => {
    toast.success('Language options - Feature coming soon!');
  };

  const handleHelp = () => {
    toast.success('Help & Support opened');
  };

  const handleSupport = () => {
    toast.success('Connecting to support...');
  };

  const handleFeedback = () => {
    toast.success('Feedback form opened');
  };

  const handleLogout = () => {
    toast.success('Logging out...');
    setTimeout(() => {
      onLogout();
    }, 1000);
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'approved': return 'bg-green-100 text-green-800 border-green-200';
      case 'in verification': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusEmoji = (status: string) => {
    switch (status.toLowerCase()) {
      case 'approved': return '✅';
      case 'in verification': return '🟡';
      case 'rejected': return '❌';
      default: return '⚪';
    }
  };

  return (
    <div className="space-y-5 pb-20">
      {/* Header Section */}
      <div className="relative">
        {/* Background */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 text-white">
          {/* Quick Access Icons */}
          <div className="flex justify-end gap-2 mb-4">
            <motion.div whileTap={{ scale: 0.95 }}>
              <Button 
                size="sm" 
                variant="outline" 
                className="h-10 w-10 p-0 bg-white/20 border-white/30 hover:bg-white/30"
                onClick={handleLanguageChange}
              >
                <Globe className="h-5 w-5 text-white" />
              </Button>
            </motion.div>
            <motion.div whileTap={{ scale: 0.95 }}>
              <Button 
                size="sm" 
                variant="outline" 
                className="h-10 w-10 p-0 bg-white/20 border-white/30 hover:bg-white/30"
                onClick={handleHelp}
              >
                <HelpCircle className="h-5 w-5 text-white" />
              </Button>
            </motion.div>
          </div>

          {/* Profile Info */}
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="relative">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center border-4 border-white/30">
                <span className="text-2xl text-white">{getInitials(currentUser.name)}</span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-xs">✓</span>
              </div>
            </div>

            {/* User Info */}
            <div className="flex-1">
              <h1 className="text-2xl mb-1">👋 Hello, {currentUser.name}!</h1>
              <div className="space-y-1">
                <p className="text-white/90 flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>{currentUser.mobileNumber}</span>
                </p>
                <p className="text-white/90 flex items-center gap-2">
                  <CreditCard className="h-4 w-4" />
                  <span>ID: {userProfile.beneficiaryId}</span>
                </p>
                <p className="text-white/90 flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  <span>Loan: {userProfile.loanId}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Details Card */}
      <Card className="rounded-2xl border-2">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <div className="text-2xl">👤</div>
            <span>Personal Details</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Phone Number */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="text-2xl">📱</div>
              <div>
                <p className="font-semibold">Phone Number</p>
                <p className="text-gray-600">{currentUser.mobileNumber}</p>
              </div>
            </div>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => handleEdit('phone')}
            >
              <Edit className="h-4 w-4" />
            </Button>
          </div>

          {/* Beneficiary ID */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="text-2xl">🆔</div>
              <div>
                <p className="font-semibold">Beneficiary ID</p>
                <p className="text-gray-600">{userProfile.beneficiaryId}</p>
              </div>
            </div>
            <Badge variant="outline" className="bg-blue-50 text-blue-700">
              Verified
            </Badge>
          </div>

          {/* Aadhaar */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="text-2xl">🪪</div>
              <div>
                <p className="font-semibold">Aadhaar</p>
                <p className="text-gray-600">{userProfile.aadhaar}</p>
              </div>
            </div>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => handleEdit('aadhaar')}
            >
              <Eye className="h-4 w-4" />
            </Button>
          </div>

          {/* Address */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="text-2xl">🏡</div>
              <div>
                <p className="font-semibold">Address</p>
                <p className="text-gray-600 text-sm">{userProfile.address}</p>
              </div>
            </div>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => handleEdit('address')}
            >
              <Edit className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Loan Summary Card */}
      <Card className="rounded-2xl border-2">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <div className="text-2xl">💰</div>
            <span>Loan Summary</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-4 border-2 border-green-200">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-green-700">Loan Amount</p>
                <p className="text-xl font-semibold text-green-900">₹{userProfile.loanAmount.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-green-700">Disbursed</p>
                <p className="text-lg font-semibold text-green-900">{userProfile.disbursementDate}</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="text-xl">
                  {getStatusEmoji(userProfile.loanStatus)}
                </div>
                <div>
                  <p className="text-sm text-green-700">Status</p>
                  <Badge className={`${getStatusColor(userProfile.loanStatus)} border`}>
                    {userProfile.loanStatus}
                  </Badge>
                </div>
              </div>
              
              <Button variant="outline" size="sm">
                View Details
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Documents & KYC Section */}
      <Card className="rounded-2xl border-2">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <div className="text-2xl">📄</div>
            <span>Documents & KYC</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            {/* Uploaded Documents */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="outline"
                className="w-full h-16 justify-between border-2 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">📄</div>
                  <div className="text-left">
                    <p className="font-semibold">Uploaded Documents</p>
                    <p className="text-sm text-gray-600">{userProfile.documentsUploaded} files uploaded</p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5" />
              </Button>
            </motion.div>

            {/* Update KYC */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="outline"
                className="w-full h-16 justify-between border-2 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">📸</div>
                  <div className="text-left">
                    <p className="font-semibold">Update KYC</p>
                    <p className="text-sm text-gray-600">Status: {userProfile.kycStatus}</p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5" />
              </Button>
            </motion.div>

            {/* Manage Consent */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="outline"
                className="w-full h-16 justify-between border-2 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">🔐</div>
                  <div className="text-left">
                    <p className="font-semibold">Manage Consent</p>
                    <p className="text-sm text-gray-600">Review data sharing</p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5" />
              </Button>
            </motion.div>
          </div>
        </CardContent>
      </Card>

      {/* Settings & Preferences */}
      <Card className="rounded-2xl border-2">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <div className="text-2xl">⚙️</div>
            <span>Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {/* Language & Voice */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="outline"
                className="w-full h-14 justify-between border-2 rounded-xl"
                onClick={handleLanguageChange}
              >
                <div className="flex items-center gap-3">
                  <div className="text-xl">🌐</div>
                  <span>Language & Voice</span>
                </div>
                <ChevronRight className="h-5 w-5" />
              </Button>
            </motion.div>

            {/* Notifications */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="outline"
                className="w-full h-14 justify-between border-2 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="text-xl">🔔</div>
                  <span>Notifications</span>
                </div>
                <ChevronRight className="h-5 w-5" />
              </Button>
            </motion.div>

            {/* Security */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="outline"
                className="w-full h-14 justify-between border-2 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="text-xl">🔑</div>
                  <span>Change PIN / Security</span>
                </div>
                <ChevronRight className="h-5 w-5" />
              </Button>
            </motion.div>

            {/* Terms & Privacy */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant="outline"
                className="w-full h-14 justify-between border-2 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="text-xl">📜</div>
                  <span>Terms & Privacy</span>
                </div>
                <ChevronRight className="h-5 w-5" />
              </Button>
            </motion.div>
          </div>
        </CardContent>
      </Card>

      {/* Support & Feedback */}
      <Card className="rounded-2xl border-2">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2">
            <div className="text-2xl">🆘</div>
            <span>Support & Help</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {/* Contact Support */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                className="w-full h-20 bg-blue-600 hover:bg-blue-700 text-white flex-col rounded-xl"
                onClick={handleSupport}
              >
                <div className="text-3xl mb-1">☎️</div>
                <span>Support</span>
              </Button>
            </motion.div>

            {/* Submit Feedback */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="outline"
                className="w-full h-20 flex-col rounded-xl border-2"
                onClick={handleFeedback}
              >
                <div className="text-3xl mb-1">💬</div>
                <span>Feedback</span>
              </Button>
            </motion.div>
          </div>
        </CardContent>
      </Card>

      {/* Logout */}
      <Card className="rounded-2xl border-2 border-red-200">
        <CardContent className="p-4">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              variant="outline"
              className="w-full h-16 text-red-600 border-red-300 hover:bg-red-50 rounded-xl"
              onClick={handleLogout}
            >
              <div className="flex items-center gap-3">
                <div className="text-3xl">🔚</div>
                <div className="text-left">
                  <p className="font-semibold">Logout</p>
                  <p className="text-sm text-red-500">Sign out of your account</p>
                </div>
              </div>
            </Button>
          </motion.div>
        </CardContent>
      </Card>
    </div>
  );
}