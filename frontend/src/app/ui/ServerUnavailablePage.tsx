import { useState } from 'react';
import { Button } from '@/shared/ui/Button';
import { queryClient } from '@/shared/api';
import styles from './ServerUnavailablePage.module.scss';

export default function ServerUnavailablePage() {
    const [isRetrying, setIsRetrying] = useState(false);

    async function retry() {
        setIsRetrying(true);
        try {
            await queryClient.refetchQueries({ type: 'active' });
        } finally {
            setIsRetrying(false);
        }
    }

    return (
        <div className={styles.serverUnavailable}>
            <img src="/icons/server-unavailable.png" className={styles.icon} alt="Server unavailable" />
            <h1 className="heading">Сервер не отвечает</h1>
            <p>
                Не удалось связаться с сервером. Проверьте подключение и
                попробуйте снова.
            </p>
            <Button type="button" onClick={retry} disabled={isRetrying}>
                {isRetrying ? 'Подключаемся...' : <><img src="/icons/shared/refresh.svg" className={styles.refreshIcon} alt="Refresh" />Повторить</>}
            </Button>
        </div>
    );
}
