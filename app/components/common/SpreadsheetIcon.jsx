export default function SpreadsheetIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            {/* Outer border */}
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M3 2a2 2 0 00-2 2v12a2 2 0 002 2h14a2 2 0 002-2V4a2 2 0 00-2-2H3zm-1 2a1 1 0 011-1h14a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V4z"
            />
            {/* Header row tint */}
            <rect x="2" y="3" width="16" height="4" fillOpacity="0.2" />
            {/* Header bottom separator */}
            <rect x="2" y="7" width="16" height="1.5" />
            {/* Column divider */}
            <rect x="7" y="3" width="1" height="14" fillOpacity="0.45" />
            {/* Row divider */}
            <rect x="2" y="13" width="16" height="1" fillOpacity="0.4" />
        </svg>
    );
}
