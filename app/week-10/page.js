"use client";

import { useUserAuth } from "../utils/auth-context";
import Link from "next/link";

export default function Page() { 
    const { user, gitHubSignIn, firebaseSignOut } = useUserAuth();

    console.log(user);
    
    return (
        <div> 
            <h1 className="text-3xl font-bold text-center">
                Week 10 Assignment - Landing Page
            </h1>

            <p>
                {user ? (
                    <button className="bg-black text-white px-4 py-2 rounded" onCLick={firebaseSignOut}>
                        Sign Out
                    </button>
                ) : (
                    <button className="bg-black text-white px-4 py-2 rounded" onClick={gitHubSignIn}>
                        Sign In with GitHub
                    </button>
                )}
            </p>

            {user && (
                <div>
                <h1> Welcome, {user.displayName} ({user.email})</h1>
                <Link
                href="/week-10/shopping-list"
                className="hover-underline text-blue-500">
                
                Continue to your Shopping List
                
                </Link>
                
                </div>
            )}
        </div>
    )
}