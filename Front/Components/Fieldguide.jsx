import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function FieldGuide() {
  const navigate = useNavigate();
  const [selectedSection, setSelectedSection] = useState("overview");

  const sections = [
    { id: "overview", title: "Overview", icon: "📋" },
    { id: "screening", title: "Screening Process", icon: "🔍" },
    { id: "risk-assessment", title: "Risk Assessment", icon: "⚠️" },
    { id: "counseling", title: "Counseling Guidelines", icon: "💬" },
    { id: "referrals", title: "Referrals & Follow-up", icon: "🏥" },
    { id: "offline-mode", title: "Offline Operations", icon: "📱" },
    { id: "troubleshooting", title: "Troubleshooting", icon: "🔧" }
  ];

  const content = {
    overview: {
      title: "Field Worker Guide Overview",
      content: `
# Welcome to the Maternal Health Screening System

This guide will help you effectively use the offline-first maternal health screening and counseling system designed for serving underserved pregnant women in BPL households.

## Key Objectives
- Deliver risk screening and counseling to underserved communities
- Provide culturally sensitive health education
- Identify high-risk cases for immediate referral
- Maintain accurate health records for government integration

## System Capabilities
- **Offline-First**: Works without internet connectivity
- **AI-Powered**: On-device risk assessment and recommendations
- **Cultural Sensitivity**: Appropriate content for local communities
- **Government Integration**: Syncs with health systems when online

## Your Role as a Field Worker
You are the critical link between technology and community health, bringing essential maternal care directly to women who need it most.
      `
    },
    screening: {
      title: "Screening Process Guidelines",
      content: `
# Maternal Health Screening Process

## Pre-Delivery Screening Workflow

### 1. Initial Assessment
- Verify patient identity and basic information
- Confirm pregnancy status and gestational age
- Review previous pregnancy history if applicable

### 2. Health Data Collection
- **Vital Signs**: Blood pressure, weight, temperature
- **Medical History**: Previous conditions, family history
- **Current Symptoms**: Any concerning symptoms or complaints
- **Social Factors**: Living conditions, support system

### 3. Risk Factor Identification
The system will automatically flag:
- High blood pressure (>140/90)
- Extreme maternal age (<18 or >35)
- Previous pregnancy complications
- Multiple pregnancies
- Nutritional deficiencies

### 4. Immediate Actions
- Review AI-generated risk assessment
- Provide appropriate counseling based on risk level
- Schedule follow-up appointments
- Initiate referrals for high-risk cases

## Post-Delivery Screening

### 1. Recovery Assessment
- Physical recovery progress
- Breastfeeding status and challenges
- Mental health screening
- Family planning counseling

### 2. Newborn Health Check
- Basic newborn assessment
- Vaccination schedule review
- Growth monitoring setup
      `
    },
    "risk-assessment": {
      title: "Understanding Risk Assessment",
      content: `
# AI-Powered Risk Assessment System

## Risk Categories

### Low Risk (Green)
- Normal vital signs
- No significant medical history
- Regular prenatal care
- **Action**: Routine follow-up, standard counseling

### Medium Risk (Yellow)
- Minor risk factors present
- Requires closer monitoring
- **Action**: Increased follow-up frequency, targeted counseling

### High Risk (Red)
- Significant risk factors identified
- Immediate medical attention needed
- **Action**: Urgent referral, supervisor notification

## Key Risk Indicators

### Maternal Factors
- Age extremes (<18 or >35 years)
- Previous pregnancy complications
- Chronic medical conditions
- Substance use history

### Pregnancy-Related Factors
- Multiple pregnancies (twins, triplets)
- Previous preterm births
- Gestational diabetes history
- Hypertensive disorders

### Social Risk Factors
- Limited access to healthcare
- Poor nutritional status
- Lack of family support
- Economic hardship

## Using Risk Scores
The AI system provides:
- **Overall Risk Score**: 0-100 scale
- **Specific Risk Probabilities**: For individual complications
- **Recommended Actions**: Based on risk level
- **Follow-up Schedule**: Automated scheduling suggestions
      `
    },
    counseling: {
      title: "Culturally Sensitive Counseling",
      content: `
# Counseling Guidelines for Field Workers

## Cultural Sensitivity Principles

### 1. Respect Local Customs
- Understand community beliefs about pregnancy
- Respect traditional practices that don't harm health
- Address misconceptions gently and respectfully

### 2. Language and Communication
- Use simple, clear language
- Avoid medical jargon
- Employ visual aids and animations when available
- Ensure privacy and confidentiality

### 3. Family Involvement
- Include family members when appropriate
- Address concerns of mothers-in-law and husbands
- Respect family decision-making processes

## Key Counseling Topics

### Nutrition During Pregnancy
- Importance of iron-rich foods
- Folic acid supplementation
- Safe food practices
- Managing nausea and food aversions

### Warning Signs to Watch For
- Severe headaches or vision changes
- Heavy bleeding
- Severe abdominal pain
- Decreased fetal movement
- Signs of infection

### Birth Preparedness
- Importance of skilled birth attendance
- Emergency transportation planning
- Essential supplies for delivery
- Postpartum care planning

### Family Planning
- Spacing between pregnancies
- Available contraceptive methods
- Importance of preconception care

## Using Educational Animations
- Select culturally appropriate content
- Ensure animations match local context
- Use animations to explain complex concepts
- Follow up with discussion and questions
      `
    },
    referrals: {
      title: "Referrals and Follow-up Management",
      content: `
# Referral and Follow-up System

## When to Refer Immediately

### Emergency Referrals (Call Supervisor)
- Severe hypertension (>160/110)
- Active bleeding
- Signs of preeclampsia/eclampsia
- Severe anemia (Hb <7 g/dl)
- Mental health crisis

### Urgent Referrals (Within 24 hours)
- Moderate hypertension (140-159/90-109)
- Suspected gestational diabetes
- Persistent vomiting
- Signs of depression
- Fetal growth concerns

### Routine Referrals (Within 1 week)
- First prenatal visit
- Routine follow-up scheduling
- Vaccination needs
- Family planning counseling

## Referral Process

### 1. Document the Case
- Complete risk assessment
- Note specific concerns
- Include vital signs and symptoms
- Add your clinical observations

### 2. Contact Appropriate Level
- **Emergency**: Call supervisor immediately
- **Urgent**: Use priority communication channel
- **Routine**: Standard referral form

### 3. Follow-up Tracking
- Schedule return visit
- Set reminder for follow-up
- Track referral outcomes
- Update patient records

## Government System Integration

### Data Synchronization
- Upload patient data when online
- Sync referral status updates
- Download new protocols and guidelines
- Report system metrics

### Compliance Requirements
- Maintain accurate records
- Follow reporting schedules
- Ensure data privacy
- Complete required training modules
      `
    },
    "offline-mode": {
      title: "Offline Operations Guide",
      content: `
# Working Offline: Complete Guide

## Offline Capabilities

### What Works Offline
- Complete patient screening and assessment
- AI-powered risk analysis
- Educational content and animations
- Data storage and record keeping
- Follow-up scheduling
- Basic reporting functions

### What Requires Internet
- Data synchronization with government systems
- Software updates and new content
- Supervisor communication (unless using SMS)
- Real-time referral coordination

## Data Management

### Local Storage
- Patient records stored securely on device
- Encrypted data protection
- Automatic backup creation
- Storage capacity monitoring

### Synchronization Process
1. **Connect to Internet**: WiFi or mobile data
2. **Automatic Sync**: System uploads pending data
3. **Download Updates**: New protocols, content updates
4. **Conflict Resolution**: Handle any data conflicts
5. **Verification**: Confirm successful sync

## Best Practices for Offline Work

### Daily Routine
- Start day with full battery charge
- Check available storage space
- Review scheduled appointments
- Prepare necessary forms and materials

### Data Entry
- Complete all fields accurately
- Save frequently during data entry
- Use standardized terminology
- Double-check critical information

### Battery Management
- Carry portable charger
- Use power-saving mode when needed
- Close unnecessary applications
- Plan charging during breaks

## Troubleshooting Offline Issues

### Common Problems
- **Storage Full**: Delete old synced records
- **Battery Low**: Use power-saving features
- **App Crashes**: Restart application, check data integrity
- **Slow Performance**: Clear cache, restart device

### Data Recovery
- Access automatic backups
- Use data recovery tools
- Contact technical support
- Maintain paper backup for critical cases
      `
    },
    troubleshooting: {
      title: "Technical Troubleshooting",
      content: `
# Technical Support and Troubleshooting

## Common Technical Issues

### Application Problems

#### App Won't Start
1. Restart the device
2. Check available storage (need 500MB minimum)
3. Clear app cache
4. Reinstall if necessary

#### Slow Performance
1. Close other applications
2. Clear temporary files
3. Restart device
4. Check for software updates

#### Data Entry Issues
1. Ensure all required fields are completed
2. Check data format (dates, numbers)
3. Save frequently
4. Use standardized terminology

### Hardware Issues

#### Tablet Problems
- **Screen Issues**: Clean screen, check for cracks
- **Battery Problems**: Check charging cable, battery health
- **Storage Issues**: Delete old files, clear cache
- **Connectivity**: Check WiFi/mobile data settings

#### Peripheral Devices
- **Blood Pressure Monitor**: Check batteries, calibration
- **Weight Scale**: Ensure level surface, check batteries
- **Thermometer**: Clean sensor, check batteries

## Data Backup and Recovery

### Automatic Backups
- Daily local backups created automatically
- Weekly cloud backup when online
- Critical data backed up immediately
- Recovery options available for 30 days

### Manual Backup Process
1. Go to Settings > Data Management
2. Select "Create Backup"
3. Choose backup location (local/cloud)
4. Verify backup completion
5. Test restore process monthly

## Getting Help

### Self-Help Resources
- Built-in help documentation
- Video tutorials (when online)
- FAQ section
- Troubleshooting wizard

### Contact Support
- **Technical Issues**: Use in-app support chat
- **Medical Questions**: Contact supervisor
- **Emergency**: Use emergency contact system
- **Training**: Schedule refresher sessions

### Escalation Process
1. **Level 1**: Self-troubleshooting (15 minutes)
2. **Level 2**: Peer support (30 minutes)
3. **Level 3**: Technical support (1 hour)
4. **Level 4**: Supervisor intervention (immediate)

## Preventive Maintenance

### Daily Checks
- Battery level and charging
- Available storage space
- App functionality test
- Peripheral device status

### Weekly Maintenance
- Clear cache and temporary files
- Update software when online
- Backup critical data
- Clean device and peripherals

### Monthly Reviews
- Performance assessment
- Training needs evaluation
- Equipment condition check
- Process improvement suggestions
      `
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-8">
      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-green-600 px-6 py-8 text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-3xl">👩‍⚕️</span>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">
              Field Worker Guide
            </h2>
            <p className="text-blue-100">
              Complete guide for maternal health screening in underserved communities
            </p>
          </div>

          <div className="flex">
            {/* Sidebar Navigation */}
            <div className="w-1/4 bg-gray-50 p-6 border-r border-gray-200">
              <nav className="space-y-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setSelectedSection(section.id)}
                    className={`w-full text-left p-3 rounded-lg transition-colors duration-200 flex items-center ${
                      selectedSection === section.id
                        ? 'bg-blue-100 text-blue-700 border border-blue-200'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <span className="text-lg mr-3">{section.icon}</span>
                    <span className="font-medium">{section.title}</span>
                  </button>
                ))}
              </nav>

              <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <h4 className="font-semibold text-yellow-800 mb-2">Quick Actions</h4>
                <div className="space-y-2">
                  <button 
                    onClick={() => navigate("/pre-peg")}
                    className="w-full text-left text-sm text-yellow-700 hover:text-yellow-800 p-2 hover:bg-yellow-100 rounded"
                  >
                    → Start Pre-Delivery Screening
                  </button>
                  <button 
                    onClick={() => navigate("/post-del")}
                    className="w-full text-left text-sm text-yellow-700 hover:text-yellow-800 p-2 hover:bg-yellow-100 rounded"
                  >
                    → Start Post-Delivery Support
                  </button>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-8">
              <div className="prose max-w-none">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">
                  {content[selectedSection].title}
                </h1>
                <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {content[selectedSection].content}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex gap-4">
                <button 
                  onClick={() => navigate("/pre-peg")}
                  className="px-6 py-3 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-lg hover:from-pink-600 hover:to-red-600 transition-colors font-medium"
                >
                  Start Pre-Delivery Screening
                </button>
                <button 
                  onClick={() => navigate("/post-del")}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:from-blue-600 hover:to-purple-600 transition-colors font-medium"
                >
                  Start Post-Delivery Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}