// The "Void Luxury" Physics System
// Use these constants to ensure every interaction feels consistent.

export const SPRING = {
    snappy: { type: "spring", stiffness: 300, damping: 30 }, // Controls, toggles, hover states
    smooth: { type: "spring", stiffness: 120, damping: 20 }, // Zooms, layout shifts, expanding cards
    bouncy: { type: "spring", stiffness: 400, damping: 15 }, // Errors, attention grabbers
};

export const DURATION = {
    fast: 0.2,
    base: 0.4,
    slow: 0.8,
};

export const VARIANTS = {
    fade: {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: DURATION.base }
    },
    slideUn: {
        initial: { y: 20, opacity: 0 },
        animate: { y: 0, opacity: 1 },
        exit: { y: -20, opacity: 0 },
        transition: SPRING.snappy
    }
};
