import React, { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
// Assuming Firebase is initialized elsewhere and you have access to auth and firestore
// import { auth, firestore } from '../firebaseConfig'; // Adjust the import path as needed

const SignupPage: React.FC = () => {
  const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');
 const [skills, setSkills] = useState('');
 const [location, setLocation] = useState('');
 const [error, setError] = useState<string | null>(null);
 const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null); // Clear previous errors

    try {
 // TODO: Replace with actual Firebase signup logic
 // For now, simulate a successful signup
 console.log('Attempting signup with:', { email, password });
 // await firebase.auth().createUserWithEmailAndPassword(email, password);

 // TODO: Replace with actual Firebase signup logic
 // const userCredential = await auth.createUserWithEmailAndPassword(email, password);
 // const user = userCredential.user;

 // // Store additional user data in Firestore
 // if (user) {
 //   await firestore.collection('users').doc(user.uid).set({
 //     email: user.email,
 //     skills: skills.split(',').map(skill => skill.trim()), // Assuming skills are comma-separated
 //     location: location,
 //     role: 'volunteer', // Default role
 //   });
 // }

 // router.push('/'); // Redirect to home page on success
 alert('Signup successful! Profile data (simulated) saved.'); // Replace with actual redirection
    } catch (error: any) {
      console.error('Signup error:', error);
      setError(error.message); // Display error message
    }
  };


  return (
 <div className="container">
      <Head>
        <title>Sign Up - Community Task System</title>
        <meta name="description" content="Sign up for a new account on the Community Task and Volunteer System" />
        <link rel="icon" href="/favicon.ico" />

      </Head>

 <main className="main-content">
        <h1>Sign Up</h1>
 <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
              required
            />
          </div>
          <div>
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
              required
            />
          </div>
          <div>
            <label htmlFor="skills">Skills (comma-separated):</label>
            <input
              type="text"
              id="skills"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              className="input-field"
              required
            />
          </div>
          <div>
            <label htmlFor="location">Location:</label>
            <input
              type="text"
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="input-field"
              required
            />
          </div>
 <button type="submit" className="button">Sign Up</button>
        </form>
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </main>
    </div>
  );
};

export default SignupPage;