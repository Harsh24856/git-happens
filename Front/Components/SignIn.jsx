import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../src/contexts/AuthContext";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { signIn } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    setLoading(true);
    try {
      const { data, error: signInError } = await signIn(email, password);

      if (signInError) {
        setError(signInError.message);
        return;
      }

      if (data.user) {
        navigate("/user-dashboard");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="Login flex min-h-screen items-center justify-center bg-gray-50 px-6 py-12 lg:px-8">
      <div className="w-full max-w-md space-y-8 -mt-16">
        <div className="bg-white px-6 py-8 shadow rounded-lg sm:px-10 border border-orange-200">
          <h2 className="text-center text-2xl font-bold tracking-tight text-gray-900">
            Sign in to your account
          </h2>

          <div className="mt-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2
                             text-gray-900 placeholder-gray-400 shadow-sm
                             focus:border-orange-500 focus:ring-orange-500 sm:text-sm"
                />
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2
                             text-gray-900 placeholder-gray-400 shadow-sm
                             focus:border-orange-500 focus:ring-orange-500 sm:text-sm"
                />
              </div>

              {/* Error */}
              {error && <p className="text-sm text-red-600">{error}</p>}

              {/* Sign In button */}
              <button
                type="submit"
                disabled={loading}
                className={`flex w-full justify-center rounded-md px-4 py-2 text-sm font-semibold text-white shadow-sm
                           ${loading ? "bg-orange-300" : "bg-orange-600 hover:bg-orange-700"}
                           focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2`}
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </form>
          </div>

          <p className="mt-6 text-center text-sm text-gray-600">
            New to MedConnect?{" "}
            <Link to="/signup" className="font-medium text-orange-600 hover:text-orange-500">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}