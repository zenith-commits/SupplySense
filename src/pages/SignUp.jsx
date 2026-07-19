import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  Boxes,
  Truck,
  Activity,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";

import AuthLayout from "../components/auth/AuthLayout";
import useAuth from "../hooks/useAuth";

export default function SignUp() {
  const navigate = useNavigate();

  const { signup } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const passwordStrength = () => {
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    return score;
  };

  const strength = passwordStrength();

  const strengthColor = [
    "bg-red-500",
    "bg-orange-500",
    "bg-yellow-500",
    "bg-green-500",
    "bg-emerald-500",
  ];

  const strengthText = [
    "Very Weak",
    "Weak",
    "Average",
    "Strong",
    "Excellent",
  ];

  const stats = [
    {
      title: "Warehouses",
      value: "248",
      icon: Boxes,
      color: "text-blue-400",
    },
    {
      title: "Suppliers",
      value: "512",
      icon: Truck,
      color: "text-green-400",
    },
    {
      title: "AI Accuracy",
      value: "97%",
      icon: Activity,
      color: "text-purple-400",
    },
    {
      title: "Enterprise Ready",
      value: "24/7",
      icon: ShieldCheck,
      color: "text-emerald-400",
    },
  ];

  const submit = (e) => {
    e.preventDefault();

    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    signup({
      name,
      email,
      password,
    });

    navigate("/loading");
  };

  return (
    <AuthLayout>
      <div className="grid lg:grid-cols-2 min-h-screen">

        {/* LEFT SIDE */}

        <div className="hidden lg:flex flex-col justify-center px-20">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
          >

            <h1 className="text-6xl font-black text-white">

              SupplySense

              <span className="text-primary"> AI</span>

            </h1>

            <p className="text-secondary text-xl mt-6">

              Intelligent Supply Chain Platform

            </p>

            <p className="text-secondary mt-8 max-w-xl leading-8">

              Join thousands of organizations using AI to predict
              disruptions, optimize inventory, monitor suppliers,
              and automate operational decisions.

            </p>

          </motion.div>

          <div className="grid grid-cols-2 gap-5 mt-14">

            {stats.map((item, index) => {

              const Icon = item.icon;

              return (

                <motion.div
                  key={item.title}
                  initial={{
                    opacity: 0,
                    y: 25,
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
                    size={28}
                    className={item.color}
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

          <div className="mt-12 space-y-4">

            {[
              "AI Demand Forecasting",
              "Supplier Risk Monitoring",
              "Inventory Intelligence",
              "Executive AI Reports",
            ].map((item) => (

              <div
                key={item}
                className="flex items-center gap-3"
              >

                <CheckCircle2
                  size={18}
                  className="text-green-400"
                />

                <span className="text-secondary">

                  {item}

                </span>

              </div>

            ))}

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="flex items-center justify-center px-8">

          <motion.div
            initial={{
              opacity: 0,
              scale: .95,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            className="w-full max-w-md rounded-3xl bg-surface/90 backdrop-blur-xl border border-border shadow-2xl p-10"
          >

            <h2 className="text-4xl font-bold text-white">

              Create Account

            </h2>

            <p className="text-secondary mt-3 mb-8">

              Create your enterprise workspace.

            </p>

            {error && (
              <div className="mb-6 rounded-xl bg-danger/10 border border-danger/20 p-4 text-danger">
                {error}
              </div>
            )}

            <form
              onSubmit={submit}
              className="space-y-5"
            >
                              {/* Name */}

              <div>
                <label className="text-secondary text-sm">
                  Full Name
                </label>

                <div className="relative mt-2">
                  <User
                    size={18}
                    className="absolute left-4 top-4 text-secondary"
                  />

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full pl-12 py-3 rounded-xl bg-background border border-border text-white outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* Email */}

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
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full pl-12 py-3 rounded-xl bg-background border border-border text-white outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* Password */}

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
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a secure password"
                    className="w-full pl-12 py-3 rounded-xl bg-background border border-border text-white outline-none focus:border-primary"
                  />
                </div>

                <div className="mt-3">

                  <div className="flex justify-between text-xs mb-2">

                    <span className="text-secondary">

                      Password Strength

                    </span>

                    <span className="text-white">

                      {strengthText[strength]}

                    </span>

                  </div>

                  <div className="h-2 rounded-full bg-border overflow-hidden">

                    <motion.div
                      animate={{
                        width: `${(strength + 1) * 20}%`,
                      }}
                      className={`h-full ${strengthColor[strength]}`}
                    />

                  </div>

                </div>

              </div>

              {/* Confirm */}

              <div>
                <label className="text-secondary text-sm">
                  Confirm Password
                </label>

                <div className="relative mt-2">
                  <Lock
                    size={18}
                    className="absolute left-4 top-4 text-secondary"
                  />

                  <input
                    type="password"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    placeholder="Confirm your password"
                    className="w-full pl-12 py-3 rounded-xl bg-background border border-border text-white outline-none focus:border-primary"
                  />
                </div>
              </div>

              <button
                className="w-full mt-3 bg-primary hover:bg-indigo-600 transition rounded-xl py-3 text-white font-semibold flex items-center justify-center gap-2"
              >
                Create Enterprise Workspace

                <ArrowRight size={18} />

              </button>

            </form>

            <div className="mt-8 text-center text-secondary">

              Already have an account?

              <Link
                to="/login"
                className="ml-2 text-primary hover:underline"
              >
                Login
              </Link>

            </div>

            <div className="grid grid-cols-2 gap-3 mt-8">

              <div className="rounded-xl bg-background border border-border p-4">

                <h3 className="text-white font-semibold">

                  AI Forecasting

                </h3>

                <p className="text-secondary text-sm mt-2">

                  Predict shortages before they happen.

                </p>

              </div>

              <div className="rounded-xl bg-background border border-border p-4">

                <h3 className="text-white font-semibold">

                  Supplier Intelligence

                </h3>

                <p className="text-secondary text-sm mt-2">

                  Monitor supplier reliability in real time.

                </p>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

    </AuthLayout>

  );

}