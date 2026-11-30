import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { sessionQueries } from '@/entities/session';
import { logout } from '../api/logout';

export function useLogout() {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const mutation = useMutation({
        mutationFn: logout,
        onSettled: () => {
            queryClient.setQueryData(sessionQueries.me().queryKey, null);
            queryClient.removeQueries({
                predicate: (query) => query.queryKey[0] !== 'session',
            });
            navigate('/login', { replace: true });
        },
    });

    return { logout: mutation.mutate, isPending: mutation.isPending };
}