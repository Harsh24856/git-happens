import { useEffect, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

export default function PostDel({ user }) {
  // if user is undefined -> still loading
  if (user === undefined) return <div>Loading...</div>;

  // if user is null/false -> redirect to signin
  if (!user) return <Navigate to="/signin" replace />;

  return (
    <h1>Post-Del</h1>
  );
}
