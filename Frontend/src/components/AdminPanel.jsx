import React from 'react'
import { useGetLoansQuery } from '@/featurs/apiSlice';

const AdminPanel = () => {
  const { data: loans, isLoading } = useGetLoansQuery();

  if (isLoading) return <p>Loading...</p>;
  return (
    <div className="max-w-4xl mx-auto mt-6 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Admin Panel - Loan Applications</h2>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b">
            <th className="p-2">ID</th>
            <th className="p-2">User</th>
            <th className="p-2">Category</th>
            <th className="p-2">Amount</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {loans?.map((loan) => (
            <tr key={loan.id} className="border-b hover:bg-gray-100">
              <td className="p-2">{loan.id}</td>
              <td className="p-2">{loan.userName}</td>
              <td className="p-2">{loan.category}</td>
              <td className="p-2">{loan.amount}</td>
              <td className="p-2">{loan.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default AdminPanel
