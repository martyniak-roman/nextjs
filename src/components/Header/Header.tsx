import Link from 'next/link';

const Header = () => {
  return (
    <header className="flex items-center gap-6 border-b border-gray-300 px-4 py-3">
      <h2 className="text-xl font-bold">NoteHub</h2>

      <nav>
        <ul className="flex items-center gap-4 list-none text-sm font-medium">
          <li>
            <Link href="/" className="transition hover:text-blue-600">
              Home
            </Link>
          </li>
          <li>
            <Link href="/cars" className="transition hover:text-blue-600">
              Cars
            </Link>
          </li>
          <li>
            <Link href="/cars/create" className="transition hover:text-blue-600">
              Create car
            </Link>
          </li>
          <li>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header