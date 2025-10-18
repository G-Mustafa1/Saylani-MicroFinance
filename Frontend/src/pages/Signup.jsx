import React, { useState } from "react";
import { useSignupMutation } from "@/featurs/apiSlice";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [signup, { isLoading }] = useSignupMutation();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await signup(form).unwrap();
      Swal.fire("Success", res.message, "success");
      navigate("/login");
    } catch (err) {
      Swal.fire("Error", err?.data?.message || "Signup failed", "error");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-80 space-y-4"
      >
        <h2 className="text-center text-2xl font-semibold">Signup</h2>
        <Input
          type="text"
          placeholder="Full Name"
          className="w-full p-2 border rounded"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <Input
          type="email"
          placeholder="Email"
          className="w-full p-2 border rounded"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <Input
          type="password"
          placeholder="Password"
          className="w-full p-2 border rounded"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
        >
          {isLoading ? "Creating..." : "Signup"}
        </Button>
      </form>
    </div>
  );
};

export default Signup;
