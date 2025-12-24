import {createClient} from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

// Validate environment variables
if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    console.error('Missing Supabase environment variables!');
    console.error('Please create a .env file with:');
    console.error('VITE_SUPABASE_URL=your_supabase_url');
    console.error('VITE_SUPABASE_ANON_KEY=your_supabase_anon_key');
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const signInWithEmail = async (email: string, password: string, name?: string) => {
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
        throw new Error('Supabase is not configured. Please check your .env file.');
    }

    // Try to sign in first
    const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    // If sign in fails, try to sign up (create account)
    if (signInError) {
        const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: name || email.split('@')[0],
                }
            }
        });

        if (signUpError) {
            console.error('Error during sign up:', signUpError.message);
            throw signUpError;
        }

        // If account was created, update the name if provided
        if (signUpData.user && name) {
            await supabase.auth.updateUser({
                data: { full_name: name }
            });
        }

        // Return the user from sign up
        return signUpData.user;
    }

    // If sign in succeeded and name is provided, update the name
    if (signInData.user && name) {
        await supabase.auth.updateUser({
            data: { full_name: name }
        });
    }

    // Return the user from sign in
    return signInData.user;
};


export const signOut = async () => {
    const {error} = await supabase.auth.signOut();

    if (error) {
        console.error('Error during sign-out:', error.message);
    }
}


export const getUserProfile = async () => {
    const {data: {user}, error} = await supabase.auth.getUser();

    if (error) {
        console.error('Error fetching user profile:', error.message);
        return null;
    }

    return user;
}


export const addNote = async (content:string) => {
    const user = await getUserProfile();
    if (!user) {
        console.error('No user logged in');
        return;
    }

    const {data, error} = await supabase
        .from('notes')
        .insert([
            {
                user_id: user.id,
                user_name: user.user_metadata?.full_name || user.email,
                user_email: user.email,
                user_avatar: user.user_metadata?.avatar_url || "",
                content: content,
            }
        ]);

        if (error) {
            console.error('Error adding note:', error.message);
        }

        return data;
}



export const getNotes = async () => {
    const {data, error} = await supabase
        .from('notes')
        .select('*')
        .order('created_at', {ascending: false});

    if (error) {
        console.error('Error fetching notes:', error.message);
        return [];
    }

    return data;
}

export const getUsers = async () => {
    const {data, error} = await supabase
        .from('notes')
        .select('user_id, user_name, user_email, user_avatar')
        .order('created_at', {ascending: false});

    if (error) {
        console.error('Error fetching users:', error.message);
        return [];
    }

    // Get unique users based on user_id
    const uniqueUsersMap = new Map();
    data.forEach((note) => {
        if (note.user_id && !uniqueUsersMap.has(note.user_id)) {
            // Generate username from email or name
            const username = note.user_email 
                ? note.user_email.split('@')[0].toLowerCase()
                : note.user_name?.toLowerCase().replace(/\s+/g, '') || 'user';
            
            uniqueUsersMap.set(note.user_id, {
                name: note.user_name || 'Anonymous',
                username: username,
                avatarUrl: note.user_avatar || undefined,
                email: note.user_email,
            });
        }
    });

    return Array.from(uniqueUsersMap.values());
}