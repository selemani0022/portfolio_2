export default function Navbar() {
    return (
      <nav className="bg-gray-900 text-white p-4 flex justify-between items-center">
        <h1 className="font-bold text-xl">Selemani Maulidi</h1>
        <div className="space-x-6">
          <a href="/" className="hover:text-blue-400">Home</a>
          <a href="/about" className="hover:text-blue-400">About</a>
          <a href="/skills" className="hover:text-blue-400">Skills</a>
          <a href="/projects" className="hover:text-blue-400">Projects</a>
          <a href="/contact" className="hover:text-blue-400">Contact</a>
        </div>
      </nav>
    );
  }
  