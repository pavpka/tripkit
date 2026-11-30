import { useRef, useState, useCallback } from 'react';
import { NavLink } from 'react-router';
import { useSession, UserInfo } from '@/entities/session';
import { LogoutButton } from '@/features/auth/logout';
import { useOutsideClick } from '@/shared/lib/dom';
import styles from './UserMenu.module.scss';
import { tripQueries } from '@/entities/trip';

export function UserMenu() {
    const { user } = useSession();
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const close = useCallback(() => setIsOpen(false), []);
    useOutsideClick(containerRef, close, isOpen);

    if (!user) return null;

    return (
        <div className={styles.userMenu} ref={containerRef}>
            <button
                type="button"
                className={styles.trigger}
                onClick={() => setIsOpen((prev) => !prev)}
                aria-expanded={isOpen}
                aria-haspopup="menu"
            >
                <UserInfo user={user}>
                    <div className={styles.userDetails}>валюта - тема</div>

                </UserInfo>
                <img
                    src="/icons/shared/chevron-down.svg"
                    alt=""
                    className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
                />
            </button>

            {isOpen && (
                <div className={styles.popup} role="menu">
                    <UserInfo user={user}>
                        <div className={styles.userDetails}>{user.email}</div>
                    </UserInfo>
                    <NavLink to="/settings" onClick={close}>
                        <img className={styles.settingsIcon} src="/icons/shared/settings.svg" alt="popup-settings" />
                        Настройки
                    </NavLink>
                    <LogoutButton />
                </div>
            )}
        </div>
    );
}