import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../src/contexts/AuthContext";

export default function SignUp() {
  const [username, setUsername] = useState("");
  const [govtId, setGovtId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { signUp } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!username || !govtId || !email || !password || !confirm) {
      setError("Please fill all fields.");
      return;
    }

    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);
    try {
      const { data, error: signUpError } = await signUp(email, password, {
        username,
        govt_id: govtId
      });

      if (signUpError) {
        setError(signUpError.message);
        return;
      }

      if (data.user) {
        // Check if email confirmation is required
        if (!data.session) {
          setError("Please check your email and click the confirmation link to complete registration.");
        } else {
          navigate("/");
        }
      }
    } catch (err) {
      console.error("Registration error:", err);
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
            Create your account
          </h2>

          <div className="mt-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Username */}
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                  Username
                </label>
                <input
                  id="username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2
                             text-gray-900 placeholder-gray-400 shadow-sm
                             focus:border-orange-500 focus:ring-orange-500 sm:text-sm"
                />
              </div>

              {/* Govt ID */}
              <div>
                <label htmlFor="govtId" className="block text-sm font-medium text-gray-700">
                  Government ID
                </label>
                <input
                  id="govtId"
                  type="text"
                  required
                  value={govtId}
                  onChange={(e) => setGovtId(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2
                             text-gray-900 placeholder-gray-400 shadow-sm
                             focus:border-orange-500 focus:ring-orange-500 sm:text-sm"
                />
              </div>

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

              {/* Confirm Password */}
              <div>
                <label htmlFor="confirm" className="block text-sm font-medium text-gray-700">
                  Confirm Password
                </label>
                <input
                  id="confirm"
                  type="password"
                  required
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2
                             text-gray-900 placeholder-gray-400 shadow-sm
                             focus:border-orange-500 focus:ring-orange-500 sm:text-sm"
                />
              </div>

              {/* Error message */}
              {error && (
                <div className="text-sm text-red-600">
                  {error}
                </div>
              )}

              {/* Sign Up button */}
              <button
                type="submit"
                disabled={loading}
                className={`flex w-full justify-center rounded-md px-4 py-2 text-sm font-semibold text-white shadow-sm
                           ${loading ? "bg-orange-300" : "bg-orange-600 hover:bg-orange-700"} focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2`}
              >
                {loading ? "Creating..." : "Sign up"}
              </button>
            </form>
          </div>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link to="/signin" className="font-medium text-orange-600 hover:text-orange-500">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}