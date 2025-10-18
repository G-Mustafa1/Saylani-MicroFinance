import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
    credentials: "include", // allow cookies (for JWT/session)
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token");
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  endpoints: (builder) => ({
    // Auth
    login: builder.mutation({
      query: (data) => ({
        url: "auth/login",
        method: "POST",
        body: data,
      }),
    }),
    signup: builder.mutation({
      query: (data) => ({
        url: "/auth/signup",
        method: "POST",
        body: data,
      }),
    }),

    // Loan process
    createLoan: builder.mutation({
      query: (data) => ({
        url: "/loans",
        method: "POST",
        body: data,
      }),
    }),
    createGuarantors: builder.mutation({
      query: (data) => ({
        url: "/guarantors",
        method: "POST",
        body: data,
      }),
    }),
    getSlip: builder.query({
      query: () => "/appointments/slip",
    }),
    getLoans: builder.query({
      query: () => "/loans",
    }),
  }),
});

export const {
  useLoginMutation,
  useSignupMutation,
  useCreateLoanMutation,
  useCreateGuarantorsMutation,
  useGetSlipQuery,
  useGetLoansQuery,
} = apiSlice;
