import {create} from 'zustand';
import {axios} from  '../lib/axios.js'


export const useAuthStore = create((set)=>({
    authUser:null,
    isCheckingAuth: true,

    CheckOut: async()=>{
      try {
        const res=await 
        
      } catch (error) {
        
      }
    }

}));