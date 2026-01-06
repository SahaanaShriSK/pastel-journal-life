import { cn } from "@/lib/utils";

const moods = [
  { emoji: "😖", value: "terrible", label: "Terrible" },
  { emoji: "😔", value: "sad", label: "Sad" },
  { emoji: "😐", value: "neutral", label: "Neutral" },
  { emoji: "🙂", value: "good", label: "Good" },
  { emoji: "🤗", value: "amazing", label: "Amazing" },
];

interface MoodPickerProps {
  value?: string | null;
  onChange: (value: string) => void;
  className?: string;
}

export function MoodPicker({ value, onChange, className }: MoodPickerProps) {
  return (
    <div className={cn("flex flex-wrap gap-2 sm:gap-4 justify-center sm:justify-start", className)}>
      {moods.map((mood) => {
        const isSelected = value === mood.value;
        return (
          <button
            key={mood.value}
            type="button"
            onClick={() => onChange(mood.value)}
            className={cn(
              "group relative flex flex-col items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full transition-all duration-300",
              isSelected 
                ? "bg-white shadow-md scale-110 ring-2 ring-primary ring-offset-2" 
                : "bg-white/50 hover:bg-white hover:shadow-sm hover:scale-110"
            )}
            title={mood.label}
          >
            <span className="text-2xl sm:text-3xl transition-transform duration-300 group-hover:scale-125 group-active:scale-95">
              {mood.emoji}
            </span>
          </button>
        );
      })}
    </div>
  );
}
