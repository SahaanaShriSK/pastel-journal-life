import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MoodPicker } from "./MoodPicker";
import { useCreateEntry, useUpdateEntry } from "@/hooks/use-entries";
import { insertEntrySchema, type Entry } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

// Make ID optional for the form
const formSchema = insertEntrySchema.extend({
  title: z.string().min(1, "Title is required"),
  content: z.string().min(1, "Content is required"),
});

type FormData = z.infer<typeof formSchema>;

interface CreateEntryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type?: "daily" | "dotted" | "manifestation" | "gratitude";
  entryToEdit?: Entry | null;
}

export function CreateEntryDialog({ open, onOpenChange, type = "daily", entryToEdit }: CreateEntryDialogProps) {
  const { toast } = useToast();
  const createEntry = useCreateEntry();
  const updateEntry = useUpdateEntry();
  
  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      type,
      entryDate: new Date().toISOString().split('T')[0],
      mood: "neutral",
    }
  });

  const mood = watch("mood");

  useEffect(() => {
    if (entryToEdit) {
      reset({
        title: entryToEdit.title,
        content: entryToEdit.content,
        type: entryToEdit.type as any,
        mood: entryToEdit.mood,
        entryDate: entryToEdit.entryDate as string,
      });
    } else {
      reset({
        type,
        entryDate: new Date().toISOString().split('T')[0],
        mood: "neutral",
        title: "",
        content: ""
      });
    }
  }, [entryToEdit, type, reset, open]);

  const onSubmit = async (data: FormData) => {
    try {
      if (entryToEdit) {
        await updateEntry.mutateAsync({ id: entryToEdit.id, ...data });
        toast({ title: "Updated!", description: "Your journal entry has been saved." });
      } else {
        await createEntry.mutateAsync(data);
        toast({ title: "Saved!", description: "New entry added to your journal." });
      }
      onOpenChange(false);
    } catch (error) {
      toast({ 
        title: "Error", 
        description: "Failed to save entry. Please try again.", 
        variant: "destructive" 
      });
    }
  };

  const isDotted = type === "dotted";
  const isPending = createEntry.isPending || updateEntry.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl bg-white/95 backdrop-blur-xl border-none shadow-2xl rounded-3xl p-0 overflow-hidden">
        <div className={cn(
          "h-2 w-full",
          type === 'daily' && "bg-blue-300",
          type === 'dotted' && "bg-amber-300",
          type === 'manifestation' && "bg-pink-300",
          type === 'gratitude' && "bg-rose-300",
        )} />
        
        <div className="p-6 sm:p-8">
          <DialogHeader className="mb-6">
            <DialogTitle className="text-3xl font-display font-bold text-center">
              {entryToEdit ? "Edit Entry" : `New ${type.charAt(0).toUpperCase() + type.slice(1)} Entry`}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-muted-foreground uppercase tracking-wide">Title</label>
              <Input
                {...register("title")}
                placeholder={
                  type === 'gratitude' ? "What are you grateful for?" :
                  type === 'manifestation' ? "What do you want to attract?" :
                  "Give your day a name..."
                }
                className="text-lg font-medium border-2 border-slate-100 rounded-xl focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all px-4 py-6"
              />
              {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-muted-foreground uppercase tracking-wide">Date</label>
                <Input
                  type="date"
                  {...register("entryDate")}
                  className="rounded-xl border-slate-100 border-2"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-muted-foreground uppercase tracking-wide">Mood</label>
                <MoodPicker 
                  value={mood} 
                  onChange={(val) => setValue("mood", val)} 
                  className="justify-start"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-muted-foreground uppercase tracking-wide">
                {type === 'dotted' ? 'Draw with words' : 'Journal Content'}
              </label>
              <Textarea
                {...register("content")}
                className={cn(
                  "min-h-[200px] text-base resize-none border-2 border-slate-100 rounded-xl focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all p-4",
                  isDotted ? "dotted-bg font-display text-xl leading-[24px]" : "lined-bg font-body leading-[32px]"
                )}
                placeholder={isDotted ? "Start typing on the dots..." : "Dear Diary..."}
              />
              {errors.content && <p className="text-red-500 text-sm">{errors.content.message}</p>}
            </div>

            <div className="flex justify-end pt-4">
              <Button
                type="submit"
                disabled={isPending}
                className={cn(
                  "rounded-full px-8 py-6 text-lg font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300",
                  type === 'daily' && "bg-blue-400 hover:bg-blue-500 text-white",
                  type === 'dotted' && "bg-amber-400 hover:bg-amber-500 text-white",
                  type === 'manifestation' && "bg-pink-400 hover:bg-pink-500 text-white",
                  type === 'gratitude' && "bg-rose-400 hover:bg-rose-500 text-white",
                )}
              >
                {isPending ? "Saving..." : "Save Entry"}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
