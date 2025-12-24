import { useRef, useEffect, useState } from "react";

interface WriteTextareaProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  maxLength?: number;
}

const WriteTextarea = ({ 
  value, 
  onChange, 
  placeholder = "Write something...",
  maxLength = 500 
}: WriteTextareaProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${Math.max(120, textarea.scrollHeight)}px`;
    }
  }, [value]);

  return (
    <div 
      className={`relative rounded-xl transition-all duration-200 ${
        isFocused 
          ? "bg-card shadow-card border border-border" 
          : "bg-secondary/50 border border-transparent"
      }`}
    >
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        maxLength={maxLength}
        className="w-full min-h-[120px] p-6 bg-transparent text-foreground placeholder:text-muted-foreground resize-none focus:outline-none leading-relaxed"
      />
      <div className="px-6 pb-4 flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          {value.length}/{maxLength}
        </span>
        {isFocused && (
          <span className="text-xs text-muted-foreground animate-fade-in">
            Press Shift + Enter for new line
          </span>
        )}
      </div>
    </div>
  );
};

export default WriteTextarea;
