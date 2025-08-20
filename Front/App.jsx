import { useState } from "react";
import Navbar from "./Components/Navbar";
import Content from "./Components/Content";
import Role from "./Components/Role";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignIn from "./Components/SignIn";
import SignUp from "./Components/SignUp";


export default function App() {
  const [user, setUser] = useState(null); // track signed-in user

  return (
    <Router>
      {/* Pass user + setUser to Navbar */}
      <Navbar user={user} setUser={setUser} />

      <Routes>
        {/* Home Page (default route) */}
        <Route 
          path="/" 
          element={
            <>
              <Content />
              <Role />
            </>
          } 
        />

        {/* Sign In Page */}
        <Route path="/signin" element={<SignIn setUser={setUser} />} />
        <Route path="/signup" element={<SignUp setUser={setUser} />} />
        {/* <Route path="/addResume" element={<Resume />} /> */}
      </Routes>
    </Router>
  );
}