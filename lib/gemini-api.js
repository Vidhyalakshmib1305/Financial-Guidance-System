import { GoogleGenerativeAI } from "@google/generative-ai"

export async function generateResponse(prompt, context) {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" })

    // Prepare the prompt with financial context
    const fullPrompt = `
      You are a financial advisor assistant. Provide helpful, concise advice based on the user's financial data.
      
      Financial Context:
      - Monthly Income: ₹${context.income}
      - Monthly Expenses: ₹${context.expenses}
      - Monthly Savings: ₹${context.savings}
      - Savings Rate: ${context.savingsRate}%
      
      Expense Categories:
      ${Object.entries(context.expenseCategories || {})
        .map(([category, amount]) => `- ${category}: ₹${amount}`)
        .join("\n")}
      
      Savings Goals:
      ${(context.savingsGoals || [])
        .map(
          (goal) =>
            `- ${goal.name}: ₹${goal.currentAmount} of ₹${goal.targetAmount} (${goal.progress.toFixed(1)}% complete)`,
        )
        .join("\n")}
      
      User Query: ${prompt}
      
      Provide personalized financial advice based on the above context. Keep your response concise and practical.
      Always provide amounts in INR (₹).
    `

    const result = await model.generateContent(fullPrompt)
    return result.response.text()
  } catch (error) {
    console.error("Error generating AI response:", error)
    throw error
  }
}

