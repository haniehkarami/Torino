"use client";
import { useState } from "react";
import { CiEdit } from "react-icons/ci";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useupdateUserInfo } from "@/core/services/mutation";

const schema = yup.object({
  email: yup.string().email("ایمیل معتبر نیست").required("ایمیل الزامی است"),
  mobile: yup
    .string()
    .matches(/^09\d{9}$/, "شماره موبایل معتبر نیست")
    .required("شماره موبایل الزامی است"),
});

export default function AccountInfoForm({ user = {} }) {
  const [isEditing, setIsEditing] = useState(false);
  const { mutate, isPending } = useupdateUserInfo();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { email: user.email, mobile: user.mobile },
  });

  const onSubmit = (data) => {
    mutate(data, {
      onSuccess: () => {
        setIsEditing(false);
      },
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg text-gray-800">اطلاعات حساب کاربری</h3>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="text-blue-500 flex items-center gap-1"
          >
           <CiEdit />
افزودن
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleSubmit(onSubmit)}
              disabled={isPending}
              className="px-4 py-1 bg-green-500 text-white rounded-md hover:bg-green-600"
            >
              {isPending ? "در حال ذخیره..." : "تأیید"}
            </button>
            <button
              onClick={() => {
                reset();
                setIsEditing(false);
              }}
              className="px-4 py-1 border border-green-500 text-green-500 rounded-md hover:bg-green-50"
            >
              انصراف
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          label="ایمیل"
          register={register("email")}
          error={errors.email?.message}
          value={user.email}
          isEditing={isEditing}
        />
        <FormField
          label="شماره موبایل"
          register={register("mobile")}
          error={errors.mobile?.message}
          value={user.mobile}
          isEditing={isEditing}
        />
      </div>
    </div>
  );
}

function FormField({ label, value, isEditing, register, error }) {
  return (
    <div>
      <label className="text-sm text-gray-500">{label}</label>
      {isEditing ? (
        <>
          <input
            {...register}
            placeholder={label}
            className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-green-500"
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </>
      ) : (
        <p className="mt-1 text-gray-800">{value || "—"}</p>
      )}
    </div>
  );
}
