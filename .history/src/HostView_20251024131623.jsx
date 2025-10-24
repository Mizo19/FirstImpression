import React, { useEffect, useState } from "react";
import QRCode from "react-qr-code"; // <-- new library
import { ref, onValue } from "firebase/database";
import { db } from "./firebaseConfig";

export default function HostView() {
  const [impressions, setImpressions] = useState([]);

  useEffect(() => {
    const impressionsRef = ref(db, "impressions");
    onValue(impressionsRef, (snapshot) => {
      const data = snapshot.val() || {};
      setImpressions(Object.values(data));
    });
  }, []);

  const joinUrl = window.location.origin + "https://first-impressions-iejjyzzmv-react-apps-projects-bcedf59a.vercel.app/join";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#f8fafc] text-center p-6">
      <h1 className="text-4xl font-bold mb-6">✨ First Impression ✨</h1>
      <p className="text-lg mb-2">Scan to join and write your impression 👇</p>
      <div style={{ background: "white", padding: "16px", borderRadius: "12px" }}>
        <QRCode value={joinUrl} size={180} />
      </div>
      <p className="mt-3 text-sm text-gray-600">{joinUrl}</p>

      <div className="mt-8 w-full max-w-md bg-white p-4 rounded-2xl shadow-lg">
        <h2 className="text-2xl mb-4 font-semibold">Live Impressions 🗣️</h2>
        {impressions.length === 0 ? (
          <p>No impressions yet...</p>
        ) : (
          <ul className="text-left">
            {impressions.map((item, i) => (
              <li key={i} className="mb-3 border-b pb-2">
                <strong>{item.name}</strong>: {item.text}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
