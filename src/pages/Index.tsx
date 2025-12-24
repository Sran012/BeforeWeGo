// import Layout from "@/components/Layout";
// import MessageCard from "@/components/MessageCard";


// const Index = () => {
//   return (
//     <Layout>
//       {/* Hero Section */}
//       <section className="text-center mb-12 animate-fade-in">
//         <h1 className="text-4xl sm:text-5xl font-serif mb-4 text-foreground">
//           Time flies
//         </h1>
//         <p className="text-muted-foreground max-w-md mx-auto leading-relaxed">
//           A quiet space to leave behind words for the ones who shared these years with you.
//         </p>
//       </section>

//       {/* Messages Feed - Staggered Grid */}
//       <section className="staggered-grid stagger-children">
//         {sampleMessages.map((message) => (
//           <MessageCard key={message.id} {...message} />
//         ))}
//       </section>

//       {/* End of Feed */}
//       <div className="text-center py-12">
//         <p className="text-sm text-muted-foreground font-serif italic">
//           More memories to come...
//         </p>
//       </div>
//     </Layout>
//   );
// };

// export default Index;




import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import MessageCard from "@/components/MessageCard";
import { getNotes } from "@/lib/supabase";

const Index = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      const data = await getNotes();
      setNotes(data);
    } catch (error) {
      console.error("Error loading notes:", error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="text-center p-6">Loading...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="text-center mb-12 animate-fade-in relative">
        <h1 className="text-4xl sm:text-5xl font-serif mb-4 text-foreground">
          Time flies
        </h1>
        <p className="text-muted-foreground max-w-md mx-auto leading-relaxed">
          A quiet space to leave behind words for your future self & the ones who shared these years with you.
        </p>
      </section>

      {/* Messages Feed - Staggered Grid */}
      <section className="staggered-grid stagger-children">
        {notes.length === 0 ? (
          <p className="text-center text-muted-foreground col-span-full">
            No memories yet. Be the first to share!
          </p>
        ) : (
          notes.map((note) => {
            // Generate username from email if not available
            const username = note.user_email 
              ? note.user_email.split('@')[0].toLowerCase()
              : note.user_name?.toLowerCase().replace(/\s+/g, '') || 'user';
            
            // Format timestamp
            const formattedDate = note.created_at 
              ? new Date(note.created_at).toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric',
                  year: 'numeric'
                })
              : '';

            return (
              <MessageCard
                key={note.id}
                id={note.id}
                content={note.content || ''}
                authorName={note.user_name || note.user_email || 'Anonymous'}
                authorUsername={username}
                authorAvatar={note.user_avatar}
                createdAt={formattedDate}
              />
            );
          })
        )}
      </section>

      {/* End of Feed */}
      <div className="text-center py-12">
        <p className="text-sm text-muted-foreground font-serif italic">
          More memories to come...
        </p>
      </div>
    </Layout>
  );
};

export default Index;
