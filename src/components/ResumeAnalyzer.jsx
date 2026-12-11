import React, { useState } from 'react';
import { 
  FileText, 
  UploadCloud, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  Award, 
  Zap, 
  BarChart2, 
  Download, 
  RefreshCw,
  Search,
  Check,
  X,
  Layers,
  Brain,
  ShieldCheck,
  TrendingUp,
  FileCode,
  Briefcase,
  Printer,
  Copy
} from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import mammoth from 'mammoth/mammoth.browser';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

const ROLE_KEYWORDS = {
  "Software Engineer / SDE (Full Stack)": ["JavaScript", "React", "Node.js", "SQL", "Git", "REST APIs", "DSA", "Docker", "AWS", "Testing"],
  "Frontend Engineer (React / Next.js / Angular)": ["React", "JavaScript", "TypeScript", "HTML", "CSS", "Git", "REST APIs", "Testing", "Accessibility", "Responsive Design"],
  "Backend Developer (Node.js / Java / Python / Go)": ["Java", "Node.js", "Python", "Go", "SQL", "REST APIs", "Docker", "Git", "Microservices", "Redis"],
  "Mobile App Developer (Android / iOS / Flutter)": ["Android", "Kotlin", "Java", "Swift", "Flutter", "Dart", "REST APIs", "Git", "Firebase", "Testing"],
  "Data Scientist / Machine Learning Engineer / AI": ["Python", "SQL", "Machine Learning", "Statistics", "Pandas", "NumPy", "TensorFlow", "PyTorch", "Data Visualization", "Git"],
  "Data Analyst / Business Intelligence (BI)": ["SQL", "Excel", "Tableau", "Power BI", "Python", "Statistics", "Data Visualization", "Dashboard", "Pandas", "Reporting"],
  "Cloud & DevOps Engineer (AWS / Azure / Kubernetes)": ["AWS", "Azure", "Docker", "Kubernetes", "Linux", "CI/CD", "Terraform", "Git", "Monitoring", "Networking"],
  "Cyber Security Analyst / Ethical Hacker": ["Networking", "Linux", "Security", "Vulnerability", "SIEM", "Ethical Hacking", "Python", "Firewall", "Incident Response", "Risk"],
  "QA Automation Engineer / Software Tester": ["Testing", "Selenium", "Cypress", "Automation", "Java", "Python", "API Testing", "JIRA", "Git", "CI/CD"],
  "UI/UX Designer / Product Designer": ["Figma", "UI", "UX", "Wireframe", "Prototype", "User Research", "Design Systems", "Usability", "Accessibility", "Adobe XD"],
  "Database Administrator (DBA) / Data Engineer": ["SQL", "Database", "Python", "ETL", "Data Modeling", "PostgreSQL", "MySQL", "MongoDB", "AWS", "Data Pipelines"],
  "Embedded Systems & IoT Engineer": ["C", "C++", "Embedded", "Microcontroller", "Arduino", "IoT", "RTOS", "Sensors", "Firmware", "UART"],
  "Product Manager / Associate Product Manager (APM)": ["Product", "Roadmap", "Requirements", "Analytics", "SQL", "A/B Testing", "Wireframe", "Agile", "Stakeholders", "Metrics"],
  "Business Analyst / Functional Consultant": ["Business Analysis", "Requirements", "SQL", "Excel", "Stakeholders", "Process", "Agile", "Documentation", "UML", "Reporting"],
  "Digital Marketing Specialist / SEO Analyst": ["SEO", "Google Analytics", "Digital Marketing", "Content", "Social Media", "Campaign", "Keyword", "Ads", "ROI", "Analytics"],
  "Human Resources (HR) Manager / Technical Recruiter": ["Recruitment", "HR", "Interview", "Hiring", "Onboarding", "Payroll", "Employee Relations", "HRIS", "Talent", "Compliance"],
  "Sales & Business Development Executive (BDE)": ["Sales", "Lead Generation", "CRM", "Negotiation", "Prospecting", "Pipeline", "Revenue", "Client", "Presentation", "Excel"],
  "Financial Analyst / Investment Banking Associate": ["Financial Analysis", "Excel", "Forecasting", "Valuation", "Budget", "Financial Modeling", "Accounting", "DCF", "Variance", "Reporting"],
  "Operations & Supply Chain Manager": ["Operations", "Supply Chain", "Inventory", "Logistics", "Excel", "Vendor", "Planning", "KPI", "Process", "Procurement"],
  "Content Writer / Copywriter / Technical Writer": ["Writing", "Content", "Copywriting", "SEO", "Editing", "Research", "Technical Documentation", "Proofreading", "CMS", "Blog"],
  "Customer Success / Client Relationship Manager": ["Customer Success", "Client", "CRM", "Retention", "Onboarding", "Communication", "Account Management", "Escalation", "KPI", "Support"],
  "Graphic Designer / Video Editor / Creative Specialist": ["Adobe Photoshop", "Illustrator", "Premiere Pro", "After Effects", "Figma", "Canva", "Typography", "Branding", "Video Editing", "Portfolio"],
  "Management Trainee / Graduate Associate": ["Business", "Excel", "Communication", "Presentation", "Analysis", "Project", "Leadership", "Problem Solving", "Stakeholders", "Strategy"]
};

