export function Blob1({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className={className}>
            <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#A463FF', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: '#FF007B', stopOpacity: 1 }} />
                </linearGradient>
            </defs>

        </svg>
    );
}

export function Blob2({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className={className}>
            <defs>
                <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{ stopColor: '#FFB600', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: '#FF007B', stopOpacity: 1 }} />
                </linearGradient>
            </defs>
            <path fill="url(#grad2)" d="M41.9,-71.5C54.4,-65.3,64.7,-55.8,73.1,-44.6C81.5,-33.4,87.9,-20.5,86.6,-8.1C85.3,4.3,76.2,16.2,67.1,27.2C58,38.2,48.9,48.3,38.1,56.8C27.3,65.3,14.8,72.2,1.3,70C-12.2,67.8,-26.7,56.5,-39.8,46.5C-52.9,36.5,-64.6,27.8,-70.7,16.1C-76.8,4.4,-77.3,-10.3,-71.8,-23.4C-66.3,-36.5,-54.8,-48,-42.6,-54.3C-30.4,-60.6,-17.5,-61.7,-4.8,-53.4C7.9,-45.1,29.4,-77.7,41.9,-71.5Z" transform="translate(100 100)" />
        </svg>
    );
}

export function Blob3({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className={className}>
            <defs>
                <linearGradient id="grad3" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#00E29C', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: '#A463FF', stopOpacity: 1 }} />
                </linearGradient>
            </defs>
            <path fill="url(#grad3)" d="M42.2,-71.3C55.4,-65.4,67.3,-56.9,76.5,-45.6C85.7,-34.3,92.2,-20.2,90.2,-6.9C88.2,6.4,77.7,18.9,67.3,30.3C56.9,41.7,46.6,52,35.1,59.3C23.6,66.6,10.9,70.9,-2.6,75.4C-16.1,79.9,-30.4,84.6,-42.9,79.9C-55.4,75.2,-66.1,61.1,-73.2,46.6C-80.3,32.1,-83.8,17.2,-81.4,3.5C-79,-10.2,-70.7,-22.7,-61.3,-33.5C-51.9,-44.3,-41.4,-53.4,-29.9,-60.1C-18.4,-66.8,-5.9,-71.1,5.6,-80.8C17.1,-90.5,34.2,-105.6,42.2,-71.3Z" transform="translate(100 100)" />
        </svg>
    );
}
