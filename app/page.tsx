"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Star, Check, Mail, Phone, MapPin, ExternalLink, Home } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { OdooIcons } from "@/components/odoo-icons"
import { HowItWorksIcons } from "@/components/how-it-works-icons"

export default function LandingPage() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const features = [
    {
      icon: "TicketManagement",
      title: "Smart Ticket Management",
      description: "Create, track, and resolve support tickets with intelligent categorization and priority handling.",
      color: "text-blue-600",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: "MultiRole",
      title: "Multi-Role Support",
      description: "Seamless collaboration between end users, support agents, and administrators.",
      color: "text-green-600",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: "AdvancedSearch",
      title: "Advanced Search & Filters",
      description: "Find tickets quickly with powerful search, filtering, and sorting capabilities.",
      color: "text-purple-600",
      gradient: "from-purple-500 to-violet-500",
    },
    {
      icon: "RealTimeCommunication",
      title: "Real-time Communication",
      description: "Threaded conversations and instant notifications keep everyone in the loop.",
      color: "text-orange-600",
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: "Analytics",
      title: "Analytics & Reporting",
      description: "Gain insights with comprehensive dashboards and performance metrics.",
      color: "text-red-600",
      gradient: "from-red-500 to-pink-500",
    },
    {
      icon: "EnterpriseSecurity",
      title: "Enterprise Security",
      description: "Built with security-first approach, ensuring your data is always protected.",
      color: "text-indigo-600",
      gradient: "from-indigo-500 to-purple-500",
    },
  ]

  const howItWorks = [
    {
      step: "1",
      title: "Create Account",
      description: "Sign up and set up your help desk in minutes with our intuitive onboarding process.",
      icon: "CreateAccount",
      color: "from-blue-500 to-cyan-500",
    },
    {
      step: "2",
      title: "Submit Tickets",
      description: "Users can easily create support tickets with detailed descriptions and file attachments.",
      icon: "SubmitTickets",
      color: "from-green-500 to-emerald-500",
    },
    {
      step: "3",
      title: "Track Progress",
      description: "Monitor ticket status in real-time with automated notifications and updates.",
      icon: "TrackProgress",
      color: "from-purple-500 to-violet-500",
    },
    {
      step: "4",
      title: "Resolve Issues",
      description: "Support agents collaborate to resolve issues efficiently with built-in tools.",
      icon: "ResolveIssues",
      color: "from-orange-500 to-red-500",
    },
  ]

  const pricingPlans = [
    {
      name: "Starter",
      price: "Free",
      description: "Perfect for small teams getting started",
      features: [
        "Up to 5 support agents",
        "Basic ticket management",
        "Email notifications",
        "Knowledge base access",
        "Community support",
      ],
      cta: "Get Started",
      popular: false,
    },
    {
      name: "Professional",
      price: "$29",
      period: "/month",
      description: "Ideal for growing businesses",
      features: [
        "Up to 20 support agents",
        "Advanced ticket management",
        "SLA management",
        "Custom categories",
        "Priority support",
        "Analytics dashboard",
        "Odoo integration",
      ],
      cta: "Get Started",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large organizations with specific needs",
      features: [
        "Unlimited support agents",
        "Advanced SLA policies",
        "Custom integrations",
        "White-label solution",
        "Dedicated support",
        "Advanced analytics",
        "Custom workflows",
        "Full Odoo suite access",
      ],
      cta: "Get Started",
      popular: false,
    },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Image
                src="/images/autodesk-logo.jpg"
                alt="Autodesk"
                width={120}
                height={40}
                className="object-contain"
              />
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#"
                className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 px-3 py-2 rounded-lg transition-all duration-200"
              >
                <Home className="h-4 w-4" />
                <span>Home</span>
              </a>
              <a
                href="#features"
                className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 px-3 py-2 rounded-lg transition-all duration-200"
              >
                <Star className="h-4 w-4" />
                <span>Features</span>
              </a>
              <a
                href="#how-it-works"
                className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 px-3 py-2 rounded-lg transition-all duration-200"
              >
                <ArrowRight className="h-4 w-4" />
                <span>How it Works</span>
              </a>
              <a
                href="#pricing"
                className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 px-3 py-2 rounded-lg transition-all duration-200"
              >
                <Star className="h-4 w-4" />
                <span>Pricing</span>
              </a>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Link href="/dashboard">
                  <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-24 lg:py-32">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <div className="mb-8 flex items-center justify-center">
              <div className="bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900 dark:to-blue-900 rounded-2xl px-8 py-4 border border-purple-200 dark:border-purple-800">
                <div className="flex items-center space-x-4">
                  <Image src="/images/odoo-logo.png" alt="Odoo" width={64} height={32} className="object-contain" />
                  <span className="font-nunito font-bold text-2xl text-purple-800 dark:text-purple-200">
                    Powered by Odoo Technology
                  </span>
                </div>
              </div>
            </div>

            <h1 className="font-nunito text-5xl md:text-7xl lg:text-8xl font-bold text-gray-900 dark:text-white mb-10 leading-tight tracking-tight">
              <span className="inline-block animate-fade-in-up">Streamline Your</span>
              <span className="block animate-fade-in-up animation-delay-300">
                <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent relative z-10 text-highlight-orange">
                  Support Operations
                </span>
              </span>
            </h1>

            <div className="max-w-4xl mx-auto mb-12 animate-fade-in-up animation-delay-600">
              <p className="font-nunito text-xl md:text-2xl lg:text-3xl text-gray-600 dark:text-gray-300 leading-relaxed">
                Autodesk provides a{" "}
                <span className="font-semibold text-gray-800 dark:text-gray-200 text-highlight-blue">
                  simple, efficient
                </span>{" "}
                help desk solution where users can raise support tickets and support teams can manage them seamlessly,
                built on{" "}
                <span className="font-semibold text-gray-800 dark:text-gray-200 text-highlight-purple">
                  Odoo's powerful platform
                </span>
                .
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up animation-delay-900 mb-16">
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="font-nunito bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-10 py-5 text-xl font-semibold transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl rounded-xl"
                >
                  Get Started
                  <ArrowRight className="ml-3 h-6 w-6" />
                </Button>
              </Link>
              <a href="https://www.odoo.com" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  variant="outline"
                  className="font-nunito px-10 py-5 text-xl font-semibold bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-purple-200 dark:border-purple-800 hover:bg-purple-50 dark:hover:bg-purple-900/20 transform hover:scale-105 transition-all duration-200 rounded-xl"
                >
                  Visit Odoo Today
                  <ExternalLink className="ml-3 h-6 w-6" />
                </Button>
              </a>
            </div>

            <div className="flex items-center justify-center space-x-12 text-base text-gray-500 dark:text-gray-400 animate-fade-in-up animation-delay-1200">
              <div className="flex items-center transform hover:scale-105 transition-transform duration-200">
                <Check className="h-5 w-5 text-green-500 mr-3" />
                <span className="font-nunito font-medium">
                  Built on <span className="text-highlight-green">Odoo Platform</span>
                </span>
              </div>
              <div className="flex items-center transform hover:scale-105 transition-transform duration-200">
                <Check className="h-5 w-5 text-green-500 mr-3" />
                <span className="font-nunito font-medium">
                  <span className="text-highlight-cyan">Enterprise Ready</span>
                </span>
              </div>
              <div className="flex items-center transform hover:scale-105 transition-transform duration-200">
                <Check className="h-5 w-5 text-green-500 mr-3" />
                <span className="font-nunito font-medium">
                  <span className="text-highlight-pink">Fully Customizable</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Odoo Integration Section */}
      <section className="py-24 bg-white dark:bg-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/10 dark:to-blue-900/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-6 mb-10">
              <div className="relative">
                <Image
                  src="/images/autodesk-logo.jpg"
                  alt="Autodesk"
                  width={80}
                  height={80}
                  className="object-contain rounded-2xl transform hover:scale-110 transition-transform duration-300 shadow-lg"
                />
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <Check className="h-3 w-3 text-white" />
                </div>
              </div>
              <div className="text-4xl font-bold text-gray-400 dark:text-gray-600">+</div>
              <div className="relative">
                <div className="w-20 h-20 bg-white dark:bg-gray-800 rounded-2xl flex items-center justify-center transform hover:scale-110 transition-transform duration-300 shadow-lg border border-gray-200 dark:border-gray-700">
                  <Image
                    src="/images/odoo-logo.png"
                    alt="Odoo Logo"
                    width={60}
                    height={30}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Built on <span className="text-highlight-emerald">Odoo's Powerful Platform</span>
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed mb-10">
              Autodesk leverages Odoo's comprehensive ecosystem to provide{" "}
              <span className="text-highlight-teal">seamless integration</span> with CRM, project management,
              accounting, and other business applications, ensuring your help desk works in{" "}
              <span className="text-highlight-rose">perfect harmony</span> with your entire business workflow.
            </p>
            <div className="flex items-center justify-center space-x-2">
              <Image src="/images/odoo-logo.png" alt="Odoo Logo" width={80} height={40} className="object-contain" />
              <span className="text-lg font-medium text-gray-600 dark:text-gray-400">Powered by Odoo Technology</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              <span className="text-highlight-emerald">Everything You Need</span> for Efficient Support
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Comprehensive features designed to streamline your support workflow and enhance customer satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const IconComponent = OdooIcons[feature.icon as keyof typeof OdooIcons]
              return (
                <Card
                  key={index}
                  className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm"
                >
                  <CardHeader>
                    <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent />
                    </div>
                    <CardTitle className="text-xl font-semibold group-hover:text-purple-600 transition-colors duration-300">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              How <span className="text-highlight-amber">Autodesk Works</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Get started in minutes with our intuitive workflow designed for maximum efficiency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step, index) => {
              const IconComponent = HowItWorksIcons[step.icon as keyof typeof HowItWorksIcons]
              return (
                <div key={index} className="text-center group">
                  <div className="relative mb-8">
                    <div className="group-hover:scale-110 transition-transform duration-300">
                      <IconComponent />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white dark:bg-gray-900 rounded-full flex items-center justify-center border-2 border-purple-600 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-sm font-bold text-purple-600">{step.step}</span>
                    </div>
                    {index < howItWorks.length - 1 && (
                      <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-purple-300 to-blue-300 dark:from-purple-700 dark:to-blue-700"></div>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-purple-600 transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{step.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              Simple, <span className="text-highlight-lime">Transparent Pricing</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Choose the plan that fits your team size and requirements. All plans include core features.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <Card
                key={index}
                className={`relative border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm ${
                  plan.popular ? "ring-2 ring-purple-600 scale-105" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-1">
                      <Star className="w-4 h-4 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">{plan.price}</span>
                    {plan.period && <span className="text-gray-600 dark:text-gray-300">{plan.period}</span>}
                  </div>
                  <CardDescription className="mt-2">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <Check className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/dashboard">
                    <Button
                      className={`w-full transform hover:scale-105 transition-all duration-200 ${
                        plan.popular
                          ? "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                          : ""
                      }`}
                      variant={plan.popular ? "default" : "outline"}
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-purple-600 to-blue-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-purple-600/90 to-blue-600/90"></div>
          <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full animate-float"></div>
          <div className="absolute bottom-20 right-20 w-24 h-24 bg-white/10 rounded-full animate-float animation-delay-2000"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Transform Your Support?</h2>
          <p className="text-xl text-purple-100 mb-10 max-w-3xl mx-auto leading-relaxed">
            Join thousands of teams who trust Autodesk to deliver exceptional customer support experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/dashboard">
              <Button
                size="lg"
                className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 text-lg transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Get Started Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <a href="https://www.odoo.com" target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-4 text-lg bg-transparent transform hover:scale-105 transition-all duration-200"
              >
                Visit Odoo Today
                <ExternalLink className="ml-2 h-5 w-5" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <Image
                  src="/images/autodesk-logo.jpg"
                  alt="Autodesk"
                  width={120}
                  height={40}
                  className="object-contain"
                />
              </div>
              <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
                Simple, efficient help desk solution for managing support tickets and streamlining customer support
                operations, built on Odoo's powerful platform.
              </p>
              <div className="flex items-center space-x-3">
                <Image src="/images/odoo-logo.png" alt="Odoo Logo" width={60} height={30} className="object-contain" />
                <span className="text-sm text-gray-400">Powered by Odoo Technology</span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#features" className="hover:text-white transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <Link href="/integrations" className="hover:text-white transition-colors">
                    Integrations
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center">
                  <Mail className="h-4 w-4 mr-2" />
                  <span>niruwu2006@gmail.com</span>
                </li>
                <li className="flex items-center">
                  <Phone className="h-4 w-4 mr-2" />
                  <span>+91 7318876896</span>
                </li>
                <li className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span>Bengaluru, Karnataka</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Autodesk. All rights reserved. Built with ❤️ for better customer support.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
