import { Link } from 'react-router-dom';
import { Calculator } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="bg-white border-b border-border sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 font-bold text-primary group">
                    <Calculator size={24} className="group-hover:rotate-12 transition-transform" />
                    <span className="text-lg tracking-tight">ENSSEA GPA</span>
                </Link>
                <div className="text-xs font-medium text-gray-400 bg-gray-50 px-2 py-1 rounded">
                    v2.0
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
