import { format } from "date-fns";
import { Trash2, Edit2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Entry } from "@shared/schema";

interface EntryCardProps {
  entry: Entry;
  onEdit?: (entry: Entry) => void;
  onDelete?: (id: number) => void;
}

const moodEmojis: Record<string, string> = {
  terrible: "😖",
  sad: "😔",
  neutral: "😐",
  good: "🙂",
  amazing: "🤗",
};

export function EntryCard({ entry, onEdit, onDelete }: EntryCardProps) {
  const isDotted = entry.type === "dotted";

  return (
    <div className={cn(
      "group relative flex flex-col bg-white rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg border border-border/50",
      "paper-shadow"
    )}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className={cn(
            "inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2",
            entry.type === 'daily' && "bg-blue-100 text-blue-600",
            entry.type === 'dotted' && "bg-amber-100 text-amber-600",
            entry.type === 'manifestation' && "bg-pink-100 text-pink-600",
            entry.type === 'gratitude' && "bg-rose-100 text-rose-600",
          )}>
            {entry.type}
          </span>
          <h3 className="text-xl font-display font-bold text-foreground line-clamp-1">{entry.title}</h3>
        </div>
        
        {entry.mood && (
          <span className="text-3xl" title={`Mood: ${entry.mood}`}>
            {moodEmojis[entry.mood] || "😐"}
          </span>
        )}
      </div>

      <div className={cn(
        "flex-grow mb-4 overflow-hidden relative",
        isDotted ? "bg-slate-50 rounded-xl p-3 border border-slate-100" : ""
      )}>
        {isDotted ? (
          <div className="w-full h-24 dotted-bg opacity-80" />
        ) : (
          <p className="text-muted-foreground line-clamp-3 text-sm leading-relaxed">
            {entry.content}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border/50">
        <span className="text-xs font-medium text-muted-foreground">
          {format(new Date(entry.entryDate), "MMM d, yyyy")}
        </span>

        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {onEdit && (
            <button 
              onClick={() => onEdit(entry)}
              className="p-2 rounded-full hover:bg-primary/10 text-primary transition-colors"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          )}
          {onDelete && (
            <button 
              onClick={() => onDelete(entry.id)}
              className="p-2 rounded-full hover:bg-red-50 text-red-400 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
