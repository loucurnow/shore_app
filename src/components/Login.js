import React from 'react';
import supabase from '../supabase'; 

const Login = ({ onLogin }) => {
  const handleGoogleLogin = async () => {
    try {
      const { user, session, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
      });

      if (error) {
        console.error('Error during Google login:', error.message);
        return;
      }

      if (user) {
        const { id, email, user_metadata: { full_name } } = user;

        // Check if user exists in the Users table
        const { data: existingUser, error: fetchError } = await supabase
          .from('Users')
          .select('*')
          .eq('id', id)
          .single();

        if (fetchError) {
          console.error('Error fetching user:', fetchError.message);
          return;
        }

        if (!existingUser) {
          // Insert user into Users table if not exists
          const { error: insertError } = await supabase
            .from('Users')
            .insert([{ id, email, name: full_name }]);

          if (insertError) {
            console.error('Error inserting user:', insertError.message);
            return;
          }
        }

        // Pass user data to parent component
        onLogin({ id, email, name: full_name });
      }
    } catch (error) {
      console.error('Error during Google login:', error.message);
    }
  };

  return (
    <div>
      <button onClick={handleGoogleLogin}>Sign in with Google</button>
    </div>
  );
};

export default Login;
