
"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { useSendOtp } from "../../../core/services/mutation";
import { useState } from "react";
import toast from "react-hot-toast";

const mobileSchema = yup.object({
  mobile: yup
    .string()
    .required("شماره موبایل الزامیست")
    .length(11, "شماره موبایل باید 11 رقم باشد")
    .matches(/^09/, "شماره موبایل باید با 09 شروع شود"),
});

function SendOtpForm({ setStep, setMobile, mobile }) {
  const [error, setError] = useState("");
  const { isPending, mutate } = useSendOtp();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(mobileSchema),
    mode: "onChange",
  });

  const submitHandler = (data) => {
    if (isPending) return;
    
    mutate(
      { mobile: data.mobile },
      {
        onSuccess: (res) => {
          toast.success(`کد اعتبار سنجی به شماره ${data?.mobile} ارسال شد.`);
          setMobile(data.mobile);
          console.log("OTP Code:", res?.data?.code);
          setStep(2);
        },
        onError: (error) => {
          toast.error(error?.response?.data?.message || "خطا در عملیات");
        },
      }
    );
  };

  return (
    <div className="w-full">
      <h4 className="text-2xl font-bold text-gray-900 text-center mb-6">ورود به تورینو</h4>
      <form onSubmit={handleSubmit(submitHandler)} className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="mobile" className="block text-sm font-medium text-gray-700 text-right">
            شماره موبایل خود را وارد کنید
          </label>
          <input
            type="tel"
            id="mobile"
            {...register("mobile")}
            placeholder="0912***4253"
            dir="ltr"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 text-left text-lg"
          />
          {!!error && <p className="text-red-500 text-sm text-right">{error}</p>}
          {errors.mobile && (
            <p className="text-red-500 text-sm text-right">{errors.mobile.message}</p>
          )}
        </div>
        
        <button 
          type="submit" 
          className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-xl font-semibold text-lg transition-all duration-200 transform hover:scale-105 active:scale-95"
          disabled={isPending}
        >
          {isPending ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ...در حال ارسال پیامک
            </span>
          ) : (
            "ارسال کد تایید"
          )}
        </button>
      </form>
    </div>
  );
}

export default SendOtpForm;