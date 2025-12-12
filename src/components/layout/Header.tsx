import { Brain } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Header() {
  return (
    <header className="bg-white border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <Link to="/" className="flex items-center gap-2 text-primary-600 hover:text-primary-700 transition-colors">
          <Brain className="w-8 h-8" />
          <span className="text-xl font-bold">MIA</span>
          <span className="hidden sm:inline text-sm text-gray-500 ml-2">
            Multiple Intelligences Assessment
          </span>
        </Link>
      </div>
    </header>
  );
}

export default Header;
