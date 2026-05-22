import { useState, useEffect } from 'react';
import { ChevronDown, Target, TrendingUp, Mail, Phone, Menu, Linkedin, Award, Users, Lightbulb, Rocket, ExternalLink, X } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const sections = ['hero', 'summary', 'experience', 'projects', 'skills', 'education', ...(papers.length > 0 ? ['papers'] : []), 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const summary = "Data Engineer with 4+ years of experience building and optimizing ETL pipelines, processing large-scale datasets and improving data reliability for 20+ stakeholders across enterprise teams. Engineered scalable Python and SQL-based data systems on Azure, reducing manual data preparation by 50% and enabling real-time analytics and self-service reporting. Delivered AI-powered data solutions and Power BI dashboards, automating workflows and accelerating decision-making for 50+ users across analytics and policy teams.";

  const experience = [
    {
      company: "International Monetary Fund (IMF)",
      role: "Data Engineer",
      location: "Remote, United States",
      dates: "Jul 2025 – Present",
      highlights: [
        "Engineered and enhanced Python-based ETL pipelines processing enterprise datasets, improving data throughput and ensuring reliable delivery for 3 business teams and 20+ economists.",
        "Architected a scalable Python data platform using pandas and NumPy to automate preprocessing and transformation, accelerating data preparation by 50%+ for analytics workflows.",
        "Implemented end-to-end data reliability frameworks including monitoring, logging, and validation checks, reducing pipeline failures by 30% and improving observability across production analytics systems.",
        "Developed Power BI analytics solutions and optimized reporting pipelines, enabling self-service analytics for 20+ stakeholders and eliminating recurring manual reporting cycles.",
        "Designed and deployed an AI-powered support agent using Microsoft Copilot Studio and Power Automate, integrating enterprise APIs to automate high-frequency workflows and accelerate internal request resolution."
      ]
    },
    {
      company: "World Bank Group",
      role: "Analytics Engineer – AI & Data Tools",
      location: "Washington, D.C.",
      dates: "Mar 2025 – Sep 2025",
      highlights: [
        "Engineered Python and Streamlit applications on Azure, delivering scalable analytics tools that automated workflows and served 50+ policy analysts across research teams.",
        "Architected semantic search and LLM-driven workflows using Sentence Transformers and GPT APIs, reducing document processing time by 50%+ across 50+ users.",
        "Integrated 5+ enterprise APIs and data sources into AI-driven applications, enabling real-time data access and self-service analytics for 50+ policy and research users.",
        "Deployed production-grade applications on Azure using version control and CI/CD practices, improving deployment reliability and supporting scalable, high-availability AI analytics systems."
      ]
    },
    {
      company: "OneMain Financial",
      role: "Data Analyst Intern",
      location: "Wilmington, DE",
      dates: "Jun 2024 – Aug 2024",
      highlights: [
        "Executed large-scale SQL analysis in Snowflake on high-volume loan datasets, uncovering delinquency and credit risk patterns that informed risk monitoring strategies for senior leadership.",
        "Developed 4 KPI dashboards and streamlined reporting workflows, delivering actionable insights and replacing recurring manual reporting for leadership decision-making.",
        "Conducted exploratory data analysis on loan datasets and helped develop a strategy for joint loan applications, supporting improved credit risk decision-making."
      ]
    },
    {
      company: "Accenture",
      role: "Software Engineering Analyst",
      location: "Pune, India",
      dates: "Jan 2021 – May 2023",
      highlights: [
        "Created backend services and REST APIs using .NET, SQL, and MongoDB, enabling scalable data exchange across 5+ client systems and supporting enterprise-grade application performance.",
        "Optimized data storage and query performance across SQL and MongoDB systems, improving data retrieval efficiency and supporting high-volume transactional workloads in production environments.",
        "Implemented Splunk-based monitoring and observability frameworks, accelerating root cause analysis and reducing production issue resolution time by 30% across distributed services."
      ]
    }
  ];

  const projects = [
    {
      title: "Sales Forecasting Engine",
      subtitle: "Python, XGBoost, Random Forest & Time-Series Modeling",
      category: "Machine Learning",
      introduction: "Created time-series features and trained XGBoost and Random Forest models to forecast sales across 280+ retail stores with 85% prediction accuracy.",
      problem: "Retail sales forecasting across high-variance store segments required more stable prediction logic and better feature engineering to support planning decisions.",
      objective: "Build a forecasting engine that improves prediction accuracy, model stability, and sales planning visibility across hundreds of retail stores.",
      methodology: [
        "Created time-series features from historical sales patterns.",
        "Trained XGBoost and Random Forest models for store-level forecasting.",
        "Executed cross-validation and hyperparameter tuning to improve generalization."
      ],
      results: [
        "Forecasted sales across 280+ retail stores.",
        "Achieved 85% prediction accuracy.",
        "Improved model stability across high-variance store segments."
      ],
      conclusion: "Delivered a predictive forecasting workflow that strengthened sales planning and model reliability.",
      link: ""
    },
    {
      title: "Semantic Search & AI Retrieval Platform",
      subtitle: "Python, FAISS, Sentence Transformers, GCP & GPT API",
      category: "AI Retrieval",
      introduction:
        "Built a semantic search engine over 50,000+ documents using Sentence Transformers and FAISS, enabling high-speed vector-based information retrieval on GCP.",
      problem:
        "Large document collections made it difficult for users to retrieve contextually relevant information and convert it into concise, usable insights.",
      objective:
        "Create a vector-based search and AI insight layer that reduces time-to-insight across large-scale document repositories.",
      methodology: [
        "Generated semantic embeddings using Sentence Transformers.",
        "Indexed 50,000+ documents with FAISS for fast vector search.",
        "Implemented a GPT-driven insight extraction layer for concise, context-aware outputs."
      ],
      results: [
        "Enabled high-speed vector-based retrieval across 50,000+ documents.",
        "Reduced time-to-insight for end users.",
        "Delivered concise, context-aware AI outputs at scale."
      ],
      conclusion:
        "Built an AI retrieval platform that made large document repositories faster and easier to search, summarize, and use.",
      link: ""
    }
  ];

  const skillCategories = [
    {
      icon: Target,
      title: 'Programming & Libraries',
      skills: ['Python', 'SQL', 'R', 'pandas', 'NumPy', 'XGBoost', 'Random Forest', 'Time-Series Modeling']
    },
    {
      icon: TrendingUp,
      title: 'Data Engineering & Analytics',
      skills: ['ETL Pipelines', 'Data Cleaning', 'Data Transformation', 'Data Validation', 'Exploratory Data Analysis', 'Statistical Analysis', 'Power BI', 'Tableau', 'Plotly', 'KPI Dashboards', 'Automated Reporting']
    },
    {
      icon: Users,
      title: 'ML, AI & Search',
      skills: ['Predictive Modeling', 'Time-Series Forecasting', 'Sentence Transformers', 'Streamlit', 'FAISS', 'GPT APIs', 'Semantic Search', 'Vector Search']
    },
    {
      icon: Lightbulb,
      title: 'Cloud & Developer Tools',
      skills: ['Snowflake', 'Microsoft Azure', 'Azure DevOps', 'Git', 'GitHub', 'CI/CD', 'Version Control']
    }
  ];

  const education = [
    {
      school: "University of Maryland, College Park",
      degree: "Master of Science in Business Analytics",
      location: "College Park, MD",
      dates: "Dec 2024",
      details: "Graduate education focused on business analytics, data systems, and decision-oriented reporting."
    },
    {
      school: "University of Pune",
      degree: "Bachelor of Engineering in Information Technology",
      location: "Pune, India",
      dates: "May 2020",
      details: "Undergraduate education in information technology, software engineering, databases, and application development."
    }
  ];
  const papers = [
    // Add your published papers below. Example format:
    // { title: "Paper Title", publication: "Journal/Conference Name", year: "2024", link: "https://..." },
  ];

  const certifications = [
    {
    title: "Data Engineering & Analytics Systems",
    platform: "Professional Focus",
    description: "Applied experience in Python, SQL, Azure, ETL pipelines, Power BI, semantic search, and AI-powered analytics tools.",
    link: ""
    }
    ];

  return (
    <div className="min-h-screen bg-cream overflow-x-auto">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-md border-b border-brown/20">
        <div className="max-w-6xl mx-auto px-6 py-4">

          <div className="flex items-center justify-between">

            {/* Logo */}
            <div className="text-xl md:text-2xl font-display text-black tracking-wide">
              RAJAT RAVINDRA MARATHE
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                { id: 'projects', label: 'Projects' },
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                ...(papers.length > 0 ? [{ id: 'papers', label: 'Papers' }] : []),
                { id: 'certifications', label: 'Certificate' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-light tracking-wide transition-colors duration-300 ${activeSection === item.id
                    ? "text-black font-medium"
                    : "text-brown hover:text-black"
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden text-black"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>

          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 flex flex-col space-y-4 border-t border-brown/20 pt-4">

              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                { id: 'projects', label: 'Projects' },
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                ...(papers.length > 0 ? [{ id: 'papers', label: 'Papers' }] : []),
                { id: 'certifications', label: 'Certificate' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id)
                    setMobileMenuOpen(false)
                  }}
                  className="text-left text-brown hover:text-black transition"
                >
                  {item.label}
                </button>
              ))}

            </div>
          )}

        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>

            <div className="mb-12">
              <img
                src="images/image.png"
                alt="Rajat Ravindra Marathe"
                className="w-36 h-36 rounded-full mx-auto mb-6 object-cover border-4 border-brown/30 shadow-lg"
              />
            </div>
            <h1 className="text-5xl md:text-6xl font-display text-black mb-6 tracking-wide">
              RAJAT RAVINDRA MARATHE
            </h1>
            <div className="text-lg text-brown mb-2 font-light tracking-widest">
              Data Engineer · Python, SQL, Azure · ETL Pipelines & Analytics Systems
            </div>
            <div className="text-sm uppercase tracking-[0.3em] text-brown/80 mb-1">
              COLLEGE PARK, MD, USA
            </div>
            <div className="w-24 h-0.5 bg-brown mx-auto mb-10"></div>
            <p className="text-lg text-brown mb-10 max-w-4xl mx-auto leading-relaxed font-light">
              {summary}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button
                onClick={() => scrollToSection('experience')}
                className="bg-black text-white px-10 py-4 font-light tracking-wide hover:bg-brown transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                🚀 VIEW EXPERIENCE
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border border-black text-black px-10 py-4 font-light tracking-wide hover:bg-black hover:text-white transition-all duration-300"
              >
                📬 CONTACT
              </button>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16 text-center">
            {[
              { label: 'DATA PREP REDUCED', value: '50%+', detail: 'Python ETL Automation' },
              { label: 'STAKEHOLDERS SERVED', value: '20+', detail: 'Self-Service Analytics' },
              { label: 'DOCUMENTS SEARCHED', value: '50,000+', detail: 'AI Retrieval Platform' }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-sm shadow-sm border border-brown/10">
                <div className="text-xs tracking-widest text-brown/70 mb-2">{stat.label}</div>
                <div className="text-3xl font-display text-black mb-1">{stat.value}</div>
                <div className="text-sm text-brown font-light">{stat.detail}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <ChevronDown
              className="w-6 h-6 text-brown/60 mx-auto animate-bounce cursor-pointer hover:text-black transition-colors"
              onClick={() => scrollToSection('summary')}
            />
          </div>
        </div>
      </section>

      {/* Summary Section */}
      <section id="summary" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">SUMMARY</h2>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Data engineer specializing in Python, SQL, Azure, ETL pipelines, analytics systems, Power BI dashboards, AI-powered data tools, and scalable self-service reporting.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Target,
                title: 'ETL Engineering',
                detail: 'Build and optimize Python and SQL-based ETL pipelines, data transformations, validation checks, monitoring, and reliable analytics delivery workflows.'
              },
              {
                icon: Rocket,
                title: 'Analytics Systems',
                detail: 'Develop Power BI dashboards, Streamlit apps, Snowflake analyses, and self-service reporting systems for economists, analysts, and leadership users.'
              },
              {
                icon: Lightbulb,
                title: 'AI Data Tools',
                detail: 'Design semantic search, LLM-driven workflows, GPT API integrations, and AI-powered automation that reduce document processing and request resolution time.'
              }
            ].map((card, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10 text-center">
                <div className="w-14 h-14 bg-black mx-auto mb-6 flex items-center justify-center">
                  <card.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-display text-black mb-4 tracking-wide">{card.title.toUpperCase()}</h3>
                <p className="text-brown leading-relaxed font-light">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">WORK EXPERIENCE</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Data engineering, analytics engineering, data analysis, and backend systems experience across IMF, World Bank Group, OneMain Financial, and Accenture.
            </p>
          </div>
          <div className="space-y-10">
            {experience.map((role, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{role.role}</h3>
                    <p className="text-brown font-medium">{role.company}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {role.location} · {role.dates}
                  </div>
                </div>
                <ul className="space-y-3">
                  {role.highlights.map((highlight, i) => (
                    <li key={i} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                {role.highlightsLink && (
                  <div className="mt-4 flex items-center text-brown hover:text-black transition-colors hover:underline">
                    <span className="text-sm font-light">View Highlights</span>
                    <a href={role.highlightsLink} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                    </a>
                  </div>
                )}

                {role.certificateLink && (
                  <div className="mt-2 flex items-center text-brown hover:text-black transition-colors hover:underline">
                    <span className="text-sm font-light">View Certificate</span>
                    <a href={role.certificateLink} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">PROJECTS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Machine learning forecasting, semantic search, AI retrieval, ETL, and analytics systems projects.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-cream p-6 rounded-sm hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                onClick={() => setSelectedProject(index)}
              >
                <div className="mb-3">
                  <span className="text-xs font-medium text-brown bg-white px-3 py-1 tracking-wide">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-display text-black mb-3 tracking-wide leading-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-brown mb-4 font-light">
                  {project.subtitle}
                </p>
                <p className="text-brown leading-relaxed font-light text-sm line-clamp-3">
                  {project.introduction}
                </p>
                
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-brown font-light">
              Interested in ETL, analytics systems, forecasting, or AI retrieval details?
              <button
                onClick={() => scrollToSection('contact')}
                className="text-black ml-1 font-regular italic"
              >
                Reach out for comprehensive project details.
              </button>
            </p>
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm">
            <div className="sticky top-0 bg-white border-b border-brown/20 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-display text-black tracking-wide">
                {projects[selectedProject].title}
              </h2>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-brown hover:text-black transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              <div>
                <span className="text-sm font-medium text-brown bg-cream px-3 py-1 tracking-wide">
                  {projects[selectedProject].category}
                </span>
                <p className="text-brown font-light mt-2">
                  {projects[selectedProject].subtitle}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">INTRODUCTION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].introduction}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">PROBLEM STATEMENT</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].problem}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">OBJECTIVE</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].objective}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">METHODOLOGY</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].methodology.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">RESULTS</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].results.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">CONCLUSION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].conclusion}
                </p>
              </div>
              {projects[selectedProject].link && (
                <div>
                  <h3 className="text-lg font-display text-black mb-3 tracking-wide">
                    {projects[selectedProject].subtitle?.includes('Capstone') ? 'PRESENTATION DECK (PDF)' : 'LINK'}
                  </h3>
                  <a
                    href={projects[selectedProject].link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brown leading-relaxed font-light hover:text-black transition-colors hover:underline inline-flex items-center"
                  >
                    {projects[selectedProject].subtitle?.includes('Capstone') ? 'View Presentation Deck (PDF)' : 'View Project'}
                    <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">SKILLS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Python, SQL, Azure, ETL pipelines, analytics, machine learning, BI, and AI search expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {skillCategories.map((category, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-black mx-auto mb-8 flex items-center justify-center">
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-display text-black mb-6 tracking-wide">{category.title.toUpperCase()}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-sm text-brown font-light">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display text-black mb-6 tracking-wide">EDUCATION</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{edu.school}</h3>
                    <p className="text-brown font-medium">{edu.degree}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {edu.location} · {edu.dates}
                  </div>
                </div>
                <p className="text-brown leading-relaxed font-light">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Papers Published Section */}
      {papers.length > 0 && (
      <section id="papers" className="py-24 bg-cream">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display text-black mb-6 tracking-wide">PAPERS PUBLISHED</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Research and publications in product management, AI, and technology.
            </p>
          </div>
          <div className="space-y-8">
            {papers.map((paper, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <h3 className="text-xl font-display text-black tracking-wide mb-2">{paper.title}</h3>
                <p className="text-brown font-medium mb-2">{paper.publication} · {paper.year}</p>
                <a
                  href={paper.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brown font-light hover:text-black transition-colors hover:underline inline-flex items-center"
                >
                  View Paper <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Certifications Section */}
      <section id="certifications" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display text-black mb-6 tracking-wide">CERTIFICATIONS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <h3 className="text-2xl font-display text-black tracking-wide">{cert.title}</h3>
                <p className="text-brown font-medium">{cert.platform}</p>
                <p className="text-brown leading-relaxed font-light">{cert.description}</p>
                {cert.link && (
                  <a href={cert.link} target="_blank" rel="noopener noreferrer" className="text-brown leading-relaxed font-light hover:text-black transition-colors hover:underline">
                    View Certificate <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display mb-8 tracking-wide">CONTACT</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-xl text-white/80 max-w-3xl mx-auto font-light">
              Let's discuss Python ETL pipelines, Azure data systems, Power BI analytics, semantic search, or data engineering opportunities.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-8 max-w-md mx-auto">
            <div className="flex items-center">
              <Phone className="w-6 h-6 text-brown mr-6" />
              <a
                href="tel:+12404688823"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                +1 (240) 468-8823
              </a>
            </div>
            <div className="flex items-center">
              <Linkedin className="w-6 h-6 text-brown mr-6" />
              <a
                href="https://www.linkedin.com/in/rajat-r-marathe/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
            <div className="flex items-center">
              <Mail className="w-6 h-6 text-brown mr-6" />
              <a
                href="mailto:maratherajat98@gmail.com"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                maratherajat98@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brown text-white/80 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="font-light tracking-wide">
            © 2025 Rajat Ravindra Marathe · Data Engineering & Analytics Systems.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
