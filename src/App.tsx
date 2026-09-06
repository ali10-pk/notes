
import { useState, useEffect } from "react";
import { 
  BookOpen, 
  FileText, 
  GraduationCap, 
  Download, 
  CheckCircle2, 
  Clock, 
  Search,
  Sparkles,
  Monitor,
  Heart,
  ArrowUpRight,
  FileCheck,
  Mail,
  Phone,
  MessageCircle,
  Globe,
  Loader2,
  AlertCircle
} from "lucide-react";

// Types
interface Chapter {
  _id: string;
  chapterNo: string;
  chapterName: string;
  pdfURL: string;
  status: "Uploaded" | "Coming Soon";
}

interface ApiNoteData {
  _id: string;
  className: string;
  subject: string;
  chapters: Chapter[];
  createdAt: string;
  updatedAt: string;
}

interface FullBookNote {
  id: string;
  className: string;
  subject: string;
  title: string;
  description: string;
  pdfURL: string;
  status: "Uploaded" | "Coming Soon";
  totalPages?: string;
  fileSize?: string;
}

const ALL_SUBJECTS = [
  "COMPUTER SCIENCE", "ENGLISH", "URDU", "CHEMISTRY", "PHYSICS", 
  "BIOLOGY", "MATH", "T/Q", "ISL", "PAK ST"
];

const CLASSES = ["9th Class", "10th Class", "11th Class", "12th Class"];

// Full Book Computer Science Notes Data for Classes
const FULL_BOOK_COMPUTER_NOTES: FullBookNote[] = [
  {
    id: "1",
    className: "9th Class",
    subject: "COMPUTER SCIENCE",
    title: "Class 9 Computer Science Complete Notes",
    description: "Full textbook coverage including Problem Solving, Binary Systems, and Networking with solved MCQs & exercises.",
    pdfURL: "",
    status: "Coming Soon",
    totalPages: "TBA",
    fileSize: "TBA",
  },
  {
    id: "2",
    className: "10th Class",
    subject: "COMPUTER SCIENCE",
    title: "Class 10 Computer Science Complete Notes",
    description: "Complete guide covering C Programming, UI/IO, Control Structures, and practical board preparation materials.",
    pdfURL: "https://drive.google.com/file/d/1hc9jrGPxCvCICPYlH0cQYAunrMInbD2f/view",
    status: "Uploaded",
    totalPages: "38 Pages",
    fileSize: "2.21 MB",
  },
  {
    id: "3",
    className: "11th Class",
    subject: "COMPUTER SCIENCE",
    title: "Class 11 Computer Science Complete Notes",
    description: "Comprehensive notes for IT Basics, Information Networks, Data Communications, and Architecture.",
    pdfURL: "",
    status: "Coming Soon",
    totalPages: "TBA",
    fileSize: "TBA",
  },
  {
    id: "4",
    className: "12th Class",
    subject: "COMPUTER SCIENCE",
    title: "Class 12 Computer Science Complete Notes",
    description: "Complete Database Concepts, DBMS fundamentals, Python Language advanced topics, and board past papers.",
    pdfURL: "",
    status: "Coming Soon",
    totalPages: "TBA",
    fileSize: "TBA",
  },
];

