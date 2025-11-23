import { useState } from "react"
import { useAuthStore } from "../store/useAuthStore"

function SignUpPage() {
  const [formData, setFormData] = useState ({fullName:"", email:"", password: ""})
  const {signUp, isSigningUp} = useAuthStore()

  const handlesubmit = (e) =>{

  }
  return <div className="w-full flex items-center justify-center p-4 bg-slate-900">
    <div></div>
  </div>;
}
export default SignUpPage