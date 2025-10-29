"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

interface IncomeFormProps {
  onUpdateIncome: (amount: number) => void
  currentIncome: number
}

export default function IncomeForm({ onUpdateIncome, currentIncome }: IncomeFormProps) {
  const [income, setIncome] = useState<string>(currentIncome.toString() || "")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const incomeValue = Number.parseFloat(income)
    if (!isNaN(incomeValue) && incomeValue >= 0) {
      onUpdateIncome(incomeValue)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Update Monthly Income</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="income">Monthly Income (₹)</Label>
              <Input
                id="income"
                type="number"
                placeholder="Enter your monthly income"
                value={income}
                onChange={(e) => setIncome(e.target.value)}
                min="0"
                step="1000"
                required
              />
            </div>
            <Button type="submit" className="bg-purple-600 hover:bg-purple-700">
              Update Income
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

