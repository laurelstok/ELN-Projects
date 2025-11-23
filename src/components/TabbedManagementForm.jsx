// TabbedManagementForm.jsx — CLEAN REWRITE WITH WORKING BOX EDITING

import React, { useState, useEffect } from "react";
import { 
  FaPlus, FaBox, FaVial, FaTrash, FaTimes, FaInfoCircle 
} from "react-icons/fa";
import VialForm from "./VialForm";

export default function TabbedManagementForm({
  editingTarget,
  isEditingContents,
  onEditBoxContents,
  onSubmit,            // <-- updates box metadata
  onClearSelection,
  onAddNewBox,
  onAddNewVial,
  onUpdateVials,
  moveToUnplaced,
  showDeleteConfirm,
}) {
  const [activeTab, setActiveTab] = useState("add");

  // --- local states ---
  const [boxForm, setBoxForm] = useState({ label: "", dimensions: "9x9" });
  const [vialFormState, setVialFormState] = useState({});
  const [vialFormKey, setVialFormKey] = useState(0);

  // --- what’s selected? ---
  const isBoxSelected = editingTarget?.type === "box";
  const isSingleVial = editingTarget?.type === "vial";
  const isMultiVial = editingTarget?.type === "vial_multi";
  const isBatch = editingTarget?.type === "vial_batch";

  const isVialEditing = isSingleVial || isMultiVial || isBatch;

  // ==========================================================
  // SYNC FORM WITH EDITING TARGET
  // ==========================================================
  useEffect(() => {
    if (isBoxSelected) {
      setActiveTab("edit");
      setBoxForm({
        label: editingTarget.data.label || "",
        dimensions: editingTarget.data.dimensions || "9x9",
      });
    }

    if (isVialEditing) {
      setActiveTab("vial");
      const template =
        (isBatch && editingTarget.data.vials[0]) ||
        (isMultiVial && editingTarget.data[0]) ||
        editingTarget.data;
      setVialFormState({ ...template });
    }
  }, [editingTarget]);

  // ==========================================================
  // BOX CREATION
  // ==========================================================
  const handleCreateBox = (e) => {
    e.preventDefault();
    onAddNewBox(boxForm.label, boxForm.dimensions);
    setBoxForm({ label: "", dimensions: "9x9" });
  };

  // ==========================================================
  // BOX METADATA UPDATE
  // ==========================================================
  const handleSaveBoxChanges = () => {
    onSubmit(boxForm, true); // true = update mode
  };

  // ==========================================================
  // VIAL HANDLING
  // ==========================================================
  const handleSubmitVials = (vialData, isUpdate) => {
    if (isUpdate) {
      const { quantity, ...metadata } = vialData;
      onUpdateVials(metadata);
    } else {
      onAddNewVial(vialData);
    }

    // reset form after submit
    setVialFormKey((x) => x + 1);
  };

  // ==========================================================
  // RENDER HELPERS
  // ==========================================================
  const renderAddBoxForm = () => (
    <form
      onSubmit={handleCreateBox}
      style={{ display: "flex", flexDirection: "column", gap: 10 }}
    >
      <h4>Create New Box</h4>

      <label>Label:
        <input
          type="text"
          value={boxForm.label}
          onChange={(e) => setBoxForm({ ...boxForm, label: e.target.value })}
          required
        />
      </label>

      <label>Dimensions:
        <select
          value={boxForm.dimensions}
          onChange={(e) =>
            setBoxForm({ ...boxForm, dimensions: e.target.value })
          }
        >
          <option value="9x9">9×9</option>
          <option value="10x10">10×10</option>
        </select>
      </label>

      <button
        type="submit"
        style={{
          padding: 8,
          backgroundColor: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: 4,
        }}
      >
        <FaPlus style={{ marginRight: 6 }} /> Create Box
      </button>
    </form>
  );

  const renderEditBox = () =>
    isBoxSelected ? (
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <h4>Box Metadata</h4>

        <label><strong>Label:</strong>
          <input
            type="text"
            value={boxForm.label}
            onChange={(e) => setBoxForm({ ...boxForm, label: e.target.value })}
            style={{ width: "100%", padding: 5 }}
          />
        </label>

        <label><strong>Dimensions:</strong>
          <select
            value={boxForm.dimensions}
            onChange={(e) =>
              setBoxForm({ ...boxForm, dimensions: e.target.value })
            }
            style={{ width: "100%", padding: 5 }}
          >
            <option value="9x9">9×9</option>
            <option value="10x10">10×10</option>
          </select>
        </label>

        <button
          onClick={handleSaveBoxChanges}
          style={{
            padding: 8,
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: 4,
          }}
        >
          Save Changes
        </button>

        <hr />

        <button
          onClick={onEditBoxContents}
          style={{
            padding: 8,
            backgroundColor: "#10b981",
            color: "white",
            border: "none",
            borderRadius: 4,
          }}
        >
          <FaVial style={{ marginRight: 6 }} /> Edit Contents
        </button>

        <button
          onClick={() => moveToUnplaced(editingTarget.data)}
          style={{
            padding: 8,
            backgroundColor: "#f59e0b",
            color: "white",
            border: "none",
            borderRadius: 4,
          }}
        >
          <FaBox style={{ marginRight: 6 }} /> Move to Unplaced
        </button>

        <button
          onClick={() => showDeleteConfirm(editingTarget.data)}
          style={{
            padding: 8,
            backgroundColor: "#ef4444",
            color: "white",
            border: "none",
            borderRadius: 4,
          }}
        >
          <FaTrash style={{ marginRight: 6 }} /> Delete Box
        </button>

        <button
          onClick={onClearSelection}
          style={{
            marginTop: 8,
            background: "none",
            border: "none",
            color: "#666",
            cursor: "pointer",
          }}
        >
          <FaTimes style={{ marginRight: 4 }} /> Clear Selection
        </button>
      </div>
    ) : (
      <div style={{ textAlign: "center", color: "#666", padding: 20 }}>
        <FaInfoCircle /> Select a box to edit.
      </div>
    );

  // ==========================================================
  // MAIN UI
  // ==========================================================
  return (
    <div style={{ border: "1px solid #ccc", padding: 16, borderRadius: 8 }}>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button
          onClick={() => setActiveTab("add")}
          disabled={isEditingContents}
          style={{
            flex: 1,
            padding: 8,
            backgroundColor: activeTab === "add" ? "#2563eb" : "#e0e0e0",
            color: activeTab === "add" ? "white" : "black",
            border: "none",
            borderRadius: 4,
          }}
        >
          Add Box
        </button>

        <button
          onClick={() => setActiveTab("edit")}
          disabled={!isBoxSelected || isEditingContents}
          style={{
            flex: 1,
            padding: 8,
            backgroundColor: activeTab === "edit" ? "#2563eb" : "#e0e0e0",
            color: activeTab === "edit" ? "white" : "black",
            border: "none",
            borderRadius: 4,
          }}
        >
          Box Actions
        </button>

        <button
          onClick={() => setActiveTab("vial")}
          style={{
            flex: 1,
            padding: 8,
            backgroundColor: activeTab === "vial" ? "#2563eb" : "#e0e0e0",
            color: activeTab === "vial" ? "white" : "black",
            border: "none",
            borderRadius: 4,
          }}
        >
          Vial Management
        </button>
      </div>

      {activeTab === "add" && renderAddBoxForm()}
      {activeTab === "edit" && renderEditBox()}
      {activeTab === "vial" && (
        <VialForm
          key={vialFormKey}
          formState={vialFormState}
          setFormState={setVialFormState}
          onSubmitVial={handleSubmitVials}
          isEditing={isVialEditing}
          onCancelEdit={onClearSelection}
        />
      )}
    </div>
  );
}
