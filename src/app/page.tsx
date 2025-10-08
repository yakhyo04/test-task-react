"use client";

import React, { useState } from "react";
import Input from "@/components/Input";

export default function Home() {
  const [debouncedValue, setDebouncedValue] = useState("");

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold underline mb-4">Test Task</h1>

      <label className="block mb-2">Text input:</label>
      <Input
        className="border px-2 py-1 rounded"
        placeholder="Type some text"
        onDebounce={(value: string) => setDebouncedValue(value)}
      />

      <p className="mt-4">
        Debounced value:{" "}
        {debouncedValue.trim() === "" ? (
          <strong>Input is empty</strong>
        ) : (
          <strong>{debouncedValue}</strong>
        )}
      </p>
    </div>
  );
}
