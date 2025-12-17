import { useEffect, useState } from "react";
import arrow from "./assets/arrow-main.png";
import Navbar from "./components/Navbar";
import { useNavigate } from "react-router";
function Home() {
  let navigate = useNavigate();
  const features = [
    {
      icon: "📄",
      title: "Bulk Resume Uploads",
      desc: "Upload hundreds of resumes in seconds. Our AI handles large volumes instantly and efficiently.",
    },
    {
      icon: "🤖",
      title: "AI-Based Resume Parsing",
      desc: "Automatically extracts skills, experience, and education with high accuracy for structured data analysis.",
    },
    {
      icon: "⚡",
      title: "Intelligent Candidate Ranking",
      desc: "Ranks candidates based on their match with your job description using NLP and ML algorithms.",
    },
    {
      icon: "📊",
      title: "ATS Compatibility Scoring",
      desc: "Get ATS scores and insights to ensure resumes meet modern Applicant Tracking System requirements.",
    },
    {
      icon: "🧠",
      title: "Skill Gap Analysis",
      desc: "Identify missing skills and discover how well each candidate fits the role requirements.",
    },
    {
      icon: "🔍",
      title: "Smart Search & Filters",
      desc: "Easily filter and search candidates by skills, experience, education, or ranking with AI assistance.",
    },
  ];
  const [loaded, setLoaded] = useState(false);
  const [loadNavbar, setLoadNavbar] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const sectionheight = window.innerHeight * 0.7;
      if ((window, scrollY > sectionheight)) {
        setLoadNavbar(true);
      } else {
        setLoadNavbar(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  });
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);
  return (
    <>
      <div className="w-full h-full scroll-smooth t">
        <div
          className={`transition-all duration-700  ${
            loadNavbar ? "opacity-100 " : "opacity-0"
          }`}
        >
          <Navbar />
        </div>

        <main className="transition-all overflow-hidden scroll-smooth">
          <div
            className={`w-screen t h-screen flex flex-col items-center justify-center text-center px-8 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          >
            <h1
              className={`absolute inset-0 flex items-center justify-center text-[10rem] md:text-[30rem] font-extrabold text-gray-500  select-none pointer-events-none transition-opacity duration-1000  ${
                loaded ? "opacity-10" : "opacity-0"
              }`}
              style={{
                zIndex: -1,
                whiteSpace: "nowrap",
              }}
            >
              RankerAI
            </h1>

            <h1
              className={`text-6xl font-semibold text-gray-800 leading-tight mb-4  transition-all duration-1000 ease-in-out
            ${loaded ? "opacity-100" : "opacity-0"}`}
            >
              AI-Powered Resume Shortlisting, Simplified
            </h1>
            <p
              className={`text-xl text-gray-600  mb-8 transition-all delay-500 duration-1000 ease-in-out
            ${loaded ? "opacity-100" : "opacity-0"}`}
            >
              Upload bulk resumes and let our AI instantly rank candidates by
              skills, experience, and ATS score — saving hours of manual work.
            </p>
            <div
              className={`flex gap-6 transition-all delay-1000 duration-2000 ease-in-out
            ${loaded ? "opacity-100" : "opacity-0"}`}
            >
              <button
                onClick={() => navigate("/auth/register")}
                className="bg-black cursor-pointer hover:scale-105 text-white px-8 py-3 rounded-xl text-lg font-medium shadow-md transition"
              >
                Get Started
              </button>
              <button className="border cursor-pointer bg-white  text-black px-8 py-3 rounded-xl text-lg font-medium hover:bg-gray-200 transition">
                Try Demo
              </button>
            </div>
          </div>

          <section className="w-full p-5" id="section2">
            <div className="max-w-7xl mx-auto px-6 text-center">
              <h2 className="text-4xl font-bold mb-4 text-gray-800">
                Powerful Features to Simplify Hiring
              </h2>
              <p className="text-lg text-gray-600 mb-12">
                Everything you need to automate, analyze, and optimize your
                resume shortlisting process.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="bg-white px-5 py-3 rounded-2xl shadow-md hover:shadow-xl hover:bg-gray-5 0 transition duration-300"
                  >
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-base leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <section className="py-24  text-center">
            <h2 className="text-4xl font-semibold mb-12">How It Works</h2>
            <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto px-6">
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  1️⃣ Upload Resumes
                </h3>
                <p>
                  Drag and drop PDF or DOCX files or upload a folder of resumes.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">2️⃣ AI Analysis</h3>
                <p>
                  Our system parses, analyzes, and ranks resumes based on job
                  criteria.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">3️⃣ Get Results</h3>
                <p>
                  Instantly view ranked candidates with skill breakdowns and ATS
                  scores.
                </p>
              </div>
            </div>
          </section>
          <section className="py-20 bg-blue-500 text-white text-center">
            <h2 className="text-4xl font-semibold mb-6">
              Ready to Simplify Hiring?
            </h2>
            <p className="text-lg mb-8">
              Start using AI-powered resume shortlisting today.
            </p>
            <button className="bg-white text-blue-600 px-10 py-4 rounded-xl text-lg font-medium hover:bg-gray-100 transition">
              Get Started for Free
            </button>
          </section>
        </main>
        <footer className="py-8 bg-gray-900 text-white text-center">
          <p>© 2025 ResumeRanker AI. All rights reserved.</p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="#" className="hover:text-blue-400">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-blue-400">
              Terms
            </a>
            <a href="#" className="hover:text-blue-400">
              Contact
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}
export default Home;
