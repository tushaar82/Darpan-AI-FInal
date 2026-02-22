import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useAuthStore, useInstitutionStore } from '@/store';
import { demoApi } from '@/api/demoApi';
import { Award, Loader2, AlertCircle, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

const states = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

export function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const { setInstitution } = useInstitutionStore();
  
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [eligibilityChecked, setEligibilityChecked] = useState(false);
  const [eligibilityResult, setEligibilityResult] = useState<any>(null);

  const [formData, setFormData] = useState({
    // Step 1: College Information
    collegeName: '',
    aisheCode: '',
    type: '',
    parentUniversity: '',
    state: '',
    district: '',
    city: '',
    yearEstablished: '',
    currentCycle: '',
    
    // Step 2: Legal Status
    ugc2f: false,
    ugc12b: false,
    aicteApproval: false,
    
    // Step 3: Contact Information
    principalName: '',
    principalEmail: '',
    principalPhone: '',
    iqacCoordinatorName: '',
    iqacCoordinatorEmail: '',
    
    // Step 4: Account
    password: '',
    confirmPassword: '',
    agreeTerms: false
  });

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const checkEligibility = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      // Simulate eligibility check
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const result = {
        aishe_code_confirmed: !!formData.aisheCode,
        ugc_2f_recognized: formData.ugc2f,
        ugc_12b_recognized: formData.ugc12b,
        two_batches_graduated: parseInt(formData.yearEstablished) <= 2019,
        aicte_approval_valid: formData.aicteApproval,
        aqar_uploaded: false,
        total_prerequisites: 6,
        met_prerequisites: 4,
        gaps: ['AQAR 2022-23 not uploaded', 'AICTE approval letter needs renewal']
      };
      
      setEligibilityResult(result);
      setEligibilityChecked(true);
    } catch (err: any) {
      setError(err.message || 'Failed to check eligibility');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setError('');

    try {
      if (formData.password !== formData.confirmPassword) {
        throw new Error('Passwords do not match');
      }

      const { institution, user } = await demoApi.register();

      login(user);
      setInstitution(institution);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  const renderStep1 = () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="collegeName">College Name *</Label>
        <Input
          id="collegeName"
          placeholder="Full legal name of the college"
          value={formData.collegeName}
          onChange={(e) => updateFormData('collegeName', e.target.value)}
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="aisheCode">AISHE Code *</Label>
          <Input
            id="aisheCode"
            placeholder="C-XXXXX"
            value={formData.aisheCode}
            onChange={(e) => updateFormData('aisheCode', e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="type">College Type *</Label>
          <Select value={formData.type} onValueChange={(v) => updateFormData('type', v)}>
            <SelectTrigger>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="affiliated">Affiliated</SelectItem>
              <SelectItem value="autonomous">Autonomous</SelectItem>
              <SelectItem value="constituent">Constituent</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="parentUniversity">Parent University *</Label>
        <Input
          id="parentUniversity"
          placeholder="e.g., Mumbai University"
          value={formData.parentUniversity}
          onChange={(e) => updateFormData('parentUniversity', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="state">State *</Label>
          <Select value={formData.state} onValueChange={(v) => updateFormData('state', v)}>
            <SelectTrigger>
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              {states.map(s => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="district">District *</Label>
          <Input
            id="district"
            value={formData.district}
            onChange={(e) => updateFormData('district', e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="city">City *</Label>
          <Input
            id="city"
            value={formData.city}
            onChange={(e) => updateFormData('city', e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="yearEstablished">Year Established *</Label>
          <Input
            id="yearEstablished"
            type="number"
            placeholder="e.g., 1995"
            value={formData.yearEstablished}
            onChange={(e) => updateFormData('yearEstablished', e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="currentCycle">Current Accreditation Cycle *</Label>
          <Select value={formData.currentCycle} onValueChange={(v) => updateFormData('currentCycle', v)}>
            <SelectTrigger>
              <SelectValue placeholder="Select cycle" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">Cycle 1</SelectItem>
              <SelectItem value="2">Cycle 2</SelectItem>
              <SelectItem value="3">Cycle 3</SelectItem>
              <SelectItem value="4">Cycle 4</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="font-medium">Statutory Requirements</h3>
        
        <div className="flex items-start space-x-3 p-4 border rounded-lg">
          <Checkbox
            id="ugc2f"
            checked={formData.ugc2f}
            onCheckedChange={(c) => updateFormData('ugc2f', c)}
          />
          <div className="space-y-1">
            <Label htmlFor="ugc2f" className="font-medium">UGC 2(f) Recognition</Label>
            <p className="text-sm text-muted-foreground">
              College has UGC 2(f) recognition certificate
            </p>
          </div>
        </div>

        <div className="flex items-start space-x-3 p-4 border rounded-lg">
          <Checkbox
            id="ugc12b"
            checked={formData.ugc12b}
            onCheckedChange={(c) => updateFormData('ugc12b', c)}
          />
          <div className="space-y-1">
            <Label htmlFor="ugc12b" className="font-medium">UGC 12(B) Status</Label>
            <p className="text-sm text-muted-foreground">
              College has UGC 12(B) status for grant eligibility
            </p>
          </div>
        </div>

        <div className="flex items-start space-x-3 p-4 border rounded-lg">
          <Checkbox
            id="aicteApproval"
            checked={formData.aicteApproval}
            onCheckedChange={(c) => updateFormData('aicteApproval', c)}
          />
          <div className="space-y-1">
            <Label htmlFor="aicteApproval" className="font-medium">AICTE Approval (if applicable)</Label>
            <p className="text-sm text-muted-foreground">
              Valid AICTE approval for technical/professional courses
            </p>
          </div>
        </div>
      </div>

      {!eligibilityChecked ? (
        <Button 
          onClick={checkEligibility} 
          className="w-full"
          disabled={isLoading || !formData.ugc2f || !formData.ugc12b}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Checking Eligibility...
            </>
          ) : (
            'Check NAAC Eligibility'
          )}
        </Button>
      ) : (
        <div className="space-y-4">
          <div className={cn(
            "p-4 rounded-lg border",
            eligibilityResult?.met_prerequisites >= 4 
              ? "bg-green-50 border-green-200" 
              : "bg-amber-50 border-amber-200"
          )}>
            <div className="flex items-center gap-2 mb-2">
              {eligibilityResult?.met_prerequisites >= 4 ? (
                <CheckCircle2 className="h-5 w-5 text-green-500" />
              ) : (
                <AlertCircle className="h-5 w-5 text-amber-500" />
              )}
              <span className={cn(
                "font-medium",
                eligibilityResult?.met_prerequisites >= 4 ? "text-green-700" : "text-amber-700"
              )}>
                {eligibilityResult?.met_prerequisites >= 4 
                  ? 'Eligible for NAAC Accreditation' 
                  : 'Action Required'}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              Prerequisites met: {eligibilityResult?.met_prerequisites} / {eligibilityResult?.total_prerequisites}
            </p>
            {eligibilityResult?.gaps.length > 0 && (
              <div className="space-y-1">
                <p className="text-sm font-medium">Items to address:</p>
                <ul className="text-sm text-muted-foreground list-disc list-inside">
                  {eligibilityResult.gaps.map((gap: string, i: number) => (
                    <li key={i}>{gap}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-4">
      <div className="space-y-4">
        <h3 className="font-medium">Principal Details</h3>
        <div className="space-y-2">
          <Label htmlFor="principalName">Principal Name *</Label>
          <Input
            id="principalName"
            placeholder="Full name"
            value={formData.principalName}
            onChange={(e) => updateFormData('principalName', e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="principalEmail">Email *</Label>
            <Input
              id="principalEmail"
              type="email"
              placeholder="principal@college.edu.in"
              value={formData.principalEmail}
              onChange={(e) => updateFormData('principalEmail', e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="principalPhone">Phone *</Label>
            <Input
              id="principalPhone"
              placeholder="+91-XXXXXXXXXX"
              value={formData.principalPhone}
              onChange={(e) => updateFormData('principalPhone', e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="space-y-4 pt-4 border-t">
        <h3 className="font-medium">IQAC Coordinator Details</h3>
        <div className="space-y-2">
          <Label htmlFor="iqacCoordinatorName">Coordinator Name *</Label>
          <Input
            id="iqacCoordinatorName"
            placeholder="Full name"
            value={formData.iqacCoordinatorName}
            onChange={(e) => updateFormData('iqacCoordinatorName', e.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="iqacCoordinatorEmail">Email *</Label>
          <Input
            id="iqacCoordinatorEmail"
            type="email"
            placeholder="iqac@college.edu.in"
            value={formData.iqacCoordinatorEmail}
            onChange={(e) => updateFormData('iqacCoordinatorEmail', e.target.value)}
          />
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="password">Password *</Label>
        <Input
          id="password"
          type="password"
          placeholder="Create a strong password"
          value={formData.password}
          onChange={(e) => updateFormData('password', e.target.value)}
        />
        <p className="text-xs text-muted-foreground">
          Must be at least 8 characters with uppercase, lowercase, and number
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmPassword">Confirm Password *</Label>
        <Input
          id="confirmPassword"
          type="password"
          placeholder="Confirm your password"
          value={formData.confirmPassword}
          onChange={(e) => updateFormData('confirmPassword', e.target.value)}
        />
      </div>

      <div className="flex items-start space-x-3 pt-4">
        <Checkbox
          id="agreeTerms"
          checked={formData.agreeTerms}
          onCheckedChange={(c) => updateFormData('agreeTerms', c)}
        />
        <div className="space-y-1">
          <Label htmlFor="agreeTerms" className="text-sm font-normal">
            I agree to the{' '}
            <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link>
            {' '}and{' '}
            <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
          </Label>
        </div>
      </div>
    </div>
  );

  const steps = [
    { number: 1, title: 'College Info' },
    { number: 2, title: 'Eligibility' },
    { number: 3, title: 'Contacts' },
    { number: 4, title: 'Account' }
  ];

  return (
    <div className="min-h-screen py-12 px-4 bg-muted/50">
      <div className="max-w-2xl mx-auto">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <Award className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="font-bold text-2xl">Darpan AI</span>
        </div>

        {/* Step Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((s, i) => (
              <div key={s.number} className="flex items-center">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
                  step >= s.number 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-muted text-muted-foreground"
                )}>
                  {s.number}
                </div>
                <span className={cn(
                  "ml-2 text-sm hidden sm:block",
                  step >= s.number ? "text-foreground" : "text-muted-foreground"
                )}>
                  {s.title}
                </span>
                {i < steps.length - 1 && (
                  <div className="w-8 sm:w-12 h-px bg-border mx-2 sm:mx-4" />
                )}
              </div>
            ))}
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              {step === 1 && 'College Information'}
              {step === 2 && 'Legal Status & Eligibility'}
              {step === 3 && 'Contact Details'}
              {step === 4 && 'Create Account'}
            </CardTitle>
            <CardDescription>
              {step === 1 && 'Enter your college details as per official records'}
              {step === 2 && 'Verify statutory requirements for NAAC accreditation'}
              {step === 3 && 'Provide contact information for key personnel'}
              {step === 4 && 'Set up your account credentials'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <Alert variant="destructive" className="mb-4">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}
            {step === 4 && renderStep4()}
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button
              variant="outline"
              onClick={() => setStep(step - 1)}
              disabled={step === 1}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            
            {step < 4 ? (
              <Button onClick={() => setStep(step + 1)}>
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button 
                onClick={handleSubmit}
                disabled={isLoading || !formData.agreeTerms}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  'Complete Registration'
                )}
              </Button>
            )}
          </CardFooter>
        </Card>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
