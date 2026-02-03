import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "../firebase";
import { Eye, EyeOff } from "lucide-react";

export default function AuthPage() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (mode === "signup") {
        await createUserWithEmailAndPassword(auth, email, password);
        navigate("/home");
      }

      if (mode === "login") {
        await signInWithEmailAndPassword(auth, email, password);
        navigate("/home");
      }

      if (mode === "forgot") {
        await sendPasswordResetEmail(auth, email);
        setError("Password reset email sent ✅");
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <form
        onSubmit={handleSubmit}
        className="bg-white/10 p-6 rounded-lg w-96 text-white"
      >
        <h2 className="text-2xl text-center mb-4">
          {mode === "signup" && "Sign Up"}
          {mode === "login" && "Login"}
          {mode === "forgot" && "Reset Password"}
        </h2>

        {error && <p className="text-sm text-red-400 mb-2">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          required
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-3 p-2 rounded bg-black text-white"
        />

        {mode !== "forgot" && (
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              placeholder="Password"
              required
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mb-3 p-2 rounded bg-black text-white"
            />
            <span
              onClick={() => setShow(!show)}
              className="absolute right-3 top-2 cursor-pointer"
            >
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </span>
          </div>
        )}

        <button className="w-full bg-purple-600 py-2 rounded">
          {mode === "signup" && "Create Account"}
          {mode === "login" && "Login"}
          {mode === "forgot" && "Send Reset Link"}
        </button>

        <div className="text-center text-sm mt-3 space-y-1">
          {mode !== "login" && (
            <p onClick={() => setMode("login")} className="cursor-pointer">
              Already have an account?
            </p>
          )}
          {mode !== "signup" && (
            <p onClick={() => setMode("signup")} className="cursor-pointer">
              Create account
            </p>
          )}
          {mode !== "forgot" && (
            <p onClick={() => setMode("forgot")} className="cursor-pointer">
              Forgot password?
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
