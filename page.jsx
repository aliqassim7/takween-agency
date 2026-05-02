"use client";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="relative h-screen flex items-center justify-center text-center bg-[#0b0f2a] text-white">
      <motion.div initial={{opacity:0,y:50}} animate={{opacity:1,y:0}}>
        <h1 className="text-5xl font-bold mb-4">تكوين ايجنسي</h1>
        <p>من الفكرة للتكوين</p>
      </motion.div>
    </main>
  );
}
