import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../configs/api";
import { setCookie } from "@/core/utils/cookie";
import toast from "react-hot-toast";

export const useSendOtp = () => {
  const mutationFn = (data) => api.post("/auth/send-otp", data);
  return useMutation({ mutationFn });
};

export const useCheckOtp = () => {
  const queryClient = useQueryClient();

  const mutationFn = (data) => api.post("/auth/check-otp", data);

  const onSuccess = (data) => {
    setCookie("accessToken", data?.data?.accessToken, 30);
    setCookie("refreshToken", data?.data?.refreshToken, 365);
    queryClient.invalidateQueries({ queryKey: ["user-data"] });
  };

  return useMutation({ mutationFn, onSuccess });
};

export const useAddToBasket = () => {
  const mutationFn = (id) => api.put(`/basket/${id}`);
  return useMutation({ mutationFn });
};

export const useCheckout = () => {
  const queryClient = useQueryClient();
  const mutationFn = (data) => api.post("/order", data);
  const onSuccess = (data) => {
    queryClient.invalidateQueries({ queryKey: ["user/tours"] });
    return useMutation({ mutationFn, onSuccess });
  };
};

export const useAddOrder = (options = {}) => {
  const queryClient = useQueryClient();

  const mutationFn = (data) => api.post("/order", data);

  const onSuccess = (res) => {
    toast.success(res?.data?.message || "سفارش با موفقیت ثبت شد ");
    queryClient.invalidateQueries({ queryKey: ["user-basket"] });
    options?.onSuccess?.(res); 
  };

  const onError = (err) => {
    toast.error(err?.response?.data?.message || "خطا در ثبت سفارش ");
  };

  return useMutation({ mutationFn, onSuccess, onError });
};


export const useAddProfileInfo = () => {
  const queryClient = useQueryClient();
  const mutationFn = (data) => api.post("/profile", data);
  const onSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ["user_data"] });
  
  };  return useMutation({ mutationFn, onSuccess });
};

export const useEditProfileInfo = () => {
  const queryClient = useQueryClient();

  const mutationFn = (data) => api.put("/user/profile", data);

  const onSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ["user-data"] });
  };

  return useMutation({ mutationFn, onSuccess });
};


export const useupdateUserInfo = () => {
  const queryClient = useQueryClient();

  const mutationFn = (data) => api.put("/user/profile", data);

  const onSuccess = (data) =>  {
queryClient.invalidateQueries({ queryKey: ["user-data"] });
    }
 return useMutation({ mutationFn, onSuccess });
    
  };
 


