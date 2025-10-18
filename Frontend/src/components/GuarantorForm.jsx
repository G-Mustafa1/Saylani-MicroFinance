import React, { useState } from "react";
import { useCreateGuarantorsMutation } from "@/featurs/apiSlice";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

const GuarantorForm = ({ onNext }) => {
  const [guarantor1, setGuarantor1] = useState({ name: "", email: "", cnic: "" });
  const [guarantor2, setGuarantor2] = useState({ name: "", email: "", cnic: "" });
  const [createGuarantors] = useCreateGuarantorsMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createGuarantors({ guarantor1, guarantor2 });
    onNext();
  };
  return (
    <form onSubmit={handleSubmit} className="p-6 bg-white rounded-lg shadow-md space-y-4">
      <h2 className="text-xl font-bold">Guarantor Details</h2>
      <Input placeholder="Guarantor 1 Name" value={guarantor1.name} onChange={(e) => setGuarantor1({ ...guarantor1, name: e.target.value })} />
      <Input placeholder="Guarantor 1 Email" value={guarantor1.email} onChange={(e) => setGuarantor1({ ...guarantor1, email: e.target.value })} />
      <Input placeholder="Guarantor 1 CNIC" value={guarantor1.cnic} onChange={(e) => setGuarantor1({ ...guarantor1, cnic: e.target.value })} />

      <Input placeholder="Guarantor 2 Name" value={guarantor2.name} onChange={(e) => setGuarantor2({ ...guarantor2, name: e.target.value })} />
      <Input placeholder="Guarantor 2 Email" value={guarantor2.email} onChange={(e) => setGuarantor2({ ...guarantor2, email: e.target.value })} />
      <Input placeholder="Guarantor 2 CNIC" value={guarantor2.cnic} onChange={(e) => setGuarantor2({ ...guarantor2, cnic: e.target.value })} />

      <Button type="submit">Next</Button>
    </form>
  );
};

export default GuarantorForm;
