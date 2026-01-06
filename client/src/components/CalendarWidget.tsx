import { useState } from "react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { useEntries } from "@/hooks/use-entries";
import { cn } from "@/lib/utils";

export function CalendarWidget() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const { data: entries } = useEntries();

  // Find dates that have entries
  const entryDates = entries?.map(e => new Date(e.entryDate)) || [];

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-border/50">
      <h3 className="text-xl font-display font-bold mb-4 text-center">Calendar</h3>
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-md border-0 w-full flex justify-center"
        classNames={{
          day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground rounded-full",
          day_today: "bg-accent text-accent-foreground rounded-full",
        }}
        modifiers={{
          hasEntry: entryDates,
        }}
        modifiersStyles={{
          hasEntry: {
            fontWeight: 'bold',
            textDecoration: 'underline',
            textDecorationColor: 'var(--primary)',
          }
        }}
      />
      {date && (
        <div className="mt-4 pt-4 border-t border-dashed border-border text-center">
          <p className="text-sm font-medium text-muted-foreground">
            {format(date, "EEEE, MMMM do")}
          </p>
          <div className="mt-2 text-xs text-primary font-bold">
            {entries?.filter(e => e.entryDate === format(date, "yyyy-MM-dd")).length || 0} entries
          </div>
        </div>
      )}
    </div>
  );
}
