import { useParams, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import ProfileCard from "@/components/ProfileCard";
import MessageCard from "@/components/MessageCard";
import { ArrowLeft } from "lucide-react";

// Sample data - will be replaced with real data from database
const sampleProfiles: Record<string, {
  name: string;
  username: string;
  promise?: string;
  batch?: string;
  branch?: string;
  likes: number;
  avatarUrl?: string;
}> = {
  priya: {
    name: "Priya Sharma",
    username: "priya",
    promise: "To never stop being curious, even when life gets comfortable.",
    batch: "Class of 2024",
    branch: "Computer Science",
    likes: 12,
  },
  arjun: {
    name: "Arjun Patel",
    username: "arjun",
    promise: "To call home more often and mean it when I say I'm fine.",
    batch: "Class of 2024",
    branch: "Mechanical Engineering",
    likes: 8,
  },
  maya: {
    name: "Maya Chen",
    username: "maya",
    promise: "To embrace uncertainty as an old friend.",
    batch: "Class of 2024",
    branch: "Psychology",
    likes: 15,
  },
  rahul: {
    name: "Rahul Verma",
    username: "rahul",
    promise: "To find joy in small things—a good cup of chai, an old song, a quiet morning.",
    batch: "Class of 2023",
    branch: "Economics",
    likes: 6,
  },
  ananya: {
    name: "Ananya Singh",
    username: "ananya",
    promise: "To write more letters and send them.",
    batch: "Class of 2024",
    branch: "Literature",
    likes: 21,
  },
};

const sampleUserMessages: Record<string, Array<{
  id: string;
  content: string;
  authorName: string;
  authorUsername: string;
  createdAt: string;
}>> = {
  priya: [
    {
      id: "p1",
      content: "Looking back, the late nights in the library weren't about the exams. They were about the conversations between study breaks, the shared snacks, the quiet understanding that we were all in this together.",
      authorName: "Priya Sharma",
      authorUsername: "priya",
      createdAt: "Dec 23, 2024"
    }
  ],
  arjun: [
    {
      id: "a1",
      content: "Four years felt like forever when they started. Now they feel like a single breath. To everyone I crossed paths with—thank you for being part of my story.",
      authorName: "Arjun Patel",
      authorUsername: "arjun",
      createdAt: "Dec 22, 2024"
    }
  ],
  maya: [
    {
      id: "m1",
      content: "I came here unsure of who I was. I'm leaving still unsure, but now I'm okay with that. College taught me that not knowing is the beginning, not the end.",
      authorName: "Maya Chen",
      authorUsername: "maya",
      createdAt: "Dec 21, 2024"
    }
  ],
};

const Profile = () => {
  const { username } = useParams<{ username: string }>();
  const profile = username ? sampleProfiles[username] : null;
  const messages = username ? sampleUserMessages[username] || [] : [];

  if (!profile) {
    return (
      <Layout>
        <div className="text-center py-20 animate-fade-in">
          <h1 className="text-2xl font-serif mb-4 text-foreground">
            Profile not found
          </h1>
          <p className="text-muted-foreground mb-6">
            This person hasn't joined yet.
          </p>
          <Link 
            to="/users" 
            className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to everyone
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-lg mx-auto">
        {/* Back link */}
        <Link 
          to="/users" 
          className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to everyone
        </Link>

        {/* Profile Card */}
        <div className="mb-10 animate-fade-in">
          <ProfileCard {...profile} />
        </div>

        {/* User's Messages */}
        {messages.length > 0 && (
          <section className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h2 className="text-lg font-serif text-muted-foreground mb-4">
              Words left behind
            </h2>
            <div className="space-y-4">
              {messages.map((message) => (
                <MessageCard key={message.id} {...message} />
              ))}
            </div>
          </section>
        )}

        {messages.length === 0 && (
          <div className="text-center py-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <p className="text-sm text-muted-foreground font-serif italic">
              No messages yet
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Profile;
