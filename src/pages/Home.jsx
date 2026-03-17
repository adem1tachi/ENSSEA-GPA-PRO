import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, GraduationCap, ChevronRight, ChevronDown } from 'lucide-react';

const years = [
    {
        id: '1cp',
        title: '1st Year Preparatory',
        semesters: 'Semesters 1 & 2',
    },
    {
        id: '2cp',
        title: '2nd Year Preparatory',
        semesters: 'Semesters 1 & 2',
    },
    {
        id: '3cs',
        title: '3rd Year Common Lessons',
        semesters: 'Semesters 1 & 2',
    },
    {
        id: '4cs',
        title: '4th Year Specializations',
        semesters: 'Choose your specialty',
        specializations: [
            "Statistics and Economics Foresight",
            "Finance and Actuarial Science",
            "Applied Statistics",
            "Statistics and Data Science",
            "Demography and Population Science"
        ]
    },
    {
        id: '5cs',
        title: '5th Year Specializations',
        semesters: 'Choose your specialty',
        specializations: [
            "Applied Economics and Foresight",
            "Statistics and Economics Foresight",
            "Finance and Actuarial Science",
            "Applied Statistics",
            "Statistics and Data Science",
            "Demography and Population Science"
        ]
    },
];

const Home = () => {
    const navigate = useNavigate();
    const [expandedYear, setExpandedYear] = useState(null);

    const scrollToYears = () => {
        const element = document.getElementById('year-selection');
        element?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleYearClick = (year) => {
        if (year.specializations) {
            setExpandedYear(expandedYear === year.id ? null : year.id);
        } else {
            navigate('/calculate', { state: { yearId: year.id } });
        }
    };

    const handleSpecialtyClick = (yearId, specialty) => {
        navigate('/calculate', { state: { yearId, specialty } });
    };

    return (
        <div className="flex flex-col space-y-16 pb-12">
            {/* Hero Section */}
            <section className="flex flex-col items-center text-center space-y-8 pt-8">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary"
                >
                    <GraduationCap size={40} />
                </motion.div>

                <div className="space-y-4">
                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-4xl font-extrabold tracking-tight text-text sm:text-5xl"
                    >
                        ENSSEA GPA Calculator
                    </motion.h1>
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-1"
                    >
                        <p className="text-xl text-gray-600 font-medium tracking-tight">
                            Calculate your semester average easily.
                        </p>
                        <p className="text-gray-400 font-medium">
                            Built by students, for students • من الطلبة وللطلبة
                        </p>
                    </motion.div>
                </div>

                <motion.button
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    onClick={scrollToYears}
                    className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 px-8"
                >
                    Start Calculating
                    <ArrowRight size={20} />
                </motion.button>
            </section>

            {/* Year Selection Section */}
            <section id="year-selection" className="space-y-6 pt-8">
                <div className="space-y-2">
                    <h2 className="text-2xl font-bold text-text">Select Academic Year</h2>
                    <p className="text-gray-500 text-sm">Choose your current year to view available semesters.</p>
                </div>

                <div className="grid gap-4">
                    {years.map((year, index) => {
                        const isExpanded = expandedYear === year.id;
                        return (
                            <div key={year.id} className="space-y-2">
                                <motion.button
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.1 * index }}
                                    onClick={() => handleYearClick(year)}
                                    className={`w-full glass-card p-5 text-left flex items-center justify-between hover:border-primary/40 hover:shadow-md transition-all group ${isExpanded ? 'border-primary shadow-sm bg-primary/5' : ''}`}
                                >
                                    <div className="space-y-1">
                                        <h3 className={`font-bold text-text transition-colors ${isExpanded ? 'text-primary' : 'group-hover:text-primary'}`}>
                                            {year.title}
                                        </h3>
                                        <div className={`text-xs font-semibold px-2 py-0.5 rounded-full inline-block transition-colors ${isExpanded ? 'bg-primary text-white' : 'text-primary/60 bg-primary/5'}`}>
                                            {year.semesters}
                                        </div>
                                    </div>
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${isExpanded ? 'bg-primary text-white' : 'bg-gray-50 text-gray-400 group-hover:bg-primary/10 group-hover:text-primary'}`}>
                                        {year.specializations ? (
                                            <ChevronDown size={20} className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                                        ) : (
                                            <ChevronRight size={20} />
                                        )}
                                    </div>
                                </motion.button>

                                <AnimatePresence>
                                    {isExpanded && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                                            className="overflow-hidden"
                                        >
                                            <div className="grid gap-2 p-2 bg-gray-50/50 rounded-2xl border border-border/50">
                                                {year.specializations.map((spec, sIndex) => (
                                                    <motion.button
                                                        key={spec}
                                                        initial={{ x: -10, opacity: 0 }}
                                                        animate={{ x: 0, opacity: 1 }}
                                                        transition={{ delay: 0.05 * sIndex }}
                                                        onClick={() => handleSpecialtyClick(year.id, spec)}
                                                        className="w-full p-4 rounded-xl bg-white border border-border text-left text-sm font-bold text-gray-700 hover:border-primary hover:text-primary hover:shadow-sm transition-all flex items-center justify-between group/spec"
                                                    >
                                                        {spec}
                                                        <ArrowRight size={16} className="opacity-0 -translate-x-2 group-hover/spec:opacity-100 group-hover/spec:translate-x-0 transition-all text-primary" />
                                                    </motion.button>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Arabic Message Section */}
            <section className="py-12 px-6 bg-primary/5 rounded-3xl text-center shadow-sm border border-primary/10">
                <p
                    className="text-2xl md:text-3xl font-medium text-primary leading-loose dir-rtl"
                    style={{
                        direction: 'rtl',
                        fontFamily: "'Amiri', serif"
                    }}
                >
                    نسأل الله أن يتقبل هذا العمل صدقةً جاريةً عن كل من ساهم في تطويره، وأن يوفقهم في دراستهم وحياتهم.
                </p>
            </section>
        </div>
    );
};

export default Home;
