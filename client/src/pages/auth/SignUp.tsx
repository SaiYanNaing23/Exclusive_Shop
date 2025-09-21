import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authService } from "@/services/authService";

export default function SignUp() {
  const [formData, setFormData] = useState({
    name: "",
    emailOrPhone: "",
    password: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const navigate = useNavigate();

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
    setSuccess(null);

    try {
      const response = await authService.signUp(formData);

      if (response.success) {
        setSuccess(response.message || "Account created successfully!");

        // Redirect to login page after successful signup
        setTimeout(() => {
          navigate("/login", {
            state: { message: "Account created successfully! Please log in." },
          });
        }, 2000);
      } else {
        setError(response.error || "Failed to create account");
      }
    } catch (err) {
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

      {/* Right side - Sign Up Form */}
      <div className="lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="text-center lg:text-left mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Create an account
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
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 border-b border-gray-300 focus:border-black focus:outline-none transition-colors text-gray-900 placeholder-gray-500 bg-transparent"
                required
                disabled={isLoading}
              />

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
                minLength={6}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-md transition-colors font-medium  disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoading}
            >
              {isLoading ? "Creating Account..." : "Create Account"}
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
              Sign up with Google
            </button>

            <div className="text-center text-gray-600">
              Already have account?
              <Link
                to="/login"
                className="text-black font-medium ml-1 underline"
              >
                Log in
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
