
"use client";

import { useState, useEffect } from "react";
import { useCheckOtp, useSendOtp } from "../../../core/services/mutation";
import OtpInput from "react18-input-otp";
import toast from "react-hot-toast";

function CheckOtpForm({ mobile, setStep, setIsOpen }) {
  const [code, setCode] = useState("");
  const { isPending, mutate } = useCheckOtp();
  const [countdown, setCountdown] = useState(120);
  const { mutate: resendOtp, isPending: isResending } = useSendOtp();

  const handleChange = (otp) => setCode(otp);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown((prev) => prev - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const submitHandler = (e) => {
    e.preventDefault();
    console.log("✅ submitHandler triggered", code);

    if (isPending || code.length < 6) return;
    mutate(
      { mobile, code },
      {
        onSuccess: (data) => {
          setStep(1);
          setIsOpen(false);
          toast.success("ورود موفقیت آمیز بود");
        },
        onError: (error) => {
          console.log(error);
          toast.error(error?.response?.data?.message || "کد تایید اشتباه است");
        },
      }
    );
  };

  const resendCodeHandler = async () => {
    resendOtp(
      { mobile },
      {
        onSuccess: () => {
          toast.success("کد تایید مجددا ارسال شد");
          setCountdown(120);
        },
        onError: () => {
          toast.error("خطا در ارسال مجدد کد");
        },
      }
    );
  };

  return (
    <div className="w-full">
      <h4 className="text-2xl font-bold text-gray-900 text-center mb-6">کد تایید را وارد کنید</h4>
      <form onSubmit={submitHandler} className="space-y-6">
        <div className="text-center">
          <p className="text-gray-600 text-sm">
            کد تایید به شماره 
            <span className="font-bold text-gray-800 mx-1">{mobile}</span> 
            ارسال شد.
          </p>
        </div>

        <div className="flex justify-center">
          <OtpInput
            value={code}
            onChange={handleChange}
            numInputs={6}
            isInputNum
            renderSeparator={<span className="mx-1"></span>}
            renderInput={(props) => <input {...props} />}
            inputStyle={{
              width: "50px",
              height: "50px",
              fontSize: "18px",
              borderRadius: "12px",
              border: "2px solid #d1d5db",
              textAlign: "center",
              margin: "5px",
              backgroundColor: "white",
              transition: "all 0.2s",
            }}
            focusStyle={{
              border: "2px solid #22c55e",
              boxShadow: "0 0 0 3px rgba(34, 197, 94, 0.1)",
              transform: "scale(1.05)",
            }}
          />
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-500">
            {countdown > 0 ? (
              `ارسال کد مجدد پس از ${formatTime(countdown)}`
            ) : (
              <button
                type="button"
                onClick={resendCodeHandler}
                disabled={isResending}
                className="text-green-600 hover:text-green-700 font-medium disabled:text-gray-400 transition-colors"
              >
                {isResending ? "در حال ارسال..." : "ارسال مجدد کد"}
              </button>
            )}
          </p>
        </div>
        
        {countdown > 0 ? (
          <button 
            type="submit" 
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-xl font-semibold text-lg transition-all duration-200 transform hover:scale-105 active:scale-95"
            disabled={isPending || code.length < 6}
          >
            {isPending ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ...در حال اعتبارسنجی
              </span>
            ) : (
              "ورود به تورینو"
            )}
          </button>
        ) : (
          <button
            type="button"
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-xl font-semibold text-lg transition-all duration-200 transform hover:scale-105 active:scale-95"
            onClick={resendCodeHandler}
            disabled={isResending}
          >
            {isResending ? "در حال ارسال..." : "ارسال مجدد کد"}
          </button>
        )}
      </form>
    </div>
  );
}

export default CheckOtpForm;