import { useState, useEffect } from 'react';

export default function FermaZmeuraApp() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem("count");
    if (saved) setCount(parseInt(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("count", count.toString());
  }, [count]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-blue-700">Ferma Zmeura</h1>
      <p className="mt-4">Exemplu placeholder aplicație</p>
      <button onClick={() => setCount(count + 1)} className="px-4 py-2 bg-blue-600 text-white rounded mt-4">
        Increment {count}
      </button>
    </div>
  );
}
