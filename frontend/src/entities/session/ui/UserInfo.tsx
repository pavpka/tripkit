import type { SessionUser } from '../model';
import styles from './UserInfo.module.scss';

export function UserInfo({ user, children }: { user: SessionUser, children?: React.ReactNode }) {
    const displayName = user.name ?? user.email;

    return (
        <div className={styles.userInfo}>
            <div className={styles.avatar} aria-hidden>
                {displayName.charAt(0).toUpperCase()}
            </div>
            <div className={styles.text}>
                <span className={styles.name}>{displayName}</span>
                {children}
            </div>
        </div>
    );
}