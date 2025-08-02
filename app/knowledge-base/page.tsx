"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import { ArrowLeft, HelpCircle, Home, Search, BookOpen, Clock, Eye, ThumbsUp, ChevronRight, Star } from "lucide-react"
import Link from "next/link"

export default function KnowledgeBasePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  // Mock knowledge base data - will be replaced with real data when backend is connected
  const categories = [
    { id: "all", name: "All Articles", count: 24 },
    { id: "getting-started", name: "Getting Started", count: 8 },
    { id: "account-management", name: "Account Management", count: 6 },
    { id: "troubleshooting", name: "Troubleshooting", count: 5 },
    { id: "billing", name: "Billing & Payments", count: 3 },
    { id: "integrations", name: "Integrations", count: 2 },
  ]

  const articles = [
    {
      id: 1,
      title: "How to Create Your First Support Ticket",
      description: "Learn how to create and submit your first support ticket in Autodesk.",
      category: "getting-started",
      readTime: "3 min read",
      views: 1250,
      likes: 45,
      lastUpdated: "2024-01-18",
      featured: true,
    },
    {
      id: 2,
      title: "Understanding Ticket Statuses",
      description: "A comprehensive guide to ticket statuses and what they mean.",
      category: "getting-started",
      readTime: "5 min read",
      views: 980,
      likes: 32,
      lastUpdated: "2024-01-17",
      featured: true,
    },
    {
      id: 3,
      title: "Managing Your Account Settings",
      description: "How to update your profile, change passwords, and manage preferences.",
      category: "account-management",
      readTime: "4 min read",
      views: 756,
      likes: 28,
      lastUpdated: "2024-01-16",
      featured: false,
    },
    {
      id: 4,
      title: "Troubleshooting Login Issues",
      description: "Common solutions for login problems and account access issues.",
      category: "troubleshooting",
      readTime: "6 min read",
      views: 1100,
      likes: 52,
      lastUpdated: "2024-01-15",
      featured: false,
    },
    {
      id: 5,
      title: "Understanding Your Bill",
      description: "Breakdown of billing cycles, charges, and payment methods.",
      category: "billing",
      readTime: "7 min read",
      views: 445,
      likes: 18,
      lastUpdated: "2024-01-14",
      featured: false,
    },
    {
      id: 6,
      title: "Setting Up Email Notifications",
      description: "Configure email notifications for ticket updates and system alerts.",
      category: "account-management",
      readTime: "3 min read",
      views: 623,
      likes: 25,
      lastUpdated: "2024-01-13",
      featured: false,
    },
  ]

  const filteredArticles = articles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || article.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const featuredArticles = articles.filter((article) => article.featured)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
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
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <BookOpen className="mx-auto h-16 w-16 mb-6" />
          <h2 className="text-4xl font-bold mb-4">Knowledge Base</h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Find answers to common questions and learn how to make the most of Autodesk
          </p>
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                placeholder="Search for articles, guides, and tutorials..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 py-4 text-lg bg-white/10 border-white/20 text-white placeholder-white/70 focus:bg-white/20"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Categories</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <nav className="space-y-1">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full flex items-center justify-between px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${
                        selectedCategory === category.id
                          ? "bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 border-r-2 border-purple-600"
                          : "text-gray-700 dark:text-gray-300"
                      }`}
                    >
                      <span>{category.name}</span>
                      <Badge variant="secondary" className="text-xs">
                        {category.count}
                      </Badge>
                    </button>
                  ))}
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Featured Articles */}
            {selectedCategory === "all" && featuredArticles.length > 0 && (
              <div className="mb-12">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <Star className="h-6 w-6 text-yellow-500 mr-2" />
                  Featured Articles
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {featuredArticles.map((article) => (
                    <Card key={article.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                            Featured
                          </Badge>
                          <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                            <div className="flex items-center space-x-1">
                              <Eye className="h-4 w-4" />
                              <span>{article.views}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <ThumbsUp className="h-4 w-4" />
                              <span>{article.likes}</span>
                            </div>
                          </div>
                        </div>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{article.title}</h4>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">{article.description}</p>
                        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{article.readTime}</span>
                          </div>
                          <ChevronRight className="h-4 w-4" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* All Articles */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                {selectedCategory === "all" ? "All Articles" : categories.find((c) => c.id === selectedCategory)?.name}
              </h3>
              <div className="space-y-4">
                {filteredArticles.map((article) => (
                  <Card key={article.id} className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white">{article.title}</h4>
                            {article.featured && (
                              <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                                Featured
                              </Badge>
                            )}
                          </div>
                          <p className="text-gray-600 dark:text-gray-300 mb-3">{article.description}</p>
                          <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
                            <div className="flex items-center space-x-1">
                              <Clock className="h-4 w-4" />
                              <span>{article.readTime}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Eye className="h-4 w-4" />
                              <span>{article.views} views</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <ThumbsUp className="h-4 w-4" />
                              <span>{article.likes} likes</span>
                            </div>
                            <span>Updated {new Date(article.lastUpdated).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-gray-400 ml-4" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {filteredArticles.length === 0 && (
                <div className="text-center py-12">
                  <BookOpen className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">No articles found</h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-4">
                    {searchQuery
                      ? "No articles match your search criteria."
                      : "No articles available in this category."}
                  </p>
                  {searchQuery && (
                    <Button variant="outline" onClick={() => setSearchQuery("")}>
                      Clear Search
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
