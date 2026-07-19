import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  Truck,
  Boxes,
  Activity,
} from "lucide-react";
import { motion } from "framer-motion";

import AuthLayout from "../components/auth/AuthLayout";
import useAuth from "../hooks/useAuth";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("admin@supplysense.ai");
  const [password, setPassword] = useState("admin123");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const result = login(email, password);

    if (!result.success) {
      setError(result.message);
      return;
    }

    navigate("/loading");
  };

  const stats = [
    {
      icon: Boxes,
      title: "Inventory Health",
      value: "94%",
      color: "text-green-400",
    },
    {
      icon: Truck,
      title: "Shipments",
      value: "126",
      color: "text-blue-400",
    },
    {
      icon: ShieldCheck,
      title: "Supplier Score",
      value: "91%",
      color: "text-emerald-400",
    },
    {
      icon: Activity,
      title: "AI Confidence",
      value: "97%",
      color: "text-purple-400",
    },
  ];

  return (
    <AuthLayout>
      <div className="grid lg:grid-cols-2 min-h-screen">

        {/* LEFT */}

        <div className="hidden lg:flex flex-col justify-center px-20 relative">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-6xl font-black text-white leading-tight">

              SupplySense

              <span className="text-primary"> AI</span>

            </h1>

            <p className="mt-6 text-xl text-secondary leading-relaxed">

              Predict.

              Prioritize.

              Prevent.

            </p>

            <p className="mt-8 text-secondary max-w-xl">

              Enterprise AI platform for intelligent inventory,
              supplier risk analysis, warehouse optimization,
              and real-time operational decision support.

            </p>

          </motion.div>

          <div className="grid grid-cols-2 gap-5 mt-16">

            {stats.map((item, index) => {

              const Icon = item.icon;

              return (

                <motion.div
                  key={item.title}
                  initial={{
                    opacity: 0,
                    y: 30,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: index * .15,
                  }}
                  className="rounded-2xl border border-border bg-surface/80 backdrop-blur-xl p-6"
                >

                  <Icon
                    className={item.color}
                    size={30}
                  />

                  <h3 className="text-white mt-5 font-semibold">

                    {item.title}

                  </h3>

                  <h1 className={`text-4xl font-bold mt-2 ${item.color}`}>

                    {item.value}

                  </h1>

                </motion.div>

              );

            })}

          </div>

        </div>

        {/* RIGHT */}

        <div className="flex items-center justify-center px-8">

          <motion.div
            initial={{
              opacity: 0,
              scale: .9,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            className="w-full max-w-md rounded-3xl bg-surface/90 backdrop-blur-xl border border-border shadow-2xl p-10"
          >

            <h2 className="text-4xl font-bold text-white">

              Welcome Back

            </h2>

            <p className="text-secondary mt-3">

              Sign in to continue.

            </p>

            {error && (

              <div className="mt-5 bg-danger/10 border border-danger/20 rounded-xl p-4 text-danger">

                {error}

              </div>

            )}

            <form
              onSubmit={handleLogin}
              className="space-y-6 mt-10"
            >

              <div>

                <label className="text-secondary text-sm">

                  Email

                </label>

                <div className="relative mt-2">

                  <Mail
                    size={18}
                    className="absolute left-4 top-4 text-secondary"
                  />

                  <input
                    type="email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    className="w-full rounded-xl bg-background border border-border pl-12 py-3 text-white focus:border-primary outline-none"
                  />

                </div>

              </div>

              <div>

                <label className="text-secondary text-sm">

                  Password

                </label>

                <div className="relative mt-2">

                  <Lock
                    size={18}
                    className="absolute left-4 top-4 text-secondary"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    className="w-full rounded-xl bg-background border border-border pl-12 pr-12 py-3 text-white focus:border-primary outline-none"
                  />

                  <button
                    type="button"
                    onClick={()=>setShowPassword(!showPassword)}
                    className="absolute right-4 top-3 text-secondary"
                  >

                    {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}

                  </button>

                </div>

              </div>

              <button
                className="w-full bg-primary hover:bg-indigo-600 transition rounded-xl py-3 text-white font-semibold flex justify-center items-center gap-2"
              >

                Login

                <ArrowRight size={18}/>

              </button>

            </form>

            <div className="mt-8 text-center text-secondary">

              Don't have an account?

              <Link
                to="/signup"
                className="text-primary ml-2 hover:underline"
              >

                Create One

              </Link>

            </div>

            <div className="mt-8 border-t border-border pt-6 text-center">

              <p className="text-xs text-secondary">

                Demo Login

              </p>

              <p className="text-sm text-white mt-2">

                admin@supplysense.ai

              </p>

              <p className="text-sm text-white">

                admin123

              </p>

            </div>

          </motion.div>

        </div>

      </div>
    </AuthLayout>
  );
}