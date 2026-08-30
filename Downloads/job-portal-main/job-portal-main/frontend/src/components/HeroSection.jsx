import React, { useState } from 'react'
import { Button } from './ui/button'
import { Search, Briefcase, Users, Building2, TrendingUp } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const HeroSection = () => {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = () => {
    if (query.trim()) {
      navigate(`/jobs?search=${query}`)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch()
  }

  const stats = [
    { icon: <Briefcase className="w-5 h-5" />, value: '10,000+', label: 'Live Jobs' },
    { icon: <Building2 className="w-5 h-5" />, value: '500+', label: 'Companies' },
    { icon: <Users className="w-5 h-5" />, value: '1 Lakh+', label: 'Job Seekers' },
    { icon: <TrendingUp className="w-5 h-5" />, value: '95%', label: 'Success Rate' },
  ]

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-blue-50 py-20 px-4">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />

      <div className="relative max-w-4xl mx-auto text-center flex flex-col gap-6">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mx-auto px-5 py-2 rounded-full bg-purple-100 text-purple-700 font-semibold text-sm border border-purple-200 shadow-sm">
          <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
          India's #1 Job Portal for Tech Professionals
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-gray-900 tracking-tight">
          Find, Apply &{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
            Land Your Dream Job
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
          Explore thousands of openings in Software Engineering, AI/ML, Full Stack, Data Science & more — all in one place.
        </p>

        {/* Search Bar */}
        <div className="flex w-full max-w-2xl mx-auto shadow-lg border border-gray-200 rounded-full overflow-hidden bg-white">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Job title, skills or company..."
            className="outline-none border-none w-full px-6 py-4 text-base text-gray-700 bg-transparent"
          />
          <Button
            onClick={handleSearch}
            className="rounded-r-full bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-90 px-8 text-white font-semibold"
          >
            <Search className="h-5 w-5 mr-2" />
            Search
          </Button>
        </div>

        {/* Popular searches */}
        <div className="flex flex-wrap justify-center gap-2 text-sm text-gray-500">
          <span className="font-medium text-gray-600">Popular:</span>
          {['React Developer', 'Java Backend', 'Node.js', 'Full Stack', 'Data Science'].map((tag) => (
            <button
              key={tag}
              onClick={() => { setQuery(tag); navigate(`/jobs?search=${tag}`) }}
              className="px-3 py-1 rounded-full bg-white border border-gray-200 hover:border-purple-400 hover:text-purple-600 transition-all cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 max-w-3xl mx-auto w-full">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col items-center gap-1">
              <div className="text-purple-600">{stat.icon}</div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-xs text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default HeroSection
