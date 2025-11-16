import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Textarea } from '../ui/textarea';
import { Plus, Search, Edit, Trash2, FileText } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { toast } from 'sonner@2.0.3';

interface Beneficiary {
  id: string;
  name: string;
  mobileNumber: string;
  loanAmount: number;
  loanPurpose: string;
  disbursedDate: string;
  status: 'active' | 'completed' | 'defaulted';
  bankName: string;
  accountNumber: string;
}

export function DataEntry() {
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([
    {
      id: 'LN001',
      name: 'Rajesh Kumar',
      mobileNumber: '+91 98765 43210',
      loanAmount: 50000,
      loanPurpose: 'Agriculture Equipment',
      disbursedDate: '2024-01-15',
      status: 'active',
      bankName: 'State Bank of India',
      accountNumber: '****7890'
    },
    {
      id: 'LN002', 
      name: 'Priya Sharma',
      mobileNumber: '+91 87654 32109',
      loanAmount: 75000,
      loanPurpose: 'Dairy Equipment',
      disbursedDate: '2024-02-01',
      status: 'active',
      bankName: 'Punjab National Bank',
      accountNumber: '****5432'
    }
  ]);

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingBeneficiary, setEditingBeneficiary] = useState<Beneficiary | null>(null);
  const [newBeneficiary, setNewBeneficiary] = useState({
    name: '',
    mobileNumber: '',
    loanAmount: '',
    loanPurpose: '',
    disbursedDate: '',
    bankName: '',
    accountNumber: ''
  });

  const handleAddBeneficiary = () => {
    const beneficiary: Beneficiary = {
      id: `LN${String(beneficiaries.length + 1).padStart(3, '0')}`,
      name: newBeneficiary.name,
      mobileNumber: newBeneficiary.mobileNumber,
      loanAmount: parseFloat(newBeneficiary.loanAmount),
      loanPurpose: newBeneficiary.loanPurpose,
      disbursedDate: newBeneficiary.disbursedDate,
      status: 'active',
      bankName: newBeneficiary.bankName,
      accountNumber: newBeneficiary.accountNumber
    };

    setBeneficiaries(prev => [...prev, beneficiary]);
    setNewBeneficiary({
      name: '',
      mobileNumber: '',
      loanAmount: '',
      loanPurpose: '',
      disbursedDate: '',
      bankName: '',
      accountNumber: ''
    });
    setIsAddDialogOpen(false);
    toast.success('Beneficiary added successfully');
  };

  const handleDeleteBeneficiary = (id: string) => {
    setBeneficiaries(prev => prev.filter(b => b.id !== id));
    toast.success('Beneficiary removed');
  };

  const filteredBeneficiaries = beneficiaries.filter(b =>
    b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.mobileNumber.includes(searchTerm) ||
    b.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'active': return <Badge className="bg-blue-600">Active</Badge>;
      case 'completed': return <Badge className="bg-green-600">Completed</Badge>;
      case 'defaulted': return <Badge variant="destructive">Defaulted</Badge>;
      default: return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Beneficiary Data Management
          </CardTitle>
          <CardDescription>
            Add and manage loan beneficiary information
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, mobile, or loan ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Beneficiary
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Add New Beneficiary</DialogTitle>
                  <DialogDescription>
                    Enter the details of the loan beneficiary
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={newBeneficiary.name}
                      onChange={(e) => setNewBeneficiary(prev => ({...prev, name: e.target.value}))}
                      placeholder="Enter full name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mobile">Mobile Number</Label>
                    <Input
                      id="mobile"
                      value={newBeneficiary.mobileNumber}
                      onChange={(e) => setNewBeneficiary(prev => ({...prev, mobileNumber: e.target.value}))}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="amount">Loan Amount (₹)</Label>
                    <Input
                      id="amount"
                      type="number"
                      value={newBeneficiary.loanAmount}
                      onChange={(e) => setNewBeneficiary(prev => ({...prev, loanAmount: e.target.value}))}
                      placeholder="50000"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="purpose">Loan Purpose</Label>
                    <Select onValueChange={(value) => setNewBeneficiary(prev => ({...prev, loanPurpose: value}))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select purpose" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Agriculture Equipment">Agriculture Equipment</SelectItem>
                        <SelectItem value="Dairy Equipment">Dairy Equipment</SelectItem>
                        <SelectItem value="Small Business">Small Business</SelectItem>
                        <SelectItem value="Vehicle Purchase">Vehicle Purchase</SelectItem>
                        <SelectItem value="Home Improvement">Home Improvement</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="date">Disbursed Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={newBeneficiary.disbursedDate}
                      onChange={(e) => setNewBeneficiary(prev => ({...prev, disbursedDate: e.target.value}))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bank">Bank Name</Label>
                    <Input
                      id="bank"
                      value={newBeneficiary.bankName}
                      onChange={(e) => setNewBeneficiary(prev => ({...prev, bankName: e.target.value}))}
                      placeholder="State Bank of India"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="account">Account Number</Label>
                    <Input
                      id="account"
                      value={newBeneficiary.accountNumber}
                      onChange={(e) => setNewBeneficiary(prev => ({...prev, accountNumber: e.target.value}))}
                      placeholder="Account number"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleAddBeneficiary} className="flex-1">
                      Add Beneficiary
                    </Button>
                    <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Loan ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Mobile</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Purpose</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBeneficiaries.map((beneficiary) => (
                  <TableRow key={beneficiary.id}>
                    <TableCell>{beneficiary.id}</TableCell>
                    <TableCell>{beneficiary.name}</TableCell>
                    <TableCell>{beneficiary.mobileNumber}</TableCell>
                    <TableCell>₹{beneficiary.loanAmount.toLocaleString()}</TableCell>
                    <TableCell>{beneficiary.loanPurpose}</TableCell>
                    <TableCell>{getStatusBadge(beneficiary.status)}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setEditingBeneficiary(beneficiary)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteBeneficiary(beneficiary.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}