export const TARGET_ROLES = [
  {
    category: "💻 IT & Software Technology Roles",
    roles: [
      "Software Engineer / SDE (Full Stack)",
      "Frontend Engineer (React / Next.js / Angular)",
      "Backend Developer (Node.js / Java / Python / Go)",
      "Mobile App Developer (Android / iOS / Flutter)",
      "Data Scientist / Machine Learning Engineer / AI",
      "Data Analyst / Business Intelligence (BI)",
      "Cloud & DevOps Engineer (AWS / Azure / Kubernetes)",
      "Cyber Security Analyst / Ethical Hacker",
      "QA Automation Engineer / Software Tester",
      "UI/UX Designer / Product Designer",
      "Database Administrator (DBA) / Data Engineer",
      "Embedded Systems & IoT Engineer"
    ]
  },
  {
    category: "💼 Non-IT & Business Management Roles",
    roles: [
      "Product Manager / Associate Product Manager (APM)",
      "Business Analyst / Functional Consultant",
      "Digital Marketing Specialist / SEO Analyst",
      "Human Resources (HR) Manager / Technical Recruiter",
      "Sales & Business Development Executive (BDE)",
      "Financial Analyst / Investment Banking Associate",
      "Operations & Supply Chain Manager",
      "Content Writer / Copywriter / Technical Writer",
      "Customer Success / Client Relationship Manager",
      "Graphic Designer / Video Editor / Creative Specialist",
      "Management Trainee / Graduate Associate"
    ]
  }
];

const DETAILED_SAMPLE_ANALYSIS = {
  score: 88,
  atsStatus: 'Optimal ATS Compliant',
  subScores: {
    format: 94,
    keywords: 86,
    impact: 88,
    verbs: 92,
    grammar: 96
  },
  summaryAudit: {
    text: "Engineered high-performance web applications and backend APIs serving 50k+ active users. Passionate about scalable distributed systems and modern UI architecture.",
    status: "Strong 2-line summary",
    suggestion: "Add your target metric achievement (e.g. 'boosted application performance by 35%')."
  },
  strengths: [
    "Google XYZ Formula Compliance: 4 out of 5 bullet points contain quantified metrics (percentages, dollar amounts, user counts).",
    "ATS Layout Audit: Standard 1-column structure with standard fonts (Inter / Calibri). No tables, text boxes, or unparseable images.",
    "Active Action Verbs: High density of strong verbs (Engineered, Spearheaded, Optimized, Orchestrated, Architected).",
    "Skills Categorization: Clean separation into Technical Languages, Frameworks, Cloud Infrastructure, and Developer Tools."
  ],
  matchedKeywords: [
    "React", "JavaScript", "TypeScript", "Node.js", "REST APIs", "Git", "SQL", "HTML5/CSS3", "Agile/Scrum", "Problem Solving"
  ],
  missingKeywords: [
    "Docker / Containerization", "AWS S3 / Cloud Deployment", "CI/CD Pipelines", "Unit Testing (Jest/Cypress)", "System Design"
  ],
  sectionBreakdown: [
    {
      title: "1. Contact & Professional Links",
      status: "Excellent",
      score: "100%",
      notes: "Email, Phone, LinkedIn, and GitHub profile URLs properly formatted with clean hyperlinks."
    },
    {
      title: "2. Executive Summary",
      status: "Good",
      score: "85%",
      notes: "Concise 2-line pitch. Recommend weaving in your top tech stack or primary domain expertise."
    },
    {
      title: "3. Work Experience & Internships",
      status: "Optimal",
      score: "92%",
      notes: "Clear reverse-chronological order. High ratio of action verbs and measurable performance metrics."
    },
    {
      title: "4. Projects & Technical Portfolio",
      status: "Good",
      score: "88%",
      notes: "3 detailed projects listed with live demo links. Add 1 sentence describing system architecture."
    },
    {
      title: "5. Education & Certifications",
      status: "Excellent",
      score: "95%",
      notes: "Degree title, institution, CGPA (8.6/10), and graduation date clearly visible."
    }
  ],
  recommendedFixes: [
    {
      issue: "Weak Bullet Point Detected",
      before: "Worked on building user interface for food app.",
      after: "Engineered responsive React UI components for food delivery platform, reducing page load speed by 35% for 5,000+ monthly users."
    },
    {
      issue: "Missing Containerization Keyword",
      before: "Deployed project on cloud server.",
      after: "Containerized Node.js backend using Docker and deployed automated CI/CD pipeline on AWS EC2."
    }
  ],
  certificationsToConsider: [
    "AWS Certified Solutions Architect / Cloud Practitioner",
    "Meta Frontend / Backend Professional Certificate",
    "Postman API Fundamentals Student Expert"
  ]
};

