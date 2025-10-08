import React, { useEffect, useState } from "react";

export default function Input({ onDebounce, ...props }) {
  const [value, setValue] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      if (onDebounce) {
        onDebounce(value);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [value, onDebounce]);

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  return <input {...props} value={value} onChange={handleChange} />;
}
