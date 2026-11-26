import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router';
import { queryClient } from '@/shared/api';
import { router } from './router';
import { useSessionExpiry } from './model/useSessionExpiry';
import { useServerUnavailable } from './model/useServerUnavailable';
import ServerUnavailablePage from './ui/ServerUnavailablePage';

export default function App() {
    useSessionExpiry();
    const isServerUnavailable = useServerUnavailable();

    return (
        <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />
            {isServerUnavailable && <ServerUnavailablePage />}
        </QueryClientProvider>
    );
}
