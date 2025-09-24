export default function ContactPage() {
  return (
    <div>
      <h2 className="text-3xl font-bold text-blue-900 mb-4">Contact Us</h2>
      <p className="mb-6">
        Have questions or need more information? Reach out to our admissions office or help desk.
      </p>
      <form className="space-y-4 max-w-lg">
        <input type="text" placeholder="Your Name" className="w-full p-3 border rounded" />
        <input type="email" placeholder="Your Email" className="w-full p-3 border rounded" />
        <textarea placeholder="Your Message" className="w-full p-3 border rounded h-32" />
        <button type="submit" className="bg-blue-700 text-white px-6 py-2 rounded hover:bg-blue-800">
          Send Message
        </button>
      </form>
    </div>
  )
}
