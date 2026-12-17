"use client";

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2, X, ListMusic } from "lucide-react";
import { useAudioStore } from "../store/audio";
import { Track } from "../data/tracks";

function SortableQueueItem({ track, isCurrent }: { track: Track; isCurrent: boolean }) {
  const { playTrack, removeFromQueue } = useAudioStore();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: track.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : undefined,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center gap-2.5 p-2 rounded-xl border transition ${
        isCurrent
          ? "bg-white/10 border-white/20"
          : "bg-zinc-900/80 border-white/5 hover:border-white/15"
      } ${isDragging ? "opacity-80 shadow-xl" : ""}`}
    >
      <button
        {...attributes}
        {...listeners}
        className="text-zinc-500 hover:text-zinc-200 cursor-grab active:cursor-grabbing p-1"
        aria-label="Drag to reorder"
      >
        <GripVertical className="w-4 h-4" />
      </button>

      <img src={track.cover} alt={track.title} className="w-10 h-10 rounded-lg object-cover" />

      <button onClick={() => playTrack(track)} className="flex-1 text-left min-w-0">
        <p
          className="text-sm font-medium truncate"
          style={isCurrent ? { color: "var(--theme-accent)" } : undefined}
        >
          {track.title}
        </p>
        <p className="text-xs text-zinc-400 truncate">{track.artist}</p>
      </button>

      {!isCurrent && (
        <button
          onClick={() => removeFromQueue(track.id)}
          className="text-zinc-500 hover:text-red-400 p-1.5"
          title="Remove from queue"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

export function QueueDrawer() {
  const { isQueueOpen, toggleQueue, queue, currentTrack, reorderQueue, clearQueue } = useAudioStore();
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  if (!isQueueOpen) return null;

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = queue.findIndex((t) => t.id === active.id);
      const newIndex = queue.findIndex((t) => t.id === over.id);
      reorderQueue(arrayMove(queue, oldIndex, newIndex));
    }
  };

  return (
    <aside className="fixed right-0 top-0 bottom-24 w-full sm:w-80 bg-zinc-950/95 backdrop-blur-xl border-l border-white/10 z-40 flex flex-col">
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2 font-semibold">
          <ListMusic className="w-5 h-5" style={{ color: "var(--theme-accent)" }} />
          <span>Up Next ({queue.length})</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={clearQueue}
            className="text-xs text-zinc-400 hover:text-white px-2 py-1 rounded bg-white/5"
          >
            Clear
          </button>
          <button onClick={toggleQueue} className="p-1 text-zinc-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={queue.map((t) => t.id)} strategy={verticalListSortingStrategy}>
            {queue.map((track) => (
              <SortableQueueItem
                key={track.id}
                track={track}
                isCurrent={track.id === currentTrack?.id}
              />
            ))}
          </SortableContext>
        </DndContext>
      </div>
    </aside>
  );
}
