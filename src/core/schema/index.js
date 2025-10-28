import { object, string, number, mixed, date } from "yup";

export const contactFormSchema = object({
  mobile: string()
    .required("شماره موبایل الزامی است")
    .matches(/^09\d{9}$/, "شماره موبایل باید با 09 شروع شود و 11 رقم باشد"),
  email: string()
    .required("ایمیل الزامی است")
    .email("فرمت ایمیل معتبر نیست"),
});

export const personalFormSchema = object({
  firstName: string()
    .required("نام الزامی است")
    .min(2, "نام باید حداقل ۲ کاراکتر باشد"),
  lastName: string()
    .required("نام خانوادگی الزامی است")
    .min(2, "نام خانوادگی باید حداقل ۲ کاراکتر باشد"),
  gender: mixed()
    .oneOf(["male", "female"], "جنسیت باید مرد یا زن باشد")
    .required("جنسیت الزامی است"),
  birthDate: string()
    .required("تاریخ تولد الزامی است")
    .matches(/^\d{4}-\d{2}-\d{2}$/, "فرمت تاریخ باید به صورت YYYY-MM-DD باشد"),
  nationalCode: string()
    .required("کد ملی الزامی است")
    .matches(/^\d{10}$/, "کد ملی باید ۱۰ رقم باشد"),
});

export const bankFormSchema = object({
  shaba_code: string()
    .required("شماره شبا الزامی است")
    .matches(/^IR[0-9]{24}$/, "شماره شبا باید با IR شروع شود و 24 رقم عددی داشته باشد")
    .length(26, "شماره شبا باید 26 کاراکتر باشد"),
  debitCard_code: string()
    .required("شماره کارت الزامی است")
    .matches(/^[0-9]{16}$/, "شماره کارت باید 16 رقم باشد"),
  accountIdentifier: string()
    .required("شماره حساب الزامی است")
    .matches(/^[0-9]+$/, "شماره حساب باید فقط شامل اعداد باشد")
    .min(5, "شماره حساب باید حداقل 5 رقم باشد")
    .max(20, "شماره حساب نمی‌تواند بیشتر از 20 رقم باشد"),
});
