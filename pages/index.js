import Navbar from "PP/components/Navbar";
import Footer from "PP/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <section className="flex flex-col md:flex-row items-center justify-between p-10">
        {/* Left side content */}
        <div className="md:w-1/2 text-center md:text-left">
          <h3 className="text-xl text-gray-600">Hello, It's Me</h3>
          <h1 className="text-5xl font-bold mt-2">Selemani Maulidi</h1>
          <h3 className="text-2xl mt-2">
            And I'm a <span className="text-blue-600">Data Analyst</span>
          </h3>
          <p className="mt-4 text-gray-700">
            I am a passionate Data Science student skilled in Python, R, SPSS, Excel, and Machine Learning.
            I enjoy building AI systems, analyzing data, and developing web applications that solve real problems.
          </p>

          {/* Social Media Links */}
          <div className="flex gap-4 mt-6 justify-center md:justify-start">
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer"><i className="bx bxl-facebook text-2xl"></i></a>
            <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer"><i className="bx bxl-twitter text-2xl"></i></a>
            <a href="https://www.instagram.com/selemani_ally_22/" target="_blank" rel="noopener noreferrer"><i className="bx bxl-instagram-alt text-2xl"></i></a>
            <a href="https://www.linkedin.com/in/selemani-maulidi-019a08262/" target="_blank" rel="noopener noreferrer"><i className="bx bxl-linkedin text-2xl"></i></a>
          </div>

          {/* Download CV Button */}
          <a
            href="/my cv.pdf"
            className="inline-block mt-6 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-500"
          >
            Download CV
          </a>
        </div>

        {/* Right side image */}
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img src="/images/me.jpg" alt="Selemani Maulidi profile photo" className="rounded-full w-64 h-64 object-cover shadow-lg" />
        </div>
      </section>
      <Footer />
    </>
  );
}
