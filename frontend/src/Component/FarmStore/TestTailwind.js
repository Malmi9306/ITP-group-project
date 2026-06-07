import React from 'react';

function TestTailwind() {
  return (
    <div className="min-h-screen bg-red-500 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-blue-600">Tailwind Test</h1>
        <p className="text-gray-600 mt-4">If you see red background and blue text, Tailwind is working!</p>
        <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded mt-4">
          Test Button
        </button>
      </div>
    </div>
  );
}

export default TestTailwind;
