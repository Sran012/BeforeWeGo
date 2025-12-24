import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import WriteTextarea from "@/components/WriteTextarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { addNote, getUserProfile, signInWithEmail, supabase } from "@/lib/supabase";

export const Write = () => {
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSigningIn, setIsSigningIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    checkUser();

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      console.log('Auth state changed:', event, session?.user);
      setUser(session?.user ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const checkUser = async () => {
    const currentUser = await getUserProfile();
    setUser(currentUser);
  };

  const handleSubmit = async () => {
    if (!content.trim()) {
      toast({
        title: "Empty message",
        description: "Please write something before posting.",
      });
      return;
    }

    try {
      setIsSubmitting(true);
      await addNote(content.trim());
      setContent("")
      navigate("/");
    } catch {
      toast({
        title: "Submission failed",
        description: "There was an error saving your memory. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim() || !password.trim() || !name.trim()) {
      toast({
        title: "Missing fields",
        description: "Please enter name, email, and password.",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsSigningIn(true);
      await signInWithEmail(email.trim(), password, name.trim());
      
      // Wait a bit for the session to be established
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Get the current session to ensure we have the latest user data
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      
      if (sessionError) {
        console.error('Session error:', sessionError);
        throw sessionError;
      }
      
      if (session?.user) {
        console.log('User signed in:', session.user);
        setUser(session.user);
        
        // Clear form fields
        setName("");
        setEmail("");
        setPassword("");
        
        toast({
          title: "Signed in successfully",
          description: "You can now post your memory.",
        });
      } else {
        // Try one more time with getUser
        const { data: { user }, error: userError } = await supabase.auth.getUser();
        if (user) {
          console.log('User from getUser:', user);
          setUser(user);
          setName("");
          setEmail("");
          setPassword("");
          toast({
            title: "Signed in successfully",
            description: "You can now post your memory.",
          });
        } else {
          console.error('User error:', userError);
          throw new Error(userError?.message || "Failed to get user session");
        }
      }
    } catch (error: any) {
      toast({
        title: "Sign in failed",
        description: error?.message || "Failed to sign in. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSigningIn(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-xl mx-auto animate-fade-in">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif mb-2 text-foreground">
            Leave a memory
          </h1>
          <p className="text-muted-foreground text-sm">
            Write something honest. No likes, no comments—just your words.
          </p>
        </div>

        {/* Writing Area */}
        <div className="mb-6">
          <WriteTextarea
            value={content}
            onChange={setContent}
            placeholder="What do you want to remember? What do you want others to know?"
            maxLength={500}
          />
        </div>

        {/* Action */}
        <div className="flex flex-col gap-4">
          {user ? (
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting || !content.trim()}
              className="w-auto py-6 text-base font-medium rounded-xl"
            >
              {isSubmitting ? "Posting..." : "Post to the wall"}
            </Button>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Sign in to post</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={isSigningIn}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={isSigningIn}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={isSigningIn}
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={isSigningIn}
                    className="w-full py-6 text-base font-medium rounded-xl"
                  >
                    {isSigningIn ? "Signing in..." : "Sign in"}
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    Don't have an account? Just sign in - we'll create one for you.
                  </p>
                </form>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Guidelines */}
        <Card className="mt-12">
          <CardHeader>
            <CardTitle className="text-base">Community guidelines</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Write with sincerity and kindness</li>
              <li>• Keep it timeless—this is for the future</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

