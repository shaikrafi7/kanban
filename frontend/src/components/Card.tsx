"use client";

import { useDraggable } from "@dnd-kit/core";
import type { Card as CardType } from "@/types";

type KanbanCardProps = {
  card: CardType;
  columnId?: string;
  onDelete?: () => void;
  isDragging?: boolean;
};

export function KanbanCard({
  card,
  columnId,
  onDelete,
  isDragging = false,
}: KanbanCardProps) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: columnId ? `card:${columnId}:${card.id}` : `card:overlay:${card.id}`,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...(columnId ? { ...attributes, ...listeners } : {})}
      className={`p-3 rounded-lg border-l-4 border-primary bg-white shadow-sm hover:shadow-md transition-shadow ${
        isDragging ? "shadow-lg cursor-grabbing" : "cursor-grab"
      } ${!columnId ? "cursor-default" : ""}`}
    >
      <div className="flex justify-between items-start gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-dark-navy truncate">{card.title}</h3>
          {card.details && (
            <p className="text-sm text-gray-text mt-1 line-clamp-2">{card.details}</p>
          )}
        </div>
        {onDelete && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="flex-shrink-0 w-6 h-6 flex items-center justify-center text-gray-text hover:text-red-600 hover:bg-red-50 rounded transition-colors"
            aria-label="Delete card"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h18" />
              <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
              <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
              <line x1="10" y1="11" x2="10" y2="17" />
              <line x1="14" y1="11" x2="14" y2="17" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
