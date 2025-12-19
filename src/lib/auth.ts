import {
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
    createUserWithEmailAndPassword,
    type Auth,
    type UserCredential,
  } from 'firebase/auth';
  import { auth } from './firebase';
  
  const googleProvider = new GoogleAuthProvider()
  googleProvider.setCustomParameters({
    prompt: "select_account"
  })
  
  export async function signInWithEmail(
    email: string,
    password: string
  ): Promise<{ result: UserCredential | null; error: Error | null }> {
    let result = null,
      error = null;
    try {
      result = await signInWithEmailAndPassword(auth, email, password);
    } catch (e) {
      error = e as Error;
    }
    return { result, error };
  }
  
  export async function signUpWithEmail(
    email: string,
    password: string
  ): Promise<{ result: UserCredential | null; error: Error | null }> {
    let result = null,
      error = null;
    try {
      result = await createUserWithEmailAndPassword(auth, email, password);
    } catch (e) {
      error = e as Error;
    }
    return { result, error };
  }
  
  export async function signInWithGoogle(): Promise<{
    result: UserCredential | null;
    error: Error | null;
  }> {
    let result = null,
      error = null;
    try {
      result = await signInWithPopup(auth, googleProvider);
    } catch (e) {
      error = e as Error;
    }
    return { result, error };
  }
  
  export async function signOutUser(): Promise<{ error: Error | null }> {
    let error = null;
    try {
      await signOut(auth);
    } catch (e) {
      error = e as Error;
    }
    return { error };
  }
  