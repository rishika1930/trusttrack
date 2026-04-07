import confetti from "canvas-confetti";
import React, { useState, useEffect, useRef } from "react";
import "./track.css";

function Track() {
  const [form, setForm] = useState({
    name: "",
    category: "",
    color: "",
    brand: ""
  });

  const [matched, setMatched] = useState(false);
  const [alreadyShown, setAlreadyShown] = useState(false);
  const [progress, setProgress] = useState(0);
  const [matchData, setMatchData] = useState(null);

  // 🔥 interval ref (IMPORTANT FIX)
  const intervalRef = useRef(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    // 🔥 STOP completely if already shown once
    if (alreadyShown) return;

    intervalRef.current = setInterval(() => {

      const lostItems = JSON.parse(localStorage.getItem("lostItems")) || [];
      const foundItems = JSON.parse(localStorage.getItem("foundItems")) || [];

      let isMatched = false;

      for (let lost of lostItems) {
        for (let found of foundItems) {
          let matchCount = 0;

          if (lost.name?.toLowerCase() === found.name?.toLowerCase()) matchCount++;
          if (lost.category?.toLowerCase() === found.category?.toLowerCase()) matchCount++;
          if (lost.color?.toLowerCase() === found.color?.toLowerCase()) matchCount++;
          if (lost.brand?.toLowerCase() === found.brand?.toLowerCase()) matchCount++;

          if (matchCount >= 3) {
            isMatched = true;
            setMatchData({ lost, found });
            break;
          }
        }
        if (isMatched) break;
      }

      if (isMatched && !matched && !alreadyShown) {
        clearInterval(intervalRef.current); // ✅ stop forever

        setMatched(true);
        setAlreadyShown(true);

        let value = 0;

        const progressInterval = setInterval(() => {
          value += 2;
          setProgress(value);

          if (value >= 100) {
            clearInterval(progressInterval);

            // 🎉 LEFT
            confetti({
              particleCount: 100,
              angle: 60,
              spread: 70,
              origin: { x: 0, y: 1 },
              zIndex: 9999
            });

            // 🎉 RIGHT
            confetti({
              particleCount: 100,
              angle: 120,
              spread: 70,
              origin: { x: 1, y: 1 },
              zIndex: 9999
            });

            // 💥 CENTER
            confetti({
              particleCount: 200,
              spread: 180,
              origin: { y: 0.6 },
              zIndex: 9999
            });
          }
        }, 60);
      }

    }, 3000);

    return () => clearInterval(intervalRef.current);

  }, [alreadyShown, matched]);

  return (
    <div className="track-container">
      <h2>Auto Tracking Running 🔍</h2>
      <p>System is checking for matches every 3 seconds...</p>

      <input name="name" placeholder="Item Name" onChange={handleChange} />
      <input name="category" placeholder="Category" onChange={handleChange} />
      <input name="color" placeholder="Color" onChange={handleChange} />
      <input name="brand" placeholder="Brand/Model" onChange={handleChange} />

      {matchData && (
        <div className="popup">
          <div className="popup-content">

            {/* 🔥 Progress Circle */}
            <div
              className="circle"
              style={{ "--value": progress }}
            >
              <span>{progress}%</span>
            </div>

            {progress === 100 && (
              <>
                <h2 className="match-text">🎉 Match Found!</h2>
                <p>We’ve found a potential match</p>
              </>
            )}

            <button onClick={() => {
              setMatchData(null);
              setProgress(0);
            }}>
              Close
            </button>

          </div>
        </div>
      )}
    </div>
  );
}

export default Track;