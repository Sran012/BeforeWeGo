import { Toaster } from "@/components/ui/toaster";
import {useState,useEffect} from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import {supabase} from "./lib/supabase";
import Index from "./pages/Index";
import {Write} from "./pages/Write";
import Users from "./pages/Users";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [user,setUser] = useState(null);
  const [loading,setLoading] = useState(true);

  useEffect(()=>{
    // Handle OAuth callback
    supabase.auth.getSession().then(({data:{session}}) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Get current user
    supabase.auth.getUser().then(({data:{user}}) => {
      setUser(user);
      setLoading(false);
    });

    // Listen for auth changes
    const {data:authListener} = supabase.auth.onAuthStateChange((event,session)=>{
      setUser(session?.user ?? null);
      if (event === 'SIGNED_IN') {
        // User just signed in, session is already set
      }
    })

    return () => {
      authListener.subscription.unsubscribe();
    }
  },[])

  if (loading) {
    return <div className="flex justify-center items-center text-2xl text-black font-mono">Loading...</div>;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />

            <Route path="/write" element={<Write />} />

            <Route path="/users" element={<Users />} />

            <Route path="/users/:username" element={<Profile />} />

    
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  )

};

export default App;
