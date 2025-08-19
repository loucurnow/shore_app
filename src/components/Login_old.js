import React, { useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

const Login = ({ onLogin }) => {
  useEffect(() => {
    // Load the Google Identity Services script
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;

    script.onload = () => {
      console.log('Google One Tap script loaded successfully.');
      initializeGoogleSignIn();
    };

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const initializeGoogleSignIn = () => {
    if (window.google && window.google.accounts) {
      // Initialize Google Identity Services
      window.google.accounts.id.initialize({
        client_id: '123761219036-qqekgopvcjfb9pboeuife6lpegi983r7.apps.googleusercontent.com',
        callback: handleCredentialResponse,
      });

      // Render the Google Sign-In button
      window.google.accounts.id.renderButton(
        document.getElementById('signInDiv'),
        { theme: 'outline', size: 'large' }
      );

      // Optional: display the One Tap prompt
      window.google.accounts.id.prompt();
    } else {
      // Retry initialization if google.accounts is not ready
      setTimeout(initializeGoogleSignIn, 100);
    }
  };

  // Define the handleCredentialResponse function
  const handleCredentialResponse = (response) => {
    console.log('Credential response:', response);
    const userObject = jwtDecode(response.credential);
    console.log('Decoded User Object:', userObject); // Check what fields are available
    
    // Handle the response as needed
    if (response && response.credential) {
      // Pass user information to the parent component
      onLogin(userObject);
    } else {
      // Handle other cases (e.g., user canceled or encountered an error)
      console.error('Login failed or was cancelled.');
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <div id="signInDiv"></div>
    </div>
  );
};

export default Login;
