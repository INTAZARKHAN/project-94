export default function HomePage() {
  const links = [
    { title: "About", desc: "Learn more about our university.", link: "/about" },
    { title: "Departments", desc: "Explore academic faculties and programs.", link: "/departments" },
    { title: "Admissions", desc: "Get details about admissions process.", link: "/admissions" },
    { title: "Research", desc: "Explore research and innovation.", link: "/research" },
    { title: "Contact", desc: "Reach out to us for inquiries.", link: "/contact" },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="text-center py-16 bg-gradient-to-r from-blue-800 to-blue-500 text-white rounded-lg shadow-lg">
        <h1 className="text-5xl font-extrabold mb-4">Welcome to My University</h1>
        <p className="text-lg max-w-3xl mx-auto">
          A hub of knowledge, innovation, and excellence. Building future leaders for a better tomorrow.
        </p>
      </section>

      {/* Quick Links */}
      <section className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {links.map((p, i) => (
          <a
            key={i}
            href={p.link}
            className="p-6 bg-white border rounded shadow hover:border-blue-600 hover:shadow-lg transition"
          >
            <h3 className="font-bold text-xl mb-2">{p.title}</h3>
            <p className="text-gray-600">{p.desc}</p>
          </a>
        ))}
      </section>
    </div>
  )
}
