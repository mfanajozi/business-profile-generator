# SA Company Profile Generator

A comprehensive React application for generating professional company profiles tailored specifically for South African businesses. This tool helps businesses create industry-specific company profiles that follow best practices and include South African regulatory requirements.

## Features

### 🎯 Industry-Specific Customization
- **10 Major Industries Covered**: Construction, Mining, Manufacturing, Agriculture, Technology, Healthcare, Education, Financial Services, Tourism, and Retail
- **Best Practices Integration**: Each industry includes specific best practices and regulatory requirements
- **Custom Form Fields**: Dynamic form fields based on selected industry

### 📋 Comprehensive Company Profile Sections
1. **Introduction and Company Background**
   - Company details, registration numbers, VAT information
   - Physical address and contact information
   - Date established and employee count

2. **Vision and Mission**
   - Customizable vision statement
   - Mission statement aligned with business goals
   - Core values and principles

3. **Products and Services**
   - Detailed product/service descriptions
   - Target market analysis
   - Competitive advantages

4. **Management and Ownership**
   - Leadership team profiles
   - Ownership structure details
   - B-BBEE level information

5. **Achievements and References**
   - Awards and recognition
   - Professional certifications
   - Client testimonials

6. **Industry-Specific Information**
   - Regulatory compliance details
   - Industry certifications and licenses
   - Sector-specific achievements

### 🇿🇦 South African Business Context
- **B-BBEE Level Integration**: All procurement recognition levels supported
- **Provincial Coverage**: All 9 South African provinces
- **Regulatory Compliance**: Industry-specific regulatory requirements
- **Local Business Practices**: Tailored for South African business environment

### 📄 Professional Output
- **PDF Export**: High-quality PDF generation with professional formatting
- **Print-Ready**: Optimized for both digital viewing and printing
- **Custom Branding**: Company name and details prominently displayed

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd sa-company-profile-generator

# Install dependencies
npm install

# Start development server
npm run dev
```

### Building for Production
```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── forms/
│   │   ├── IndustrySelector.jsx      # Industry selection interface
│   │   └── CompanyForm.jsx           # Multi-tab company information form
│   └── preview/
│       └── ProfilePreview.jsx        # Company profile display and PDF export
├── data/
│   └── industries.js                 # Industry data and configurations
├── utils/
├── App.jsx                           # Main application component
├── main.jsx                          # Application entry point
└── index.css                         # Global styles
```

## Usage Guide

### Step 1: Select Industry
Choose from 10 major South African industries:
- 🏗️ Construction
- ⛏️ Mining
- 🏭 Manufacturing
- 🌾 Agriculture
- 💻 Technology & IT
- 🏥 Healthcare
- 🎓 Education
- 💰 Financial Services
- 🏖️ Tourism & Hospitality
- 🛍️ Retail & Wholesale

### Step 2: Company Information
Fill in company details across multiple tabs:
- **Basic Information**: Company name, registration details
- **Contact Details**: Address, phone, email, website
- **Vision & Mission**: Company vision, mission, and values
- **Business Details**: Products, services, target market
- **Management**: Team information, ownership structure
- **Achievements**: Awards, certifications, testimonials
- **Industry Specific**: Custom fields based on selected industry

### Step 3: Generate and Download
- Preview the generated company profile
- Download as professional PDF
- Create new profile for different companies

## Industry-Specific Features

### Construction
- CIDB grading levels
- Safety certifications (ISO 45001, OHSAS 18001)
- Project portfolio details

### Mining
- Mining rights and permits
- Environmental compliance
- Commodity specifications

### Manufacturing
- ISO certifications (9001, 14001, 45001)
- Production capacity
- SABS standards compliance

### Agriculture
- Farm size and crop information
- Food safety certifications (HACCP, GLOBALGAP)
- Sustainable farming practices

### Technology & IT
- Technical certifications
- POPIA compliance
- Software platforms and technologies

### Healthcare
- Professional registrations (HPCSA, SANC)
- Healthcare accreditations
- Medical equipment details

### Education
- SETA accreditations
- NQF levels offered
- Student capacity

### Financial Services
- Regulatory licenses (SARB, FSCA)
- Professional qualifications (CFA, CA)
- Financial services offered

### Tourism & Hospitality
- Tourism Grading Council ratings
- Service offerings
- Local community partnerships

### Retail & Wholesale
- Store locations
- Supplier information
- E-commerce capabilities

## Technology Stack

- **Frontend**: React 18 with hooks
- **Build Tool**: Vite
- **Styling**: Custom CSS with responsive design
- **Icons**: Lucide React
- **PDF Generation**: html2pdf.js
- **Routing**: React Router DOM

## Customization

### Adding New Industries
1. Update `src/data/industries.js`
2. Add industry definition with best practices
3. Implement industry-specific fields in `CompanyForm.jsx`
4. Update industry selector if needed

### Styling
- Modify `src/index.css` for global styles
- Component-specific styles are inline for better maintainability
- Responsive design with mobile-first approach

## Compliance and Standards

### South African Business Requirements
- B-BBEE procurement recognition levels
- Provincial business registration
- Industry-specific regulatory compliance
- Local business practices integration

### International Standards
- ISO certification frameworks
- Professional qualification recognition
- Quality management systems
- Environmental compliance standards

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support or questions about using the SA Company Profile Generator, please:
1. Check the documentation
2. Review the industry-specific guidelines
3. Submit an issue for bugs or feature requests

---

**Built for South African businesses to create professional company profiles that meet local standards and international best practices.**
