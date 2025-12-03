import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import bcrypt from "bcryptjs"
import { v4 as uuidv4 } from "uuid"

export async function POST(request: NextRequest) {
  try {
    const { email, password, firstName, lastName, userType } = await request.json()

    if (!email || !password || !firstName || !lastName) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Check if user already exists
    const existingUser = await query("SELECT id FROM users WHERE email = ?", [email])
    if (Array.isArray(existingUser) && existingUser.length > 0) {
      return NextResponse.json({ error: "User already exists" }, { status: 409 })
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10)
    const userId = uuidv4()

    // Create user in database
    await query(
      "INSERT INTO users (id, email, password_hash, first_name, last_name, user_type) VALUES (?, ?, ?, ?, ?, ?)",
      [userId, email, passwordHash, firstName, lastName, userType || "patient"],
    )

    return NextResponse.json({
      message: "User created successfully",
      user: {
        id: userId,
        email,
        firstName,
        lastName,
        userType: userType || "patient",
      },
    })
  } catch (error) {
    console.error("[v0] Registration error:", error)
    return NextResponse.json({ error: "Registration failed" }, { status: 500 })
  }
}
