import { Link } from "react-router-dom";

interface UserCardProps {
  name: string;
  username: string;
  batch?: string;
  avatarUrl?: string;
}

const UserCard = ({ name, username, batch, avatarUrl }: UserCardProps) => {
  return (
    <Link 
      to={`/users/${username}`}
      className="group p-4 rounded-xl bg-card shadow-soft border border-border/50 hover:border-border transition-all hover:shadow-card"
    >
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-secondary shadow-soft overflow-hidden flex-shrink-0">
          {avatarUrl ? (
            <img 
              src={avatarUrl} 
              alt={name} 
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-lg font-serif text-muted-foreground group-hover:text-foreground transition-colors">
              {name.charAt(0)}
            </div>
          )}
        </div>
        <div className="min-w-0">
          <p className="font-medium text-foreground truncate group-hover:text-foreground/80 transition-colors">
            {name}
          </p>
          <p className="text-sm text-muted-foreground truncate">
            {batch ? batch : `@${username}`}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default UserCard;
