import { NextResponse } from "next/server"
import { generateResponse } from "@/lib/gemini-api"

export async function POST(req) {
  try {
    const { message, financialContext } = await req.json()

    // Call the Gemini API with the user's message and financial context
    const response = await generateResponse(message, financialContext)

    return NextResponse.json({ response })
  } catch (error) {
    console.error("Error in chat API:", error)
    return NextResponse.json({ error: "Failed to process request", details: error.message }, { status: 500 })
  }
}

