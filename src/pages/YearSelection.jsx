import { useNavigate } from 'react-router-dom';
import { ChevronRight, GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';
import { yearsData } from '../data/subjects';

const YearSelection = () => {
    const navigate = useNavigate();

    return (
        <div className="space-y-8">
            <header className="space-y-2 pt-4">
                <h2 className="text-3xl font-extrabold text-text tracking-tight">Select Your Year</h2>
                <p className="text-gray-500 font-medium">Choose your academic year to start the calculation.</p>
            </header>

            <div className="grid gap-4">
                {yearsData.map((year, index) => (
                    <motion.button
                        key={year.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index }}
                        onClick={() => navigate('/calculate', { state: { yearId: year.id } })}
                        className="w-full glass-card p-5 text-left flex items-center justify-between hover:border-primary/40 hover:shadow-md transition-all group"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                                <GraduationCap size={24} />
                            </div>
                            <div>
                                <div className="font-bold text-lg text-text group-hover:text-primary transition-colors">
                                    {year.name}
                                </div>
                                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                    ENSSEA Academic Program
                                </div>
                            </div>
                        </div>
                        <div className="text-gray-300 group-hover:text-primary group-hover:translate-x-1 transition-all">
                            <ChevronRight size={24} />
                        </div>
                    </motion.button>
                ))}
            </div>

            <div className="pt-8">
                <div className="glass-card p-6 border-dashed border-2 flex flex-col items-center text-center space-y-3 opacity-60">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                        ?
                    </div>
                    <p className="text-xs font-medium text-gray-400">
                        Don't see your year? We're constantly updating our database with the latest ENSSEA curricula.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default YearSelection;
