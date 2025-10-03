import { useState } from "react";
import Navbar from "./Components/Navbar";
import Content from "./Components/Content";
import Role from "./Components/Role";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignIn from "./Components/SignIn";
import SignUp from "./Components/SignUp";
import PrePeg from "./Components/PrePeg";
import Feed from "./Components/Feed";
import UserDashboard from "./Components/UserDashboard";
import PrePegOp from "./Components/PrePegOp";
import PostDel from "./Components/PostDel";
import ComputerDidiDemo from "./Components/ComputerDidiDemo"; 


export default function App() {
  const [user, setUser] = useState(null);

  return (
    <Router>
      <Navbar user={user} setUser={setUser} />

      <Routes>
        {/* Home */}
        <Route
          path="/"
          element={
            <>
              <Content />
              <Role />
            </>
          }
        />

        {/* Auth */}
        <Route path="/signin" element={<SignIn setUser={setUser} />} />
        <Route path="/signup" element={<SignUp setUser={setUser} />} />

        {/* Pre-pregnancy */}
        <Route path="/pre-peg" element={<PrePeg user = {user} />} />

        <Route
          path="/feed"
          element = {
            <Feed />
          }
        />  

      <Route
          path="/user-dashboard"
          element = {
            <UserDashboard user = {user} />
          }
        />
      
      <Route
          path="/pre-peg-op"
          element = {
            <PrePegOp />
          }
      />
      <Route
          path="/post-del"
          element = {
            <PostDel user = {user} />
          }
      />   
      <Route path="/computer-didi" element={<ComputerDidiDemo />} />     
      </Routes>  
    </Router>
  );
}
