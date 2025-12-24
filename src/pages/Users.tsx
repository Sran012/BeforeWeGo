import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import UserCard from "@/components/UserCard";
import { getUsers } from "@/lib/supabase";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      console.error("Error loading users:", error);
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
      <div className="animate-fade-in">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-serif mb-2 text-foreground">
            Our People
          </h1>
          <p className="text-muted-foreground text-sm">
            Everyone who left a piece of themselves here
          </p>
        </div>

        {/* Users Grid */}
        {users.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No users yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 stagger-children">
            {users.map((user) => (
              <UserCard key={user.username} {...user} />
            ))}
          </div>
        )}

        {/* End indicator */}
        <div className="text-center py-12">
          <p className="text-sm text-muted-foreground font-serif italic">
            {users.length} souls and counting
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default Users;
