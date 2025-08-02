import { supabase } from "./supabase"
import type { User } from "./supabase"

export interface AuthUser extends User {
  // Add any additional auth-specific properties
}

export class AuthService {
  // Sign up new user
  static async signUp(
    email: string,
    password: string,
    userData: {
      firstName: string
      lastName: string
      company?: string
      role?: "user" | "agent" | "admin"
    },
  ) {
    try {
      // Create auth user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
      })

      if (authError) throw authError

      if (authData.user) {
        // Create user profile
        const { data: userProfile, error: profileError } = await supabase
          .from("users")
          .insert({
            id: authData.user.id,
            email,
            first_name: userData.firstName,
            last_name: userData.lastName,
            company: userData.company,
            role: userData.role || "user",
          })
          .select()
          .single()

        if (profileError) throw profileError

        // Create user preferences
        await supabase.from("user_preferences").insert({
          user_id: authData.user.id,
        })

        return { user: authData.user, profile: userProfile }
      }

      return { user: null, profile: null }
    } catch (error) {
      console.error("Sign up error:", error)
      throw error
    }
  }

  // Sign in user
  static async signIn(email: string, password: string) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) throw error

      if (data.user) {
        // Get user profile
        const { data: profile, error: profileError } = await supabase
          .from("users")
          .select("*")
          .eq("id", data.user.id)
          .single()

        if (profileError) throw profileError

        return { user: data.user, profile }
      }

      return { user: null, profile: null }
    } catch (error) {
      console.error("Sign in error:", error)
      throw error
    }
  }

  // Sign out user
  static async signOut() {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
    } catch (error) {
      console.error("Sign out error:", error)
      throw error
    }
  }

  // Get current user
  static async getCurrentUser() {
    try {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser()

      if (error) throw error

      if (user) {
        // Get user profile
        const { data: profile, error: profileError } = await supabase
          .from("users")
          .select("*")
          .eq("id", user.id)
          .single()

        if (profileError) throw profileError

        return { user, profile }
      }

      return { user: null, profile: null }
    } catch (error) {
      console.error("Get current user error:", error)
      return { user: null, profile: null }
    }
  }

  // Reset password
  static async resetPassword(email: string) {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/reset-password`,
      })

      if (error) throw error
    } catch (error) {
      console.error("Reset password error:", error)
      throw error
    }
  }

  // Update password
  static async updatePassword(newPassword: string) {
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      })

      if (error) throw error
    } catch (error) {
      console.error("Update password error:", error)
      throw error
    }
  }

  // Update user profile
  static async updateProfile(userId: string, updates: Partial<User>) {
    try {
      const { data, error } = await supabase.from("users").update(updates).eq("id", userId).select().single()

      if (error) throw error

      return data
    } catch (error) {
      console.error("Update profile error:", error)
      throw error
    }
  }
}
</merged_code>
