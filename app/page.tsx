'use client'

import { useState, useEffect } from 'react'
import { FaPlay, FaInstagram, FaYoutube, FaTwitter, FaLinkedin, FaFacebook, FaBars, FaTimes, FaVideo, FaRocket, FaStar, FaFilm } from 'react-icons/fa'

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const socialLinks = [
    { icon: FaInstagram, url: 'https://instagram.com', label: 'Instagram' },
    { icon: FaYoutube, url: 'https://youtube.com', label: 'YouTube' },
    { icon: FaTwitter, url: 'https://twitter.com', label: 'Twitter' },
    { icon: FaLinkedin, url: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: FaFacebook, url: 'https://facebook.com', label: 'Facebook' },
  ]

  const services = [
    {
      icon: FaVideo,
      title: 'Commercial Production',
      description: 'High-impact video ads that captivate and convert audiences'
    },
    {
      icon: FaFilm,
      title: 'Content Creation',
      description: 'Engaging social media content tailored for modern platforms'
    },
    {
      icon: FaRocket,
      title: 'Motion Graphics',
      description: 'Stunning animations and visual effects that bring ideas to life'
    },
    {
      icon: FaStar,
      title: 'Post Production',
      description: 'Professional editing, color grading, and finishing services'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass-morphism py-4' : 'py-6'}`}>
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="text-2xl md:text-3xl font-bold gradient-text">
              NEXUS STUDIOS
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="hover:text-cyber-blue transition-colors">Home</a>
              <a href="#services" className="hover:text-cyber-blue transition-colors">Services</a>
              <a href="#portfolio" className="hover:text-cyber-blue transition-colors">Portfolio</a>
              <a href="#contact" className="hover:text-cyber-blue transition-colors">Contact</a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-2xl"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-6 pb-4 animate-slide-up">
              <div className="flex flex-col gap-4">
                <a href="#home" className="hover:text-cyber-blue transition-colors" onClick={() => setMobileMenuOpen(false)}>Home</a>
                <a href="#services" className="hover:text-cyber-blue transition-colors" onClick={() => setMobileMenuOpen(false)}>Services</a>
                <a href="#portfolio" className="hover:text-cyber-blue transition-colors" onClick={() => setMobileMenuOpen(false)}>Portfolio</a>
                <a href="#contact" className="hover:text-cyber-blue transition-colors" onClick={() => setMobileMenuOpen(false)}>Contact</a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4">
        <div className="container mx-auto text-center">
          <div className="animate-slide-up">
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold mb-6 neon-glow">
              CREATE THE
              <span className="block gradient-text">FUTURE</span>
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto">
              Next-generation video production that transforms your vision into stunning reality
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="cyber-border px-8 py-4 text-lg font-semibold hover:scale-105 transition-transform w-full sm:w-auto">
                <div className="flex items-center justify-center gap-2">
                  <FaPlay />
                  <span>Watch Showreel</span>
                </div>
              </button>
              <button className="bg-gradient-to-r from-cyber-blue to-cyber-purple px-8 py-4 text-lg font-semibold rounded hover:scale-105 transition-transform w-full sm:w-auto">
                Get Started
              </button>
            </div>
          </div>

          {/* Floating Animation Element */}
          <div className="mt-16 animate-float">
            <div className="w-20 h-20 md:w-32 md:h-32 mx-auto cyber-border rounded-full flex items-center justify-center">
              <FaVideo className="text-3xl md:text-5xl text-cyber-blue" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 gradient-text">
            OUR SERVICES
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="glass-morphism p-6 rounded-lg hover:scale-105 transition-transform cyber-border"
              >
                <service.icon className="text-4xl md:text-5xl text-cyber-blue mb-4" />
                <h3 className="text-xl md:text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-300 text-sm md:text-base">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 gradient-text">
            FEATURED WORK
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="relative group overflow-hidden rounded-lg cyber-border aspect-video"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyber-blue/20 to-cyber-purple/20 flex items-center justify-center">
                  <div className="text-center">
                    <FaPlay className="text-4xl md:text-6xl mb-4 mx-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                    <p className="text-lg md:text-xl font-semibold">Project {item}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 gradient-text">
            LET'S CREATE TOGETHER
          </h2>
          <div className="glass-morphism p-6 md:p-10 rounded-lg cyber-border">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="bg-dark-bg p-4 rounded border border-gray-700 focus:border-cyber-blue outline-none transition-colors w-full"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="bg-dark-bg p-4 rounded border border-gray-700 focus:border-cyber-blue outline-none transition-colors w-full"
                />
              </div>
              <input
                type="text"
                placeholder="Subject"
                className="bg-dark-bg p-4 rounded border border-gray-700 focus:border-cyber-blue outline-none transition-colors w-full"
              />
              <textarea
                placeholder="Your Message"
                rows={6}
                className="bg-dark-bg p-4 rounded border border-gray-700 focus:border-cyber-blue outline-none transition-colors w-full resize-none"
              ></textarea>
              <button className="w-full bg-gradient-to-r from-cyber-blue to-cyber-purple py-4 text-lg font-semibold rounded hover:scale-105 transition-transform">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-20 px-4 border-t border-gray-800">
        <div className="container mx-auto text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-8 gradient-text">
            CONNECT WITH US
          </h3>
          <div className="flex justify-center gap-4 md:gap-6 flex-wrap">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 md:w-16 md:h-16 cyber-border rounded-full flex items-center justify-center hover:scale-110 transition-transform group"
                aria-label={social.label}
              >
                <social.icon className="text-xl md:text-2xl group-hover:text-cyber-blue transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-800">
        <div className="container mx-auto text-center text-gray-400">
          <p className="text-sm md:text-base">© 2024 NEXUS STUDIOS. All rights reserved.</p>
          <p className="text-xs md:text-sm mt-2">Shaping the future of video production</p>
        </div>
      </footer>
    </div>
  )
}
