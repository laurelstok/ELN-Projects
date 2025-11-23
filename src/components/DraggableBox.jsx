import { useDrag } from "react-dnd";

export const ITEM_TYPE = "box";

export default function DraggableBox({ box, towerId, slotIndex, minimal = false }) {
  const [{ isDragging }, drag] = useDrag(
    () => ({
      type: ITEM_TYPE,
      item: {
        box,
        towerId,
        slotIndex,
      },
      collect: (monitor) => ({
        isDragging: monitor.isDragging(),
      }),
    }),
    [box, towerId, slotIndex]
  );

  // Calculate empty slots for display
  const [cols, rows] = (box.dimensions || "9x9").split("x").map(Number);
  const totalSlots = cols * rows;
  const usedSlots = box.vials ? box.vials.length : 0;
  const emptySlots = totalSlots - usedSlots;

  return (
    <div
      ref={drag}
      style={{
        opacity: isDragging ? 0.5 : 1,
        cursor: "grab",
        padding: 8,
        border: "1px solid #999",
        borderRadius: 6,
        backgroundColor: "#f4f4f4",
        color: "#000",
        userSelect: "none",
        display: "flex",
        flexDirection: "column",
        gap: 4,
      }}
    >
      {/* Main label line */}
      <div style={{ fontWeight: "bold" }}>{box.label}</div>

      {/* Extra details only when not in minimal mode */}
      {!minimal && (
        <div style={{ fontSize: "0.85em", color: "#333" }}>
          Dimensions: {box.dimensions}  
          <br />
          Empty Slots: {emptySlots} / {totalSlots}
        </div>
      )}
    </div>
  );
}
