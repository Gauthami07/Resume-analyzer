import Navbar from "~/components/Navbar";
// import type { Route } from "./+types/home";
import{resumes} from "../../constants";
import ResumeCard from "../components/ResumeCard";
import { usePuterStore } from "~/lib/puter";
import { useNavigate } from "react-router";
import { useEffect } from "react";



export function meta() {
  return [
    { title: "Resume Analyzer" },
    { name: "description", content: "Smart feedback for your resume" },
  ];
}

export default function Home() {
    const { auth } = usePuterStore();
   
    const navigate = useNavigate();

    useEffect(() => {
        if(auth.isAuthenticated) navigate('/auth?next=/');
    }, [auth.isAuthenticated])
  return <main className='bg-[url("/images/bg-mainModule.svg")] bg-cover'>
    <Navbar />
    
    <section className="main-section">
      <div className="page-heading py-16">
        <h1>Track Your Applications and Resume ratings</h1>
        <h2>Get AI-powered feedback to improve your resume.</h2>
      </div>
 
    {resumes.length>0 && (
        <div className="resumes-section">
              {resumes.map((resume) => (
          <ResumeCard key={resume.id} resume={resume}/>
      ))}         
     </div>
       )}
    
   </section>
  </main>;
}
