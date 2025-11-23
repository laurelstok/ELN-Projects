import React from "react";
import DraggableBox from "./DraggableBox";

export default function UnplacedList({ unplacedBoxes, onSelectBox }) {
  if (!unplacedBoxes.length) {
    return (
      <div
        style={{
          padding: 16,
          border: "1px solid #ccc",
          borderRadius: 8,
          minHeight: 100,
          color: "#666",
          fontStyle: "italic",
        }}
      >
        No unplaced boxes
      </div>
    );
  }

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: 8,
        padding: 12,
        maxHeight: 300,
        overflowY: "auto",
        backgroundColor: "#fafafa",
        color: "#000"
      }}
    >
      <h3 style={{ marginTop: 0, marginBottom: 12 }}>Unplaced Items</h3>

      {unplacedBoxes.map((box) => {
        const [rows, cols] = box.dimensions.split("x").map(Number);
        const totalSlots = rows * cols;

        const usedSlots = box.vials?.length || 0;
        const emptySlots = totalSlots - usedSlots;

        return (
          <div
            key={box.id}
            onClick={() => onSelectBox({ tower: null, slot: null, box })}
            style={{
              marginBottom: 12,
              padding: 8,
              background: "#fff",
              border: "1px solid #ddd",
              borderRadius: 6,
              cursor: "pointer",
            }}
          >
            {/* Header row */}
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <strong>{box.label}</strong>
                <div style={{ fontSize: "0.85em", color: "#555" }}>
                  {box.dimensions} • {emptySlots} / {totalSlots} empty
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectBox({ tower: null, slot: null, box });
                }}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 16
                }}
                title="Edit box"
              >
                🖉
              </button>
            </div>

            {/* Drag-and-drop body */}
            <DraggableBox
              box={box}
              towerId={null}
              slotIndex={null}
              minimal // NEW: signal not to render its own header
            />
          </div>
        );
      })}
    </div>
  );
}
