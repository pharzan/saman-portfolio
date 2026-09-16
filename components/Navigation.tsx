import Link from 'next/link';

export default function Navigation() {
  return (
    <nav>
      <ul>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/ai-videos">AI Videos</Link>
        </li>
        <li>
          <Link href="/ui">UI Projects</Link>
        </li>
        <li>
          <Link href="/graphic-design">Graphic Design</Link>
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
