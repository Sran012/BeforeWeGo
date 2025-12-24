import { Heart } from "lucide-react";
import { useState } from "react";

interface ProfileCardProps {
  name: string;
  username: string;
  promise?: string;
  batch?: string;
  branch?: string;
  likes: number;
  avatarUrl?: string;
}

const ProfileCard = ({ 
  name, 
  username, 
  promise, 
  batch, 
  branch, 
  likes: initialLikes,
  avatarUrl 
}: ProfileCardProps) => {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    if (liked) {
      setLikes(prev => prev - 1);
    } else {
      setLikes(prev => prev + 1);
    }
    setLiked(!liked);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl gradient-profile p-[1px]">
      <div className="relative bg-card/95 backdrop-blur-sm rounded-2xl p-8">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 gradient-profile opacity-[0.03] rounded-2xl" />
        
        <div className="relative z-10">
          {/* Avatar */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-secondary shadow-soft overflow-hidden">
              {avatarUrl ? (
                <img 
                  src={avatarUrl} 
                  alt={name} 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-2xl font-serif text-muted-foreground">
                  {name.charAt(0)}
                </div>
              )}
            </div>
          </div>

          {/* Name & Username */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-serif text-foreground mb-1">{name}</h1>
            <p className="text-sm text-muted-foreground">@{username}</p>
          </div>

          {/* Batch & Branch */}
          {(batch || branch) && (
            <div className="flex items-center justify-center gap-3 mb-6 text-sm text-muted-foreground">
              {batch && <span>{batch}</span>}
              {batch && branch && <span className="text-border">•</span>}
              {branch && <span>{branch}</span>}
            </div>
          )}

          {/* Promise */}
          {promise && (
            <div className="mb-6">
              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2 text-center">
                Promise to my future self
              </p>
              <blockquote className="text-center font-serif italic text-foreground leading-relaxed">
                "{promise}"
              </blockquote>
            </div>
          )}

          {/* Like Button */}
          <div className="flex justify-center">
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                liked 
                  ? "bg-secondary text-foreground" 
                  : "bg-transparent text-muted-foreground hover:bg-secondary/50"
              }`}
            >
              <Heart 
                className={`w-4 h-4 transition-all ${liked ? "fill-current" : ""}`} 
              />
              <span className="text-sm">{likes}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
