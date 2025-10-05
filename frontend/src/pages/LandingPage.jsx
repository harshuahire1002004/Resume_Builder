import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutTemplate, Menu, X, ArrowRight, Zap, Download } from 'lucide-react';
import { landingPageStyles } from '../assets/dummystyle';
import { UserContext } from '../context/UserContext';
import { ProfileInfoCard } from '../components/Cards';
import Login from "../components/Login";
import SignUp from "../components/SignUp";
import Modal from '../components/Modal';



const LandingPage = () => {
  const navigate = useNavigate();
  const { user } = useContext(UserContext);


  const [openAuthModal, setOpenAuthModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('login');


  const handleCTA = () => {
    if (!user) {
      setOpenAuthModal(true);
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className={landingPageStyles.container}>
      {/* HEADER */}
      <header className={landingPageStyles.header}>
        <div className={landingPageStyles.headerContainer}>
          {/* Logo */}
          <div className={landingPageStyles.logoContainer}>
            <div className={landingPageStyles.logoIcon}>
              <LayoutTemplate className={landingPageStyles.logoIconInner} />
            </div>
            <span className={landingPageStyles.logoText}>ResumeXpert</span>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={landingPageStyles.mobileMenuButton}
          >
            {mobileMenuOpen ? (
              <X size={24} className={landingPageStyles.mobileMenuIcon} />
            ) : (
              <Menu size={24} className={landingPageStyles.mobileMenuIcon} />
            )}
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center">
            {user ? (
              <ProfileInfoCard />
            ) : (
              <button
                className={landingPageStyles.desktopAuthButton}
                onClick={() => setOpenAuthModal(true)}
              >
                <div className={landingPageStyles.desktopAuthButtonOverlay}></div>
                <span className={landingPageStyles.desktopAuthButtonText}>Get Started</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className={landingPageStyles.mobileMenu}>
            <div className={landingPageStyles.mobileMenuContainer}>
              {user ? (
                <div className={landingPageStyles.mobileUserInfo}>
                  <div className={landingPageStyles.mobileUserWelcome}>Welcome Back</div>
                  <button
                    className={landingPageStyles.mobileDashboardButton}
                    onClick={() => {
                      navigate('/dashboard');
                      setMobileMenuOpen(false);
                    }}
                  >
                    Go to Dashboard
                  </button>
                </div>
              ) : (
                <button
                  className={landingPageStyles.mobileAuthButton}
                  onClick={() => {
                    setOpenAuthModal(true);
                    setMobileMenuOpen(false);
                  }}
                >
                  Get Started
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* MAIN */}
      <main className={landingPageStyles.main}>
        {/* HERO SECTION */}
        <section className={landingPageStyles.heroSection}>
          <div className={landingPageStyles.heroGrid}>
            {/* LEFT */}
            <div className={landingPageStyles.heroLeft}>
              <div className={landingPageStyles.tagline}>Professional Resume Builder</div>
              <h1 className={landingPageStyles.heading}>
                <span className={landingPageStyles.headingText}>Craft</span>{' '}
                <span className={landingPageStyles.headingGradient}>Professional</span>{' '}
                <span className={landingPageStyles.headingText}>Resume</span>
              </h1>
              <p className={landingPageStyles.description}>
                Create job-winning resume with expertly designed template. ATS-friendly,
                recruiter-approved, and tailored to your career goals.
              </p>

              {/* CTA BUTTONS */}
              <div className="flex flex-wrap items-center gap-4 mt-6">
                <button
                  className="bg-white text-violet-500 font-semibold rounded-full px-6 py-3 border border-violet-500 hover:bg-gray-100 transition"
                  onClick={handleCTA}
                >
                  View Template
                </button>
                <button
                  className="bg-white text-violet-600 font-semibold rounded-full px-6 py-3 flex items-center shadow-md hover:bg-gray-100 transition"
                  onClick={handleCTA}
                >
                  <span className="flex items-center gap-2">
                    Start Builder
                    <ArrowRight size={18} className="text-violet-600" />
                  </span>
                </button>
              </div>

              {/* Stats */}
              <div className={landingPageStyles.statsContainer}>
                {[
                  { value: '50K+', label: 'Resumes Created', gradient: 'from-violet-600 to-fuchsia-600' },
                  { value: '4.9★', label: 'User Rating', gradient: 'from-orange-500 to-red-500' },
                  { value: '5 Min', label: 'Build Time', gradient: 'from-emerald-500 to-teal-500' }
                ].map((stat, idx) => (
                  <div className={landingPageStyles.statItem} key={idx}>
                    <div className={`${landingPageStyles.statNumber} ${stat.gradient}`}>{stat.value}</div>
                    <div className={landingPageStyles.statLabel}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT SVG */}
             {/* Right Content - SVG Illustration */}
                        <div className={landingPageStyles.heroIllustration}>
                            <div className={landingPageStyles.heroIllustrationBg}></div>
                            <div className={landingPageStyles.heroIllustrationContainer}>
                                <svg
                                    viewBox="0 0 400 500"
                                    className={landingPageStyles.svgContainer}
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    {/* Background */}
                                    <defs>
                                        <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#8b5cf6" />
                                            <stop offset="100%" stopColor="#d946ef" />
                                        </linearGradient>
                                        <linearGradient id="cardGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#ffffff" />
                                            <stop offset="100%" stopColor="#f8fafc" />
                                        </linearGradient>
                                    </defs>

                                    {/* SVG elements */}
                                    <rect x="50" y="50" width="300" height="400" rx="20" className={landingPageStyles.svgRect} />
                                    <circle cx="120" cy="120" r="25" className={landingPageStyles.svgCircle} />
                                    <rect x="160" y="105" width="120" height="8" rx="4" className={landingPageStyles.svgRectPrimary} />
                                    <rect x="160" y="120" width="80" height="6" rx="3" className={landingPageStyles.svgRectSecondary} />
                                    <rect x="70" y="170" width="260" height="4" rx="2" className={landingPageStyles.svgRectLight} />
                                    <rect x="70" y="185" width="200" height="4" rx="2" className={landingPageStyles.svgRectLight} />
                                    <rect x="70" y="200" width="240" height="4" rx="2" className={landingPageStyles.svgRectLight} />
                                    <rect x="70" y="230" width="60" height="6" rx="3" className={landingPageStyles.svgRectPrimary} />
                                    <rect x="70" y="250" width="40" height="15" rx="7" className={landingPageStyles.svgRectSkill} />
                                    <rect x="120" y="250" width="50" height="15" rx="7" className={landingPageStyles.svgRectSkill} />
                                    <rect x="180" y="250" width="45" height="15" rx="7" className={landingPageStyles.svgRectSkill} />
                                    <rect x="70" y="290" width="80" height="6" rx="3" className={landingPageStyles.svgRectSecondary} />
                                    <rect x="70" y="310" width="180" height="4" rx="2" className={landingPageStyles.svgRectLight} />
                                    <rect x="70" y="325" width="150" height="4" rx="2" className={landingPageStyles.svgRectLight} />
                                    <rect x="70" y="340" width="200" height="4" rx="2" className={landingPageStyles.svgRectLight} />

                                    {/* Animated elements */}
                                    <circle cx="320" cy="100" r="15" className={landingPageStyles.svgAnimatedCircle}>
                                        <animateTransform
                                            attributeName="transform"
                                            type="translate"
                                            values="0,0; 0,-10; 0,0"
                                            dur="3s"
                                            repeatCount="indefinite"
                                        />
                                    </circle>
                                    <rect x="30" y="300" width="12" height="12" rx="6" className={landingPageStyles.svgAnimatedRect}>
                                        <animateTransform
                                            attributeName="transform"
                                            type="translate"
                                            values="0,0; 5,0; 0,0"
                                            dur="2s"
                                            repeatCount="indefinite"
                                        />
                                    </rect>
                                    <polygon points="360,200 370,220 350,220" className={landingPageStyles.svgAnimatedPolygon}>
                                        <animateTransform
                                            attributeName="transform"
                                            type="rotate"
                                            values="0 360 210; 360 360 210; 0 360 210"
                                            dur="4s"
                                            repeatCount="indefinite"
                                        />
                                    </polygon>
                                </svg>
                            </div>
                        </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className={landingPageStyles.featuresSection}>
          <div className={landingPageStyles.featuresHeader}>
            <h2 className={landingPageStyles.featureTitle}>
              Why choose <span className={landingPageStyles.featuresTitleGradient}>ResumeXpert?</span>
            </h2>
            <p className={landingPageStyles.featureSubtitle}>
              Everything you need to create a professional resume that stands out
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {[
              {
                icon: <Zap className="w-6 h-6" />,
                title: 'Lightning Fast',
                description: 'Create professional resumes in under 5 minutes.',
                bg: 'bg-violet-500'
              },
              {
                icon: <LayoutTemplate className="w-6 h-6" />,
                title: 'Pro Templates',
                description: 'Choose from dozens of recruiter-approved templates.',
                bg: 'bg-pink-500'
              },
              {
                icon: <Download className="w-6 h-6" />,
                title: 'Instant Export',
                description: 'Download high-quality PDFs instantly.',
                bg: 'bg-orange-500'
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition-all">
                <div className={`w-12 h-12 flex items-center justify-center rounded-full text-white mb-4 ${feature.bg}`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA SECTION */}
        <section className={landingPageStyles.ctaSection}>
          <div className={landingPageStyles.ctaContainer}>
            <div className={landingPageStyles.ctaCard}>
              <div className={landingPageStyles.ctaCardBg}></div>
              <div className={landingPageStyles.ctaCardContent}>
                <h2 className={landingPageStyles.ctaTitle}>
                  Ready to build your{' '}
                  <span className={landingPageStyles.ctaTitleGradient}>Standout Resume?</span>
                </h2>
                <p className={landingPageStyles.ctaDescription}>
                  Join thousands of professionals who landed their dream jobs using our platform.
                </p>
                <div className="flex justify-center mt-6">
                  <button
                    className="bg-white text-violet-600 font-semibold rounded-full px-6 py-3 flex items-center shadow-md hover:bg-gray-100 transition"
                    onClick={handleCTA}
                  >
                    <span className="flex items-center gap-2">
                      Start Builder Now
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className={landingPageStyles.footer}>
        <div className={landingPageStyles.footerContainer}>
          <div className={landingPageStyles.footerText}>
           
             
          </div>
        </div>
      </footer>
      {/* MODAL FOR LOGIN AND SIGNUP */}
<Modal isOpen={openAuthModal} onClose={() => {
  setOpenAuthModal(false);
  setCurrentPage("login");
}} hideHeader>
  <div>
    {currentPage === 'login' && <Login setCurrentPage={setCurrentPage} />}
    {currentPage === 'signup' && <SignUp setCurrentPage={setCurrentPage} />}
  </div>
</Modal>

    </div>
  );
};

export default LandingPage;
