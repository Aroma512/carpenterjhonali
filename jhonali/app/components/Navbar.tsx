import Link from 'next/link';

const Navbar = () => {
  return (
    <nav>
      <ul className="flex space-x-4">
        {/* ...existing menu items... */}
        <li>
          <Link href="/categories/TV Hall" className="text-[#3e2c23] font-semibold hover:underline">
            TV Hall
          </Link>
        </li>
        {/* ...existing menu items... */}
      </ul>
    </nav>
  );
};

export default Navbar;