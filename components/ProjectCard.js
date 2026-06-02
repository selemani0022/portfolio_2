export default function ProjectCard({ title, description, image, link, icon }) {
    return (
      <div className="bg-gray-100 shadow-md rounded-lg overflow-hidden hover:shadow-lg transition">
        <img src={image} alt={title} className="w-full h-48 object-cover" />
        <div className="p-6">
          <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
            <i className={icon}></i> {title}
          </h3>
          <p className="text-gray-600 mb-4">{description}</p>
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500"
            >
              View Project
            </a>
          )}
        </div>
      </div>
    );
  }
  