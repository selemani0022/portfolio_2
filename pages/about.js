import Navbar from "PP/components/Navbar";
import Footer from "PP/components/Footer";

export default function About() {
  return (
    <>
      <Navbar />
      <section className="flex flex-col md:flex-row items-center justify-between p-10">
        {/* Left side image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="/images/me.jpg"
            alt="Selemani Maulidi profile photo"
            className="rounded-lg w-72 h-72 object-cover shadow-lg"
          />
        </div>

        {/* Right side content */}
        <div className="md:w-1/2 mt-10 md:mt-0 md:pl-10">
          <h2 className="text-3xl font-bold mb-4">
            About <span className="text-blue-600">Me</span>
          </h2>
          <h3 className="text-xl font-semibold mb-2">Data Analyst & Scientist</h3>
          <p className="text-gray-700 mb-6">
            Ambitious Data Science student with strong skills in data analysis, machine learning,
            and statistical modeling using Python, R, SPSS, and Excel. Experienced in building ML models,
            data cleaning, visualization, and predictive analytics for real-world problems.
          </p>

          {/* Education Timeline */}
          <h3 className="text-2xl font-semibold mb-4">Education</h3>
          <ul className="list-disc ml-6 text-gray-700">
            <li>Certificate of Official Statistics (2019 - 2020)</li>
            <li>Ordinary Diploma in Official Statistics (2020 - 2022)</li>
            <li>Bachelor Degree in Data Science (2023 - 2026)</li>
          </ul>

          {/* Read More Button */}
          <a
            href="/skills"
            className="inline-block mt-6 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-500"
          >
            Read More
          </a>
        </div>
      </section>
      <Footer />
    </>
  );
}