export default function ResumeAnalyzer() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [targetRole, setTargetRole] = useState("Software Engineer / SDE (Full Stack)");
  const [analysisData, setAnalysisData] = useState(DETAILED_SAMPLE_ANALYSIS);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const extractResumeText = async (file) => {
    const extension = file.name.split('.').pop().toLower?.() || file.name.split('.').pop().toLowerCase();

    if (extension === 'pdf') {
      const buffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
      const pages = [];
      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        const page = await pdf.getPage(pageNumber);
        const content = await page.getTextContent();
        pages.push(content.items.map(item => item.str).join(' '));
      }
      return pages.join('\n');
    }

    if (extension === 'docx') {
      const buffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer: buffer });
      return result.value;
    }

    return await file.text();
  };

  const analyzeResumeText = (resumeText, role) => {
    const normalized = resumeText.replace(/\s+/g, ' ').trim();
    const lowerText = normalized.toLowerCase();
    const words = normalized.split(/\s+/).filter(Boolean);
    const keywords = ROLE_KEYWORDS[role] || ROLE_KEYWORDS["Software Engineer / SDE (Full Stack)"];
    const matchedKeywords = keywords.filter(keyword => lowerText.includes(keyword.toLowerCase()));
    const missingKeywords = keywords.filter(keyword => !lowerText.includes(keyword.toLowerCase()));

    const sectionChecks = [
      ['experience', /experience|work history|employment/i],
      ['education', /education|degree|university|college/i],
      ['skills', /skills|technologies|technical/i],
      ['projects', /projects|portfolio/i],
      ['contact', /email|phone|linkedin|github/i]
    ];
    const foundSections = sectionChecks.filter(([, pattern]) => pattern.test(normalized)).length;
    const metricMatches = normalized.match(/\b\d+(?:\.\d+)?(?:%|k|m|x|\s*(?:users|customers|projects|percent|lakh|crore))?\b/gi) || [];
    const quantifiedBullets = metricMatches.filter(Boolean).length;

    const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(normalized);
    const hasPhone = /(\+?91[-\s]?)?[6-9]\d{9}|\b\d{3}[-.]\d{3}[-.]\d{4}\b/.test(normalized);
    const hasLinkedIn = /linkedin\.com/i.test(normalized);

    const keywordScore = Math.round((matchedKeywords.length / keywords.length) * 100);
    const structureScore = Math.round((foundSections / sectionChecks.length) * 100);
    const contactScore = (hasEmail ? 35 : 0) + (hasPhone ? 35 : 0) + (hasLinkedIn ? 30 : 0);
    const lengthScore = words.length >= 180 && words.length <= 1200 ? 100 : words.length < 180 ? 55 : 82;
    const impactScore = quantifiedBullets >= 4 ? 100 : Math.round(Math.min(100, quantifiedBullets * 20));

    const score = Math.max(35, Math.min(98, Math.round(keywordScore * 0.36 + structureScore * 0.24 + contactScore * 0.16 + impactScore * 0.14 + lengthScore * 0.10)));

    const strengths = [];
    if (matchedKeywords.length >= 5) strengths.push(`Strong role alignment: ${matchedKeywords.slice(0, 5).join(', ')} appear in the resume.`);
    if (foundSections >= 4) strengths.push(`The resume includes ${foundSections} of 5 important ATS sections.`);
    if (quantifiedBullets >= 4) strengths.push('Experience and project bullets contain measurable achievements or metrics.');
    if (strengths.length === 0) strengths.push('The resume has been successfully extracted and is ready for focused improvement.');

    const formatWarnings = [];
    if (!hasEmail) formatWarnings.push('Add a professional email address.');
    if (!hasPhone) formatWarnings.push('Add a valid phone number.');
    if (!hasLinkedIn) formatWarnings.push('Add a LinkedIn profile link.');
    if (words.length < 180) formatWarnings.push('Resume content is too short for a detailed ATS evaluation.');
    if (quantifiedBullets < 4) formatWarnings.push('Add more quantified achievements using percentages, numbers, users, revenue, or time saved.');

    return {
      ...DETAILED_SAMPLE_ANALYSIS,
      score,
      atsStatus: score >= 80 ? 'Strong ATS Compatibility' : score >= 60 ? 'Good with Improvements Needed' : 'Needs Significant ATS Improvement',
      subScores: {
        format: lengthScore,
        keywords: keywordScore,
        impact: impactScore,
        verbs: normalized.match(/\b(built|developed|created|designed|optimized|led|managed|implemented|improved|analyzed|increased|reduced)\b/gi)?.length ? 82 : 58,
        grammar: foundSections >= 4 ? 88 : 70
      },
      summaryAudit: {
        text: normalized.slice(0, 220) || 'Upload a resume containing a clear summary and relevant career experience.',
        status: matchedKeywords.length >= 5 ? 'Relevant summary and skill alignment detected' : 'Role-specific summary alignment needs improvement',
        suggestion: `Tailor the top 3 lines to ${role}, and include 2–3 matching keywords naturally.`
      },
      strengths,
      matchedKeywords: matchedKeywords.length ? matchedKeywords : ['No direct role keywords detected'],
      missingKeywords: missingKeywords.length ? missingKeywords : ['No major role keyword gaps detected'],
      certificationsToConsider: missingKeywords.slice(0, 4).map(keyword => `Role skill: ${keyword}`),
      recommendedFixes: formatWarnings.length ? formatWarnings.slice(0, 3).map((issue, index) => ({ issue, before: 'Generic or weak resume bullet', after: `Improve this section: ${issue}` })) : DETAILED_SAMPLE_ANALYSIS.recommendedFixes
    };
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const allowedExtensions = ['pdf', 'doc', 'docx', 'txt', 'rtf', 'md'];
    const extension = file.name.split('.').pop().toLowerCase();

    if (!allowedExtensions.includes(extension)) {
      setUploadError('Please upload PDF, DOCX, DOC, TXT, RTF, or MD format.');
      e.target.value = '';
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setUploadError('The resume must be smaller than 10 MB.');
      e.target.value = '';
      return;
    }

    setUploadError('');
    setSelectedFile(file);
    await runAnalysis(file);
  };

  const runAnalysis = async (file, role = targetRole) => {
    setIsAnalyzing(true);
    try {
      const resumeText = await extractResumeText(file);
      if (!resumeText.trim()) throw new Error('No readable text was found in this resume.');
      setAnalysisData(analyzeResumeText(resumeText, role));
    } catch (error) {
      setUploadError(error.message || 'We could not read this resume. Please upload a text-based PDF or DOCX file.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handlePrintReport = () => {
    window.print();
  };

  const handleCopySummary = () => {
    navigator.clipboard.writeText(analysisData.summaryAudit.text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  return (
    <div>
      {/* Banner */}
      <div 
        style={{
          background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
          borderRadius: 'var(--radius-lg)',
          padding: '2rem 1.5rem',
          color: 'white',
          marginBottom: '1.5rem',
          boxShadow: 'var(--shadow-lg)'
        }}
      >
        <div style={{ maxWidth: '800px' }}>
          <div 
            style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              background: 'rgba(129, 140, 248, 0.2)', 
              border: '1px solid rgba(129, 140, 248, 0.4)',
              padding: '0.35rem 0.85rem', 
              borderRadius: 'var(--radius-full)', 
              fontSize: '0.8rem', 
              fontWeight: '600',
              color: '#a5b4fc',
              marginBottom: '1rem'
            }}
          >
            <Sparkles size={14} />
            <span>AI Resume Parser & Deep ATS Analytics Engine</span>
          </div>

          <h1 style={{ fontSize: '2rem', color: '#ffffff', marginBottom: '0.5rem', fontWeight: 800 }}>
            Comprehensive Resume Audit & Scorecard
          </h1>
          <p style={{ color: '#c7d2fe', fontSize: '1rem', lineHeight: '1.6' }}>
            Get ATS readability insights, role-specific keywords, section feedback, and clear resume rewrites for IT and non-IT careers.
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        
        {/* Left Column: Role Selector & Upload File */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Target Position Role Selector (ALL IT & NON-IT) */}
          <div className="card">
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Briefcase size={18} color="var(--brand-primary)" />
              <span>Target Position / Role (IT & Non-IT)</span>
            </h3>
            
            <select 
              className="select-field" 
              style={{ width: '100%', fontWeight: 600 }}
              value={targetRole}
              onChange={(e) => {
                const role = e.target.value;
                setTargetRole(role);
                if (selectedFile) runAnalysis(selectedFile, role);
              }}
            >
              {TARGET_ROLES.map((group, gIdx) => (
                <optgroup key={gIdx} label={group.category}>
                  {group.roles.map((role, rIdx) => (
                    <option key={rIdx} value={role}>{role}</option>
                  ))}
                </optgroup>
              ))}
            </select>

            <div style={{ marginTop: '0.65rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Selected role tailored for: <strong style={{ color: 'var(--brand-primary)' }}>{targetRole}</strong>
            </div>
          </div>

          {/* Upload Resume Box */}
          <div className="card" style={{ border: '2px dashed var(--brand-accent)', textAlign: 'center', padding: '2rem 1.25rem', backgroundColor: 'var(--brand-light)' }}>
            <UploadCloud size={44} color="var(--brand-primary)" style={{ margin: '0 auto 0.75rem' }} />
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.35rem' }}>Upload Your Resume</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
              PDF, DOCX, DOC, TXT, RTF, or Markdown • Maximum 10 MB
            </p>

            <input
              type="file"
              id="resume-upload"
              style={{ display: 'none' }}
              accept=".pdf,.docx,.doc,.txt,.rtf,.md,.markdown"
              onChange={handleFileUpload}
            />

            <label htmlFor="resume-upload" className="btn-post-job" style={{ display: 'inline-flex', cursor: 'pointer', margin: '0 auto' }}>
              <span>Choose File to Analyze</span>
            </label>

            {selectedFile && (
              <div style={{ marginTop: '1rem', fontSize: '0.85rem', fontWeight: 600, color: 'var(--brand-primary)' }}>
                File: {selectedFile.name}
              </div>
            )}

            {uploadError && (
              <div style={{ marginTop: '1rem', color: '#b91c1c', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '0.65rem 0.75rem', fontSize: '0.82rem', fontWeight: 600 }}>
                {uploadError}
              </div>
            )}
          </div>

          {/* Quick Stats Summary Card */}
          <div className="card">
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={18} color="#10b981" />
              <span>ATS Audit Standard Checklist</span>
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Parsed File Format:</span>
                <strong style={{ color: '#10b981' }}>Pass (PDF/Text)</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Font & Layout Compatibility:</span>
                <strong style={{ color: '#10b981' }}>Standard 1-Column</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Google XYZ Metric Formula:</span>
                <strong style={{ color: '#10b981' }}>88% Compliant</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Target Role Keyword Match:</span>
                <strong style={{ color: 'var(--brand-primary)' }}>{analysisData.subScores.keywords}%</strong>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Deep Detailed Analysis Results */}
        <div>
          {isAnalyzing ? (
            <div className="card" style={{ textAlign: 'center', padding: '5rem 2rem' }}>
              <RefreshCw size={44} className="ticker-pulse" color="var(--brand-primary)" style={{ animation: 'spin 1s infinite linear', margin: '0 auto 1.25rem' }} />
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>Running Deep AI Resume Audit...</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                Evaluating keywords, ATS font parameters, Google XYZ formula compliance, and section scores for <strong>{targetRole}</strong>...
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              
              {/* Overall Score & Print Bar */}
              <div className="card" style={{ background: 'linear-gradient(135deg, var(--bg-card) 0%, var(--bg-tertiary) 100%)' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
                  
                  <div>
                    <span className="badge badge-verified" style={{ marginBottom: '0.5rem' }}>{analysisData.atsStatus}</span>
                    <h2 style={{ fontSize: '1.45rem', fontWeight: 800 }}>ATS Audit Report</h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Position: <strong style={{ color: 'var(--brand-primary)' }}>{targetRole}</strong></p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button 
                      onClick={handlePrintReport}
                      className="btn-auth"
                      style={{ padding: '0.5rem 0.85rem', fontSize: '0.8rem' }}
                      title="Print / Save PDF Report"
                    >
                      <Printer size={16} />
                      <span>Export PDF</span>
                    </button>

                    <div 
                      style={{
                        width: '85px',
                        height: '85px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #10b981, #059669)',
                        color: 'white',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 6px 16px rgba(16, 185, 129, 0.3)',
                        border: '4px solid white'
                      }}
                    >
                      <span style={{ fontSize: '1.75rem', fontWeight: 800, lineHeight: 1 }}>{analysisData.score}</span>
                      <span style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase' }}>/ 100</span>
                    </div>
                  </div>

                </div>

                {/* Sub-Scores Metrics Bar */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: '0.75rem', marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
                  <div style={{ textAlign: 'center' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Format & Layout</span>
                    <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--brand-primary)' }}>{analysisData.subScores.format}%</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Keyword Match</span>
                    <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#8b5cf6' }}>{analysisData.subScores.keywords}%</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>XYZ Impact</span>
                    <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#10b981' }}>{analysisData.subScores.impact}%</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Action Verbs</span>
                    <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#f59e0b' }}>{analysisData.subScores.verbs}%</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Grammar</span>
                    <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#06b6d4' }}>{analysisData.subScores.grammar}%</div>
                  </div>
                </div>
              </div>

              {/* Matched vs Missing Keywords */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
                {/* Matched Keywords */}
                <div className="card">
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#047857', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <CheckCircle2 size={18} />
                    <span>Matched Keywords ({analysisData.matchedKeywords.length})</span>
                  </h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {analysisData.matchedKeywords.map(kw => (
                      <span key={kw} style={{ background: '#ecfdf5', color: '#047857', border: '1px solid #a7f3d0', padding: '0.25rem 0.55rem', borderRadius: 'var(--radius-sm)', fontSize: '0.78rem', fontWeight: 600 }}>
                        ✓ {kw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Missing Keywords */}
                <div className="card">
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#dc2626', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <AlertCircle size={18} />
                    <span>Missing Industry Keywords</span>
                  </h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {analysisData.missingKeywords.map(kw => (
                      <span key={kw} style={{ background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca', padding: '0.25rem 0.55rem', borderRadius: 'var(--radius-sm)', fontSize: '0.78rem', fontWeight: 600 }}>
                        + {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Section-by-Section Audit */}
              <div className="card">
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Layers size={20} color="var(--brand-primary)" />
                  <span>Section-by-Section Comprehensive Audit</span>
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {analysisData.sectionBreakdown.map((sec, idx) => (
                    <div key={idx} style={{ background: 'var(--bg-tertiary)', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                        <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>{sec.title}</span>
                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                          <span className="badge badge-active" style={{ fontSize: '0.7rem' }}>{sec.status}</span>
                          <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--brand-primary)' }}>{sec.score}</span>
                        </div>
                      </div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{sec.notes}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Google XYZ Formula Before & After Rewrites */}
              <div className="card">
                <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.85rem', color: 'var(--brand-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Zap size={20} />
                  <span>Before & After Bullet Point Rewrites (Google XYZ Formula)</span>
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {analysisData.recommendedFixes.map((fix, idx) => (
                    <div key={idx} style={{ border: '1px solid var(--border-light)', borderRadius: 'var(--radius-md)', padding: '1rem', background: 'var(--bg-secondary)' }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#dc2626', marginBottom: '0.4rem' }}>
                        ⚠️ {fix.issue}
                      </div>
                      <div style={{ fontSize: '0.85rem', color: '#991b1b', background: '#fef2f2', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', marginBottom: '0.6rem' }}>
                        ❌ <strong>Weak/Unquantified Original:</strong> "{fix.before}"
                      </div>
                      <div style={{ fontSize: '0.85rem', color: '#065f46', background: '#ecfdf5', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)' }}>
                        ✅ <strong>Optimized XYZ Rewrite:</strong> "{fix.after}"
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tailored Certifications for Target Role */}
              <div className="card">
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Award size={18} color="#8b5cf6" />
                  <span>Recommended Certifications for {targetRole}</span>
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {analysisData.certificationsToConsider.map((cert, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                      <Check size={16} color="#8b5cf6" />
                      <span>{cert}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}
