import React from "react";
import { Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import useAuth from "../../hooks/useAuth";

export default function ProtectedRoute({ children }) {
  const { loading, isAuthenticated } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center overflow-hidden relative">

        {/* Background Blur */}
        <div className="absolute w-96 h-96 bg-primary/20 blur-[140px] rounded-full top-10 left-10" />
        <div className="absolute w-96 h-96 bg-blue-500/20 blur-[140px] rounded-full bottom-0 right-0" />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center"
        >

          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />

          <h1 className="mt-8 text-3xl font-bold text-white">
            SupplySense AI
          </h1>

          <p className="text-secondary mt-2">
            Initializing your workspace...
          </p>

        </motion.div>

      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}