import {create} from 'zustand';
import {axiosInstance} from  '../lib/axios.js'


export const useAuthStore = create((set)=>({
    authUser:null,
    isCheckingAuth: true,

    CheckOut: async()=>{
      try {
        const res=await axiosInstance.get{./}

        
      } catch (error) {
        console.log('error in authcheck:' error)
        set({isCheckingAuth: false})
      }
    }

}));