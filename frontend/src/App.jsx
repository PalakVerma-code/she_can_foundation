import { useState } from 'react';

function App() {
  // Theme state: light or dark
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark';
    }
    return false;
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [backendError, setBackendError] = useState('');

  // Handle dark mode toggle
  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const newMode = !prev;
      localStorage.setItem('theme', newMode ? 'dark' : 'light');
      return newMode;
    });
  };

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Perform Validation
  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Please enter a valid email address';
      }
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);
    setBackendError('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('http://localhost:5000/api/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('error');
        setBackendError(data.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      console.error('Submission error:', err);
      setSubmitStatus('error');
      setBackendError('Unable to connect to the server. Please check if backend is running.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col justify-between selection:bg-purple-100 dark:selection:bg-purple-900 selection:text-purple-800 dark:selection:text-purple-200 font-sans transition-colors duration-300">
        
        {/* Header / Navbar */}
        <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-slate-950/80 border-b border-slate-100 dark:border-slate-900 shadow-sm transition-all duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
            
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md shadow-purple-200 dark:shadow-none overflow-hidden shrink-0">
                <img 
                  src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,fit=crop/Aq2NJ23MzBH2rx2j/she-YlenJon1O7ieeEoa.jpg" 
                  alt="She Can Logo" 
                  className="w-10 h-10 object-cover"
                />
              </div>
              <div>
                <span className="font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-purple-800 via-pink-600 to-purple-600 dark:from-purple-400 dark:via-pink-400 dark:to-purple-400 bg-clip-text text-transparent">
                  She Can
                </span>
                <span className="block text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                  Foundation
                </span>
              </div>
            </div>

            {/* Navigation links */}
            <nav className="hidden md:flex space-x-8 text-sm font-medium text-slate-600 dark:text-slate-350">
              <a href="#about" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">About Us</a>
              <a href="#programs" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Programs</a>
              <a href="#journey" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Our Journey</a>
              <a href="#contact" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Contact</a>
            </nav>

            {/* Right Header Side - Toggle Mode & Button */}
            <div className="flex items-center space-x-4">
              
              {/* Dark Mode Toggle Button */}
              <button
                onClick={toggleDarkMode}
                type="button"
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 transition-all duration-300 text-slate-600 dark:text-slate-300 cursor-pointer"
                title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {darkMode ? (
                  // Sun Icon
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m0 13.5V21M4.22 4.22l1.58 1.58m12.42 12.42l1.58 1.58M3 12h2.25m13.5 0H21m-2.23-7.78l-1.58 1.58m-12.42 12.42l-1.58 1.58M12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z" />
                  </svg>
                ) : (
                  // Moon Icon
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
                  </svg>
                )}
              </button>

              <a
                href="#contact"
                className="inline-flex items-center justify-center px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 transition-all duration-300 hover:scale-105 shadow-md shadow-purple-200 dark:shadow-none"
              >
                Get Involved
              </a>
            </div>
          </div>
        </header>

        <main className="flex-grow">
          {/* Hero Section */}
          <section id="about" className="relative py-12 sm:py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-purple-50 via-pink-50/20 to-white dark:from-slate-950 dark:via-purple-950/10 dark:to-slate-950 transition-colors duration-300">
            <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-purple-200 dark:bg-purple-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-pulse"></div>
            <div className="absolute bottom-10 left-10 -z-10 w-96 h-96 bg-pink-200 dark:bg-pink-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
                {/* Hero Content */}
                <div className="lg:col-span-7 text-center lg:text-left space-y-6 sm:space-y-8">
                  <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase bg-purple-100 dark:bg-purple-950/40 text-purple-800 dark:text-purple-300 border border-purple-200/50 dark:border-purple-900/30">
                    🇮🇳 Empowering Indian Women
                  </span>

                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
                    Empowering Women, <br className="hidden sm:inline" />
                    <span className="bg-gradient-to-r from-purple-600 via-pink-505 to-purple-600 dark:from-purple-400 dark:via-pink-400 dark:to-purple-400 bg-clip-text text-transparent">
                      Creating a More Equitable Society.
                    </span>
                  </h1>

                  <p className="text-base sm:text-lg text-slate-600 dark:text-slate-350 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                    She Can Foundation is dedicated to driving gender equity through education, professional skill development, and leadership mentorship. We build platforms for women in India to discover their potential, gain economic independence, and lead change in their communities.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                    <a
                      href="#contact"
                      className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-full text-base font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200 transition-colors shadow-lg shadow-slate-300 dark:shadow-none"
                    >
                      Support Our Mission
                    </a>
                    <a
                      href="#programs"
                      className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-full text-base font-semibold text-purple-700 dark:text-purple-300 bg-white dark:bg-slate-900 border border-purple-100 dark:border-slate-800 hover:bg-purple-50 dark:hover:bg-slate-850 transition-colors shadow-sm"
                    >
                      Explore Programs
                    </a>
                  </div>
                </div>

                {/* Hero Graphic */}
                <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-purple-400 to-pink-400 rounded-3xl rotate-3 scale-[1.02] opacity-10 filter blur-lg"></div>
                  <div className="relative bg-white dark:bg-slate-900 p-4 rounded-3xl border border-purple-100/50 dark:border-slate-800/80 shadow-2xl shadow-purple-100/40 dark:shadow-none max-w-md sm:max-w-none transition-transform duration-500 hover:rotate-0">
                    <img
                      src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=761,fit=crop/Aq2NJ23MzBH2rx2j/copy-of-brown-simple-happy-birthday-poster-Yg27zMJrD9tBN5zQ.png"
                      alt="Women's Leadership and Education Illustration"
                      className="rounded-2xl w-full object-cover max-h-[420px]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Stats Bar */}
          <section id="impact" className="py-12 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-850 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div>
                  <span className="block text-3xl sm:text-4xl font-extrabold text-purple-600 dark:text-purple-400">10k+</span>
                  <span className="block mt-2 text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Women Empowered</span>
                </div>
                <div>
                  <span className="block text-3xl sm:text-4xl font-extrabold text-pink-500 dark:text-pink-400">50+</span>
                  <span className="block mt-2 text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Skill Centers</span>
                </div>
                <div>
                  <span className="block text-3xl sm:text-4xl font-extrabold text-purple-600 dark:text-purple-400">95%</span>
                  <span className="block mt-2 text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Placement Rate</span>
                </div>
                <div>
                  <span className="block text-3xl sm:text-4xl font-extrabold text-pink-500 dark:text-pink-400">12+</span>
                  <span className="block mt-2 text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">States Covered</span>
                </div>
              </div>
            </div>
          </section>

          {/* Programs Section */}
          <section id="programs" className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-pink-600 dark:text-pink-400">Our Initiatives</span>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Catalyzing Change Across Three Pillars
                </h2>
                <p className="text-slate-600 dark:text-slate-350">
                  We design structured programs focused on removing socioeconomic barriers and empowering women to excel.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {/* Pillar 1 */}
                <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-purple-100 dark:hover:border-purple-900/50 hover:shadow-xl transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.57 50.57 0 0 0-2.658-.813A5.906 5.906 0 0 1 1.151 6.07a50.57 50.57 0 0 1 21.698 0 5.906 5.906 0 0 1 3.518 3.264 50.569 50.569 0 0 0-2.658.813m-15.482 0A50.57 50.57 0 0 1 12 11.25c2.738 0 5.399-.217 7.994-.637m-15.482 0a50.57 50.57 0 0 0-2.658-.813m15.482 0a50.57 50.57 0 0 1 2.658-.813M12 18.75v-1.875" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3">Education Support</h3>
                  <p className="text-slate-600 dark:text-slate-450 text-sm leading-relaxed">
                    Supporting primary and higher education through digital libraries, career counseling, and scholarships for young girl students in marginalized areas.
                  </p>
                </div>

                {/* Pillar 2 */}
                <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-pink-100 dark:hover:border-pink-900/50 hover:shadow-xl transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-xl bg-pink-100 dark:bg-pink-950 text-pink-600 dark:text-pink-400 flex items-center justify-center mb-6 group-hover:bg-pink-600 group-hover:text-white transition-colors duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766l.002-.001a3.005 3.005 0 0 0 1.906-2.07l.819-2.73a.75.75 0 0 0-.111-.676l-1.442-1.442a.75.75 0 0 0-.676-.112l-2.73.818a3.005 3.005 0 0 0-2.07 1.907l-.001.002a2.447 2.447 0 0 1-.766 1.208l-3.03 2.496M11.42 15.17l-2.496 3.03c-.317.384-.74.626-1.208.766l-.002.001a3.005 3.005 0 0 1-1.906 2.07l-2.73.819a.75.75 0 0 1-.676-.111L1.1 20.358a.75.75 0 0 1-.112-.676l.818-2.73a3.005 3.005 0 0 1 1.907-2.07l.002-.001a2.447 2.447 0 0 0 1.208-.766l3.03-2.496M14.15 11.65l-2.73 2.73m0 0L5.039 8.039m6.381 6.382l6.382-6.382" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3">Vocational Training</h3>
                  <p className="text-slate-600 dark:text-slate-450 text-sm leading-relaxed">
                    Intensive skill bootcamps teaching coding, design, nursing, tailoring, and micro-entrepreneurship. Helping women secure modern employment.
                  </p>
                </div>

                {/* Pillar 3 */}
                <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-purple-100 dark:hover:border-purple-900/50 hover:shadow-xl transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.97 5.97 0 0 0-.75-2.985m-.001-2.997a3 3 0 1 0-5.996 0m6.001 0a6 6 0 0 1-1.801 4.254m-12.002-1.258a9.094 9.094 0 0 1 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 0 12 21c2.17 0 4.207-.576 5.963-1.584A6.062 6.062 0 0 0 18 18.72m-12 0a5.97 5.97 0 0 1 .75-2.985m-.001-2.997a3 3 0 1 1 5.996 0m-5.996 0a6 6 0 0 0 1.801 4.254m0 0a6 6 0 0 1-1.801-4.254M12 11.25a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3">Leadership & Mentorship</h3>
                  <p className="text-slate-600 dark:text-slate-450 text-sm leading-relaxed">
                    Connecting emerging women leaders with industry mentors. Providing advocacy workshops, legal rights education, and public speaking training.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* New Section: Journey / Success Story */}
          <section id="journey" className="py-16 sm:py-24 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-850 transition-colors duration-300 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                
                {/* Left Column: Image provided by user */}
                <div className="lg:col-span-5 relative">
                  <div className="absolute -top-4 -left-4 w-24 h-24 bg-purple-200 dark:bg-purple-900/40 rounded-3xl -z-10"></div>
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-pink-200 dark:bg-pink-900/40 rounded-3xl -z-10"></div>
                  <img
                    src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1024,h=1284,fit=crop/Aq2NJ23MzBH2rx2j/1-AR0eoOKWL4sXJRgY.png"
                    alt="Indian Women in Community Group"
                    className="rounded-3xl shadow-xl w-full object-cover max-h-[500px] border-4 border-white dark:border-slate-800"
                  />
                </div>

                {/* Right Column: Narrative */}
                <div className="lg:col-span-7 space-y-6 sm:space-y-8">
                  <span className="text-xs font-bold uppercase tracking-widest text-purple-600 dark:text-purple-400">
                    OUR JOURNEY & VOICES
                  </span>
                  
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
                    Breaking Barriers, <br />
                    <span className="bg-gradient-to-r from-purple-600 to-pink-500 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                      One Success Story at a Time
                    </span>
                  </h2>

                  <div className="space-y-4 text-slate-600 dark:text-slate-350 text-sm sm:text-base leading-relaxed">
                    <p>
                      Every woman has an innate potential for leadership and innovation. At the **She Can Foundation**, our grassroots programs bridge the gap between aspirations and real-world tools, helping women secure stable livelihoods.
                    </p>
                    <p>
                      Through digital skill academies, banking literacy workshops, and support networks, we foster long-term confidence. We aren't just training individuals; we are strengthening families, transforming villages, and building a more equitable Indian society.
                    </p>
                  </div>

                  {/* Bullet points */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex items-start space-x-2.5">
                      <span className="text-purple-600 dark:text-purple-400 shrink-0">✨</span>
                      <div>
                        <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100">Grassroots Outreach</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Connecting directly with marginalized neighborhoods.</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-2.5">
                      <span className="text-pink-500 dark:text-pink-400 shrink-0">✨</span>
                      <div>
                        <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100">Sustainable Livelihoods</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Job-placements and mentoring support for up to 1 year.</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* Contact/Support Form Section */}
          <section id="contact" className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 relative">
            <div className="absolute inset-0 bg-[radial-gradient(#e0d7ed_1px,transparent_1px)] dark:bg-[radial-gradient(#44335c_1px,transparent_1px)] [background-size:16px_16px] opacity-35 dark:opacity-20"></div>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              
              {/* Success message banner */}
              {submitStatus === 'success' && (
                <div className="mb-8 p-6 rounded-2xl bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900/50 text-green-800 dark:text-green-300 shadow-sm flex items-center space-x-3 transition-colors duration-350">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-green-600 dark:text-green-400 shrink-0">
                    <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.73-5.25Z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="font-extrabold text-lg text-green-800 dark:text-green-300">Thank You!</h4>
                    <p className="font-bold text-sm text-green-700 dark:text-green-400">Form Submitted Successfully</p>
                  </div>
                </div>
              )}

              {/* Error message banner */}
              {submitStatus === 'error' && (
                <div className="mb-8 p-6 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 text-red-800 dark:text-red-300 shadow-sm flex items-center space-x-3">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-red-600 dark:text-red-400 shrink-0">
                    <path fillRule="evenodd" d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.401 3.003ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h4 className="font-bold text-sm">Submission Failed</h4>
                    <p className="text-xs text-red-700 dark:text-red-400">{backendError}</p>
                  </div>
                </div>
              )}

              <div className="bg-gradient-to-tr from-purple-100/50 via-pink-50/50 to-white dark:from-purple-950/20 dark:via-slate-900/40 dark:to-slate-900/80 p-8 sm:p-12 rounded-3xl border border-purple-100 dark:border-slate-800 shadow-xl shadow-purple-50 dark:shadow-none transition-colors duration-300">
                <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white">Get In Touch / Support Us</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                    Do you have questions, want to volunteer, or support our programs? Send us a message and we'll reply shortly.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950 border ${
                        errors.name 
                          ? 'border-red-400 focus:ring-red-200' 
                          : 'border-purple-200 dark:border-slate-800 focus:ring-purple-200 dark:focus:ring-purple-900/40'
                      } focus:border-purple-500 dark:focus:border-purple-400 focus:outline-none focus:ring-4 text-slate-850 dark:text-slate-100 transition-all duration-300 text-sm`}
                      placeholder="Jane Doe"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-500 dark:text-red-400 font-medium flex items-center space-x-1">
                        <span>⚠️</span> <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="text"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950 border ${
                        errors.email 
                          ? 'border-red-400 focus:ring-red-200' 
                          : 'border-purple-200 dark:border-slate-800 focus:ring-purple-200 dark:focus:ring-purple-900/40'
                      } focus:border-purple-500 dark:focus:border-purple-400 focus:outline-none focus:ring-4 text-slate-850 dark:text-slate-100 transition-all duration-300 text-sm`}
                      placeholder="jane@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-500 dark:text-red-400 font-medium flex items-center space-x-1">
                        <span>⚠️</span> <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950 border ${
                        errors.message 
                          ? 'border-red-400 focus:ring-red-200' 
                          : 'border-purple-200 dark:border-slate-800 focus:ring-purple-200 dark:focus:ring-purple-900/40'
                      } focus:border-purple-500 dark:focus:border-purple-400 focus:outline-none focus:ring-4 text-slate-850 dark:text-slate-100 transition-all duration-300 text-sm`}
                      placeholder="Tell us how you would like to connect or support..."
                    ></textarea>
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-500 dark:text-red-400 font-medium flex items-center space-x-1">
                        <span>⚠️</span> <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 focus:outline-none focus:ring-4 focus:ring-purple-200 dark:focus:ring-purple-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-[1.01] shadow-lg shadow-purple-100 dark:shadow-none cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center space-x-2">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending message...
                      </span>
                    ) : (
                      'Submit Message'
                    )}
                  </button>
                </form>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-slate-900 dark:bg-slate-950 text-slate-400 py-12 border-t border-slate-800 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center">
                    <span className="text-white font-extrabold text-sm">S</span>
                  </div>
                  <span className="font-extrabold text-lg text-white">She Can Foundation</span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Empowering women, education, and skill development projects across India. Registered NGO.
                </p>
              </div>
              
              <div>
                <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Contact Info</h4>
                <ul className="space-y-2 text-sm">
                  <li>📍 102, Innovation Hub, Sector 62, Noida, UP, India</li>
                  <li>✉️ contact@shecanfoundation.org</li>
                  <li>📞 +91 120 4567890</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                  <li><a href="#programs" className="hover:text-white transition-colors">Programs</a></li>
                  <li><a href="#journey" className="hover:text-white transition-colors">Our Journey</a></li>
                  <li><a href="#contact" className="hover:text-white transition-colors">Get In Touch</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs">
              <p>&copy; {new Date().getFullYear()} She Can Foundation. All rights reserved.</p>
              <div className="flex space-x-6 mt-4 sm:mt-0">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
