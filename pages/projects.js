import Navbar from "PP/components/Navbar";
import Footer from "PP/components/Footer";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  const projects = [
    {
      title: "E-Chart Platform",
      description: "Yii2 microblogging platform with login, posts, likes, and comments.",
      image: "/images/1.png",
      link: "#",
      icon: "bx bx-bar-chart-alt-2"
    },
    {
      title: "AI Fraud Detection",
      description: "Machine learning system for detecting mobile money fraud in real time.",
      image: "/images/3.png",
      link: "#",
      icon: "bx bx-shield-quarter"
    },
    {
      title: "Tanzanite Analytics",
      description: "Data analytics system for mining predictive insights.",
      image: "/images/2.png",
      link: "#",
      icon: "bx bx-data"
    }
  ];

  return (
    <>
      <Navbar />
      <section className="p-10">
        <h2 className="text-3xl font-bold text-center mb-10">Latest Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <ProjectCard
              key={i}
              title={p.title}
              description={p.description}
              image={p.image}
              link={p.link}
              icon={p.icon}
            />
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}
