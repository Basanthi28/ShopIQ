
import { useState } from "react";
import type { FormEvent } from "react";

type LoginProps = {
  onLogin: (email: string, password: string) => boolean;
  onRegisterClick: () => void;
};

function Login({ onLogin, onRegisterClick }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    const success = onLogin(email.trim(), password);

    if (!success) {
      setError("Invalid email or password.");
      return;
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg"
      >
        <h2 className="mb-2 text-center text-3xl font-bold text-blue-600">
          Welcome Back!
        </h2>

        <p className="mb-6 text-center text-gray-500">
          Login to your ShopIQ account.
        </p>

        <label className="mb-1 block font-medium">
          Email Address
        </label>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="mb-5 w-full rounded-lg border p-3 outline-none focus:border-blue-500"
        />

        <label className="mb-1 block font-medium">
          Password
        </label>

        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          className="mb-3 w-full rounded-lg border p-3 outline-none focus:border-blue-500"
        />

        <label className="mb-5 flex items-center gap-2 text-sm text-gray-600">
          <input
            type="checkbox"
            checked={showPassword}
            onChange={(e) => setShowPassword(e.target.checked)}
          />
          Show password
        </label>

        {error && (
          <p className="mb-4 text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Login
        </button>

        <p className="mt-5 text-center text-gray-600">
          Don't have an account?{" "}
          <button
            type="button"
            onClick={onRegisterClick}
            className="font-semibold text-blue-600"
          >
            Register
          </button>
        </p>
      </form>
    </div>
  );
}

export default Login;