export function Footer() {
  return (
    <footer className="select-none mt-6 text-slate-100 transition-colors duration-300 relative z-10">
      <div className="border-t border-slate-800/80 bg-slate-950/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-center md:text-left">
            {/* CONTACT */}
            <div className="flex flex-col items-center md:items-start">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-950/80 border border-emerald-800/60 shadow-inner">
                  <Phone className="h-5 w-5 text-emerald-400" />
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-white">Contact Us</h2>
              </div>
              <p className="max-w-md text-slate-400 text-xs sm:text-sm leading-6">
                Have any questions or suggestions? We&apos;d love to hear from you.
              </p>
              <div className="mt-5 space-y-3 text-xs sm:text-sm font-medium">
                <a href="mailto:imaliraza10@gmail.com" className="group flex items-center justify-center md:justify-start gap-3 text-slate-400 hover:text-emerald-400 transition-colors">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-950/80 border border-indigo-800/50 group-hover:bg-indigo-900/80 transition-colors">
                    <Mail className="w-4 h-4 text-indigo-400" />
                  </span>
                  <span>imaliraza10@gmail.com</span>
                </a>
                <a href="https://wa.me/923171832631" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center md:justify-start gap-3 text-slate-400 hover:text-emerald-400 transition-colors">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-950/80 border border-emerald-800/50 group-hover:bg-emerald-900/80 transition-colors">
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                  </span>
                  <span>+92 317 1832631</span>
                </a>
              </div>
            </div>

            {/* FOLLOW US */}
            <div className="flex flex-col items-center md:items-start">
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-950/80 border border-purple-800/60 shadow-inner">
                  <Globe className="h-5 w-5 text-purple-400" />
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-white">Follow Us</h2>
              </div>
              <p className="max-w-md text-slate-400 text-xs sm:text-sm leading-6">
                Stay connected for the latest study notes, practice tests, and educational updates.
              </p>
              <div className="flex items-center gap-4 mt-6">
                <a href="https://www.facebook.com/ali.vzn90" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-white shadow-lg hover:-translate-y-1 hover:border-blue-500/50 transition-all duration-300">
                  <img src="/facebook.png" alt="Facebook" className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
                </a>
                <a href="https://www.instagram.com/ali.vzn" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-white shadow-lg hover:-translate-y-1 hover:border-rose-500/50 transition-all duration-300">
                  <img src="/instagram.png" alt="Instagram" className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
                </a>
                <a href="https://www.snapchat.com/@hey.aliraza" target="_blank" rel="noopener noreferrer" aria-label="Snapchat" className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-white shadow-lg hover:-translate-y-1 hover:border-amber-500/50 transition-all duration-300">
                  <img src="/snapchat.png" alt="Snapchat" className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
                </a>
                <a href="https://www.threads.net/ali.vzn" target="_blank" rel="noopener noreferrer" aria-label="Threads" className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-white shadow-lg hover:-translate-y-1 hover:border-slate-500/50 transition-all duration-300">
                  <img src="/threads.png" alt="Threads" className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800/80 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-center">
            <p className="text-xs text-slate-400 font-medium">
              © {new Date().getFullYear()} <span className="font-bold text-rose-400">Ali Academy</span>. All Rights Reserved.
            </p>
            <p className="text-xs text-slate-400 font-medium flex items-center gap-1">
              Made with <span className="text-rose-500">❤️</span> for Students
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function AliAcademyNotes() {
  const [activeTestClass, setActiveTestClass] = useState<string>("10th Class");
  const [activeTestSubject, setActiveTestSubject] = useState<string>("COMPUTER SCIENCE");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Dynamic API states
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Capitalize title formatting utility
  const formatSubjectName = (subj: string) => {
    return subj
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  useEffect(() => {
    const fetchChapterNotes = async () => {
      setLoading(true);
      setError(null);
      try {
        const formattedSubject = formatSubjectName(activeTestSubject);
        const encodedClass = encodeURIComponent(activeTestClass);
        const encodedSubject = encodeURIComponent(formattedSubject);

        const response = await fetch(
          `https://notes-backend-eight-dusky.vercel.app/api/notes/?className=${encodedClass}&subject=${encodedSubject}`
        );

        const result = await response.json();
        console.log("API Response:", result);

        if (result.success && result.data && result.data.length > 0) {
          setChapters(result.data[0].chapters || []);
        } else {
          setChapters([]);
        }
      } catch (err) {
        console.error("Failed to fetch chapter notes:", err);
        setError("Failed to load chapters. Please try again later.");
        setChapters([]);
      } finally {
        setLoading(false);
      }
    };

    fetchChapterNotes();
  }, [activeTestClass, activeTestSubject]);

  const filteredChapters = chapters.filter((ch) =>
    ch.chapterName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 font-sans antialiased relative overflow-hidden selection:bg-pink-500 selection:text-white">
      {/* Glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-rose-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-[450px] h-[450px] bg-violet-600/15 rounded-full blur-[130px] pointer-events-none" />

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#090d16]/70 border-b border-slate-800/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3.5 group cursor-pointer">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-rose-500 via-indigo-500 to-cyan-400 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-indigo-400 group-hover:scale-110 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-xl font-black tracking-wider bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent">
                  ALI ACADEMY
                </h1>
                <Heart className="w-4 h-4 text-rose-500 fill-rose-500 animate-pulse" />
              </div>
              <p className="text-[11px] font-semibold tracking-widest text-indigo-400 uppercase">
                Excellence in Education
              </p>
            </div>
          </div>

          <div className="relative hidden md:block w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search notes, tests, chapters..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/80 border border-slate-700/60 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-500 transition-all shadow-inner"
            />
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="relative pt-12 pb-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 backdrop-blur-md shadow-xl text-xs font-semibold text-rose-400">
          <Sparkles className="w-3.5 h-3.5 text-rose-400" /> Crafted with Love for Students
        </div>
        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white max-w-3xl mx-auto leading-tight">
          Master Your Studies with <br />
          <span className="bg-gradient-to-r from-rose-400 via-violet-400 to-indigo-400 bg-clip-text text-transparent">
            Premium Academic Notes
          </span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
          Instant access to full-book Computer Science notes, board model papers, and comprehensive practice assessment banks for Grades 9 through 12.
        </p>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-20 relative z-10">
        
        {/* SECTION 1: COMPUTER SCIENCE FULL BOOK NOTES */}
        <section className="space-y-8">
          <div className="border-b border-slate-800/80 pb-6 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider">
              <Monitor className="w-3.5 h-3.5" /> Featured Core Subject
            </div>
            <h2 className="text-3xl font-extrabold text-white">Computer Science Full Book Notes</h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              Complete full-length textbook PDF notes for Class 9, Class 10, Class 11, and Class 12.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {FULL_BOOK_COMPUTER_NOTES.map((item) => (
              <div
                key={item.id}
                className="group relative bg-slate-900/40 backdrop-blur-md border border-slate-800 hover:border-rose-500/40 rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-rose-500/10 flex flex-col justify-between overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-rose-500/10 transition-all duration-500 pointer-events-none" />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black tracking-wider text-indigo-300 bg-indigo-950/80 border border-indigo-800/60 px-3.5 py-1.5 rounded-xl">
                      {item.className}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${
                        item.status === "Uploaded"
                          ? "bg-emerald-950/60 text-emerald-400 border-emerald-500/30"
                          : "bg-amber-950/60 text-amber-400 border-amber-500/30"
                      }`}
                    >
                      {item.status === "Uploaded" ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Available
                        </>
                      ) : (
                        <>
                          <Clock className="w-3.5 h-3.5 text-amber-400" /> Coming Soon
                        </>
                      )}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-rose-300 transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-slate-800/80 flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
                    <span className="flex items-center gap-1">
                      <FileCheck className="w-3.5 h-3.5 text-slate-400" /> {item.totalPages}
                    </span>
                    •
                    <span>{item.fileSize}</span>
                  </div>

                  {item.status === "Uploaded" ? (
                    <a
                      href={item.pdfURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-500 hover:to-indigo-500 text-white text-xs font-bold transition-all shadow-md shadow-rose-600/20 hover:scale-105 active:scale-95"
                    >
                      <Download className="w-4 h-4" /> Download Full Notes
                    </a>
                  ) : (
                    <span className="text-xs text-slate-500 italic font-medium">
                      In Preparation
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 2: DYNAMIC CHAPTER & TEST PAPERS SECTION */}
        <section className="space-y-8 pt-8 border-t border-slate-800/80">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Assessment Hub
            </div>
            <h2 className="text-3xl font-extrabold text-white">All Subjects Chapter & Test Notes</h2>
            <p className="text-slate-400 text-xs sm:text-sm">
              Practice chapter assessment sheets and notes dynamically loaded per grade.
            </p>
          </div>

          {/* Controls Container */}
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-3xl p-4 space-y-6 shadow-xl backdrop-blur-md">
            {/* Grade Filter */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <span className="text-xs text-slate-400 uppercase font-bold tracking-wider sm:w-28">Select Grade:</span>
              <div className="flex flex-wrap gap-2">
                {CLASSES.map((cls) => (
                  <button
                    key={cls}
                    onClick={() => setActiveTestClass(cls)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                      activeTestClass === cls
                        ? "bg-slate-100 text-slate-950 shadow-md scale-105"
                        : "bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {cls}
                  </button>
                ))}
              </div>
            </div>

            {/* Subject Selector Pills */}
            <div className="flex flex-col sm:flex-row sm:items-start gap-3 pt-4 border-t border-slate-800/60">
              <span className="text-xs text-slate-400 uppercase font-bold tracking-wider sm:w-28 pt-2">Subjects:</span>
              <div className="flex flex-wrap gap-2 flex-1">
                {ALL_SUBJECTS.map((subj) => (
                  <button
                    key={subj}
                    onClick={() => setActiveTestSubject(subj)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                      activeTestSubject === subj
                        ? "bg-gradient-to-r from-rose-500 to-indigo-600 text-white shadow-lg shadow-rose-500/20"
                        : "bg-slate-950 border border-slate-800/80 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                    }`}
                  >
                    {subj}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Chapter / Test List Display */}
          <div className="bg-slate-900/40 border border-slate-800/80 rounded-3xl p-4 md:p-6 backdrop-blur-md shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 pb-4 border-b border-slate-800 gap-4">
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
                  <FileText className="w-5 h-5 text-rose-400" />
                  {activeTestClass} • {formatSubjectName(activeTestSubject)} Chapters
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Download official model test papers and chapter notes.
                </p>
              </div>
              
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-indigo-400 self-start sm:self-auto">
                Total Chapters: {filteredChapters.length}
              </span>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="flex flex-col items-center justify-center py-16 space-y-3">
                <Loader2 className="w-8 h-8 text-rose-500 animate-spin" />
                <p className="text-xs text-slate-400 font-medium">Fetching chapters from server...</p>
              </div>
            )}

            {/* Error State */}
            {error && !loading && (
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-rose-950/40 border border-rose-800/50 text-rose-300 text-xs font-medium">
                <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && filteredChapters.length === 0 && (
              <div className="text-center py-16 space-y-3 bg-slate-950/40 rounded-2xl border border-slate-800/60">
                <BookOpen className="w-10 h-10 text-slate-600 mx-auto" />
                <h4 className="text-sm font-bold text-slate-300">No Chapters Available</h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  No uploaded material was found for {activeTestClass} ({formatSubjectName(activeTestSubject)}). Please check back later.
                </p>
              </div>
            )}

            {/* Chapter Items */}
            {!loading && !error && filteredChapters.length > 0 && (
              <div className="space-y-3">
                {filteredChapters.map((ch) => (
                  <div
                    key={ch._id}
                    className="group flex flex-col sm:flex-row sm:items-center justify-between bg-slate-950/80 border border-slate-800/80 hover:border-rose-500/40 rounded-2xl p-4 sm:p-5 transition-all duration-300 gap-4"
                  >
                    <div className="flex items-start sm:items-center gap-4">
                      <div className="bg-gradient-to-tr from-rose-950 to-indigo-950 border border-slate-800 px-3 py-2 sm:p-3 rounded-xl text-rose-400 group-hover:scale-105 transition-transform flex items-center justify-center min-w-[44px]">
                        <span className="text-xs font-black text-indigo-300">#{ch.chapterNo}</span>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="text-sm font-bold text-slate-200 group-hover:text-rose-300 transition-colors">
                            Chapter {ch.chapterNo}: {ch.chapterName}
                          </h4>
                          <span
                            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                              ch.status === "Uploaded"
                                ? "bg-emerald-950/60 text-emerald-400 border-emerald-500/30"
                                : "bg-amber-950/60 text-amber-400 border-amber-500/30"
                            }`}
                          >
                            {ch.status}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500">
                          Grade: {activeTestClass} • Subject: {formatSubjectName(activeTestSubject)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-end">
                      {ch.status === "Uploaded" && ch.pdfURL ? (
                        <a
                          href={ch.pdfURL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-rose-600 text-slate-300 hover:text-white text-xs font-bold transition-all border border-slate-800 hover:border-rose-600 shadow-sm"
                        >
                          Download Chapter <ArrowUpRight className="w-4 h-4" />
                        </a>
                      ) : (
                        <span className="text-xs text-slate-500 italic font-medium px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800/50">
                          Coming Soon
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}