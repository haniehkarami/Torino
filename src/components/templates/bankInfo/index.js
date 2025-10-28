"use client";
import { useState } from "react";
import { CiEdit } from "react-icons/ci";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useupdateUserInfo } from "@/core/services/mutation";

const schema = yup.object({
  shaba_code: yup
    .string()
    .matches(/^IR[0-9]{24}$/, "شماره شبا باید با IR شروع شود و 24 رقم داشته باشد")
    .required("شماره شبا الزامی است"),
  debitCard_code: yup
    .string()
    .matches(/^[0-9]{16}$/, "شماره کارت باید 16 رقم باشد")
    .required("شماره کارت الزامی است"),
  accountIdentifier: yup
    .string()
    .matches(/^[0-9]+$/, "شماره حساب باید فقط شامل عدد باشد")
    .required("شماره حساب الزامی است"),
});

export default function BankInfoForm({ payment = {} }) {
  const [isEditing, setIsEditing] = useState(false);
  const { mutate, isPending } = useupdateUserInfo();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: payment,
  });

  const onSubmit = (data) => {
    mutate(data, { onSuccess: () => setIsEditing(false) });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg text-gray-800">اطلاعات حساب بانکی</h3>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="text-blue-500 flex items-center gap-1"
          >
            <CiEdit />
 ویرایش اطلاعات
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
              onClick={() => setIsEditing(false)}
              className="px-4 py-1 border border-green-500 text-green-500 rounded-md hover:bg-green-50"
            >
              انصراف
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="شماره شبا" name="shaba_code" {...{ register, errors, payment, isEditing }} />
        <Field label="شماره کارت" name="debitCard_code" {...{ register, errors, payment, isEditing }} />
        <Field label="شماره حساب" name="accountIdentifier" {...{ register, errors, payment, isEditing }} />
      </div>
    </div>
  );
}

function Field({ label, name, register, errors, payment, isEditing }) {
  return (
    <div>
      <label className="text-sm text-gray-500">{label}</label>
      {isEditing ? (
        <input
          {...register(name)}
          defaultValue={payment[name]}
          placeholder={label}
          className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-green-500"
        />
      ) : (
        <p className="mt-1 text-gray-800">{payment[name] || "—"}</p>
      )}
      {errors[name] && <p className="text-red-500 text-sm mt-1">{errors[name].message}</p>}
    </div>
  );
}
