import { create } from "zustand"
import { axiosInstance } from "../lib/axios"

export const useSignUpStore = create((Set) => ({
    authUser: null,
    isCheckingAuth: true,

    checkAuth:async ()=>{
      try {
        const response = await axiosInstance.get("/auth/me");
        set({authUser})
      } catch (error) {
        
      }
    }
}))