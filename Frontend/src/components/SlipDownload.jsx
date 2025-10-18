import React from "react";
import { useGetSlipQuery } from "@/featurs/apiSlice";
import { QRCodeCanvas } from "qrcode.react";
import { Button } from "./ui/button";

const SlipDownload = () => {
  const { data, isLoading } = useGetSlipQuery();

  if (isLoading) return <p>Loading...</p>;
  if (!data) return <p>No slip available</p>;

  const downloadSlip = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `loan-slip-${data.token}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };


  return (
    <div className="p-6 bg-white rounded-lg shadow-md space-y-4">
      <h2 className="text-xl font-bold">Your Loan Slip</h2>
      <p>Token: {data.token}</p>
      <p>Appointment Date: {data.date}</p>
      <p>Appointment Time: {data.time}</p>
      <Button onClick={downloadSlip}>Download Slip</Button>
    </div>
  );
};

export default SlipDownload;
