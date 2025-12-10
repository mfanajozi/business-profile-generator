import { useState } from 'react';
import { MapPin, Users, Award, Building } from 'lucide-react';
import { bbbeeLevels, provinces } from '../../data/industries';

const CompanyForm = ({ 
  companyData, 
  industryData, 
  selectedIndustry, 
  onDataChange, 
  onIndustryDataChange,
  onGenerateProfile,
  isGenerating
}) => {
  const [activeTab, setActiveTab] = useState('basic');

  const handleInputChange = (field, value) => {
    onDataChange(field, value);
  };

  const handleIndustryInputChange = (field, value) => {
    onIndustryDataChange(field, value);
  };

  const generateIndustryFields = () => {
    if (!selectedIndustry) return [];

    switch (selectedIndustry.id) {
      case 'construction':
        return [
          {
            key: 'cidbGrade',
            label: 'CIDB Grading',
            type: 'select',
            options: [
              { value: '', label: 'Select CIDB Grade' },
              { value: '1', label: 'Grade 1 (R0 - R200,000)' },
              { value: '2', label: 'Grade 2 (R200,001 - R500,000)' },
              { value: '3', label: 'Grade 3 (R500,001 - R1,000,000)' },
              { value: '4', label: 'Grade 4 (R1,000,001 - R2,000,000)' },
              { value: '5', label: 'Grade 5 (R2,000,001 - R4,000,000)' },
              { value: '6', label: 'Grade 6 (R4,000,001 - R6,000,000)' },
              { value: '7', label: 'Grade 7 (R6,000,001 - R10,000,000)' },
              { value: '8', label: 'Grade 8 (R10,000,001 - R20,000,000)' },
              { value: '9', label: 'Grade 9 (R20,000,000+)' }
            ],
            icon: Building
          },
          {
            key: 'safetyCertifications',
            label: 'Safety Certifications',
            type: 'text',
            placeholder: 'e.g., ISO 45001, OHSAS 18001',
            icon: Award
          },
          {
            key: 'completedProjects',
            label: 'Notable Projects',
            type: 'textarea',
            placeholder: 'List major projects completed (project name, value, duration)',
            icon: Building
          }
        ];

      case 'mining':
        return [
          {
            key: 'miningRights',
            label: 'Mining Rights/Permits',
            type: 'textarea',
            placeholder: 'List all mining rights, permits, and licenses',
            icon: Building
          },
          {
            key: 'environmentalCompliance',
            label: 'Environmental Compliance',
            type: 'textarea',
            placeholder: 'Environmental impact assessments, water use licenses, etc.',
            icon: Award
          },
          {
            key: 'commodities',
            label: 'Commodities Mined',
            type: 'text',
            placeholder: 'e.g., Gold, Platinum, Coal, Diamonds',
            icon: Building
          }
        ];

      case 'manufacturing':
        return [
          {
            key: 'isoCertifications',
            label: 'ISO Certifications',
            type: 'text',
            placeholder: 'e.g., ISO 9001, ISO 14001, ISO 45001',
            icon: Award
          },
          {
            key: 'productionCapacity',
            label: 'Production Capacity',
            type: 'text',
            placeholder: 'Daily/monthly production capacity',
            icon: Building
          },
          {
            key: 'sabsCompliance',
            label: 'SABS Standards Compliance',
            type: 'text',
            placeholder: 'Relevant SABS standards complied with',
            icon: Award
          }
        ];

      case 'agriculture':
        return [
          {
            key: 'farmSize',
            label: 'Farm Size (Hectares)',
            type: 'text',
            placeholder: 'Total land under cultivation',
            icon: Building
          },
          {
            key: 'foodSafetyCerts',
            label: 'Food Safety Certifications',
            type: 'text',
            placeholder: 'e.g., HACCP, GLOBALGAP, Fairtrade',
            icon: Award
          },
          {
            key: 'cropsLivestock',
            label: 'Crops/Livestock',
            type: 'textarea',
            placeholder: 'List main crops grown or livestock raised',
            icon: Building
          }
        ];

      case 'technology':
        return [
          {
            key: 'techCertifications',
            label: 'Technical Certifications',
            type: 'text',
            placeholder: 'e.g., Microsoft Partner, AWS Certified, Google Partner',
            icon: Award
          },
          {
            key: 'securityCompliance',
            label: 'Security & Privacy Compliance',
            type: 'textarea',
            placeholder: 'POPIA compliance, data security measures, encryption standards',
            icon: Award
          },
          {
            key: 'softwarePlatforms',
            label: 'Software Platforms/Technologies',
            type: 'textarea',
            placeholder: 'Programming languages, frameworks, platforms used',
            icon: Building
          }
        ];

      case 'healthcare':
        return [
          {
            key: 'professionalRegistrations',
            label: 'Professional Registrations',
            type: 'textarea',
            placeholder: 'HPCSA, SANC, or other professional body registrations',
            icon: Award
          },
          {
            key: 'accreditations',
            label: 'Healthcare Accreditations',
            type: 'text',
            placeholder: 'e.g., JCI, COHSASA, ISO 9001',
            icon: Award
          },
          {
            key: 'medicalEquipment',
            label: 'Medical Equipment/Facilities',
            type: 'textarea',
            placeholder: 'Key medical equipment and facilities available',
            icon: Building
          }
        ];

      case 'education':
        return [
          {
            key: 'setAccreditations',
            label: 'SETA Accreditations',
            type: 'textarea',
            placeholder: 'Sector Education and Training Authority accreditations',
            icon: Award
          },
          {
            key: 'nqfLevels',
            label: 'NQF Levels Offered',
            type: 'text',
            placeholder: 'e.g., NQF Level 4-7 (Certificates to Degrees)',
            icon: Building
          },
          {
            key: 'studentCapacity',
            label: 'Student Capacity',
            type: 'text',
            placeholder: 'Maximum number of students that can be accommodated',
            icon: Users
          }
        ];

      case 'financial':
        return [
          {
            key: 'regulatoryLicenses',
            label: 'Regulatory Licenses',
            type: 'textarea',
            placeholder: 'SARB, FSCA licenses and other regulatory approvals',
            icon: Award
          },
          {
            key: 'professionalQualifications',
            label: 'Professional Qualifications',
            type: 'text',
            placeholder: 'CFA, CA(SA), CFP, and other professional certifications',
            icon: Award
          },
          {
            key: 'servicesOffered',
            label: 'Financial Services Offered',
            type: 'textarea',
            placeholder: 'Banking, insurance, investment advisory, etc.',
            icon: Building
          }
        ];

      case 'tourism':
        return [
          {
            key: 'tourismGrading',
            label: 'Tourism Grading',
            type: 'select',
            options: [
              { value: '', label: 'Select Grading' },
              { value: '1-star', label: '1 Star' },
              { value: '2-star', label: '2 Star' },
              { value: '3-star', label: '3 Star' },
              { value: '4-star', label: '4 Star' },
              { value: '5-star', label: '5 Star' }
            ],
            icon: Award
          },
          {
            key: 'tourismServices',
            label: 'Tourism Services',
            type: 'textarea',
            placeholder: 'Accommodation, tours, activities offered',
            icon: Building
          },
          {
            key: 'localPartnerships',
            label: 'Local Community Partnerships',
            type: 'textarea',
            placeholder: 'Partnerships with local communities and businesses',
            icon: Users
          }
        ];

      case 'retail':
        return [
          {
            key: 'storeLocations',
            label: 'Store Locations',
            type: 'textarea',
            placeholder: 'Number of stores and their locations',
            icon: Building
          },
          {
            key: 'suppliers',
            label: 'Key Suppliers',
            type: 'textarea',
            placeholder: 'Major suppliers and supply chain partners',
            icon: Building
          },
          {
            key: 'ecommercePlatform',
            label: 'E-commerce Platform',
            type: 'text',
            placeholder: 'Online shopping capabilities and platforms',
            icon: Building
          }
        ];

      default:
        return [];
    }
  };

  const industryFields = generateIndustryFields();

  const tabs = [
    { id: 'basic', label: 'Basic Information', icon: Building },
    { id: 'contact', label: 'Contact Details', icon: MapPin },
    { id: 'vision', label: 'Vision & Mission', icon: Users },
    { id: 'business', label: 'Business Details', icon: Building },
    { id: 'management', label: 'Management', icon: Users },
    { id: 'achievements', label: 'Achievements', icon: Award },
    { id: 'industry', label: 'Industry Specific', icon: Building }
  ];

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#1e40af' }}>
          Company Information
        </h2>
        <p style={{ fontSize: '1.1rem', color: '#6b7280' }}>
          Fill in your company details for the <strong>{selectedIndustry.icon} {selectedIndustry.name}</strong> sector
        </p>
      </div>

      {/* Tab Navigation */}
      <div style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        gap: '0.5rem', 
        marginBottom: '2rem',
        borderBottom: '1px solid #e5e7eb',
        paddingBottom: '1rem'
      }}>
        {tabs.map((tab) => {
          const IconComponent = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`btn ${activeTab === tab.id ? 'btn-primary' : 'btn-secondary'}`}
              style={{ 
                fontSize: '0.9rem',
                padding: '0.5rem 1rem',
                whiteSpace: 'nowrap'
              }}
            >
              <IconComponent size={16} style={{ marginRight: '0.5rem' }} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'basic' && (
          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Company Name *</label>
              <input
                type="text"
                className="form-input"
                value={companyData.companyName}
                onChange={(e) => handleInputChange('companyName', e.target.value)}
                placeholder="Enter your company name"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Date Established</label>
              <input
                type="date"
                className="form-input"
                value={companyData.establishedDate}
                onChange={(e) => handleInputChange('establishedDate', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Company Registration Number</label>
              <input
                type="text"
                className="form-input"
                value={companyData.registrationNumber}
                onChange={(e) => handleInputChange('registrationNumber', e.target.value)}
                placeholder="CK/CC/CCM or 21-digit registration"
              />
            </div>

            <div className="form-group">
              <label className="form-label">VAT Number</label>
              <input
                type="text"
                className="form-input"
                value={companyData.vatNumber}
                onChange={(e) => handleInputChange('vatNumber', e.target.value)}
                placeholder="e.g., 4123456789"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Number of Employees</label>
              <input
                type="number"
                className="form-input"
                value={companyData.employeesCount}
                onChange={(e) => handleInputChange('employeesCount', e.target.value)}
                placeholder="e.g., 50"
              />
            </div>
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Physical Address *</label>
              <textarea
                className="form-textarea"
                value={companyData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="Street address"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">City *</label>
              <input
                type="text"
                className="form-input"
                value={companyData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                placeholder="City"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Province *</label>
              <select
                className="form-select"
                value={companyData.province}
                onChange={(e) => handleInputChange('province', e.target.value)}
                required
              >
                <option value="">Select Province</option>
                {provinces.map((province) => (
                  <option key={province} value={province}>{province}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Postal Code</label>
              <input
                type="text"
                className="form-input"
                value={companyData.postalCode}
                onChange={(e) => handleInputChange('postalCode', e.target.value)}
                placeholder="Postal code"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                className="form-input"
                value={companyData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="+27 XX XXX XXXX"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                value={companyData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="info@company.co.za"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Website</label>
              <input
                type="url"
                className="form-input"
                value={companyData.website}
                onChange={(e) => handleInputChange('website', e.target.value)}
                placeholder="https://www.company.co.za"
              />
            </div>
          </div>
        )}

        {activeTab === 'vision' && (
          <div>
            <div className="form-group">
              <label className="form-label">Company Vision *</label>
              <textarea
                className="form-textarea"
                value={companyData.vision}
                onChange={(e) => handleInputChange('vision', e.target.value)}
                placeholder="Describe your company's long-term vision and aspirations"
                required
                rows={4}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Company Mission *</label>
              <textarea
                className="form-textarea"
                value={companyData.mission}
                onChange={(e) => handleInputChange('mission', e.target.value)}
                placeholder="Describe your company's mission and core purpose"
                required
                rows={4}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Core Values</label>
              <textarea
                className="form-textarea"
                value={companyData.values}
                onChange={(e) => handleInputChange('values', e.target.value)}
                placeholder="List your company's core values and principles"
                rows={3}
              />
            </div>
          </div>
        )}

        {activeTab === 'business' && (
          <div>
            <div className="form-group">
              <label className="form-label">Products & Services *</label>
              <textarea
                className="form-textarea"
                value={companyData.productsServices}
                onChange={(e) => handleInputChange('productsServices', e.target.value)}
                placeholder="Detailed description of your products and services"
                required
                rows={4}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Target Market</label>
              <textarea
                className="form-textarea"
                value={companyData.targetMarket}
                onChange={(e) => handleInputChange('targetMarket', e.target.value)}
                placeholder="Describe your target market and customer segments"
                rows={3}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Competitive Advantage</label>
              <textarea
                className="form-textarea"
                value={companyData.competitiveAdvantage}
                onChange={(e) => handleInputChange('competitiveAdvantage', e.target.value)}
                placeholder="What makes your company unique and competitive?"
                rows={3}
              />
            </div>
          </div>
        )}

        {activeTab === 'management' && (
          <div>
            <div className="form-group">
              <label className="form-label">Management Team</label>
              <textarea
                className="form-textarea"
                value={companyData.managementTeam}
                onChange={(e) => handleInputChange('managementTeam', e.target.value)}
                placeholder="Key management personnel and their qualifications"
                rows={4}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Ownership Structure</label>
              <textarea
                className="form-textarea"
                value={companyData.ownershipStructure}
                onChange={(e) => handleInputChange('ownershipStructure', e.target.value)}
                placeholder="Describe the ownership structure of the company"
                rows={3}
              />
            </div>

            <div className="form-group">
              <label className="form-label">B-BBEE Level</label>
              <select
                className="form-select"
                value={companyData.bbbeeLevel}
                onChange={(e) => handleInputChange('bbbeeLevel', e.target.value)}
              >
                <option value="">Select B-BBEE Level</option>
                {bbbeeLevels.map((level) => (
                  <option key={level.value} value={level.value}>{level.label}</option>
                ))}
              </select>
            </div>
          </div>
        )}

        {activeTab === 'achievements' && (
          <div>
            <div className="form-group">
              <label className="form-label">Awards & Recognition</label>
              <textarea
                className="form-textarea"
                value={companyData.awards}
                onChange={(e) => handleInputChange('awards', e.target.value)}
                placeholder="List any awards, recognitions, or industry accolades"
                rows={3}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Certifications</label>
              <textarea
                className="form-textarea"
                value={companyData.certifications}
                onChange={(e) => handleInputChange('certifications', e.target.value)}
                placeholder="Professional and industry certifications (ISO, etc.)"
                rows={3}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Client Testimonials</label>
              <textarea
                className="form-textarea"
                value={companyData.clientTestimonials}
                onChange={(e) => handleInputChange('clientTestimonials', e.target.value)}
                placeholder="Positive feedback and testimonials from clients"
                rows={4}
              />
            </div>
          </div>
        )}

        {activeTab === 'industry' && (
          <div>
            <h3 style={{ marginBottom: '1.5rem', color: '#1e40af' }}>
              {selectedIndustry.icon} {selectedIndustry.name} Specific Information
            </h3>
            <div className="grid grid-2">
              {industryFields.map((field) => {
                const IconComponent = field.icon;
                return (
                  <div key={field.key} className="form-group">
                    <label className="form-label">
                      <IconComponent size={16} style={{ marginRight: '0.5rem', display: 'inline' }} />
                      {field.label}
                    </label>
                    {field.type === 'select' ? (
                      <select
                        className="form-select"
                        value={industryData[field.key] || ''}
                        onChange={(e) => handleIndustryInputChange(field.key, e.target.value)}
                      >
                        {field.options.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    ) : field.type === 'textarea' ? (
                      <textarea
                        className="form-textarea"
                        value={industryData[field.key] || ''}
                        onChange={(e) => handleIndustryInputChange(field.key, e.target.value)}
                        placeholder={field.placeholder}
                        rows={field.rows || 3}
                      />
                    ) : (
                      <input
                        type={field.type || 'text'}
                        className="form-input"
                        value={industryData[field.key] || ''}
                        onChange={(e) => handleIndustryInputChange(field.key, e.target.value)}
                        placeholder={field.placeholder}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <button
          className="btn btn-primary"
          onClick={onGenerateProfile}
          disabled={isGenerating}
          style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}
        >
          {isGenerating ? (
            <>
              <div className="spinner" style={{ marginRight: '1rem', width: '20px', height: '20px' }} />
              Generating Your Company Profile...
            </>
          ) : (
            <>
              Generate Company Profile
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default CompanyForm;
