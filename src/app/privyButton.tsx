'use client';

import { usePrivy } from '@privy-io/react-auth';
import React from 'react'

function PrivyButton() {
    const { ready, login, authenticated, logout, user } = usePrivy();

    if (!ready) {
        return <div>Loading...</div>;
    }

    return (
        <main className="flex justify-center items-center min-h-screen w-full max-full flex-col py-32 px-16 bg-white dark:bg-black sm:items-start">
            {authenticated ?
                <div>
                    <p>
                        wallet:{user?.wallet?.address}
                    </p>
                    <button className="bg-blue-500 text-white px-4 py-2 rounded-md" onClick={() => logout()}>Logout</button>
                </div>
                :
                <button className="bg-blue-500 text-white px-4 py-2 rounded-md" onClick={() => login()}>Login</button>}
        </main>
    )
}

export default PrivyButton