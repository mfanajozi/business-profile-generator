import { ArrowRight, CheckCircle } from 'lucide-react';

const IndustrySelector = ({ industries, selectedIndustry, onSelectIndustry }) => {
  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#1e40af' }}>
          Select Your Industry
        </h2>
        <p style={{ fontSize: '1.1rem', color: '#6b7280' }}>
          Choose the sector that best represents your business. This will customize your company profile with industry-specific best practices and requirements.
        </p>
      </div>

      <div className="grid grid-3">
        {industries.map((industry) => (
          <div
            key={industry.id}
            className={`industry-card card ${selectedIndustry?.id === industry.id ? 'selected' : ''}`}
            onClick={() => onSelectIndustry(industry)}
          >
            <div style={{ textAlign: 'center' }}>
              <div className="industry-icon">{industry.icon}</div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: '#1e40af' }}>
                {industry.name}
              </h3>
              <p style={{ color: '#6b7280', marginBottom: '1rem' }}>
                {industry.description}
              </p>
              
              <div style={{ marginBottom: '1rem' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '600', marginBottom: '0.5rem', color: '#374151' }}>
                  Best Practices Include:
                </h4>
                <ul style={{ 
                  fontSize: '0.8rem', 
                  color: '#6b7280', 
                  textAlign: 'left',
                  paddingLeft: '1rem'
                }}>
                  {industry.bestPractices.slice(0, 3).map((practice, index) => (
                    <li key={index} style={{ marginBottom: '0.25rem' }}>
                      • {practice}
                    </li>
                  ))}
                  {industry.bestPractices.length > 3 && (
                    <li style={{ fontStyle: 'italic', color: '#9ca3af' }}>
                      +{industry.bestPractices.length - 3} more...
                    </li>
                  )}
                </ul>
              </div>

              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: selectedIndustry?.id === industry.id ? '#3b82f6' : '#9ca3af',
                fontSize: '0.9rem',
                fontWeight: '600'
              }}>
                {selectedIndustry?.id === industry.id ? (
                  <>
                    <CheckCircle size={16} style={{ marginRight: '0.5rem' }} />
                    Selected
                  </>
                ) : (
                  <>
                    Click to Select
                    <ArrowRight size={16} style={{ marginLeft: '0.5rem' }} />
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedIndustry && (
        <div className="card" style={{ 
          background: '#eff6ff', 
          borderColor: '#3b82f6', 
          marginTop: '2rem' 
        }}>
          <h3 style={{ color: '#1e40af', marginBottom: '1rem' }}>
            Selected: {selectedIndustry.icon} {selectedIndustry.name}
          </h3>
          <div className="grid grid-2">
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.5rem', color: '#374151' }}>
                Industry-Specific Sections:
              </h4>
              <ul style={{ fontSize: '0.9rem', color: '#6b7280' }}>
                {selectedIndustry.specificSections.map((section, index) => (
                  <li key={index} style={{ marginBottom: '0.25rem' }}>
                    • <strong>{section.title}:</strong> {section.description}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.5rem', color: '#374151' }}>
                Key Focus Areas:
              </h4>
              <ul style={{ fontSize: '0.9rem', color: '#6b7280' }}>
                {selectedIndustry.bestPractices.slice(0, 4).map((practice, index) => (
                  <li key={index} style={{ marginBottom: '0.25rem' }}>
                    • {practice}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default IndustrySelector;
