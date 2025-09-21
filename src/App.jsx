import React, { useState, useCallback } from "react";
import Header from "./components/Header";
import UploadView from "./components/UploadView";
import ResultsView from "./components/ResultsView";
import ThreeJSBackground from "./components/ThreeJSBackground";
import ErrorDisplay from "./components/ErrorDisplay";

function App() {
  const [resumeFile, setResumeFile] = useState(null);
  const [fileName, setFileName] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState(false);
  const [isLoadingJobs, setIsLoadingJobs] = useState(false);
  const [error, setError] = useState(null);

  const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://127.0.0.1:5000';


  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setResumeFile(file);
      setFileName(file.name);
      setError(null);
    } else {
      setError('Please upload a valid PDF file.');
      setResumeFile(null);
      setFileName('');
    }
  };

  const handleAnalyzeResume = async () => {
    if (!resumeFile) {
      setError('Please select a resume file first.');
      return;
    }
    setIsLoadingAnalysis(true);
    setError(null);
    setAnalysisResult(null);
    setJobs([]);

    const formData = new FormData();
    formData.append('resume', resumeFile);

    try {
      const response = await fetch(`${backendUrl}/analyze_resume`, { method: 'POST', body: formData });
      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      const data = await response.json();
      setAnalysisResult(data);
    } catch (err) {
      setError('Failed to analyze resume. Please try again.');
    } finally {
      setIsLoadingAnalysis(false);
    }
  };

  const handleSearchJobs = useCallback(async (filters, locationFilter) => {
    if (!analysisResult) return;
    setIsLoadingJobs(true);
    setError(null);

    const finalLocation = locationFilter.state || locationFilter.country;
    const payload = {
      skills: analysisResult.skills || [],
      roles: analysisResult.roles || [],
      filters: { ...filters, location: finalLocation }
    };

    try {
      const response = await fetch(`${backendUrl}/search_jobs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error(`Server error: ${response.status}`);
      const data = await response.json();
      setJobs(data.recommended_jobs || []);
    } catch (err) {
      setError('Failed to fetch jobs. Please try again.');
      setJobs([]);
    } finally {
      setIsLoadingJobs(false);
    }
  }, [analysisResult, backendUrl]);

  const handleStartOver = () => {
    setAnalysisResult(null);
    setJobs([]);
    setResumeFile(null);
    setFileName('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 font-sans text-slate-800 overflow-x-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Syndicate AI
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-slate-600 hover:text-blue-600 transition-colors font-medium">Features</a>
              <a href="#how-it-works" className="text-slate-600 hover:text-blue-600 transition-colors font-medium">How it Works</a>
              <a href="#testimonials" className="text-slate-600 hover:text-blue-600 transition-colors font-medium">Reviews</a>
              <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>
      <ThreeJSBackground />
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Header />
        <main>
          {!analysisResult ? (
            <UploadView
              onFileChange={handleFileChange}
              onAnalyze={handleAnalyzeResume}
              fileName={fileName}
              isLoading={isLoadingAnalysis}
              resumeFile={resumeFile}
            />
          ) : (
            <ResultsView
              analysisResult={analysisResult}
              jobs={jobs}
              isLoadingJobs={isLoadingJobs}
              onSearchJobs={handleSearchJobs}
              onStartOver={handleStartOver}
            />
          )}
          <ErrorDisplay error={error} setError={setError} />
        </main>
      </div>
      {/* Features Section */}
      <section id="features" className="py-20 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">Why Choose SeekSaw?</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Intelligent resume analysis combined with precise job matching for your career success.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6h13M9 6L3 12m0 0l6 6" />
                  </svg>
                ),
                title: "AI-Driven Resume Analysis",
                description: "Automatically extract your skills and ideal roles from your resume for smarter job searches."
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m-1-4h2a2 2 0 110 4h-1v4" />
                  </svg>
                ),
                title: "Up-to-Date Job Postings",
                description: "Access the latest job openings with filters for location, recency, job type, and experience."
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4M8 7h8m-8 0v6a1 1 0 001 1h6a1 1 0 001-1V7m-8 0v-1a1 1 0 011-1h6a1 1 0 011 1v1" />
                  </svg>
                ),
                title: "Customizable Filters",
                description: "Filter jobs by location, posting date, role type, and experience level for precise matching."
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422A12.083 12.083 0 0112 21.5a12.083 12.083 0 01-6.16-10.922L12 14z" />
                  </svg>
                ),
                title: "One-Click Applications",
                description: "Quickly apply to your matched jobs with direct links from our recommendations."
              }
            ].map((feature, index) => (
              <div key={index} className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-600">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Testimonials Section */}
      <section id="testimonials" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">Loved by Job Seekers</h2>
            <p className="text-xl text-slate-600">Hear from candidates who found their dream jobs with our AI assistant</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Anjali Sharma",
                role: "Software Engineer",
                content: "The AI resume analysis pinpointed my strengths perfectly, leading me to the ideal job quickly!",
                avatar: "AS"
              },
              {
                name: "Rajat Singh",
                role: "Product Manager",
                content: "Filtering jobs by location and experience saved me countless hours. Highly recommend!",
                avatar: "RS"
              },
              {
                name: "Neha Patel",
                role: "Graphic Designer",
                content: "Seamless experience from resume upload to applying with tailored job recommendations.",
                avatar: "NP"
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-lg text-slate-600 mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">{testimonial.name}</div>
                    <div className="text-slate-600">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">Ready to Find Your Perfect Job?</h2>
          <p className="text-xl opacity-90 mb-12 leading-relaxed">
            Join thousands of candidates who trust our AI-powered platform to match them with the best jobs.
          </p>
          <button className="inline-flex items-center px-12 py-4 bg-white text-blue-600 rounded-xl font-bold text-xl hover:bg-slate-100 transition-all duration-300 transform hover:scale-105 shadow-2xl">
            <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Upload Your Resume
          </button>
        </div>
      </section>


      {/* Footer */}
      <footer className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-3xl font-bold">Syndicate AI</span>
            </div>
            <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
              Powered by intelligent AI models to connect candidates with the best career opportunities.
            </p>
            <div className="text-slate-400">
              <p>For assistance or feedback, contact support@syndicateai.com</p>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
