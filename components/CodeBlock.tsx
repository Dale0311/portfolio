"use client";

import { useEffect, useState } from "react";

function CodeWindow() {
  const [coffee, setCoffee] = useState(0);
  const [curiosity, setCuriosity] = useState(0);
  const [sleep, setSleep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCoffee((prev) => Math.min(prev + 2, 100));
      setCuriosity((prev) => Math.min(prev + 3, 100));
      setSleep((prev) => Math.min(prev + 1, 20));
    }, 30);

    return () => clearInterval(interval);
  }, []);

  const createBar = (value: number) => {
    const filled = Math.round(value / 10);

    return "█".repeat(filled) + "░".repeat(10 - filled);
  };

  return (
    <div
      aria-hidden="true"
      className="animate-[floaty_6s_ease-in-out_infinite] w-120"
    >
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#262220] shadow-[0_30px_70px_-30px_rgba(0,0,0,0.7)]">
        <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3">
          <span className="h-2.75 w-2.75 rounded-full bg-[#ff5f57]" />
          <span className="h-2.75 w-2.75 rounded-full bg-[#febc2e]" />
          <span className="h-2.75 w-2.75 rounded-full bg-[#28c840]" />

          <span className="ml-2 font-mono text-[11.5px] text-[#8a8278]">
            dale.exe
          </span>
        </div>

        <pre className="m-0 min-h-44.5 whitespace-pre-wrap px-5 py-5.5 font-mono text-[13.5px] leading-[1.85] text-[#d9eaff]">
          <span className="text-[#a9c0ff]">$</span>{" "}
          <span>developer.status</span>
          {"\n\n"}
          <span>
            {`  coffee        ${createBar(coffee)} ${coffee
              .toString()
              .padStart(3, " ")}%`}
          </span>
          {"\n"}
          <span>
            {`  curiosity     ${createBar(curiosity)} ${curiosity
              .toString()
              .padStart(3, " ")}%`}
          </span>
          {"\n"}
          <span>
            {`  sleep         ${createBar(sleep)} ${sleep
              .toString()
              .padStart(3, " ")}%`}
          </span>
          {"\n"}
          <span>{"  bugs          ∞"}</span>
          {"\n\n"}
          <span>
            status:{" "}
            {coffee === 100
              ? "building something useful..."
              : "initializing developer..."}
          </span>
          <span className="ml-1 inline-block h-4 w-2 -translate-y-0.5 animate-[blink_1s_step-end_infinite] bg-[#5B63E6]" />
        </pre>
      </div>
    </div>
  );
}

export default CodeWindow;
