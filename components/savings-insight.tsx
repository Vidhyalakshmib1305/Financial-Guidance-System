"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import type { SavingsGoal } from "@/components/dashboard"
import { AlertCircle, TrendingUp, TrendingDown } from "lucide-react"

interface SavingsInsightProps {
  income: number
  expenses: number
  savings: number
  savingsGoals: SavingsGoal[]
}

export default function SavingsInsight({ income, expenses, savings, savingsGoals }: SavingsInsightProps) {
  const savingsRate = income > 0 ? (savings / income) * 100 : 0

  const getInsights = () => {
    const insights = []

    // Basic savings rate insights
    if (savingsRate < 0) {
      insights.push({
        type: "danger",
        title: "Spending Exceeds Income",
        description: "Your expenses are higher than your income. Consider reducing non-essential expenses.",
      })
    } else if (savingsRate < 10) {
      insights.push({
        type: "warning",
        title: "Low Savings Rate",
        description: "Your savings rate is below 10%. Try to increase it to at least 20% for financial security.",
      })
    } else if (savingsRate >= 20) {
      insights.push({
        type: "success",
        title: "Healthy Savings Rate",
        description: "Great job! You're saving more than 20% of your income.",
      })
    }

    // Goal-specific insights
    if (savingsGoals.length > 0) {
      const totalMonthlyGoalContribution = savingsGoals.reduce((sum, goal) => {
        const targetDate = new Date(goal.targetDate)
        const currentDate = new Date()
        const monthsRemaining =
          (targetDate.getFullYear() - currentDate.getFullYear()) * 12 + (targetDate.getMonth() - currentDate.getMonth())

        if (monthsRemaining <= 0) return sum

        const remainingAmount = goal.targetAmount - goal.currentAmount
        const monthlyContribution = remainingAmount / monthsRemaining

        return sum + monthlyContribution
      }, 0)

      if (totalMonthlyGoalContribution > savings) {
        insights.push({
          type: "danger",
          title: "Savings Goals at Risk",
          description: `Your current savings of ₹${savings.toLocaleString()} per month is less than the ₹${totalMonthlyGoalContribution.toLocaleString()} needed to meet your goals.`,
        })
      }
    }

    // If no insights, provide a general one
    if (insights.length === 0) {
      insights.push({
        type: "info",
        title: "Financial Overview",
        description: `You're saving ₹${savings.toLocaleString()} per month (${savingsRate.toFixed(1)}% of income).`,
      })
    }

    return insights
  }

  const insights = getInsights()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Financial Insights</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {insights.map((insight, index) => (
            <Alert key={index} variant={insight.type === "danger" ? "destructive" : "default"}>
              {insight.type === "danger" && <AlertCircle className="h-4 w-4" />}
              {insight.type === "success" && <TrendingUp className="h-4 w-4" />}
              {insight.type === "warning" && <TrendingDown className="h-4 w-4" />}
              <AlertTitle>{insight.title}</AlertTitle>
              <AlertDescription>{insight.description}</AlertDescription>
            </Alert>
          ))}

          {income > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <h4 className="font-medium mb-2">Recommended Budget Breakdown</h4>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-sm text-gray-500">Housing (30%)</p>
                  <p className="font-medium">₹{(income * 0.3).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Transportation (15%)</p>
                  <p className="font-medium">₹{(income * 0.15).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Food (15%)</p>
                  <p className="font-medium">₹{(income * 0.15).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Utilities (10%)</p>
                  <p className="font-medium">₹{(income * 0.1).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Savings (20%)</p>
                  <p className="font-medium">₹{(income * 0.2).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Discretionary (10%)</p>
                  <p className="font-medium">₹{(income * 0.1).toLocaleString()}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

