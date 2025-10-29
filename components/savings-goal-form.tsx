"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import type { SavingsGoal } from "@/components/dashboard"

interface SavingsGoalFormProps {
  onAddSavingsGoal: (goal: SavingsGoal) => void
}

export default function SavingsGoalForm({ onAddSavingsGoal }: SavingsGoalFormProps) {
  const [name, setName] = useState<string>("")
  const [targetAmount, setTargetAmount] = useState<string>("")
  const [currentAmount, setCurrentAmount] = useState<string>("")
  const [targetDate, setTargetDate] = useState<string>("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const targetAmountValue = Number.parseFloat(targetAmount)
    const currentAmountValue = Number.parseFloat(currentAmount)

    if (
      name &&
      !isNaN(targetAmountValue) &&
      targetAmountValue > 0 &&
      !isNaN(currentAmountValue) &&
      currentAmountValue >= 0 &&
      targetDate
    ) {
      const newGoal: SavingsGoal = {
        id: Date.now().toString(),
        name,
        targetAmount: targetAmountValue,
        currentAmount: currentAmountValue,
        targetDate,
      }

      onAddSavingsGoal(newGoal)

      // Reset form
      setName("")
      setTargetAmount("")
      setCurrentAmount("")
      setTargetDate("")
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add Savings Goal</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Goal Name</Label>
              <Input
                id="name"
                placeholder="e.g., Emergency Fund, Vacation"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="targetAmount">Target Amount (₹)</Label>
              <Input
                id="targetAmount"
                type="number"
                placeholder="Enter target amount"
                value={targetAmount}
                onChange={(e) => setTargetAmount(e.target.value)}
                min="0"
                step="1000"
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="currentAmount">Current Amount (₹)</Label>
              <Input
                id="currentAmount"
                type="number"
                placeholder="Enter current amount saved"
                value={currentAmount}
                onChange={(e) => setCurrentAmount(e.target.value)}
                min="0"
                step="1000"
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="targetDate">Target Date</Label>
              <Input
                id="targetDate"
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                required
              />
            </div>

            <Button type="submit" className="bg-purple-600 hover:bg-purple-700">
              Add Goal
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

