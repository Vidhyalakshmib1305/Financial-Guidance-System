"use client"

import { useState, useEffect } from "react"
import IncomeForm from "@/components/income-form"
import ExpenseForm from "@/components/expense-form"
import SavingsGoalForm from "@/components/savings-goal-form"
import ExpenseChart from "@/components/expense-chart"
import SavingsInsight from "@/components/savings-insight"
import Chatbot from "@/components/chatbot"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"

export type Expense = {
  id: string
  category: string
  amount: number
  date: string
  description: string
}

export type SavingsGoal = {
  id: string
  name: string
  targetAmount: number
  currentAmount: number
  targetDate: string
}

export default function Dashboard() {
  const [income, setIncome] = useState<number>(0)
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>([])
  const [totalExpenses, setTotalExpenses] = useState<number>(0)
  const [savings, setSavings] = useState<number>(0)

  useEffect(() => {
    // Calculate total expenses
    const expenseTotal = expenses.reduce((sum, expense) => sum + expense.amount, 0)
    setTotalExpenses(expenseTotal)

    // Calculate savings
    setSavings(income - expenseTotal)
  }, [income, expenses])

  const handleAddExpense = (expense: Expense) => {
    setExpenses([...expenses, expense])
  }

  const handleAddSavingsGoal = (goal: SavingsGoal) => {
    setSavingsGoals([...savingsGoals, goal])
  }

  const handleUpdateIncome = (amount: number) => {
    setIncome(amount)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid grid-cols-4 mb-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="income">Income</TabsTrigger>
            <TabsTrigger value="expenses">Expenses</TabsTrigger>
            <TabsTrigger value="goals">Savings Goals</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-lg font-medium mb-2">Income</h3>
                  <p className="text-2xl font-bold text-green-600">₹{income.toLocaleString()}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-lg font-medium mb-2">Expenses</h3>
                  <p className="text-2xl font-bold text-red-600">₹{totalExpenses.toLocaleString()}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-lg font-medium mb-2">Savings</h3>
                  <p className="text-2xl font-bold text-purple-600">₹{savings.toLocaleString()}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <h3 className="text-lg font-medium mb-2">Savings Rate</h3>
                  <p className="text-2xl font-bold text-blue-600">
                    {income > 0 ? Math.round((savings / income) * 100) : 0}%
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 gap-6">
              <ExpenseChart expenses={expenses} />
              <SavingsInsight income={income} expenses={totalExpenses} savings={savings} savingsGoals={savingsGoals} />
            </div>
          </TabsContent>

          <TabsContent value="income">
            <IncomeForm onUpdateIncome={handleUpdateIncome} currentIncome={income} />
          </TabsContent>

          <TabsContent value="expenses">
            <ExpenseForm onAddExpense={handleAddExpense} />
            <div className="mt-6">
              <h3 className="text-lg font-medium mb-4">Recent Expenses</h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-purple-100">
                      <th className="p-2 text-left">Category</th>
                      <th className="p-2 text-left">Description</th>
                      <th className="p-2 text-left">Date</th>
                      <th className="p-2 text-right">Amount (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {expenses.length > 0 ? (
                      expenses.map((expense) => (
                        <tr key={expense.id} className="border-b border-gray-200">
                          <td className="p-2">{expense.category}</td>
                          <td className="p-2">{expense.description}</td>
                          <td className="p-2">{new Date(expense.date).toLocaleDateString()}</td>
                          <td className="p-2 text-right">₹{expense.amount.toLocaleString()}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="p-2 text-center text-gray-500">
                          No expenses recorded yet
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="goals">
            <SavingsGoalForm onAddSavingsGoal={handleAddSavingsGoal} />
            <div className="mt-6">
              <h3 className="text-lg font-medium mb-4">Your Savings Goals</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savingsGoals.length > 0 ? (
                  savingsGoals.map((goal) => (
                    <Card key={goal.id}>
                      <CardContent className="pt-6">
                        <h4 className="font-medium">{goal.name}</h4>
                        <p className="text-sm text-gray-500 mb-2">
                          Target: ₹{goal.targetAmount.toLocaleString()} by{" "}
                          {new Date(goal.targetDate).toLocaleDateString()}
                        </p>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                          <div
                            className="bg-purple-600 h-2.5 rounded-full"
                            style={{ width: `${Math.min(100, (goal.currentAmount / goal.targetAmount) * 100)}%` }}
                          ></div>
                        </div>
                        <p className="text-sm mt-2">
                          ₹{goal.currentAmount.toLocaleString()} of ₹{goal.targetAmount.toLocaleString()}(
                          {Math.round((goal.currentAmount / goal.targetAmount) * 100)}%)
                        </p>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <p className="text-gray-500 col-span-2">No savings goals added yet</p>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <div className="lg:col-span-1">
        <Chatbot
          income={income}
          expenses={expenses}
          totalExpenses={totalExpenses}
          savings={savings}
          savingsGoals={savingsGoals}
        />
      </div>
    </div>
  )
}

