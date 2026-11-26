import { useEffect, useState } from 'react';
import { isServerUnavailableError, queryClient } from '@/shared/api';

const queryCache = queryClient.getQueryCache();

const isUnavailable = (state: {
    error: unknown;
    fetchFailureReason: unknown;
}) =>
    isServerUnavailableError(state.error) ||
    isServerUnavailableError(state.fetchFailureReason);

const hasUnavailableQuery = () =>
    queryCache.getAll().some((query) => isUnavailable(query.state));

export function useServerUnavailable() {
    const [unavailable, setUnavailable] = useState(hasUnavailableQuery);

    useEffect(
        () =>
            queryCache.subscribe(({ query }) => {
                if (isUnavailable(query.state)) setUnavailable(true);
                else if (query.state.status === 'success')
                    setUnavailable(false);
            }),
        [],
    );

    return unavailable;
}
