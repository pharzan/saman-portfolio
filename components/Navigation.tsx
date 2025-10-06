import Link from 'next/link';

export default function Navigation() {
  return (
    <nav>
      <ul>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/figma">Figma Projects</Link>
        </li>
        <li>
          <Link href="/vector">Vector Projects</Link>
        </li>
        <li>
          <Link href="/pixel">Pixel Projects</Link>
        </li>
        <li>
          <Link href="/movies">Movies</Link>
        </li>
        <li>
          <Link href="/contact">Contact</Link>
        </li>
      </ul>
    </nav>
  );
}
