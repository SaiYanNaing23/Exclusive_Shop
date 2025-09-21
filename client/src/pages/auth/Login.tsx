import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { authService } from "@/services/authService";
import { useAuth } from "@/contexts/AuthContext";

export default function Login() {
  const [formData, setFormData] = useState({
    emailOrPhone: "",
    password: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  // Check for success message from signup redirect
  useEffect(() => {
    if (location.state?.message) {
      setSuccess(location.state.message);
    }
  }, [location.state]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await authService.login(formData);

      if (response.success && response.data) {
        login(response.data, response.data.token || "");
        setSuccess("Logged in successfully!");

        // Redirect to home page after successful login
        setTimeout(() => {
          navigate("/");
        }, 1500);
      } else {
        setError(response.error || "Failed to log in");
      }
    } catch (_err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row py-16 bg-white">
      {/* Left side - Image */}
      <div className="lg:w-1/2 bg-[#CBE4E8] flex items-center justify-center p-6">
        <img
          src="/signup-image.svg"
          alt="E-commerce shopping"
          className="max-w-full h-auto"
          onError={(e) => {
            // Fallback if image doesn't exist
            e.currentTarget.src =
              "https://placehold.co/600x400?text=Shopping+Made+Easy";
          }}
        />
      </div>

      {/* Right side - Login Form */}
      <div className="lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="text-center lg:text-left mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Log in to Exclusive
            </h1>
            <p className="text-gray-600">Enter your details below</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
                {error}
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md text-sm">
                {success}
              </div>
            )}

            <div className="space-y-4">
              <input
                type="text"
                name="emailOrPhone"
                placeholder="Email or Phone Number"
                value={formData.emailOrPhone}
                onChange={handleChange}
                className="w-full px-4 py-3 border-b border-gray-300 focus:border-black focus:outline-none transition-colors text-gray-900 placeholder-gray-500 bg-transparent"
                required
                disabled={isLoading}
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 border-b border-gray-300 focus:border-black focus:outline-none transition-colors text-gray-900 placeholder-gray-500 bg-transparent"
                required
                disabled={isLoading}
              />

              <div className="flex justify-between items-center pt-2">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="remember"
                    className="mr-2 h-4 w-4"
                  />
                  <label htmlFor="remember" className="text-gray-600">
                    Remember me
                  </label>
                </div>
                <Link
                  to="/forgot-password"
                  className="text-gray-600 hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-md transition-colors font-medium text-base disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              {isLoading ? "Logging In..." : "Log In"}
            </button>

            <button
              type="button"
              className="w-full border border-gray-300 hover:bg-gray-50 py-3 rounded-md transition-colors flex items-center justify-center gap-2 font-medium"
            >
              <img
                src="/google-icon.svg"
                alt="Google"
                className="w-5 h-5"
                onError={(e) => {
                  e.currentTarget.innerHTML = "G";
                }}
              />
              Sign in with Google
            </button>

            <div className="text-center text-gray-600">
              Don't have an account?
              <Link
                to="/signup"
                className="text-black font-medium ml-1 underline"
              >
                Sign up
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
