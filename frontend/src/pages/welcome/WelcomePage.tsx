import { Link } from 'react-router';
import styles from './WelcomePage.module.scss';
import { Button } from '@/shared/ui/Button';

export default function WelcomePage() {
    return (
        <div className={styles.welcomePage}>
            <div className={styles.welcomePageHeader}>
                <img className={styles.welcomePageLogo} src='/icons/TripKit-logo.png' alt="logo" />
                <div>
                    <div className={styles.loginButton}>
                        <Button variant="secondary" type="button">
                            <Link to="/login">Войти</Link>
                        </Button>
                    </div>
                    <Button variant="primary" type="button">
                        <Link to="/register">Регистрация</Link>
                    </Button>
                </div>
            </div>
            <div className={styles.content}>
                <img className={styles.line} src='/icons/welcome/line.svg' alt="line" />
                <div className={styles.generalInfo}>
                    <div className={styles.leftSide}>
                        <h1>Вся поездка <br /> <span className={styles.highlight}>в одном месте</span></h1>
                        <div className={styles.description}>Маршрут по дням, бюджет, брони и список вещей. Планируйте путешествие спокойно - без десятка вкладок и заметок.</div>

                        <div className={styles.buttonContainer}>
                            <Button variant="primary" type="button">
                                <Link to="/register">Начать планировать 🡢</Link>
                            </Button>
                            <div className={styles.haveAccount}>
                                <span>Уже есть аккаунт? </span>
                                <Link to="/login" className={styles.loginLink}>Войти</Link>
                            </div>
                        </div>
                    </div>
                    <div className={styles.rightSide}>
                        <div className={styles.glowContainer}>
                            <div className={styles.glow1}></div>
                            <div className={styles.glow2}></div>
                        </div>
                        <img className={styles.tripOverviewImg} src='/icons/welcome/trip-overview.png' alt="trip-overview" />
                        <div>
                            <img className={styles.badgeCardImg} src='/icons/welcome/badge-card.png' alt="badge-card" />
                            <img className={styles.ringCardImg} src='/icons/welcome/ring-card.png' alt="ring-card" />
                        </div>

                    </div>

                </div>
                <div className={styles.itineraryInfo}>
                    <div className={styles.leftSide}>
                        <div className={styles.glowContainer}>
                            <div className={styles.glow3}></div>
                        </div>
                        <img className={styles.dayCard1Img} src='/icons/welcome/day-card1.png' alt="day-card-first" />
                        <img className={styles.dayCard2Img} src='/icons/welcome/day-card2.png' alt="day-card-second" />
                    </div>
                    <div className={styles.rightSide}>
                        <h1>Маршрут по дням</h1>
                        <div className={styles.description}>
                            Раскладывайте места по дням и меняйте порядок перетаскиванием. Идеи без даты ждут в «Без дня» — перенесёте, когда решите.
                        </div>
                    </div>
                </div>
                <div className={styles.budgetInfo}>
                    <div className={styles.leftSide}>
                        <h1>Бюджет и расходы</h1>
                        <div className={styles.description}>
                            Задайте общий бюджет и записывайте траты. Сразу видно, сколько потрачено, сколько осталось и на что уходит больше всего.
                        </div>
                    </div>
                    <div className={styles.rightSide}>
                        <div className={styles.glowContainer}>
                            <div className={styles.glow4}></div>
                        </div>
                        <img className={styles.budgetCardImg} src='/icons/welcome/budget-card.png' alt="budget-card" />
                        <div>
                            <img className={styles.itineraryImg} src='/icons/welcome/itinerary.png' alt="itinerary-card" />
                            <img className={styles.byCategoryImg} src='/icons/welcome/by-category.png' alt="by-category-card" />
                        </div>
                    </div>
                </div>
                <div className={styles.itemListInfo}>
                    <div className={styles.leftSide}>
                        <div className={styles.glowContainer}>
                            <div className={styles.glow5}></div>
                        </div>
                    </div>
                    <div className={styles.rightSide}>
                        <h1>Список вещей</h1>
                        <div className={styles.description}>
                            Чеклист сборов по категориям: отмечайте собранное, скрывайте готовое и следите, сколько ещё осталось положить в рюкзак.
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.footer}>

            </div>
        </div >
    );
}