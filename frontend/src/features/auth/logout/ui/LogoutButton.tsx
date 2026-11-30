import { Button } from '@/shared/ui/Button';
import { useLogout } from '../model/useLogout';
import styles from './LogoutButton.module.scss';

export function LogoutButton() {
    const { logout, isPending } = useLogout();

    return (
        <div className={styles.logoutButton}>
            <Button onClick={() => logout()} disabled={isPending} type="button" variant="secondary">
                <img src="/icons/shared/logout.svg" alt="Logout" />
                Выйти
            </Button>
        </div>
    );
}