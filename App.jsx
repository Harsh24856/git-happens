import Navbar from "./Components/Navbar";
import Content from "./Components/Content";
import Role from "./Components/Role";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignIn from "./Components/SignIn";

export default function App() {
  return (
    <Router>
      <Navbar />  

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
        <Route path="/signin" element={<SignIn />} />
      </Routes>
    </Router>
  );
}
