export default function DepartmentsPage() {
  const depts = ["Computer Science", "Business Administration", "Engineering", "Social Sciences", "Medical Sciences"]

  return (
    <div>
      <h2 className="text-3xl font-bold text-blue-900 mb-4">Departments</h2>
      <ul className="grid md:grid-cols-2 gap-6">
        {depts.map((dept, i) => (
          <li key={i} className="p-6 bg-white border rounded shadow hover:shadow-lg transition">
            {dept}
          </li>
        ))}
      </ul>
    </div>
  )
}
