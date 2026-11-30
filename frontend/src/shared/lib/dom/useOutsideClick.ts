import { useEffect, type RefObject } from 'react';

export function useOutsideClick(
    ref: RefObject<HTMLElement | null>,
    onOutside: () => void,
    enabled = true,
) {
    useEffect(() => {
        if (!enabled) return;

        const handlePointerDown = (event: MouseEvent) => {
            if (!ref.current?.contains(event.target as Node)) onOutside();
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onOutside();
        };

        document.addEventListener('mousedown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [ref, onOutside, enabled]);
}