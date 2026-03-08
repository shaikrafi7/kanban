"use client";

import { useState, useRef, useEffect } from "react";
import { useDroppable } from "@dnd-kit/core";
import type { Column as ColumnType, Card } from "@/types";
import { KanbanCard } from "./Card";

type KanbanColumnProps = {
  column: ColumnType;
  onAddCard: (columnId: string, title: string, details: string) => void;
  onDeleteCard: (columnId: string, cardId: string) => void;
  onRenameColumn: (columnId: string, title: string) => void;
};

export function KanbanColumn({
  column,
  onAddCard,
  onDeleteCard,
  onRenameColumn,
}: KanbanColumnProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(column.title);
  const inputRef = useRef<HTMLInputElement>(null);

  const { setNodeRef, isOver } = useDroppable({
    id: `column:${column.id}`,
  });

  useEffect(() => {
    setEditTitle(column.title);
  }, [column.title]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleSaveTitle = () => {
    const trimmed = editTitle.trim();
    if (trimmed) {
      onRenameColumn(column.id, trimmed);
    } else {
      setEditTitle(column.title);
    }
    setIsEditing(false);
  };

  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDetails, setNewDetails] = useState("");

  const handleSubmitCard = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newTitle.trim();
    if (title) {
      onAddCard(column.id, title, newDetails.trim());
      setNewTitle("");
      setNewDetails("");
      setShowAddForm(false);
    }
  };

  return (
    <div
      ref={setNodeRef}
      data-testid={`column-${column.id}`}
      className={`flex-shrink-0 w-72 flex flex-col rounded-lg border-2 transition-colors ${
        isOver ? "border-primary bg-primary/5" : "border-gray-200 bg-white"
      }`}
    >
      <div className="p-3 border-b-2 border-accent bg-dark-navy rounded-t-lg">
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleSaveTitle}
            onKeyDown={(e) => e.key === "Enter" && handleSaveTitle()}
            data-testid="column-title-input"
            className="w-full px-2 py-1 text-white font-semibold bg-dark-navy border border-accent rounded focus:outline-none focus:ring-1 focus:ring-accent"
          />
        ) : (
          <h2
            onClick={() => setIsEditing(true)}
            className="text-white font-semibold cursor-pointer hover:text-accent transition-colors"
          >
            {column.title}
          </h2>
        )}
      </div>

      <div className="flex-1 p-3 overflow-y-auto min-h-[200px] space-y-2">
        {column.cards.map((card) => (
          <KanbanCard
            key={card.id}
            card={card}
            columnId={column.id}
            onDelete={() => onDeleteCard(column.id, card.id)}
          />
        ))}

        {showAddForm ? (
          <form onSubmit={handleSubmitCard} className="space-y-2 p-2 border border-gray-200 rounded-lg bg-slate-50">
            <input
              type="text"
              placeholder="Card title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              autoFocus
            />
            <textarea
              placeholder="Details (optional)"
              value={newDetails}
              onChange={(e) => setNewDetails(e.target.value)}
              rows={2}
              className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none"
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="px-3 py-1 text-sm text-white bg-secondary rounded hover:bg-secondary/90"
              >
                Add
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAddForm(false);
                  setNewTitle("");
                  setNewDetails("");
                }}
                className="px-3 py-1 text-sm text-gray-text hover:text-dark-navy"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full py-2 text-sm text-gray-text border border-dashed border-gray-300 rounded hover:border-primary hover:text-primary transition-colors"
          >
            Add card
          </button>
        )}
      </div>
    </div>
  );
}
