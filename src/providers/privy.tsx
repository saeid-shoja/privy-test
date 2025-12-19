'use client';

import { PrivyProvider } from '@privy-io/react-auth';

export default function Providers({ children }: { children: React.ReactNode }) {
    return (
        <PrivyProvider
            appId="cmgeob8qt0049js0c90obwe33"
            // clientId="client-WY6RaNCeDW6YBgM2opN2fXZmGFXT2hFFWyXnWGtJkKdEQ"
            config={{
                // Create embedded wallets for users who don't have a wallet
                embeddedWallets: {
                    ethereum: {
                        createOnLogin: 'users-without-wallets'
                    }
                }
            }}
        >
            {children}
        </PrivyProvider>
    );
}