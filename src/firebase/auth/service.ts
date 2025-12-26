'use client';

import {
  Auth,
  GoogleAuthProvider,
  signInWithPopup,
  UserCredential,
} from 'firebase/auth';

/**
 * Initiates the Google Sign-In flow with a popup, always prompting the user to select an account.
 * @param auth The Firebase Auth instance.
 * @returns A promise that resolves with the UserCredential on successful authentication.
 */
export async function signInWithGoogle(auth: Auth): Promise<UserCredential> {
  const provider = new GoogleAuthProvider();
  
  // This is the crucial part: it forces the account picker to always be displayed.
  provider.setCustomParameters({
    prompt: 'select_account',
  });

  try {
    const userCredential = await signInWithPopup(auth, provider);
    return userCredential;
  } catch (error) {
    // The component calling this function will handle the error.
    console.error('Error during Google Sign-In:', error);
    throw error;
  }
}
