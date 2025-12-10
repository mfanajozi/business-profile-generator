import { useRef } from 'react';
import { Download, RefreshCw, FileText, Building, Users, Award, ExternalLink } from 'lucide-react';
import html2pdf from 'html2pdf.js';

const ProfilePreview = ({ companyData, industryData, selectedIndustry, onReset }) => {
  const profileRef = useRef();

  const handleDownloadPDF = () => {
    const element = profileRef.current;
    const fileName = `${companyData.companyName || 'Company'}-Profile.pdf`;
    
    const opt = {
      margin: [0.5, 0.5, 0.5, 0.5],
      filename: fileName,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2,
        useCORS: true,
        letterRendering: true,
        logging: false
      },
      jsPDF: { 
        unit: 'in', 
        format: 'a4', 
        orientation: 'portrait',
        compress: true
      }
    };

    html2pdf().set(opt).from(element).save();
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not specified';
    return new Date(dateString).toLocaleDateString('en-ZA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const renderIndustrySpecificSection = () => {
    if (!selectedIndustry || !industryData || Object.keys(industryData).length === 0) {
      return null;
    }

    return (
      <div className="profile-section">
        <h2>{selectedIndustry.icon} {selectedIndustry.name} Specific Information</h2>
        {selectedIndustry.specificSections.map((section, index) => (
          <div key={index} style={{ marginBottom: '1.5rem' }}>
            <h3>{section.title}</h3>
            <p style={{ color: '#6b7280', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              {section.description}
            </p>
          </div>
        ))}
        
        <div style={{ display: 'grid', gap: '1rem' }}>
          {Object.entries(industryData).map(([key, value]) => {
            if (!value) return null;
            
            const fieldLabel = key.replace(/([A-Z])/g, ' $1')
                                 .replace(/^./, str => str.toUpperCase())
                                 .replace(/([A-Z])/g, ' $1')
                                 .trim();
            
            return (
              <div key={key} style={{ 
                background: '#f8fafc', 
                padding: '1rem', 
                borderRadius: '8px',
                border: '1px solid #e2e8f0'
              }}>
                <strong style={{ color: '#374151' }}>{fieldLabel}:</strong>
                <p style={{ margin: '0.5rem 0 0 0', color: '#6b7280', whiteSpace: 'pre-wrap' }}>
                  {value}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#1e40af' }}>
          Company Profile Preview
        </h2>
        <p style={{ fontSize: '1.1rem', color: '#6b7280', marginBottom: '2rem' }}>
          Review your generated company profile and download it for use
        </p>
        
        <div style={{ 
          display: 'flex', 
          gap: '1rem', 
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <button
            className="btn btn-success"
            onClick={handleDownloadPDF}
            style={{ display: 'flex', alignItems: 'center' }}
          >
            <Download size={20} style={{ marginRight: '0.5rem' }} />
            Download PDF
          </button>
          <button
            className="btn btn-secondary"
            onClick={onReset}
            style={{ display: 'flex', alignItems: 'center' }}
          >
            <RefreshCw size={20} style={{ marginRight: '0.5rem' }} />
            Create New Profile
          </button>
        </div>
      </div>

      {/* Company Profile Document */}
      <div className="profile-preview" ref={profileRef} style={{ maxWidth: '210mm', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ 
          textAlign: 'center', 
          borderBottom: '3px solid #1e40af', 
          paddingBottom: '2rem',
          marginBottom: '2rem'
        }}>
          <h1 style={{ 
            fontSize: '2.5rem', 
            color: '#1e40af', 
            marginBottom: '0.5rem',
            fontWeight: 'bold'
          }}>
            {companyData.companyName || 'Company Name'}
          </h1>
          <p style={{ 
            fontSize: '1.2rem', 
            color: '#6b7280',
            marginBottom: '1rem'
          }}>
            {selectedIndustry.icon} {selectedIndustry.name} Company Profile
          </p>
          <div style={{ 
            background: '#eff6ff', 
            padding: '1rem', 
            borderRadius: '8px',
            border: '1px solid #3b82f6'
          }}>
            <p style={{ margin: 0, color: '#1e40af', fontWeight: '600' }}>
              Prepared for: {companyData.targetMarket || 'Business Purposes'}
            </p>
          </div>
        </div>

        {/* Company Overview */}
        <div className="profile-section">
          <h2>
            <Building size={20} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
            Company Overview
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div>
              <h3>Basic Information</h3>
              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px' }}>
                <p><strong>Established:</strong> {formatDate(companyData.establishedDate)}</p>
                <p><strong>Registration Number:</strong> {companyData.registrationNumber || 'Not provided'}</p>
                <p><strong>VAT Number:</strong> {companyData.vatNumber || 'Not provided'}</p>
                <p><strong>Employees:</strong> {companyData.employeesCount || 'Not specified'}</p>
                <p><strong>B-BBEE Level:</strong> {companyData.bbbeeLevel || 'Not specified'}</p>
              </div>
            </div>
            <div>
              <h3>Contact Information</h3>
              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px' }}>
                <p><strong>Address:</strong> {companyData.address || 'Not provided'}</p>
                <p><strong>City:</strong> {companyData.city || 'Not provided'}</p>
                <p><strong>Province:</strong> {companyData.province || 'Not provided'}</p>
                <p><strong>Postal Code:</strong> {companyData.postalCode || 'Not provided'}</p>
                <p><strong>Phone:</strong> {companyData.phone || 'Not provided'}</p>
                <p><strong>Email:</strong> {companyData.email || 'Not provided'}</p>
                <p><strong>Website:</strong> {companyData.website ? (
                  <a href={companyData.website} target="_blank" rel="noopener noreferrer" 
                     style={{ color: '#3b82f6', textDecoration: 'none' }}>
                    {companyData.website} <ExternalLink size={14} />
                  </a>
                ) : 'Not provided'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Vision, Mission & Values */}
        <div className="profile-section">
          <h2>
            <Users size={20} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
            Vision, Mission & Values
          </h2>
          {companyData.vision && (
            <div style={{ marginBottom: '1.5rem' }}>
              <h3>Vision</h3>
              <p style={{ 
                background: '#f8fafc', 
                padding: '1rem', 
                borderRadius: '8px',
                borderLeft: '4px solid #3b82f6'
              }}>
                {companyData.vision}
              </p>
            </div>
          )}
          {companyData.mission && (
            <div style={{ marginBottom: '1.5rem' }}>
              <h3>Mission</h3>
              <p style={{ 
                background: '#f8fafc', 
                padding: '1rem', 
                borderRadius: '8px',
                borderLeft: '4px solid #059669'
              }}>
                {companyData.mission}
              </p>
            </div>
          )}
          {companyData.values && (
            <div>
              <h3>Core Values</h3>
              <p style={{ 
                background: '#f8fafc', 
                padding: '1rem', 
                borderRadius: '8px',
                borderLeft: '4px solid #7c3aed'
              }}>
                {companyData.values}
              </p>
            </div>
          )}
        </div>

        {/* Products & Services */}
        <div className="profile-section">
          <h2>
            <FileText size={20} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
            Products & Services
          </h2>
          {companyData.productsServices && (
            <div style={{ marginBottom: '1.5rem' }}>
              <h3>Our Offerings</h3>
              <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '8px' }}>
                <p style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
                  {companyData.productsServices}
                </p>
              </div>
            </div>
          )}
          {companyData.targetMarket && (
            <div style={{ marginBottom: '1.5rem' }}>
              <h3>Target Market</h3>
              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px' }}>
                <p style={{ whiteSpace: 'pre-wrap' }}>{companyData.targetMarket}</p>
              </div>
            </div>
          )}
          {companyData.competitiveAdvantage && (
            <div>
              <h3>Competitive Advantage</h3>
              <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px' }}>
                <p style={{ whiteSpace: 'pre-wrap' }}>{companyData.competitiveAdvantage}</p>
              </div>
            </div>
          )}
        </div>

        {/* Management & Ownership */}
        <div className="profile-section">
          <h2>
            <Users size={20} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
            Management & Ownership
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {companyData.managementTeam && (
              <div>
                <h3>Management Team</h3>
                <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px' }}>
                  <p style={{ whiteSpace: 'pre-wrap' }}>{companyData.managementTeam}</p>
                </div>
              </div>
            )}
            {companyData.ownershipStructure && (
              <div>
                <h3>Ownership Structure</h3>
                <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px' }}>
                  <p style={{ whiteSpace: 'pre-wrap' }}>{companyData.ownershipStructure}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Industry-Specific Information */}
        {renderIndustrySpecificSection()}

        {/* Achievements & References */}
        {(companyData.awards || companyData.certifications || companyData.clientTestimonials) && (
          <div className="profile-section">
            <h2>
              <Award size={20} style={{ marginRight: '0.5rem', verticalAlign: 'middle' }} />
              Achievements & References
            </h2>
            {companyData.awards && (
              <div style={{ marginBottom: '1.5rem' }}>
                <h3>Awards & Recognition</h3>
                <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px' }}>
                  <p style={{ whiteSpace: 'pre-wrap' }}>{companyData.awards}</p>
                </div>
              </div>
            )}
            {companyData.certifications && (
              <div style={{ marginBottom: '1.5rem' }}>
                <h3>Certifications</h3>
                <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px' }}>
                  <p style={{ whiteSpace: 'pre-wrap' }}>{companyData.certifications}</p>
                </div>
              </div>
            )}
            {companyData.clientTestimonials && (
              <div>
                <h3>Client Testimonials</h3>
                <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px' }}>
                  <p style={{ whiteSpace: 'pre-wrap' }}>{companyData.clientTestimonials}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div style={{ 
          marginTop: '3rem', 
          paddingTop: '2rem', 
          borderTop: '2px solid #e5e7eb',
          textAlign: 'center',
          color: '#6b7280'
        }}>
          <p style={{ marginBottom: '0.5rem' }}>
            <strong>{companyData.companyName || 'Company Name'}</strong>
          </p>
          <p style={{ fontSize: '0.9rem' }}>
            Generated on {new Date().toLocaleDateString('en-ZA', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })} using SA Company Profile Generator
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfilePreview;
