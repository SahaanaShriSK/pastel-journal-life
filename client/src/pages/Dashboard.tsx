import { useState } from "react";
import { useEntries, useDeleteEntry } from "@/hooks/use-entries";
import { EntryCard } from "@/components/EntryCard";
import { CreateEntryDialog } from "@/components/CreateEntryDialog";
import { CalendarWidget } from "@/components/CalendarWidget";
import { Plus, Loader2 } from "lucide-react";
import type { Entry } from "@shared/schema";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const { data: entries, isLoading } = useEntries();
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

  // Get recent entries (last 4)
  const recentEntries = entries?.slice(0, 4) || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-2">
            Welcome Back! ✨
          </h1>
          <p className="text-muted-foreground font-medium">Here's a glance at your journaling journey.</p>
        </div>
        <Button 
          onClick={() => setIsCreateOpen(true)}
          className="rounded-full px-6 h-12 bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
        >
          <Plus className="w-5 h-5 mr-2" />
          New Entry
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content - Recent Entries */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-display font-bold">Recent Notes</h2>
            <span className="text-sm text-primary font-bold bg-primary/10 px-3 py-1 rounded-full">
              {entries?.length || 0} Total
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recentEntries.length > 0 ? (
              recentEntries.map((entry) => (
                <EntryCard
                  key={entry.id}
                  entry={entry}
                  onEdit={handleEdit}
                  onDelete={(id) => deleteEntry.mutate(id)}
                />
              ))
            ) : (
              <div className="col-span-full bg-white/50 border-2 border-dashed border-border rounded-3xl p-12 text-center">
                <p className="text-lg text-muted-foreground font-medium mb-4">No entries yet.</p>
                <Button 
                  variant="outline" 
                  onClick={() => setIsCreateOpen(true)}
                  className="rounded-full"
                >
                  Create your first entry
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar - Calendar & Stats */}
        <div className="space-y-6">
          <CalendarWidget />
          
          <div className="bg-gradient-to-br from-pink-100 to-rose-100 p-6 rounded-3xl shadow-sm">
            <h3 className="text-xl font-display font-bold mb-2 text-rose-800">Mindfulness Tip</h3>
            <p className="text-rose-700 leading-relaxed text-sm">
              "Take a moment to notice five things you can see, four things you can touch, three things you can hear, two things you can smell, and one thing you can taste."
            </p>
          </div>
        </div>
      </div>

      <CreateEntryDialog 
        open={isCreateOpen} 
        onOpenChange={handleCreateOpen} 
        entryToEdit={editingEntry}
      />
    </div>
  );
}
