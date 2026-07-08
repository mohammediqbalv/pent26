import { useEffect, useState } from "react";

const Loader = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let value = 0;

    const interval = setInterval(() => {
      value += 1;
      setProgress(value);

      if (value >= 100) {
        clearInterval(interval);

        setTimeout(() => {
          onFinish();
        }, 500);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050816]">

      <img
        src="/logo.svg"
        alt="Pent26 Logo"
        className="w-28 mb-6 animate-pulse"
      />

      <h1 className="text-4xl font-bold tracking-widest text-white">
        PENT26
      </h1>

      <p className="text-gray-400 mt-3">
        Building Future-Ready Digital Experiences
      </p>

      <div className="w-72 h-2 bg-gray-700 rounded-full mt-10 overflow-hidden">
        <div
          className="h-full bg-cyan-400 transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="mt-4 text-gray-300">{progress}%</p>

    </div>
  );
};

export default Loader;
