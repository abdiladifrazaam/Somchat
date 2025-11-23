import { useState } from "react"
import { useAuthStore } from "../store/useAuthStore"

function SignUpPage() {
  const [formData, setFormData] = useState ({fullName:"", email:"", password: ""})
  const {signUp, isSigningUp} = useAuthStore()

  const handlesubmit = (e) =>{

  }
  return <div className=""></div>;
}
export default SignUpPage