"use client"

import { Github, Linkedin, Twitter, Mail, ExternalLink } from "lucide-react"
import Image from "next/image"

export default function Page() {
  const links = [
    {
      title: "LinkedIn",
      url: "https://www.linkedin.com/in/maggie-tu/",
      icon: Linkedin,
      color: "from-blue-600 to-blue-700",
    },
    {
      title: "My Resume",
      url: "/Wanlin_Tu_Resume 8-2025.pdf",
      icon: ExternalLink,
      color: "from-blue-500 to-cyan-500",
    },
  ]

  return (

    <main className="relative h-screen w-full overflow-hidden">
      {/* Background image */}
      <div className="absolute top-0 left-0 w-full h-[40vh]">
        <img
          src="/20181108JR003-scaled.jpg"
          alt="Background"
          className="w-full h-full object-cover"
        />
      </div>

    {/* Bottom rounded section */}
      <div className="absolute bottom-0 w-full h-[80vh] bg-gradient-to-br from-orange-200 to-yellow-300 rounded-t-[7rem] border-white shadow-xl flex items-start justify-center px-6 pt-20">
        <div className="w-full max-w-md space-y-8">
          {/* Profile Section */}
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="relative w-30 h-30 rounded-full overflow-hidden border-4 border-white shadow-lg">
                <Image
                  src="/bdffb9c92b892916915ceb76d9f59c21 copy.jpg"
                  alt="Profile"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-slate-900">Maggie Tu</h1>
              <p className="text-slate-600 text-sm font-medium">MS Data Science Student</p>
            </div>

            <p className="text-slate-500 text-sm leading-relaxed max-w-xs mx-auto">
              Vanderbilt University
            </p>
          </div>

          {/* Links Section */}
          <div className="space-y-3">
            {links.map((link, index) => {
              const Icon = link.icon
              return (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-full p-4 rounded-lg bg-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 border border-slate-200 hover:border-slate-300 flex items-center justify-between"
                >
                  {/* Gradient hover background */}
                  <div
                    className={`absolute inset-0 rounded-lg bg-gradient-to-r ${link.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  />
                  <div className="relative flex items-center gap-3">
                    <div className={`p-2 rounded-md bg-gradient-to-br ${link.color}`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-medium text-slate-900 group-hover:text-slate-700 transition-colors">
                      {link.title}
                    </span>
                  </div>
                  <ExternalLink className="relative w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-all duration-300 transform group-hover:translate-x-1" />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </main>


  )
}
