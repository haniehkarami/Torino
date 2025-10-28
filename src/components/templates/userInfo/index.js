"use client";
import { useState } from "react";
import { CiEdit } from "react-icons/ci";
import { DatePicker } from "zaman";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useupdateUserInfo } from "@/core/services/mutation";

const schema = yup.object({
  firstName: yup.string().required("نام الزامی است"),
  lastName: yup.string().required("نام خانوادگی الزامی است"),
  nationalCode: yup
    .string()
    .matches(/^\d{10}$/, "کد ملی معتبر نیست")
    .required("کد ملی الزامی است"),
  gender: yup.string().required("انتخاب جنسیت الزامی است"),
  birthDate: yup.string().required("تاریخ تولد الزامی است"),
});

export default function PersonalInfoForm({ user = {} }) {
  const [isEditing, setIsEditing] = useState(false);
  const { mutate, isPending } = useupdateUserInfo();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: user,
  });

  const onSubmit = (data) => {
    mutate(data, { onSuccess: () => setIsEditing(false) });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg text-gray-800">اطلاعات شخصی</h3>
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Field label="نام" {...{ register, errors, name: "firstName", isEditing, value: user.firstName }} />
        <Field label="نام خانوادگی" {...{ register, errors, name: "lastName", isEditing, value: user.lastName }} />
        <Field label="کد ملی" {...{ register, errors, name: "nationalCode", isEditing, value: user.nationalCode }} />

        <div>
          <label className="text-sm text-gray-500">جنسیت</label>
          {isEditing ? (
            <select {...register("gender")} className="w-full mt-1 p-2 border border-gray-300 rounded-md">
              <option value="">انتخاب کنید</option>
              <option value="male">مرد</option>
              <option value="female">زن</option>
            </select>
          ) : (
            <p className="mt-1 text-gray-800">{user.gender || "—"}</p>
          )}
          {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender.message}</p>}
        </div>

        <div>
          <label className="text-sm text-gray-500 ">تاریخ تولد</label>
          {isEditing ? (
            <div className="flex flex-col  items-center justify-center relative border rounded-lg border-gray-300 w-full mt-1 p-2">  <DatePicker
              onChange={(e) => setValue("birthDate", e.value)}
           round="x2"
                accentColor="#28A745"
                inputClass="w-full lg:w-[110px] xl:w-[150px] outline-0"
                 placeholder="تاریخ تولد "
            /></div>
          
          ) : (
            <p className="mt-1 text-gray-800">{user.birthDate || "—"}</p>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, register, name, errors, value, isEditing }) {
  return (
    <div>
      <label className="text-sm text-gray-500">{label}</label>
      {isEditing ? (
        <input
          {...register(name)}
          defaultValue={value}
          placeholder={label}
          className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-green-500"
        />
      ) : (
        <p className="mt-1 text-gray-800">{value || "—"}</p>
      )}
      {errors[name] && <p className="text-red-500 text-sm mt-1">{errors[name].message}</p>}
    </div>
  );
}
