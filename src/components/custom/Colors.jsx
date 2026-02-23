// src/hooks/useColorLoop.js
import { useRef } from "react";

const useColorLoop = () => {
  const colorMap = useRef(new Map());
  const colors = [
    'bg-blue-100 text-blue-800',
    'bg-yellow-100 text-yellow-800',
    'bg-purple-100 text-purple-800',
    'bg-green-100 text-green-800',
    'bg-pink-100 text-pink-800',
    'bg-indigo-100 text-indigo-800',
    'bg-red-100 text-red-800'
  ];

  return (method) => {
    if (!colorMap.current.has(method)) {
      const nextColor = colors[colorMap.current.size % colors.length];
      colorMap.current.set(method, nextColor);
    }
    return colorMap.current.get(method);
  };
};

export default useColorLoop;