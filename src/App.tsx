import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  FileText, 
  Target, 
  Mic2, 
  HelpCircle,
  ChevronRight,
  UploadCloud,
  CheckCircle2,
  Lightbulb,
  TrendingUp,
  Search,
  PlayCircle,
  Sparkles as AutoAwesome
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from './lib/utils';
import { analyzeJobMatch, getInterviewQuestions } from './lib/gemini';

// --- Components ---

const TopBar = () => (
  <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
    <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <span className="text-xl font-extrabold text-[#0056D2] tracking-tighter">CareerBoost AI</span>
      </div>
      <div className="hidden md:flex items-center gap-8">
        <NavItems />
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
          <HelpCircle className="w-5 h-5" />
        </button>
        <img 
          src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
          alt="User" 
          className="w-10 h-10 rounded-full border-2 border-primary/10 object-cover"
        />
      </div>
    </div>
  </header>
);

const NavItems = ({ mobile = false }: { mobile?: boolean }) => {
  const items = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/resume', icon: FileText, label: 'Resume' },
    { to: '/match', icon: Target, label: 'Job Match' },
    { to: '/interview', icon: Mic2, label: 'Interview' },
  ];

  return (
    <>
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) => cn(
            "flex flex-col md:flex-row items-center gap-1 md:gap-2 px-3 py-2 rounded-lg transition-all",
            isActive 
              ? "text-[#0056D2] font-bold bg-[#0056D2]/5" 
              : "text-slate-500 hover:bg-slate-100"
          )}
        >
          <item.icon className="w-5 h-5" />
          <span className="text-[10px] md:text-sm font-medium uppercase md:capitalize tracking-wider md:tracking-normal">
            {item.label}
          </span>
        </NavLink>
      ))}
    </>
  );
};

const BottomNav = () => (
  <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-xl border-t border-slate-200 px-4 py-3 flex justify-around items-center z-50">
    <NavItems mobile />
  </nav>
);

// --- Pages ---

