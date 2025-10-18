import React from 'react'
import { useState } from 'react'
import { useCreateLoanMutation } from '@/featurs/apiSlice';
import { Input } from './ui/input';
import { Button } from './ui/button';


const LoanForm = ({ onNext }) => {
    const [category, setCategory] = useState("");
    const [amount, setAmount] = useState("");
    const [period, setPeriod] = useState(12);
    const [createLoan, { isLoading }] = useCreateLoanMutation();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createLoan(form).unwrap();
            Swal.fire("Success", "Loan application submitted!", "success");
            nextStep();
        } catch (err) {
            Swal.fire("Error", err?.data?.message || "Failed to apply", "error");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="p-6 bg-white rounded-lg shadow-md space-y-4">
            <h2 className="text-xl font-bold">Loan Details</h2>
            <Select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="">Select Category</option>
                <option value="Wedding">Wedding</option>
                <option value="Home Construction">Home Construction</option>
                <option value="Business Startup">Business Startup</option>
                <option value="Education">Education</option>
            </Select>
            <Input placeholder="Amount (PKR)" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
            <Input placeholder="Period (months)" type="number" value={period} onChange={(e) => setPeriod(e.target.value)} />
            <Button
                disabled={isLoading}
                type="submit">{isLoading ? "Submitting..." : "Next"}
            </Button>
        </form>
    )
}

export default LoanForm
