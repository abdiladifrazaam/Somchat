import {create} from 'zustand';

export const useAuthStore = create((set)=>({
    authUser: {name: "john", _id:123, age:26},
    isLoading: "false",
    isLoggedIn: "false",
    

    Login : ()=>{
        console.log("we just logged in")
        set ({isLoading:true, isLoggedIn:true})
    }


}));