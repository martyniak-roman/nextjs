import Link from 'next/link';

const Header = () => {
  return (
    <header className='flex items-center justify-between gap-6 p-4 border bg-gray-800 text-white'>
      <Link href="/" aria-label="Home">
        VirtualHub
      </Link>
      <nav aria-label="Main Navigation">
        <ul className="flex items-center gap-4 list-none m-0 p-0">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/users">Users</Link>
          </li>
          <li>
            <Link href="/posts">Posts</Link>
          </li>
          <li>
            <Link href="/comments">Comments</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
