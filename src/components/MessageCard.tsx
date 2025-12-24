import { Link } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface MessageCardProps {
  id: string;
  content: string;
  authorName: string;
  authorUsername: string;
  authorAvatar?: string;
  createdAt: string;
}

const MessageCard = ({ content, authorName, authorUsername, authorAvatar, createdAt }: MessageCardProps) => {
  const initials = authorName && typeof authorName === 'string'
    ? authorName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "??";

  return (
    <article className="p-5 rounded-xl bg-card shadow-soft border border-border/50 h-full flex flex-col">
      <p className="text-foreground leading-relaxed text-balance whitespace-pre-wrap flex-1 text-sm">
        {content || 'No content'}
      </p>
      <footer className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between">
        <Link 
          to={`/users/${authorUsername}`}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <Avatar className="w-6 h-6">
            <AvatarImage src={authorAvatar} alt={authorName} />
            <AvatarFallback className="text-xs bg-secondary">{initials}</AvatarFallback>
          </Avatar>
          <span className="text-sm">{authorName}</span>
        </Link>
        <time className="text-xs text-muted-foreground">
          {createdAt}
        </time>
      </footer>
    </article>
  );
};

export default MessageCard;