const Dashboard = () => {
  return (
    <div className="space-y-12">
      <section>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 mb-2">Hello, Alex!</h1>
        <p className="text-slate-500 text-lg">Your career evolution is 65% complete this month. Let's reach the next milestone.</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between group relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <FileText className="text-[#0056D2] w-8 h-8" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#0056D2] bg-[#0056D2]/10 px-2 py-1 rounded">85/100</span>
            </div>
            <h3 className="text-xl font-bold mb-1">Resume Strength</h3>
            <p className="text-sm text-slate-500 mb-6">Top 10% among peers in Product Design.</p>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full relative z-10">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '85%' }}
              className="h-full bg-[#0056D2] rounded-full" 
            />
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between group relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <Target className="text-teal-600 w-8 h-8" />
              <span className="text-xs font-bold uppercase tracking-widest text-teal-600 bg-teal-50 px-2 py-1 rounded">12 Matches</span>
            </div>
            <h3 className="text-xl font-bold mb-1">Job Match Success</h3>
            <p className="text-sm text-slate-500 mb-6">High compatibility with 4 new Senior roles.</p>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full relative z-10">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '62%' }}
              className="h-full bg-teal-600 rounded-full" 
            />
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between group relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
              <Mic2 className="text-emerald-600 w-8 h-8" />
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2 py-1 rounded">3 Done</span>
            </div>
            <h3 className="text-xl font-bold mb-1">Mock Interview</h3>
            <p className="text-sm text-slate-500 mb-6">Practice score increased by 14% this week.</p>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full relative z-10">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '45%' }}
              className="h-full bg-emerald-600 rounded-full" 
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-6">
          <h2 className="text-2xl font-bold text-slate-900">Quick Actions</h2>
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between p-5 bg-[#0056D2] text-white rounded-xl shadow-lg shadow-[#0056D2]/20 hover:opacity-90 transition-all active:scale-[0.98]">
              <div className="flex items-center gap-4">
                <UploadCloud className="w-5 h-5" />
                <span className="font-bold">Upload Resume</span>
              </div>
              <ChevronRight className="w-5 h-5" />
            </button>
            <button className="w-full flex items-center justify-between p-5 bg-white text-slate-900 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all active:scale-[0.98]">
              <div className="flex items-center gap-4">
                <Search className="w-5 h-5 text-teal-600" />
                <span className="font-bold">Find Matches</span>
              </div>
              <ChevronRight className="w-5 h-5" />
            </button>
            <button className="w-full flex items-center justify-between p-5 bg-white text-slate-900 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all active:scale-[0.98]">
              <div className="flex items-center gap-4">
                <PlayCircle className="w-5 h-5 text-emerald-600" />
                <span className="font-bold">Start Practice</span>
              </div>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="bg-white/60 backdrop-blur-md p-6 rounded-2xl border border-white shadow-xl mt-12">
            <div className="flex items-center gap-2 mb-3 text-[#0056D2]">
              <AutoAwesome className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-widest">AI Career Scout</span>
            </div>
            <p className="text-sm font-medium leading-relaxed mb-4">"We noticed your Python skills are trending. Adding your recent Django project could boost matches by 22%."</p>
            <button className="text-xs font-bold text-[#0056D2] flex items-center gap-1 hover:underline">
              UPDATE NOW <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-900">Recommended for You</h2>
            <button className="text-sm font-bold text-[#0056D2] hover:underline">View All</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="group cursor-pointer">
              <div className="relative h-48 rounded-2xl overflow-hidden mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800" 
                  alt="Resume guide" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-900">Guide</span>
                </div>
              </div>
              <h3 className="text-lg font-bold group-hover:text-[#0056D2] transition-colors">Top 10 Resume Tips for 2024</h3>
              <p className="text-sm text-slate-500 mt-2">Learn how to stand out using AI-friendly formatting.</p>
            </div>
            <div className="group cursor-pointer">
              <div className="relative h-48 rounded-2xl overflow-hidden mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800" 
                  alt="Interview strategy" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-900">Strategy</span>
                </div>
              </div>
              <h3 className="text-lg font-bold group-hover:text-[#0056D2] transition-colors">Career Gap Confidence</h3>
              <p className="text-sm text-slate-500 mt-2">Turn your hiatus into a story of personal growth.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Resume = () => {
  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">Resume Intelligence</h1>
          <p className="text-slate-500 max-w-xl">Upload your resume and let our AI mentor analyze your career narrative. We'll find the gaps and help you stand out.</p>
        </div>
        <button className="bg-[#0056D2] text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-[#0056D2]/20 active:scale-[0.98] transition-all">
          <AutoAwesome className="w-5 h-5" />
          Tailor for Job
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white p-8 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center group hover:border-[#0056D2]/40 transition-all cursor-pointer">
            <div className="w-16 h-16 rounded-full bg-[#0056D2]/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <UploadCloud className="text-[#0056D2] w-8 h-8" />
            </div>
            <p className="font-bold text-lg mb-1">Upload existing resume</p>
            <p className="text-slate-500 text-sm mb-6">Support for PDF and DOCX formats (Max 5MB)</p>
            <button className="px-6 py-2 border border-slate-200 rounded-lg font-semibold text-[#0056D2] hover:bg-[#0056D2]/5 transition-colors">Select File</button>
          </div>

          <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-100 min-h-[600px] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <span className="px-3 py-1 bg-slate-100 rounded-full text-xs font-bold text-slate-500 tracking-wider uppercase">Preview Mode</span>
            </div>
            <div className="max-w-2xl mx-auto opacity-30 space-y-8">
              <div className="h-8 w-48 bg-slate-200 rounded" />
              <div className="h-4 w-64 bg-slate-100 rounded" />
              <div className="space-y-4">
                <div className="h-4 w-full bg-slate-100 rounded" />
                <div className="h-4 w-full bg-slate-100 rounded" />
                <div className="h-4 w-3/4 bg-slate-100 rounded" />
              </div>
            </div>
            
            <div className="absolute top-1/4 left-10 right-10 flex flex-col gap-12">
              <motion.div 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="bg-white/80 backdrop-blur-md p-6 rounded-xl shadow-xl border-l-4 border-emerald-500 max-w-sm self-start"
              >
                <div className="flex items-center gap-2 mb-2 text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="font-bold text-sm uppercase tracking-wider">Strong Impact</span>
                </div>
                <p className="text-slate-700 text-sm">Your use of quantifiable metrics in the 'Senior Developer' role is excellent for ATS optimization.</p>
              </motion.div>

              <motion.div 
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="bg-white/80 backdrop-blur-md p-6 rounded-xl shadow-xl border-l-4 border-[#0056D2] max-w-sm self-end"
              >
                <div className="flex items-center gap-2 mb-2 text-[#0056D2]">
                  <Lightbulb className="w-4 h-4" />
                  <span className="font-bold text-sm uppercase tracking-wider">AI Suggestion</span>
                </div>
                <p className="text-slate-700 text-sm">Consider adding "Kubernetes" to your skills section. It's a high-demand keyword for the roles you're targeting.</p>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="font-bold text-xl mb-1">Resume Strength</h3>
                <p className="text-slate-500 text-sm">Based on 42 industry benchmarks</p>
              </div>
              <div className="bg-teal-50 px-3 py-1 rounded-full">
                <span className="text-teal-600 font-bold text-sm">Top 15%</span>
              </div>
            </div>
            <div className="flex items-center justify-center py-6">
              <div className="relative w-48 h-48 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle className="text-slate-100" cx="96" cy="96" fill="transparent" r="80" stroke="currentColor" strokeWidth="12" />
                  <motion.circle 
                    initial={{ strokeDashoffset: 502.4 }}
                    animate={{ strokeDashoffset: 110 }}
                    cx="96" cy="96" fill="transparent" r="80" stroke="#006970" strokeWidth="12" strokeDasharray="502.4" strokeLinecap="round" 
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-extrabold text-5xl">78</span>
                  <span className="text-slate-500 font-bold text-xs uppercase tracking-widest">Mastery Score</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle2 className="text-emerald-600 w-5 h-5" />
              <h4 className="font-bold text-slate-900">Strengths</h4>
            </div>
            <ul className="space-y-4">
              <li className="flex gap-4">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                <div>
                  <p className="font-bold text-sm mb-1">Action-Oriented Language</p>
                  <p className="text-slate-500 text-sm">Used "Architected", "Spearheaded" effectively.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                <div>
                  <p className="font-bold text-sm mb-1">Structural Clarity</p>
                  <p className="text-slate-500 text-sm">Clear separation makes it easy for bots to parse.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-[#0056D2] p-6 rounded-2xl text-white shadow-xl shadow-[#0056D2]/20">
            <h4 className="font-bold text-lg mb-2">Ready to optimize?</h4>
            <p className="text-blue-100 text-sm mb-4">Our AI can rewrite your bullet points to maximize ATS ranking in seconds.</p>
            <button className="w-full bg-white text-[#0056D2] font-bold py-3 rounded-lg hover:bg-blue-50 transition-colors active:scale-[0.98]">Auto-Refine Resume</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const JobMatch = () => {
  const [jobDescription, setJobDescription] = useState('');
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!jobDescription) return;
    setLoading(true);
    try {
      // Mock resume for now
      const mockResume = "Senior Product Designer with 5 years experience in SaaS, Figma, React, and UX research.";
      const result = await analyzeJobMatch(mockResume, jobDescription);
      setAnalysis(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-8 space-y-8">
        <section className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
          <header className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">Job Description Match</h2>
            <p className="text-slate-500 text-sm mt-1">Paste the job description below to analyze how your profile aligns.</p>
          </header>
          <div className="relative">
            <textarea 
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="w-full h-48 bg-slate-50 rounded-xl p-6 border-none focus:ring-2 focus:ring-[#0056D2]/20 text-slate-900 placeholder:text-slate-400 resize-none transition-all" 
              placeholder="Paste the job requirements, responsibilities, and qualifications here..."
            />
            <div className="absolute bottom-4 right-4">
              <button 
                onClick={handleAnalyze}
                disabled={loading || !jobDescription}
                className="bg-[#0056D2] text-white px-6 py-2.5 rounded-xl font-semibold flex items-center gap-2 active:scale-[0.98] transition-all shadow-lg shadow-[#0056D2]/20 disabled:opacity-50"
              >
                {loading ? (
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  >
                    <TrendingUp className="w-4 h-4" />
                  </motion.div>
                ) : (
                  <Target className="w-4 h-4" />
                )}
                {loading ? 'Analyzing...' : 'Run Analysis'}
              </button>
            </div>
          </div>
        </section>

        {analysis && (
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <header className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">Skills Gap Analysis</h2>
                <p className="text-slate-500 text-sm mt-1">Identified areas where your profile can be strengthened.</p>
              </div>
              <span className="bg-teal-50 text-teal-600 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase">Deep Dive</span>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-6 rounded-xl space-y-4">
                <div className="flex items-center gap-3 text-[#0056D2]">
                  <Search className="w-5 h-5" />
                  <h3 className="font-bold">Missing Keywords</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {analysis.missingKeywords?.map((kw: string) => (
                    <span key={kw} className="px-3 py-1.5 bg-white rounded-lg text-sm font-medium text-slate-700 flex items-center gap-2 border border-slate-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500" /> {kw}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl space-y-4">
                <div className="flex items-center gap-3 text-teal-600">
                  <CheckCircle2 className="w-5 h-5" />
                  <h3 className="font-bold">Key Strengths</h3>
                </div>
                <div className="space-y-3">
                  {analysis.strengths?.map((strength: string) => (
                    <div key={strength} className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-100">
                      <span className="text-sm font-medium">{strength}</span>
                      <span className="text-[10px] text-teal-600 font-bold uppercase">Strong</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2 bg-white p-8 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6 text-[#0056D2]">
                    <AutoAwesome className="w-5 h-5" />
                    <h3 className="font-bold text-lg">AI Mentorship Tips</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Resume Strategy</p>
                      <p className="text-sm text-slate-700 leading-relaxed">{analysis.tips?.resumeStrategy}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Interview Angle</p>
                      <p className="text-sm text-slate-700 leading-relaxed">{analysis.tips?.interviewAngle}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Upskill Path</p>
                      <p className="text-sm text-slate-700 leading-relaxed">{analysis.tips?.upskillPath}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>
        )}
      </div>

      <div className="lg:col-span-4 space-y-8">
        <div className="bg-slate-50 p-8 rounded-2xl flex flex-col items-center text-center">
          <h3 className="font-bold text-slate-400 text-sm mb-8 uppercase tracking-widest">Match Score</h3>
          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle className="text-slate-200" cx="96" cy="96" fill="transparent" r="84" stroke="currentColor" strokeWidth="12" />
              <motion.circle 
                initial={{ strokeDashoffset: 527 }}
                animate={{ strokeDashoffset: 527 - (527 * (analysis?.score || 0) / 100) }}
                cx="96" cy="96" fill="transparent" r="84" stroke="#0056D2" strokeWidth="12" strokeDasharray="527" strokeLinecap="round" 
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-extrabold text-slate-900 tracking-tighter">{analysis?.score || 0}%</span>
              <span className="text-xs font-bold text-teal-600">
                {analysis?.score > 70 ? 'STRONG MATCH' : analysis?.score > 40 ? 'POTENTIAL' : 'GAP IDENTIFIED'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Interview = () => {
  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);
      try {
        const result = await getInterviewQuestions("Senior Product Designer");
        setQuestions(result.questions || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, []);

  return (
    <div className="space-y-12">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7">
          <h2 className="text-5xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
            Master your next <br/><span className="text-[#0056D2]">opportunity.</span>
          </h2>
          <p className="text-slate-500 text-lg mb-8 max-w-lg leading-relaxed">
            Our Digital Architect AI analyzes your target role and simulates realistic pressure. Practice with confidence.
          </p>
          <div className="flex flex-wrap gap-3 mb-10">
            {['Behavioral', 'Technical', 'General HR'].map(type => (
              <button key={type} className="px-6 py-3 rounded-xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all flex items-center gap-2 font-semibold">
                {type}
              </button>
            ))}
          </div>
          <button className="bg-[#0056D2] text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-3 shadow-xl shadow-[#0056D2]/20 hover:opacity-90 active:scale-[0.98] transition-all">
            <PlayCircle className="w-6 h-6" />
            Start Mock Interview
          </button>
        </div>
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-slate-100">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
              alt="Interview" 
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0056D2]/40 to-transparent" />
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Question Bank</h3>
              <p className="text-slate-500">Top predicted questions for <span className="text-[#0056D2] font-semibold">Senior Product Designer</span></p>
            </div>
            <button className="text-[#0056D2] font-bold text-sm hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {loading ? (
              [1, 2, 3].map(i => <div key={i} className="h-20 bg-slate-50 rounded-xl animate-pulse" />)
            ) : (
              questions.map((q, i) => (
                <div key={q.id} className="group p-5 rounded-xl bg-slate-50 hover:bg-[#0056D2]/5 transition-colors cursor-pointer border border-transparent hover:border-[#0056D2]/10">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4">
                      <span className="w-10 h-10 rounded-lg bg-[#0056D2]/10 flex items-center justify-center text-[#0056D2] font-bold">0{i+1}</span>
                      <div>
                        <h4 className="font-bold text-slate-900 mb-1">{q.text}</h4>
                        <div className="flex gap-2">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-200 text-slate-600 uppercase">{q.type}</span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-100 text-teal-700 uppercase">{q.priority} Priority</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-[#0056D2] text-white rounded-2xl p-8 shadow-xl flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="text-teal-300 w-8 h-8" />
            <h3 className="text-2xl font-bold">Feedback Lab</h3>
          </div>
          <div className="mb-8">
            <div className="text-sm text-blue-200 font-bold uppercase tracking-widest mb-1">Average Readiness</div>
            <div className="flex items-baseline gap-2">
              <span className="text-6xl font-extrabold">84</span>
              <span className="text-xl font-bold text-teal-300">%</span>
            </div>
            <p className="text-sm text-blue-200 mt-2">You're in the top 15% of candidates.</p>
          </div>
          <div className="space-y-6 flex-grow">
            <div className="bg-white/10 rounded-xl p-4 border border-white/5">
              <p className="text-xs font-bold uppercase tracking-wider mb-2">Body Language</p>
              <p className="text-sm leading-relaxed opacity-90">Your confidence score is rising. Focus on minimizing hand gestures.</p>
            </div>
            <div className="bg-white/10 rounded-xl p-4 border border-white/5">
              <p className="text-xs font-bold uppercase tracking-wider mb-2">Answer Quality</p>
              <p className="text-sm leading-relaxed opacity-90">Strengthen your "Conflict Resolution" answer with more data.</p>
            </div>
          </div>
          <button className="mt-8 w-full py-3 bg-white text-[#0056D2] font-bold rounded-lg hover:bg-blue-50 transition-colors">
            Detailed Report
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
        <TopBar />
        <main className="max-w-7xl mx-auto px-6 pt-8 pb-32">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <Dashboard />
                </motion.div>
              } />
              <Route path="/resume" element={
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <Resume />
                </motion.div>
              } />
              <Route path="/match" element={
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <JobMatch />
                </motion.div>
              } />
              <Route path="/interview" element={
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <Interview />
                </motion.div>
              } />
            </Routes>
          </AnimatePresence>
        </main>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}
