import React from 'react';
import { MagnifyingGlassIcon, MapPinIcon, BriefcaseIcon } from '@heroicons/react/24/solid';

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16 px-4 sm:px-6 lg:px-8 text-center">
      {/* Headings */}
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
        Discover Your Dream Job
      </h1>
      <p className="text-sm sm:text-base lg:text-lg text-white/80 mb-10">
        Find opportunities that match your skills and aspirations
      </p>

      {/* Search Bar */}
      <div className="max-w-5xl mx-auto bg-white/10 rounded-2xl p-2 flex flex-wrap items-center gap-2 backdrop-blur-sm">
        {/* Keyword Input */}
        <div className="flex items-center gap-2 flex-1 px-4 py-2 rounded-xl bg-white/10 text-white placeholder-white/70">
          <MagnifyingGlassIcon className="w-5 h-5" />
          <input
            type="text"
            placeholder="Job title, keywords, or company"
            className="bg-transparent w-full outline-none placeholder-white/70 text-sm"
          />
        </div>

        {/* Location Input */}
        <div className="flex items-center gap-2 flex-1 px-4 py-2 rounded-xl bg-white/10 text-white placeholder-white/70">
          <MapPinIcon className="w-5 h-5" />
          <input
            type="text"
            placeholder="Location"
            className="bg-transparent w-full outline-none placeholder-white/70 text-sm"
          />
        </div>

        {/* Job Type Dropdown */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 text-white flex-1">
          <BriefcaseIcon className="w-5 h-5" />
          <select className="bg-transparent outline-none w-full text-sm text-white/90">
            <option className="text-black">Full-time</option>
            <option className="text-black">Part-time</option>
            <option className="text-black">Internship</option>
            <option className="text-black">Contract</option>
          </select>
        </div>

        {/* Search Button */}
        <button className="px-6 py-2 rounded-xl border border-white text-white hover:bg-white hover:text-purple-600 transition text-sm">
          Search Jobs
        </button>
      </div>

      {/* Popular Tags */}
      <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
        <span className="text-white/80 font-medium">Popular:</span>
        {['Remote', 'Developer', 'Design', 'Marketing'].map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 rounded-full bg-white/20 text-white hover:bg-white/30 transition"
          >
            {tag}
          </span>
        ))}
      </div>
    </section>
  );
}
