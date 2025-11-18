import {create} from 'zustand';

export const useAuthStore = create((set)=>({
    authUser: {nsme: "john", _id:123, age:26},
    isLoading: "true",
    

}));