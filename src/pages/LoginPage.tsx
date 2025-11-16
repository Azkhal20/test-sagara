import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";


const loginSchema = z.object({
  email: z.string().email({ message: "Masukkan email yang valid" }),
  password: z.string().min(1, { message: "Password wajib diisi" }),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "admin@example.com",
      password: "admin123",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    setLoginError(null);

    await new Promise((resolve) => setTimeout(resolve, 800));

    if (data.email === "admin@example.com" && data.password === "admin123") {
      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("user", JSON.stringify({ name: "Admin User", email: data.email }));
      // HAPUS navigate("/dashboard") → App.tsx yang tangani
    } else {
      setLoginError("Email atau password salah.");
    }

    setIsLoading(false);
  };

  return (
    <div className="h-screen w-screen flex flex-col lg:flex-row overflow-hidden">
      {/* LEFT: FORM */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="w-full max-w-md space-y-8">
          {/* Logo & Title */}
          <div className="text-center space-y-2">
            <p className="text-3xl font-bold text-gray-900">Welcome!</p>
            <p className="text-sm text-gray-500">We Are Happy To See You Again</p>
          </div>

          {/* Tabs */}
          <div className="flex bg-gray-100 p-1 rounded-full w-full max-w-xs mx-auto">
            <button className="flex-1 py-2 px-6 text-white bg-blue-600 rounded-full font-medium text-sm transition-all hover:bg-blue-700 hover:shadow-md">
              Sign In
            </button>
            <button className="flex-1 py-2 px-6 text-gray-600 rounded-full font-medium text-sm transition-all hover:bg-gray-200 hover:text-gray-800">
              Sign Up
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email */}
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                {...register("email")}
                type="email"
                placeholder="Enter your email"
                disabled={isLoading}
                className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
            {errors.email && <p className="text-red-500 text-xs -mt-3 ml-1">{errors.email.message}</p>}

            {/* Password */}
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                {...register("password")}
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                disabled={isLoading}
                className="w-full pl-12 pr-12 py-3.5 bg-white border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
                aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
            {errors.password && <p className="text-red-500 text-xs -mt-3 ml-1">{errors.password.message}</p>}

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 focus:ring-2" 
                />
                <span className="text-gray-600">Remember me</span>
              </label>
              <a 
                href="#" 
                className="text-blue-600 hover:underline font-medium transition-all hover:text-blue-700"
              >
                Forgot Password?
              </a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium rounded-full text-sm transition-all hover:from-blue-600 hover:to-blue-700 hover:shadow-lg hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Loading...
                </>
              ) : (
                "Login"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-gray-50 px-3 text-gray-500">OR</span>
            </div>
          </div>

          {/* Medsos Login */}
          <div className="space-y-3">
            <button disabled className="w-full py-3.5 bg-black text-white rounded-full text-sm font-medium flex items-center justify-center gap-3 hover:bg-gray-700 transition-all">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1H15v-4h-2v-2h2V8h-2V6h2c1.76 0 3.22 1.3 3.46 3H21c-.26-3.91-3.55-7-7.5-7h-.5z" />
              </svg>
              Log in with Apple
            </button>

            <button disabled className="w-full py-3.5 bg-white border border-gray-300 text-gray-700 rounded-full text-sm font-medium flex items-center justify-center gap-3 hover:bg-gray-200 transition-all">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 6.75c1.63 0 3.06.56 4.21 1.65l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Log in with Google
            </button>
          </div>

          {loginError && (
            <p className="text-red-500 text-center text-sm font-medium mt-4">{loginError}</p>
          )}
        </div>
      </div>

      {/* RIGHT: PATTERN */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: "url('data:image/svg+xml,%3Csvg width=\"100%25\" height=\"100%25\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cdefs%3E%3Cpattern id=\"flow\" x=\"0\" y=\"0\" width=\"200\" height=\"200\" patternUnits=\"userSpaceOnUse\"%3E%3Cpath d=\"M100 0 C150 50, 150 150, 100 200 C50 150, 50 50, 100 0\" fill=\"none\" stroke=\"%234B9EFF\" stroke-width=\"40\" opacity=\"0.3\"/%3E%3Cpath d=\"M0 100 C50 50, 150 50, 200 100 C150 150, 50 150, 0 100\" fill=\"none\" stroke=\"%236DBDFF\" stroke-width=\"30\" opacity=\"0.4\"/%3E%3C/pattern%3E%3C/defs%3E%3Crect width=\"100%25\" height=\"100%25\" fill=\"url(%23flow)\"/%3E%3C/svg%3E')",
            backgroundSize: "cover",
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/60 via-transparent to-indigo-900/60"></div>
      </div>
    </div>
  );
}