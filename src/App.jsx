import { useState } from 'react';
import { Building } from 'lucide-react';
import IndustrySelector from './components/forms/IndustrySelector';
import CompanyForm from './components/forms/CompanyForm';
import ProfilePreview from './components/preview/ProfilePreview';
import { southAfricanIndustries } from './data/industries';

const App = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedIndustry, setSelectedIndustry] = useState(null);
  const [companyData, setCompanyData] = useState({
    // Basic Information
    companyName: '',
    establishedDate: '',
    registrationNumber: '',
    vatNumber: '',
    
    // Contact Information
    address: '',
    city: '',
    province: '',
    postalCode: '',
    phone: '',
    email: '',
    website: '',
    
    // Vision & Mission
    vision: '',
    mission: '',
    values: '',
    
    // Products & Services
    productsServices: '',
    targetMarket: '',
    competitiveAdvantage: '',
    
    // Management & Ownership
    managementTeam: '',
    ownershipStructure: '',
    bbbeeLevel: '',
    employeesCount: '',
    
    // Achievements & References
    awards: '',
    certifications: '',
    clientTestimonials: '',
    
    // Industry-specific fields will be dynamically added
  });
  
  const [industrySpecificData, setIndustrySpecificData] = useState({});
  const [isGenerating, setIsGenerating] = useState(false);

  const steps = [
    { number: 1, title: 'Select Industry', description: 'Choose your business sector' },
    { number: 2, title: 'Company Information', description: 'Fill in your company details' },
    { number: 3, title: 'Preview & Export', description: 'Review and download your profile' }
  ];

  const handleIndustrySelect = (industry) => {
    setSelectedIndustry(industry);
    setCurrentStep(2);
  };

  const handleDataChange = (field, value) => {
    setCompanyData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleIndustryDataChange = (field, value) => {
    setIndustrySpecificData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleGenerateProfile = () => {
    setIsGenerating(true);
    // Simulate generation process
    setTimeout(() => {
      setIsGenerating(false);
      setCurrentStep(3);
    }, 2000);
  };

  const resetApp = () => {
    setCurrentStep(1);
    setSelectedIndustry(null);
    setCompanyData({
      companyName: '', establishedDate: '', registrationNumber: '', vatNumber: '',
      address: '', city: '', province: '', postalCode: '', phone: '', email: '', website: '',
      vision: '', mission: '', values: '',
      productsServices: '', targetMarket: '', competitiveAdvantage: '',
      managementTeam: '', ownershipStructure: '', bbbeeLevel: '', employeesCount: '',
      awards: '', certifications: '', clientTestimonials: ''
    });
    setIndustrySpecificData({});
  };

  const canProceedToNextStep = () => {
    switch (currentStep) {
      case 1:
        return selectedIndustry !== null;
      case 2:
        return companyData.companyName && 
               companyData.address && 
               companyData.vision && 
               companyData.productsServices;
      default:
        return true;
    }
  };

  return (
    <div className="min-h-screen">
      <header className="header">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
            <Building size={32} />
            <h1>SA Company Profile Generator</h1>
          </div>
          <p>Create professional company profiles tailored for South African businesses</p>
        </div>
      </header>

      <div className="container">
        {/* Progress Steps */}
        <div className="card" style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            {steps.map((step, index) => (
              <div key={step.number} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  flex: 1
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: currentStep >= step.number ? '#3b82f6' : '#e5e7eb',
                    color: currentStep >= step.number ? 'white' : '#6b7280',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    marginBottom: '0.5rem'
                  }}>
                    {step.number}
                  </div>
                  <h3 style={{ fontSize: '0.9rem', marginBottom: '0.25rem' }}>{step.title}</h3>
                  <p style={{ fontSize: '0.8rem', color: '#6b7280' }}>{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div style={{
                    height: '2px',
                    backgroundColor: currentStep > step.number ? '#3b82f6' : '#e5e7eb',
                    flex: 1,
                    margin: '0 1rem',
                    marginBottom: '3rem'
                  }} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="card">
          {currentStep === 1 && (
            <IndustrySelector
              industries={southAfricanIndustries}
              selectedIndustry={selectedIndustry}
              onSelectIndustry={handleIndustrySelect}
            />
          )}

          {currentStep === 2 && selectedIndustry && (
            <CompanyForm
              companyData={companyData}
              industryData={industrySpecificData}
              selectedIndustry={selectedIndustry}
              onDataChange={handleDataChange}
              onIndustryDataChange={handleIndustryDataChange}
              onGenerateProfile={handleGenerateProfile}
              isGenerating={isGenerating}
            />
          )}

          {currentStep === 3 && (
            <ProfilePreview
              companyData={companyData}
              industryData={industrySpecificData}
              selectedIndustry={selectedIndustry}
              onReset={resetApp}
            />
          )}
        </div>

        {/* Navigation Buttons */}
        {currentStep > 1 && currentStep < 3 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
            <button
              className="btn btn-secondary"
              onClick={prevStep}
            >
              Previous
            </button>
            {currentStep === 2 && (
              <button
                className="btn btn-primary"
                onClick={handleGenerateProfile}
                disabled={!canProceedToNextStep() || isGenerating}
              >
                {isGenerating ? 'Generating...' : 'Generate Profile'}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
