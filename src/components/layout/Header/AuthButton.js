"use client";

import { useState, useRef } from "react";
import { TiUser } from "react-icons/ti";
import Link from "next/link";
import { useGetUserData } from "@/core/services/queries";
import { deleteCookie } from "@/core/utils/cookie";
import { useQueryClient } from "@tanstack/react-query";
import ModalContainer from "@/components/partials/container/ModalContainer";
import { useClickOutside } from "@/core/hooks/useClickOutside";
import AuthForm from "@/components/templates/authForm";
import { IoExitOutline, IoPersonOutline, IoPersonSharp } from "react-icons/io5";

function AuthButton() {
  const { data } = useGetUserData();
  const user = data?.data;
  const queryClient = useQueryClient();

  const [openMenu, setOpenMenu] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const menuRef = useRef(null);

  useClickOutside(menuRef, () => setOpenMenu(false));

  const handleLogout = () => {
    deleteCookie("accessToken");
    deleteCookie("refreshToken");
    queryClient.removeQueries({ queryKey: ["user-data"] });
    setOpenMenu(false);
  };

  if (!user) {
    return (
      <div className="flex items-center gap-3 md:gap-2 text-sm md:text-base">
        <TiUser className="text-xl md:text-2xl text-green-600" />
        <button
          className="bg-none border-none text-green-600 font-medium cursor-pointer hover:text-green-700 transition-colors duration-200 text-sm md:text-base"
          onClick={() => setOpenModal(true)}
        >
          ورود / ثبت‌نام
        </button>

        <ModalContainer isOpen={openModal} setIsOpen={setOpenModal}>
          <AuthForm setIsOpen={setOpenModal} />
        </ModalContainer>
      </div>
    );
  }

  return (
    <div className="relative" ref={menuRef}>
      <div className="flex items-center gap-2 md:gap-3 cursor-pointer group">
        <TiUser className="text-xl md:text-2xl text-green-600 group-hover:text-green-700 transition-colors duration-200" />
        <span
          className="font-medium text-gray-700 group-hover:text-green-600 transition-colors duration-200 text-sm md:text-base whitespace-nowrap"
          onClick={() => setOpenMenu(!openMenu)}
        >
          {user?.name || user?.mobile}
        </span>
      </div>

      {openMenu && (
        <div className="absolute top-full  right-1 mt-2 w-48 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 overflow-hidden animate-in fade-in-0 zoom-in-95 duration-200">
          <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-b border-gray-100">
            <IoPersonSharp className="text-green-600 text-lg" />
            <p className="text-sm font-medium text-gray-800 truncate">
              {user?.name || user?.mobile}
            </p>
          </div>

          <div className="p-2">
            <Link
              href="/profile"
              onClick={() => setOpenMenu(false)}
              className="flex items-center gap-3 w-full px-3 py-3 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-all duration-200 group"
            >
              <IoPersonOutline className="text-gray-500 group-hover:text-green-600 text-lg transition-colors" />
              <span>اطلاعات حساب کاربری</span>
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-3 py-3 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 rounded-lg transition-all duration-200 group mt-1"
            >
              <IoExitOutline className="text-lg transition-colors" />
              <span>خروج از حساب کاربری</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AuthButton;
