export function Squiggle({ className, color = "#FFB600" }: { className?: string, color?: string }) {
    return (
        <svg width="100" height="20" viewBox="0 0 100 20" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
            <path d="M5 10C15 0 25 20 35 10C45 0 55 20 65 10C75 0 85 20 95 10" stroke={color} strokeWidth="6" strokeLinecap="round" />
        </svg>
    );
}

export function Dots({ className, color = "#A463FF" }: { className?: string, color?: string }) {
    return (
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
            <circle cx="10" cy="10" r="5" fill={color} />
            <circle cx="30" cy="10" r="5" fill={color} />
            <circle cx="50" cy="10" r="5" fill={color} />
            <circle cx="10" cy="30" r="5" fill={color} />
            <circle cx="30" cy="30" r="5" fill={color} />
            <circle cx="50" cy="30" r="5" fill={color} />
            <circle cx="10" cy="50" r="5" fill={color} />
            <circle cx="30" cy="50" r="5" fill={color} />
            <circle cx="50" cy="50" r="5" fill={color} />
        </svg>
    );
}

export function Donut({ className, color = "#FF007B" }: { className?: string, color?: string }) {
    return (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
            <circle cx="20" cy="20" r="15" stroke={color} strokeWidth="8" />
        </svg>
    )
}
