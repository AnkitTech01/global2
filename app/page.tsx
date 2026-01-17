"use client"

import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Shield,
  Globe,
  FileCheck,
  Clock,
  Users,
  Heart,
  Stethoscope,
  ArrowRight,
  Award,
  Calendar,
  Video,
  CheckCircle2,
  Headphones,
  UserCheck,
  MapPin,
  Building2,
  ChevronLeft,
  ChevronRight,
  Star,
  TrendingUp,
  Zap,
  Phone,
  Mail,
  MessageSquare,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const heroSlides = [
    {
      title: "World-Class Healthcare",
      subtitle: "At Your Fingertips",
      description: "Connect with US board-certified specialists and top Indian doctors from anywhere in the world",
      image: "/professional-doctor-on-video-call-with-patient-tel.jpg",
      gradient: "from-blue-900/95 via-blue-800/90 to-purple-900/85",
    },
    {
      title: "Expert Second Opinions",
      subtitle: "When You Need Them Most",
      description: "Get comprehensive medical reviews from internationally renowned specialists",
      image: "/modern-medical-team-consulting-with-patient-in-pro.jpg",
      gradient: "from-teal-900/95 via-cyan-800/90 to-blue-900/85",
    },
    {
      title: "Your Health",
      subtitle: "Our Priority",
      description: "Personalized concierge medicine with dedicated care coordinators",
      image: "/professional-doctor-on-video-call-with-patient-tel.jpg",
      gradient: "from-purple-900/95 via-indigo-800/90 to-blue-900/85",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <section className="relative pt-20 overflow-hidden">
        <div className="relative h-[85vh] min-h-[650px]">
          {/* Slider Images with individual gradients */}
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-1000 ${
                index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-105"
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} z-10`} />
              <img
                src={slide.image || "/placeholder.svg"}
                alt={`Slide ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}

          {/* Premium Content Overlay */}
          <div className="relative z-20 container mx-auto max-w-7xl px-4 lg:px-8 h-full flex items-center">
            <div className="max-w-4xl space-y-10">
              {/* Logo Badge with glow effect */}
              <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-white/10 backdrop-blur-xl border-2 border-white/30 text-white shadow-2xl hover:bg-white/20 transition-all duration-300 group">
                <div className="relative">
                  <div className="absolute inset-0 bg-white/20 rounded-full blur-xl group-hover:blur-2xl transition-all" />
                  <Image src="/logo.png" alt="GCD" width={50} height={50} className="h-12 w-12 relative z-10" />
                </div>
                <div>
                  <span className="font-bold text-xl block">Doctor in Your Pocket</span>
                  <span className="text-sm text-blue-200">Global Healthcare Excellence</span>
                </div>
              </div>

              {/* Dynamic slide content */}
              {heroSlides.map((slide, index) => (
                <div
                  key={index}
                  className={`transition-all duration-700 ${
                    index === currentSlide ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 absolute"
                  }`}
                >
                  <div className="space-y-6">
                    <div>
                      <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold text-white leading-none mb-4 tracking-tight">
                        {slide.title}
                      </h1>
                      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-200 via-cyan-200 to-teal-200 bg-clip-text text-transparent leading-tight">
                        {slide.subtitle}
                      </h2>
                    </div>
                    <p className="text-xl md:text-2xl text-blue-50 leading-relaxed max-w-2xl">{slide.description}</p>
                  </div>
                </div>
              ))}

              {/* CTAs with enhanced styling */}
              <div className="flex flex-wrap gap-5 pt-4">
                <Button
                  size="lg"
                  className="bg-white text-blue-900 hover:bg-blue-50 shadow-2xl text-lg px-12 py-8 h-auto font-bold rounded-xl group"
                  asChild
                >
                  <Link href="/appointment">
                    <Calendar className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform" />
                    Book Appointment Now
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-3 border-white/80 text-white hover:bg-white hover:text-blue-900 bg-white/10 backdrop-blur-sm text-lg px-12 py-8 h-auto font-bold rounded-xl"
                  asChild
                >
                  <Link href="/second-opinion">Get Second Opinion</Link>
                </Button>
              </div>

              {/* Enhanced slider indicators */}
              <div className="flex gap-4 items-center">
                {heroSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-2 rounded-full transition-all duration-500 ${
                      index === currentSlide ? "w-16 bg-white shadow-lg" : "w-8 bg-white/40 hover:bg-white/60"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Premium Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-16 h-16 rounded-full bg-white/20 backdrop-blur-xl border-2 border-white/40 flex items-center justify-center text-white hover:bg-white/30 hover:scale-110 transition-all shadow-2xl"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-8 w-8" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-16 h-16 rounded-full bg-white/20 backdrop-blur-xl border-2 border-white/40 flex items-center justify-center text-white hover:bg-white/30 hover:scale-110 transition-all shadow-2xl"
            aria-label="Next slide"
          >
            <ChevronRight className="h-8 w-8" />
          </button>
        </div>
      </section>

      <section className="py-8 px-4 lg:px-8 bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 border-y border-blue-800">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Award, text: "500+ US Board-Certified Doctors", stat: "500+" },
              { icon: Users, text: "50,000+ Satisfied Patients", stat: "50K+" },
              { icon: Globe, text: "Available in 25+ Countries", stat: "25+" },
              { icon: Star, text: "4.9/5 Average Rating", stat: "4.9★" },
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center text-center gap-3 group">
                <div className="relative">
                  <div className="absolute inset-0 bg-blue-500/30 rounded-2xl blur-2xl group-hover:blur-3xl transition-all" />
                  <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-500 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <item.icon className="h-10 w-10 text-white" />
                  </div>
                </div>
                <div>
                  <p className="text-3xl font-bold text-white mb-1">{item.stat}</p>
                  <p className="text-sm font-medium text-blue-200">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 lg:px-8 bg-white overflow-hidden">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Content */}
            <div className="space-y-8">
              <div className="inline-block px-6 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm">
                About Us
              </div>
              <h2 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
                Global Concierge
                <span className="block bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
                  Doctors
                </span>
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed">
                Global Concierge Doctors provides highly personalized concierge medical care consistent with
                international healthcare standards, combining Indian licensed physicians with expert US and global
                specialists through our partner MyAmericanDoctor.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-4">
                {[
                  { icon: Shield, label: "HIPAA Compliant" },
                  { icon: Award, label: "Board Certified" },
                  { icon: Clock, label: "24/7 Available" },
                  { icon: Heart, label: "Patient Focused" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100"
                  >
                    <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-6 w-6 text-white" />
                    </div>
                    <span className="font-semibold text-slate-700">{item.label}</span>
                  </div>
                ))}
              </div>

              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 hover:from-blue-700 hover:via-cyan-700 hover:to-teal-700 text-white shadow-xl text-lg px-10 py-7 h-auto rounded-xl"
                asChild
              >
                <Link href="/about">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>

            {/* Right: Image with floating cards */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/modern-medical-team-consulting-with-patient-in-pro.jpg"
                  alt="Medical Team"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent" />
              </div>

              {/* Floating achievement cards */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl p-6 border border-blue-100">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                    <TrendingUp className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-slate-900">98%</p>
                    <p className="text-sm text-slate-600">Success Rate</p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-2xl p-6 border border-blue-100">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center">
                    <Zap className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-slate-900">24/7</p>
                    <p className="text-sm text-slate-600">Support</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 lg:px-8 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <div className="inline-block px-6 py-2 rounded-full bg-white shadow-lg border border-blue-200 text-blue-700 font-semibold text-sm mb-6">
              Cross-Border Care
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              Healthcare
              <span className="block bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                Without Borders
              </span>
            </h2>
            <p className="text-2xl text-slate-600 max-w-3xl mx-auto">
              Connecting patients and doctors across the globe with world-class medical expertise
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            {/* For Indian Patients - Enhanced */}
            <Card className="group relative border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden bg-white">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-cyan-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="h-2 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600" />
              <CardContent className="p-12 space-y-8 relative">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center shadow-2xl mb-6 group-hover:scale-110 transition-transform">
                      <Globe className="h-12 w-12 text-white" />
                    </div>
                    <h3 className="text-4xl font-bold text-slate-900 mb-2">For Indian Patients</h3>
                    <p className="text-xl text-blue-600 font-semibold">Access Global Medical Expertise</p>
                  </div>
                  <div className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-bold text-sm">Popular</div>
                </div>

                <div className="space-y-5">
                  {[
                    { icon: Award, text: "Consult US board-certified specialists" },
                    { icon: FileCheck, text: "Get expert second opinions globally" },
                    { icon: Stethoscope, text: "Advanced treatment recommendations" },
                    { icon: Shield, text: "International healthcare standards" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-4 group/item">
                      <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0 group-hover/item:bg-blue-600 transition-colors">
                        <item.icon className="h-6 w-6 text-blue-600 group-hover/item:text-white transition-colors" />
                      </div>
                      <span className="text-lg text-slate-700 pt-2">{item.text}</span>
                    </div>
                  ))}
                </div>

                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white text-lg py-7 rounded-xl shadow-xl group/btn"
                  asChild
                >
                  <Link href="/international-doctors">
                    <span>Consult Global Doctors</span>
                    <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* For International Patients - Enhanced */}
            <Card className="group relative border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden bg-white">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-600/5 via-green-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="h-2 bg-gradient-to-r from-teal-600 via-green-500 to-teal-600" />
              <CardContent className="p-12 space-y-8 relative">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-teal-600 to-green-600 flex items-center justify-center shadow-2xl mb-6 group-hover:scale-110 transition-transform">
                      <MapPin className="h-12 w-12 text-white" />
                    </div>
                    <h3 className="text-4xl font-bold text-slate-900 mb-2">For International Patients</h3>
                    <p className="text-xl text-teal-600 font-semibold">Quality Indian Healthcare</p>
                  </div>
                  <div className="px-4 py-2 rounded-full bg-teal-100 text-teal-700 font-bold text-sm">Trending</div>
                </div>

                <div className="space-y-5">
                  {[
                    { icon: Users, text: "Expert Indian specialist consultations" },
                    { icon: TrendingUp, text: "Cost-effective world-class care" },
                    { icon: Heart, text: "Comprehensive follow-up support" },
                    { icon: Building2, text: "Medical tourism assistance" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-4 group/item">
                      <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center flex-shrink-0 group-hover/item:bg-teal-600 transition-colors">
                        <item.icon className="h-6 w-6 text-teal-600 group-hover/item:text-white transition-colors" />
                      </div>
                      <span className="text-lg text-slate-700 pt-2">{item.text}</span>
                    </div>
                  ))}
                </div>

                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-teal-600 to-green-600 hover:from-teal-700 hover:to-green-700 text-white text-lg py-7 rounded-xl shadow-xl group/btn"
                  asChild
                >
                  <Link href="/indian-doctors">
                    <span>Consult Indian Specialists</span>
                    <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 lg:px-8 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <div className="inline-block px-6 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm mb-6">
              Second Opinion
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              Get Expert
              <span className="block bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Second Opinion
              </span>
            </h2>
            <p className="text-2xl text-slate-600 max-w-3xl mx-auto">
              Make confident healthcare decisions with comprehensive expert review
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            {/* Decorative connecting line */}
            <div className="hidden md:block absolute top-32 left-0 right-0 h-1">
              <div className="h-full bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 rounded-full" />
            </div>

            <div className="grid md:grid-cols-3 gap-12 relative">
              {[
                {
                  step: "01",
                  icon: FileCheck,
                  title: "Submit Your Case",
                  desc: "Share your medical records, diagnosis, and treatment plans securely",
                  color: "from-blue-600 to-cyan-600",
                  bgColor: "from-blue-50 to-cyan-50",
                },
                {
                  step: "02",
                  icon: Users,
                  title: "Expert Analysis",
                  desc: "Board-certified specialists review your case comprehensively",
                  color: "from-purple-600 to-pink-600",
                  bgColor: "from-purple-50 to-pink-50",
                },
                {
                  step: "03",
                  icon: CheckCircle2,
                  title: "Detailed Report",
                  desc: "Receive thorough second opinion with treatment recommendations",
                  color: "from-teal-600 to-green-600",
                  bgColor: "from-teal-50 to-green-50",
                },
              ].map((item, idx) => (
                <div key={idx} className="relative group">
                  <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden bg-white">
                    <CardContent className={`p-10 space-y-6 bg-gradient-to-br ${item.bgColor}`}>
                      {/* Step number badge */}
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className={`text-6xl font-black bg-gradient-to-r ${item.color} bg-clip-text text-transparent opacity-20`}
                        >
                          {item.step}
                        </div>
                        <div
                          className={`px-4 py-1 rounded-full bg-gradient-to-r ${item.color} text-white font-bold text-xs`}
                        >
                          STEP {item.step}
                        </div>
                      </div>

                      <div className="relative">
                        <div className="absolute inset-0 bg-white/50 rounded-3xl blur-2xl" />
                        <div
                          className={`relative w-28 h-28 rounded-3xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform`}
                        >
                          <item.icon className="h-14 w-14 text-white" />
                        </div>
                      </div>

                      <h3 className="text-3xl font-bold text-slate-900">{item.title}</h3>
                      <p className="text-lg text-slate-600 leading-relaxed">{item.desc}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-16">
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-2xl text-xl px-14 py-8 h-auto rounded-xl"
              asChild
            >
              <Link href="/second-opinion">
                <FileCheck className="mr-3 h-6 w-6" />
                Request Second Opinion Now
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="relative py-24 px-4 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30" />

        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="text-center mb-20">
            <div className="inline-block px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold text-sm mb-6">
              Premium Care
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Concierge Medicine
              <span className="block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Redefined
              </span>
            </h2>
            <p className="text-2xl text-blue-100 max-w-3xl mx-auto">
              Experience healthcare the way it should be - personalized, accessible, and exceptional
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Headphones,
                title: "Dedicated Care Coordinator",
                desc: "Your personal healthcare advocate managing all your medical needs",
                gradient: "from-cyan-500 to-blue-500",
              },
              {
                icon: Clock,
                title: "Extended Consultations",
                desc: "Unhurried appointments giving you the attention you deserve",
                gradient: "from-blue-500 to-purple-500",
              },
              {
                icon: Heart,
                title: "Preventive Care Focus",
                desc: "Proactive health management beyond treating illness",
                gradient: "from-purple-500 to-pink-500",
              },
              {
                icon: UserCheck,
                title: "Priority Access",
                desc: "Fast-track appointments and immediate specialist referrals",
                gradient: "from-pink-500 to-rose-500",
              },
              {
                icon: Video,
                title: "Continuous Follow-ups",
                desc: "Regular monitoring and check-ins for your health journey",
                gradient: "from-teal-500 to-cyan-500",
              },
              {
                icon: Globe,
                title: "Global Network",
                desc: "Access to specialists worldwide whenever you need them",
                gradient: "from-green-500 to-teal-500",
              },
            ].map((item, idx) => (
              <Card
                key={idx}
                className="group relative border-0 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition-all duration-500 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.gradient}`} />
                <CardContent className="p-10 space-y-6 relative">
                  <div className="relative inline-block">
                    <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} blur-2xl opacity-50`} />
                    <div
                      className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform`}
                    >
                      <item.icon className="h-10 w-10 text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                  <p className="text-lg text-blue-100 leading-relaxed">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-16">
            <Button
              size="lg"
              variant="outline"
              className="border-3 border-white/80 text-white hover:bg-white hover:text-blue-900 bg-white/10 backdrop-blur-md text-xl px-14 py-8 h-auto rounded-xl shadow-2xl"
              asChild
            >
              <Link href="/membership">
                <span>Explore Membership Plans</span>
                <ArrowRight className="ml-3 h-6 w-6" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-20">
            <div className="inline-block px-6 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm mb-6">
              Medical Specialties
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              Expert Care Across
              <span className="block bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                All Specialties
              </span>
            </h2>
            <p className="text-2xl text-slate-600 max-w-3xl mx-auto">
              Connect with board-certified specialists in every medical field
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Cardiology", icon: Heart, patients: "5,000+", color: "from-red-500 to-pink-500" },
              { name: "Oncology", icon: Stethoscope, patients: "3,500+", color: "from-purple-500 to-indigo-500" },
              { name: "Neurology", icon: Users, patients: "2,800+", color: "from-blue-500 to-cyan-500" },
              { name: "Orthopedics", icon: UserCheck, patients: "4,200+", color: "from-teal-500 to-green-500" },
              { name: "Pediatrics", icon: Heart, patients: "6,500+", color: "from-yellow-500 to-orange-500" },
              {
                name: "Gastroenterology",
                icon: Stethoscope,
                patients: "2,100+",
                color: "from-green-500 to-emerald-500",
              },
              { name: "Endocrinology", icon: FileCheck, patients: "1,900+", color: "from-pink-500 to-rose-500" },
              { name: "Dermatology", icon: Users, patients: "3,700+", color: "from-cyan-500 to-blue-500" },
            ].map((specialty, idx) => (
              <Card
                key={idx}
                className="group relative border-0 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden bg-white cursor-pointer"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${specialty.color} opacity-0 group-hover:opacity-10 transition-opacity`}
                />
                <CardContent className="p-8 space-y-4">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${specialty.color} flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform`}
                  >
                    <specialty.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">{specialty.name}</h3>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Users className="h-4 w-4" />
                    <span className="text-sm font-semibold">{specialty.patients} Patients</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white text-lg px-10 py-7 h-auto rounded-xl bg-transparent"
              asChild
            >
              <Link href="/specialties">
                View All Specialties
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="relative py-24 px-4 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI4MCIgaGVpZ2h0PSI4MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IndoaXRlIiBmaWxsLW9wYWNpdHk9IjAuMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-40" />

        <div className="container mx-auto max-w-5xl relative z-10">
          <div className="text-center space-y-10">
            <div className="space-y-6">
              <h2 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                Ready to Experience
                <span className="block">World-Class Healthcare?</span>
              </h2>
              <p className="text-2xl md:text-3xl text-blue-50 max-w-3xl mx-auto leading-relaxed">
                Join thousands of patients who trust Global Concierge Doctors for their healthcare needs
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-6 pt-6">
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 shadow-2xl text-xl px-14 py-8 h-auto font-bold rounded-xl group"
                asChild
              >
                <Link href="/appointment">
                  <Calendar className="mr-3 h-7 w-7 group-hover:scale-110 transition-transform" />
                  Schedule Appointment
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-3 border-white text-white hover:bg-white hover:text-blue-600 bg-transparent text-xl px-14 py-8 h-auto font-bold rounded-xl shadow-2xl"
                asChild
              >
                <Link href="/contact">Contact Us Today</Link>
              </Button>
            </div>

            {/* Contact methods */}
            <div className="grid md:grid-cols-3 gap-8 pt-12 max-w-4xl mx-auto">
              {[
                { icon: Phone, label: "Call Us", value: "+1 (555) 123-4567" },
                { icon: Mail, label: "Email Us", value: "info@gcdoctors.com" },
                { icon: MessageSquare, label: "Live Chat", value: "24/7 Support" },
              ].map((contact, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all"
                >
                  <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
                    <contact.icon className="h-7 w-7 text-white" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold text-blue-100 mb-1">{contact.label}</p>
                    <p className="text-lg font-bold text-white">{contact.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
