import React, { useState } from "react";
import { ref, push } from "firebase/database";
import { db } from "./firebaseConfig";

export default function JoinView() {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);

  const sendImpression = async () => {
    if (!name || !text) return alert("Please fill all fields!");
    await push(ref(db, "impressions"), { name, text });
    setSent(true);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#f0f9ff] text-center p-6">
      <h1 className="text-3xl font-bold mb-4">First Impression 😄</h1>
      {sent ? (
        <p className="text-green-600 text-lg">✅ Thanks! Your impression was sent.</p>
      ) : (
        <div className="flex flex-col gap-3 w-full max-w-sm">
          <input
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-2 border rounded-lg"
          />
          <textarea
            placeholder="Your first impression..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="p-2 border rounded-lg"
          />
          <button
            onClick={sendImpression}
            className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
          >
            Send ✉️
          </button>
        </div>
      )}
    </div>
  );
}
