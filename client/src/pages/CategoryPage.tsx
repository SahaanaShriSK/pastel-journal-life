import { useState } from "react";
import { useEntries, useDeleteEntry } from "@/hooks/use-entries";
import { EntryCard } from "@/components/EntryCard";
import { CreateEntryDialog } from "@/components/CreateEntryDialog";
import { Plus, Loader2 } from "lucide-react";
import type { Entry } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CategoryPageProps {
  type: "daily" | "dotted" | "manifestation" | "gratitude";
  title: string;
  description: string;
  gradient: string;
}

export function CategoryPage({ type, title, description, gradient }: CategoryPageProps) {
  const { data: entries, isLoading } = useEntries({ type });
  const deleteEntry = useDeleteEntry();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<Entry | null>(null);

  const handleEdit = (entry: Entry) => {
    setEditingEntry(entry);
    setIsCreateOpen(true);
  };

  const handleCreateOpen = (open: boolean) => {
    setIsCreateOpen(open);
    if (!open) setEditingEntry(null);
  };

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Header */}
      <div className={cn(
        "rounded-3xl p-8 md:p-12 mb-10 text-white shadow-xl relative overflow-hidden",
        gradient
      )}>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />
        
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-4">{title}</h1>
          <p className="text-lg opacity-90 mb-8 font-medium max-w-lg">{description}</p>
          
          <Button 
            onClick={() => setIsCreateOpen(true)}
            className="rounded-full px-8 py-6 bg-white text-foreground hover:bg-white/90 font-bold shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add New Entry
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {entries && entries.length > 0 ? (
          entries.map((entry) => (
            <EntryCard
              key={entry.id}
              entry={entry}
              onEdit={handleEdit}
              onDelete={(id) => deleteEntry.mutate(id)}
            />
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <div className="w-24 h-24 bg-white rounded-full mx-auto mb-6 flex items-center justify-center shadow-inner">
              <Plus className="w-8 h-8 text-gray-300" />
            </div>
            <h3 className="text-xl font-display font-bold text-gray-400 mb-2">It's quiet here...</h3>
            <p className="text-muted-foreground">Start your {title} journey by adding your first entry.</p>
          </div>
        )}
      </div>

      <CreateEntryDialog 
        open={isCreateOpen} 
        onOpenChange={handleCreateOpen} 
        type={type}
        entryToEdit={editingEntry}
      />
    </div>
  );
}
