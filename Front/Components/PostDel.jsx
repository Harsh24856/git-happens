import { useEffect, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

export default function PostDel({ user }) {
  if (!user) return <Navigate to="/signin" replace />;
  return(
    <h1>Post-Del</h1>
  )
}  