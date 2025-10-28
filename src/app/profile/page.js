"use client";

import { useGetUserData } from "@/core/services/queries";
import AccountInfoForm from "@/components/templates/accountInfo";
import PersonalInfoForm from "@/components/templates/userInfo";
import BankInfoForm from "@/components/templates/bankInfo";

export default function ProfilePage() {
  const { data } = useGetUserData();
  const user = data?.data || {};

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <AccountInfoForm user={user} />
      <PersonalInfoForm user={user} />
      <BankInfoForm payment={user.payment} />
    </div>
  );
}
