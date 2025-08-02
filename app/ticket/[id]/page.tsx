"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  ArrowLeft,
  HelpCircle,
  Home,
  Clock,
  MessageSquare,
  Paperclip,
  Send,
  Edit,
  MoreVertical,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"

export default function TicketDetail({ params }: { params: { id: string } }) {
  const [newMessage, setNewMessage] = useState("")
  const [isEditing, setIsEditing] = useState(false)

  // Mock ticket data - will be replaced with real data when backend is connected
  const ticket = {
    id: params.id,
    subject: "Unable to access dashboard after login",
    description:
      "I'm experiencing issues accessing the main dashboard after successfully logging in. The page loads but shows a blank screen with no content. This started happening yesterday after the system update.",
    status: "in-progress",
    priority: "high",
    category: "technical",
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-15T14:45:00Z",
    createdBy: {
      name: "John Doe",
      email: "john.doe@company.com",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    assignedTo: {
      name: "Sarah Wilson",
      email: "sarah.wilson@support.com",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    attachments: [
      { name: "screenshot.png", size: "2.3 MB", url: "#" },
      { name: "error-log.txt", size: "1.1 KB", url: "#" },
    ],
    messages: [
      {
        id: 1,
        content:
          "I'm experiencing issues accessing the main dashboard after successfully logging in. The page loads but shows a blank screen with no content. This started happening yesterday after the system update.",
        author: {
          name: "John Doe",
          email: "john.doe@company.com",
          avatar: "/placeholder.svg?height=40&width=40",
          role: "user",
        },
        timestamp: "2024-01-15T10:30:00Z",
        attachments: ["screenshot.png"],
      },
      {
        id: 2,
        content:
          "Thank you for reporting this issue. I've assigned this ticket to our technical team. Can you please try clearing your browser cache and cookies, then attempt to log in again?",
        author: {
          name: "Sarah Wilson",
          email: "sarah.wilson@support.com",
          avatar: "/placeholder.svg?height=40&width=40",
          role: "agent",
        },
        timestamp: "2024-01-15T11:15:00Z",
        attachments: [],
      },
      {
        id: 3,
        content:
          "I tried clearing the cache as suggested, but the issue persists. I've attached the browser console error log for your reference.",
        author: {
          name: "John Doe",
          email: "john.doe@company.com",
          avatar: "/placeholder.svg?height=40&width=40",
          role: "user",
        },
        timestamp: "2024-01-15T12:30:00Z",
        attachments: ["error-log.txt"],
      },
      {
        id: 4,
        content:
          "Thanks for the error log. I can see the issue is related to a JavaScript conflict. Our development team is working on a fix. I'll update you as soon as it's resolved.",
        author: {
          name: "Sarah Wilson",
          email: "sarah.wilson@support.com",
          avatar: "/placeholder.svg?height=40&width=40",
          role: "agent",
        },
        timestamp: "2024-01-15T14:45:00Z",
        attachments: [],
      },
    ],
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "in-progress":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "resolved":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "closed":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "open":
        return <XCircle className="h-4 w-4" />
      case "in-progress":
        return <Clock className="h-4 w-4" />
      case "resolved":
        return <CheckCircle className="h-4 w-4" />
      case "closed":
        return <CheckCircle className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString()
  }

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Message sending logic will be implemented when backend is added
      console.log("Sending message:", newMessage)
      setNewMessage("")
    }
  }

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
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Ticket Details Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Ticket Details</CardTitle>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setIsEditing(!isEditing)}>
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Ticket
                      </DropdownMenuItem>
                      <DropdownMenuItem>Close Ticket</DropdownMenuItem>
                      <DropdownMenuItem>Delete Ticket</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Ticket ID</Label>
                  <p className="font-mono text-sm">#{ticket.id}</p>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Status</Label>
                  <div className="flex items-center space-x-2 mt-1">
                    {isEditing ? (
                      <Select defaultValue={ticket.status}>
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="open">Open</SelectItem>
                          <SelectItem value="in-progress">In Progress</SelectItem>
                          <SelectItem value="resolved">Resolved</SelectItem>
                          <SelectItem value="closed">Closed</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <Badge className={getStatusColor(ticket.status)}>
                        {getStatusIcon(ticket.status)}
                        <span className="ml-1 capitalize">{ticket.status.replace("-", " ")}</span>
                      </Badge>
                    )}
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Priority</Label>
                  <div className="mt-1">
                    {isEditing ? (
                      <Select defaultValue={ticket.priority}>
                        <SelectTrigger className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="urgent">Urgent</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <Badge className={getPriorityColor(ticket.priority)}>
                        <span className="capitalize">{ticket.priority}</span>
                      </Badge>
                    )}
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Category</Label>
                  <p className="capitalize">{ticket.category}</p>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Created By</Label>
                  <div className="flex items-center space-x-2 mt-1">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={ticket.createdBy.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{ticket.createdBy.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{ticket.createdBy.name}</p>
                      <p className="text-xs text-gray-500">{ticket.createdBy.email}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Assigned To</Label>
                  <div className="flex items-center space-x-2 mt-1">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={ticket.assignedTo.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{ticket.assignedTo.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{ticket.assignedTo.name}</p>
                      <p className="text-xs text-gray-500">{ticket.assignedTo.email}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Created</Label>
                  <p className="text-sm">{formatDate(ticket.createdAt)}</p>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Last Updated</Label>
                  <p className="text-sm">{formatDate(ticket.updatedAt)}</p>
                </div>

                {ticket.attachments.length > 0 && (
                  <div>
                    <Label className="text-sm font-medium text-gray-500 dark:text-gray-400">Attachments</Label>
                    <div className="space-y-2 mt-1">
                      {ticket.attachments.map((attachment, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-2 p-2 bg-gray-50 dark:bg-gray-800 rounded"
                        >
                          <Paperclip className="h-4 w-4 text-gray-400" />
                          <div className="flex-1">
                            <p className="text-sm font-medium">{attachment.name}</p>
                            <p className="text-xs text-gray-500">{attachment.size}</p>
                          </div>
                          <Button variant="ghost" size="sm">
                            Download
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {isEditing && (
                  <div className="flex space-x-2 pt-4">
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                    >
                      Save Changes
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Conversation */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5" />
                  <span>{ticket.subject}</span>
                </CardTitle>
                <CardDescription>{ticket.description}</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Messages Timeline */}
                <div className="space-y-6 mb-6">
                  {ticket.messages.map((message, index) => (
                    <div key={message.id} className="flex space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={message.author.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{message.author.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <p className="text-sm font-medium">{message.author.name}</p>
                          <Badge
                            variant="outline"
                            className={
                              message.author.role === "agent"
                                ? "bg-blue-50 text-blue-700 dark:bg-blue-900 dark:text-blue-200"
                                : "bg-gray-50 text-gray-700 dark:bg-gray-800 dark:text-gray-200"
                            }
                          >
                            {message.author.role}
                          </Badge>
                          <p className="text-xs text-gray-500">{formatDate(message.timestamp)}</p>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 mb-2">
                          <p className="text-sm">{message.content}</p>
                        </div>
                        {message.attachments.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {message.attachments.map((attachment, attachIndex) => (
                              <div
                                key={attachIndex}
                                className="flex items-center space-x-1 text-xs text-blue-600 dark:text-blue-400"
                              >
                                <Paperclip className="h-3 w-3" />
                                <span>{attachment}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Reply Form */}
                <div className="border-t pt-6">
                  <Label htmlFor="reply" className="text-sm font-medium">
                    Add a reply
                  </Label>
                  <div className="mt-2 space-y-3">
                    <Textarea
                      id="reply"
                      placeholder="Type your message here..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      className="min-h-[100px]"
                    />
                    <div className="flex items-center justify-between">
                      <Button variant="outline" size="sm">
                        <Paperclip className="h-4 w-4 mr-2" />
                        Attach File
                      </Button>
                      <Button
                        onClick={handleSendMessage}
                        disabled={!newMessage.trim()}
                        className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Send Reply
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
