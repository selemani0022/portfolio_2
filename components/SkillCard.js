import Navbar from "PP/components/Navbar";
import Footer from "PP/components/Footer";
import SkillCard from "PP/components/SkillCard";

export default function Skills() {
  const skills = [
    { skill: "Data Analysis", description: "Analyzing datasets using Python, R, SPSS, and Excel.", icon: "bx bx-data" },
    { skill: "Web Development", description: "Building responsive web apps with HTML, CSS, JS, and PHP.", icon: "bx bx-code-alt" },
    { skill: "Machine Learning", description: "Creating AI models for prediction and automation.", icon: "bx bx-brain" },
    { skill: "Communication", description: "Strong presentation and reporting skills.", icon: "bx bx-chat" },
  ];

  return (
    <>
      <Navbar />
      <div className="p-10">
        <h2 className="text-3xl font-bold text-center mb-10">My Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((s, i) => (
            <SkillCard key={i} skill={s.skill} description={s.description} icon={s.icon} />
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
