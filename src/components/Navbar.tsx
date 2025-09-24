"use client"
import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="bg-blue-900 text-white p-4 shadow">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="font-bold text-lg">My University</h1>
        <div className="space-x-4">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/departments">Departments</Link>
          <Link href="/admissions">Admissions</Link>
          <Link href="/research">Research</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  )
}
