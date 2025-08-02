import { supabase } from "./supabase"
import type { Category } from "./supabase"

export class CategoryService {
  // Get all categories
  static async getCategories(activeOnly = true) {
    try {
      let query = supabase.from("categories").select("*").order("name")

      if (activeOnly) {
        query = query.eq("is_active", true)
      }

      const { data, error } = await query

      if (error) throw error

      return data || []
    } catch (error) {
      console.error("Get categories error:", error)
      throw error
    }
  }

  // Get single category
  static async getCategory(categoryId: string) {
    try {
      const { data, error } = await supabase.from("categories").select("*").eq("id", categoryId).single()

      if (error) throw error

      return data
    } catch (error) {
      console.error("Get category error:", error)
      throw error
    }
  }

  // Create category
  static async createCategory(categoryData: {
    name: string
    description?: string
    color?: string
  }) {
    try {
      const { data, error } = await supabase.from("categories").insert(categoryData).select().single()

      if (error) throw error

      return data
    } catch (error) {
      console.error("Create category error:", error)
      throw error
    }
  }

  // Update category
  static async updateCategory(categoryId: string, updates: Partial<Category>) {
    try {
      const { data, error } = await supabase.from("categories").update(updates).eq("id", categoryId).select().single()

      if (error) throw error

      return data
    } catch (error) {
      console.error("Update category error:", error)
      throw error
    }
  }

  // Delete category
  static async deleteCategory(categoryId: string) {
    try {
      const { error } = await supabase.from("categories").delete().eq("id", categoryId)

      if (error) throw error
    } catch (error) {
      console.error("Delete category error:", error)
      throw error
    }
  }

  // Get category with ticket count
  static async getCategoriesWithStats() {
    try {
      const { data, error } = await supabase
        .from("categories")
        .select(`
          *,
          tickets:tickets(count)
        `)
        .eq("is_active", true)
        .order("name")

      if (error) throw error

      return (
        data?.map((category) => ({
          ...category,
          ticket_count: category.tickets?.[0]?.count || 0,
        })) || []
      )
    } catch (error) {
      console.error("Get categories with stats error:", error)
      throw error
    }
  }
}
