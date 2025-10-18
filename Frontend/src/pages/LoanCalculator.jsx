import React, { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const LoanCalculator = () => {
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [period, setPeriod] = useState(12);
  const [result, setResult] = useState(null);

  const calculate = () => {
    if (!amount || !category) return alert("Please fill all fields!");
    const interestRate = 0.1;
    const monthlyPayment = ((amount * (1 + interestRate)) / period).toFixed(2);
    setResult({
      monthlyPayment,
      total: (amount * (1 + interestRate)).toFixed(2),
    });
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md space-y-4">
      <h2 className="text-2xl font-bold text-center text-blue-600">
        Loan Calculator
      </h2>

      {/* ✅ Fixed ShadCN Select */}
      <Select onValueChange={(value) => setCategory(value)}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select Category" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Wedding">Wedding</SelectItem>
          <SelectItem value="Home Construction">Home Construction</SelectItem>
          <SelectItem value="Business Startup">Business Startup</SelectItem>
          <SelectItem value="Education">Education</SelectItem>
        </SelectContent>
      </Select>

      <Input
        placeholder="Loan Amount (PKR)"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <Input
        placeholder="Loan Period (months)"
        type="number"
        value={period}
        onChange={(e) => setPeriod(e.target.value)}
      />

      <Button onClick={calculate} className="w-full">
        Calculate
      </Button>

      {result && (
        <div className="mt-4 p-4 bg-gray-100 rounded text-center">
          <p className="font-semibold text-green-600">
            Monthly Payment: PKR {result.monthlyPayment}
          </p>
          <p className="font-semibold text-blue-600">
            Total Payment: PKR {result.total}
          </p>
        </div>
      )}
    </div>
  );
};

export default LoanCalculator;
