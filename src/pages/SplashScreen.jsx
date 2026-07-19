import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Database, Truck, Boxes, BrainCircuit } from "lucide-react";
import { useNavigate } from "react-router-dom";

const steps = [
  {
    icon: Database,
    title: "Connecting Enterprise Database",
  },
  {
    icon: Boxes,
    title: "Analyzing Inventory",
  },
  {
    icon: Truck,
    title: "Checking Shipment Network",
  },
  {
    icon: Cpu,
    title: "Evaluating Supplier Risks",
  },
  {
    icon: BrainCircuit,
    title: "Generating AI Insights",
  },
];

export default function SplashScreen() {
  const navigate = useNavigate();

  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= steps.length) {
      setTimeout(() => {
        navigate("/dashboard");
      }, 700);
      return;
    }

    const timer = setTimeout(() => {
      setStep((prev) => prev + 1);
    }, 600);

    return () => clearTimeout(timer);
  }, [step]);

  const CurrentIcon =
    step < steps.length ? steps[step].icon : BrainCircuit;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center overflow-hidden relative">

      <div className="absolute w-[600px] h-[600px] rounded-full bg-primary/20 blur-[180px]" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="z-10 text-center"
      >
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            repeat: Infinity,
            duration: 6,
            ease: "linear",
          }}
          className="w-28 h-28 rounded-full border border-primary flex items-center justify-center mx-auto"
        >
          <CurrentIcon
            size={50}
            className="text-primary"
          />
        </motion.div>

        <h1 className="text-5xl font-black text-white mt-10">

          SupplySense AI

        </h1>

        <p className="text-secondary mt-3">

          Predict. Prioritize. Prevent.

        </p>

        <div className="mt-16 max-w-lg">

          <AnimatePresence mode="wait">

            {step < steps.length && (

              <motion.div
                key={step}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -20,
                }}
              >

                <p className="text-xl text-white">

                  {steps[step].title}

                </p>

              </motion.div>

            )}

            {step >= steps.length && (

              <motion.div
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
              >

                <p className="text-green-400 text-xl">

                  AI Workspace Ready

                </p>

              </motion.div>

            )}

          </AnimatePresence>

          <div className="mt-8 h-2 bg-border rounded-full overflow-hidden">

            <motion.div
              initial={{
                width: 0,
              }}
              animate={{
                width: `${
                  (Math.min(step, steps.length) / steps.length) * 100
                }%`,
              }}
              className="h-full bg-primary"
            />

          </div>

        </div>

      </motion.div>

    </div>
  );
}