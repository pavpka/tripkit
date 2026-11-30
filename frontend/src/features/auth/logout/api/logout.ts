import { apiClient } from '@/shared/api';

export function logout() {
    return apiClient.post<void>('/auth/logout', {});
}