import GuarantorForm from '@/components/GuarantorForm';
import LoanForm from '@/components/LoanForm';
import SlipDownload from '@/components/SlipDownload';
import React, { useState } from 'react'

const ApplyLoan = () => {
      const [step, setStep] = useState(1);
    return (
        <div className="max-w-2xl mx-auto mt-6 space-y-6">
            {step === 1 && <LoanForm onNext={() => setStep(2)} />}
            {step === 2 && <GuarantorForm onNext={() => setStep(3)} />}
            {step === 3 && <SlipDownload />}
        </div>
    )
}

export default ApplyLoan
