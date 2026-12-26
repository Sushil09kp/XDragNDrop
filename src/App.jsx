import { useState } from "react";
import "./App.css";

function App() {
  const [digits, setDigits] = useState([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);

  const handleDragStart = (e, index) => {
    // Firefox mein drag tabhi shuru hota hai jab data set ho
    e.dataTransfer?.setData("text/plain", String(index));
    setDraggedIndex(index);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault(); // iske bina drop nahi hota
    setDragOverIndex(index);
  };

  const resetDrag = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDrop = (e, index) => {
    e.preventDefault();
    if (draggedIndex === null) return;

    // Swap nahi: item ko nikaal kar target position par daalo
    setDigits((prev) => {
      const next = [...prev];
      const [moved] = next.splice(draggedIndex, 1);
      next.splice(index, 0, moved);
      return next;
    });
    resetDrag();
  };

  const getClassName = (index) => {
    let name = "box";
    if (index === draggedIndex) name += " dragging";
    else if (index === dragOverIndex) name += " over";
    return name;
  };

  return (
    <main className="card">
      <h1>Drag &amp; Drop Digits</h1>
      <p className="subtitle">Drag the boxes to reorder the digits 0-9.</p>

      <div className="grid">
        {digits.map((digit, index) => (
          <div
            key={digit}
            className={getClassName(index)}
            draggable={true}
            onDragStart={(e) => handleDragStart(e, index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDrop={(e) => handleDrop(e, index)}
            onDragEnd={resetDrag}
          >
            {digit}
          </div>
        ))}
      </div>

      <p className="tip">
        Tip: Try reordering to make <code>0123456789</code> or reverse it!
      </p>
    </main>
  );
}

export default App;