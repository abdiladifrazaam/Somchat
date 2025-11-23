import { create } from "zustand"
import { axiosInstance } from "../lib/axios"

export const useSignUpStore = create((set)=>({
  username: "",
  email: "",
  password: "",)
  isSigningUp: false,
  signUpError: null,
