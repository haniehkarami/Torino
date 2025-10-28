import { useQuery } from "@tanstack/react-query";
import api from "../configs/api";
import QueryString from "qs";
import { serverFetch } from "./http";

export const useGetUserData = () => {
  const queryFn = () => api.get("/user/profile");
  const queryKey = ["user-data"];
  return useQuery({ queryFn, queryKey });
};

export const useGetTours = (query) => {
  const url = "/tour?" + QueryString.stringify(query);
  const queryFn = () => api.get(url);
  const queryKey = ["tour", query];
  return useQuery({queryFn, queryKey, enabled: false});
};

export const useGetTour = (tourId) => {
  const queryFn = () => api.get(`/tour/${tourId}`);
  const queryKey = ["tour", tourId];
  return useQuery({ queryFn, queryKey, enabled: !!tourId });
};

export const useGetUserBasket = () => {
  const queryFn = () => api.get("/basket");
  const queryKey = ["user-basket"];
  return useQuery({ queryFn, queryKey });
};



export const useGetUserTransactions = () => {
  return useQuery({
    queryKey: ["user-transactions"],
    queryFn: async () => (await api.get("/user/transactions")).data,
    retry: 2,
  });
};

export const useGetUserTours = (query) => {
  const url = "/tour?" + QueryString.stringify(query);
  const queryFn = () => api.get(url);
  const queryKey = ["user-tours", query];
  return useQuery({queryFn, queryKey, enabled: true});
};


