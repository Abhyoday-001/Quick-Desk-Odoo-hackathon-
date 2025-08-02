"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  HelpCircle,
  Home,
  ArrowLeft,
  Zap,
  Mail,
  Calendar,
  Users,
  BarChart3,
  Globe,
  Smartphone,
  FileText,
  CreditCard,
  Settings,
  ExternalLink,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function IntegrationsPage() {
  const integrations = [
    {
      name: "Odoo CRM",
      description: "Seamlessly integrate with Odoo's powerful CRM system to manage customer relationships.",
      icon: Users,
      category: "CRM",
      status: "Available",
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "Odoo Accounting",
      description: "Connect with Odoo's accounting module for invoice and payment tracking.",
      icon: CreditCard,
      category: "Finance",
      status: "Available",
      color: "from-green-500 to-emerald-500",
    },
    {
      name: "Odoo Project",
      description: "Link support tickets to project tasks and track progress across teams.",
      icon: BarChart3,
      category: "Project Management",
      status: "Available",
      color: "from-purple-500 to-violet-500",
    },
    {
      name: "Odoo Email Marketing",
      description: "Integrate with email marketing campaigns and customer communications.",
      icon: Mail,
      category: "Marketing",
      status: "Available",
      color: "from-orange-500 to-red-500",
    },
    {
      name: "Odoo Calendar",
      description: "Schedule support meetings and track important dates within your workflow.",
      icon: Calendar,
      category: "Productivity",
      status: "Available",
      color: "from-indigo-500 to-purple-500",
    },
    {
      name: "Odoo Website",
      description: "Embed support forms and knowledge base directly into your Odoo website.",
      icon: Globe,
      category: "Web",
      status: "Available",
      color: "from-pink-500 to-rose-500",
    },
    {
      name: "Odoo Documents",
      description: "Manage and organize support-related documents and attachments.",
      icon: FileText,
      category: "Document Management",
      status: "Available",
      color: "from-teal-500 to-cyan-500",
    },
    {
      name: "Odoo Mobile App",
      description: "Access support tickets and respond to customers on the go with mobile integration.",
      icon: Smartphone,
      category: "Mobile",
      status: "Coming Soon",
      color: "from-gray-500 to-slate-500",
    },
    {
      name: "Third-party APIs",
      description: "Connect with external systems through custom API integrations.",
      icon: Settings,
      category: "API",
      status: "Custom",
      color: "from-amber-500 to-orange-500",
    },
  ]

  const categories = [
    "All",
    "CRM",
    "Finance",
    "Project Management",
    "Marketing",
    "Productivity",
    "Web",
    "Document Management",
    "Mobile",
    "API",
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-2 rounded-lg">
                <HelpCircle className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Autodesk
              </h1>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <Home className="h-4 w-4 mr-2" />
                Home
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center">
              <Zap className="h-8 w-8 text-white" />
            </div>
            <div className="text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Integrations</h2>
              <p className="text-gray-600 dark:text-gray-400">Connect with Odoo's powerful ecosystem</p>
            </div>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
            Autodesk seamlessly integrates with Odoo's comprehensive suite of business applications, providing you with
            a unified platform for all your business needs.
          </p>
          <div className="flex items-center justify-center space-x-3 mb-8">
            <Image src="/images/odoo-logo.png" alt="Odoo Logo" width={80} height={40} className="object-contain" />
            <span className="text-lg font-medium text-gray-600 dark:text-gray-400">Powered by Odoo Technology</span>
          </div>
        </div>

        {/* Integrations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {integrations.map((integration, index) => (
            <Card
              key={index}
              className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm"
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-r ${integration.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <integration.icon className="h-6 w-6 text-white" />
                  </div>
                  <Badge
                    variant={
                      integration.status === "Available"
                        ? "default"
                        : integration.status === "Coming Soon"
                          ? "secondary"
                          : "outline"
                    }
                    className={
                      integration.status === "Available"
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        : integration.status === "Coming Soon"
                          ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                          : "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                    }
                  >
                    {integration.status}
                  </Badge>
                </div>
                <CardTitle className="text-xl font-semibold group-hover:text-purple-600 transition-colors duration-300">
                  {integration.name}
                </CardTitle>
                <Badge variant="outline" className="w-fit">
                  {integration.category}
                </Badge>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 dark:text-gray-300 mb-4">
                  {integration.description}
                </CardDescription>
                <Button
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200"
                  disabled={integration.status === "Coming Soon"}
                >
                  {integration.status === "Available"
                    ? "Learn More"
                    : integration.status === "Coming Soon"
                      ? "Coming Soon"
                      : "Contact Sales"}
                  {integration.status === "Available" && <ExternalLink className="ml-2 h-4 w-4" />}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <Card className="bg-gradient-to-r from-purple-600 to-blue-600 border-0 text-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Need a Custom Integration?</h3>
              <p className="text-purple-100 mb-6 max-w-2xl mx-auto">
                Our team can help you build custom integrations with any third-party system or create specialized
                workflows tailored to your business needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-white text-purple-600 hover:bg-gray-100 transform hover:scale-105 transition-all duration-200"
                >
                  Contact Sales
                </Button>
                <a href="https://www.odoo.com" target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white hover:text-purple-600 bg-transparent transform hover:scale-105 transition-all duration-200"
                  >
                    Explore Odoo
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
