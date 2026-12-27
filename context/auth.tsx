"use client";

import { auth } from '@/firebase/client';
import { GoogleAuthProvider, ParsedToken, signInWithPopup, User } from 'firebase/auth';
import { createContext, useContext, useState, useEffect } from "react";
import { setToken, removeToken } from './actions';
import { useRouter } from 'next/navigation';

type AuthContextType = {
  user: User | null;
  customClaims: ParsedToken | null;
  setUser: (user: User | null) => void;
  logOut: () => Promise<void>;
  loginWithGoogle: () => Promise<void>;
};

const authContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({children}: {children: React.ReactNode}) => {
    const [currentUser, setUser] = useState<User | null>(null);
    const [customClaims, setCustomClaims] = useState<ParsedToken | null>(null);
    const router = useRouter();
    
    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(async(user) => {
            setUser(user ?? null);
            if(user){
                const tokenResult = await user.getIdTokenResult();
                
                const token = tokenResult.token;
                const refreshToken = user.refreshToken;
                const claims = tokenResult.claims as ParsedToken;
                setCustomClaims(claims ?? null);
                if(token && refreshToken){
                    setToken({token, refreshToken});
                }
            }else{
                await removeToken();
            }
        });
        return () => unsubscribe();
    }, []);

    const logOut = async () => {
        await auth.signOut();
        setUser(null);
        setCustomClaims(null);
    }

    const loginWithGoogle = async () => {
        
        const provider = new GoogleAuthProvider();
        await signInWithPopup(auth, provider);
        router.refresh();
    }

    return (
        <authContext.Provider value={{ 
            user: currentUser, 
            customClaims: customClaims || null,
            setUser,
            logOut,
            loginWithGoogle
            }}>
            {children}
        </authContext.Provider>
    )
}

export const useAuth = () => {
    return useContext(authContext);
};