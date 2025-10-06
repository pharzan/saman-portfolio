import Link from 'next/link';

export default function BackButton() {
  return (
    <Link href="/" className="back-button" title="Back to Home">
      <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
        <path
          d="M30 12 L18 25 L30 38"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
}
