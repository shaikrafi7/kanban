"use client";

import { useState, useCallback } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { dummyBoard } from "@/data/dummyData";
import type { Board as BoardType, Card, Column } from "@/types";
import { KanbanColumn } from "./Column";
import { KanbanCard } from "./Card";

function createId(): string {
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function Board() {
  const [board, setBoard] = useState<BoardType>(dummyBoard);
  const [activeCard, setActiveCard] = useState<Card | null>(null);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  const handleDragStart = useCallback((event: DragStartEvent) => {
    const { active } = event;
    const [type, columnId, cardId] = (active.id as string).split(":");
    if (type === "card" && columnId && cardId) {
      const column = board.columns.find((c) => c.id === columnId);
      const card = column?.cards.find((c) => c.id === cardId);
      if (card) {
        setActiveCard(card);
        setActiveColumnId(columnId);
      }
    }
  }, [board]);

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;
    setActiveCard(null);
    setActiveColumnId(null);

    if (!over) return;

    const [type, fromColId, cardId] = (active.id as string).split(":");
    const overId = over.id as string;

    if (type !== "card" || !fromColId || !cardId) return;

    let toColId: string;
    if (overId.startsWith("column:")) {
      toColId = overId.replace("column:", "");
    } else if (overId.includes(":")) {
      const [, colId] = overId.split(":");
      toColId = colId;
    } else {
      return;
    }

    if (fromColId === toColId) return;

    setBoard((prev) => {
      const fromCol = prev.columns.find((c) => c.id === fromColId);
      const toCol = prev.columns.find((c) => c.id === toColId);
      if (!fromCol || !toCol) return prev;

      const card = fromCol.cards.find((c) => c.id === cardId);
      if (!card) return prev;

      return {
        columns: prev.columns.map((col) => {
          if (col.id === fromColId) {
            return { ...col, cards: col.cards.filter((c) => c.id !== cardId) };
          }
          if (col.id === toColId) {
            return { ...col, cards: [...col.cards, card] };
          }
          return col;
        }),
      };
    });
  }, []);

  const handleAddCard = useCallback((columnId: string, title: string, details: string) => {
    const card: Card = { id: createId(), title, details };
    setBoard((prev) => ({
      columns: prev.columns.map((col) =>
        col.id === columnId ? { ...col, cards: [...col.cards, card] } : col
      ),
    }));
  }, []);

  const handleDeleteCard = useCallback((columnId: string, cardId: string) => {
    setBoard((prev) => ({
      columns: prev.columns.map((col) =>
        col.id === columnId ? { ...col, cards: col.cards.filter((c) => c.id !== cardId) } : col
      ),
    }));
  }, []);

  const handleRenameColumn = useCallback((columnId: string, title: string) => {
    setBoard((prev) => ({
      columns: prev.columns.map((col) =>
        col.id === columnId ? { ...col, title } : col
      ),
    }));
  }, []);

  return (
    <div className="w-full">
      <h1 className="text-3xl font-bold text-dark-navy mb-6 border-b-2 border-accent pb-2">
        Kanban Board
      </h1>
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex gap-4 overflow-x-auto pb-4 min-h-[500px]">
          {board.columns.map((column) => (
            <KanbanColumn
              key={column.id}
              column={column}
              onAddCard={handleAddCard}
              onDeleteCard={handleDeleteCard}
              onRenameColumn={handleRenameColumn}
            />
          ))}
        </div>

        <DragOverlay>
          {activeCard ? (
            <div className="opacity-90 rotate-2">
              <KanbanCard card={activeCard} isDragging />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
