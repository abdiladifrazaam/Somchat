import {  Routes, Routes } from "react-router";
import ChatPage from "./pages/ChatPage";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";

function App() {
  return (
    
   <Routes>
   <route path="/" element={<ChatPage/>} />
   <route path="/" element={<LoginPage/>} />
   <route path="/" element={<SignUpPage/>} />
    </Routes>
  )
}

export default App
