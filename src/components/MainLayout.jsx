import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const MainLayout = () => {
    return (
        <div className="min-h-screen bg-background flex flex-col font-sans">
            <Navbar />
            <main className="flex-grow container mx-auto px-4 py-8 max-w-2xl">
                <Outlet />
            </main>
            <footer className="py-10 border-t border-border bg-white mt-12">
                <div className="container mx-auto px-4 text-center space-y-2">
                    <p className="text-gray-500 text-sm font-medium">
                        Designed with passion by{' '}
                        <a
                            href="https://adem-tachi.netlify.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline transition-all"
                        >
                            Adem Tachi
                        </a>
                    </p>
                    <p className="text-xs text-gray-400">
                        © {new Date().getFullYear()} ENSSEA Average Calculator. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;
