"use client";

import { useState } from "react";
import SendOtpForm from "./SendOtpForm";
import CheckOtpForm from "./CheckOtpForm";
import { useGetUserData } from "@/core/services/queries";
import Link from "next/link";

function AuthForm({ setIsOpen }) {
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState("");
  const { data } = useGetUserData();
  const { data: userData } = data || {};

  if (userData)
    return (
      <Link href="/profile" className="text-green-600">
        {userData?.mobile}
      </Link>
    );

  return (
    <>
      {step === 1 && (
        <SendOtpForm setStep={setStep} setMobile={setMobile} mobile={mobile} />
      )}
      {step === 2 && (
        <CheckOtpForm
          setStep={setStep}
          mobile={mobile}
          setIsOpen={setIsOpen}
        />
      )}
    </>
  );
}

export default AuthForm;
