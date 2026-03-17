import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RefreshCw, ChevronLeft, Calculator as CalcIcon } from 'lucide-react';
import { useEffect } from 'react';

const Result = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // Defensive data handling
    const data = location.state || {
        results: { average: '0.00', detailedGrades: [] },
        yearName: 'Academic Year',
        semesterName: 'Semester'
    };

    const { results, yearName, semesterName } = data;
    const averageVal = parseFloat(results?.average || '0');
    const pointsNeeded = averageVal < 10 ? (10 * results.totalCoefficients - results.totalWeightedPoints).toFixed(2) : 0;

    useEffect(() => {
        if (!location.state) navigate('/');
    }, [location.state, navigate]);

    if (!location.state) return null;

    const getTheme = (avg) => {
        if (avg < 6) return {
            bg: 'bg-gray-950',
            card: 'bg-gray-900 border-red-900/50',
            text: 'text-red-500',
            avgText: 'text-red-600',
            title: 'sorry bro, you\'re cooked 💀💔',
            message: 'Well... I don\'t really know what to say. At least you didn’t lose everything, right?\n\nMaybe this happened for a reason.',
            isDark: true,
            btnShadow: 'shadow-red-950/50',
            btnBg: 'bg-red-600 hover:bg-red-700'
        };
        if (avg < 10) return {
            bg: 'bg-slate-50',
            card: 'bg-white border-slate-200',
            text: 'text-slate-900',
            avgText: 'text-red-500',
            title: 'You\'re close.',
            message: 'Don\'t give up now. Your effort still matters.',
            isDark: false,
            btnShadow: 'shadow-blue-200',
            btnBg: 'bg-blue-600 hover:bg-blue-700'
        };
        if (avg < 13) return {
            bg: 'bg-slate-50',
            card: 'bg-white border-slate-200',
            text: 'text-slate-900',
            avgText: 'text-green-600',
            title: 'Congratulations!',
            message: 'Balancing effort and life is not easy. You\'re doing great.',
            isDark: false,
            btnShadow: 'shadow-blue-200',
            btnBg: 'bg-blue-600 hover:bg-blue-700'
        };
        if (avg < 15) return {
            bg: 'bg-slate-50',
            card: 'bg-white border-slate-200',
            text: 'text-slate-900',
            avgText: 'text-emerald-500',
            title: 'Great job!',
            message: 'Your hard work is clearly paying off.',
            isDark: false,
            btnShadow: 'shadow-blue-200',
            btnBg: 'bg-blue-600 hover:bg-blue-700'
        };
        return {
            bg: 'bg-slate-50',
            card: 'bg-white border-slate-200',
            text: 'text-slate-900',
            avgText: 'text-amber-500',
            title: 'MashaAllah!',
            message: 'You’re probably among the top students. But don’t forget to rest.',
            isDark: false,
            btnShadow: 'shadow-blue-200',
            btnBg: 'bg-blue-600 hover:bg-blue-700'
        };
    };

    const theme = getTheme(averageVal);

    return (
        <div className={`min-h-screen pb-20 transition-colors duration-500 ${theme.bg}`}>
            <div className="container mx-auto px-4 max-w-xl py-8">
                <button
                    onClick={() => navigate('/calculate', { state: { yearId: data.yearId } })}
                    className={`flex items-center gap-2 font-bold mb-6 transition-colors ${theme.isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-primary'}`}
                >
                    <ChevronLeft size={20} /> Back
                </button>

                <div
                    className={`rounded-[2.5rem] border p-8 space-y-10 shadow-2xl transition-all duration-500 ${theme.card} relative overflow-hidden`}
                >
                    <div className="text-center space-y-4">
                        <div className="space-y-1">
                            <h2 className={`text-[10px] font-black uppercase tracking-[0.2em] ${theme.isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                                {data.specialtyName || yearName}
                            </h2>
                            <p className={`text-[9px] font-bold uppercase tracking-widest ${theme.isDark ? 'text-gray-600' : 'text-slate-300'}`}>
                                {semesterName}
                            </p>
                        </div>

                        <motion.div
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className={`text-8xl font-black leading-none drop-shadow-sm ${theme.avgText}`}
                        >
                            {results.average}
                        </motion.div>

                        <h3 className={`text-xs font-black uppercase tracking-widest ${theme.isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                            Semester GPA
                        </h3>
                    </div>

                    <div className={`rounded-3xl p-6 border text-center space-y-2 ${theme.isDark ? 'bg-gray-800/50 border-gray-700' : 'bg-slate-50/50 border-slate-100'}`}>
                        <h4 className={`text-xl font-black ${theme.isDark ? 'text-white' : 'text-slate-900'}`}>{theme.title}</h4>
                        <p className={`text-sm font-medium leading-relaxed whitespace-pre-line ${theme.isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                            {theme.message}
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className={`text-[10px] font-black uppercase tracking-widest border-b pb-2 ${theme.isDark ? 'text-gray-500 border-gray-800' : 'text-slate-300 border-slate-100'}`}>
                            Breakdown
                        </div>
                        <div className="grid gap-3">
                            {results.detailedGrades.map((sub, i) => (
                                <div key={i} className="flex justify-between items-center">
                                    <div className="space-y-0.5">
                                        <div className={`text-sm font-bold ${theme.isDark ? 'text-gray-200' : 'text-slate-800'}`}>{sub.name}</div>
                                        <div className="text-[9px] font-bold text-slate-400 uppercase">
                                            T: {sub.test.toFixed(2)} • E: {sub.exam.toFixed(2)}
                                        </div>
                                    </div>
                                    <div className={`text-base font-black ${sub.total >= 10 ? (theme.isDark ? 'text-white' : 'text-slate-900') : 'text-red-500'}`}>
                                        {sub.total.toFixed(2)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {averageVal < 10 && (
                        <div className="space-y-4 pt-6 border-t border-dashed border-slate-100">
                            <div className={`text-[10px] font-black uppercase tracking-widest text-red-400`}>
                                Recovery Statistics
                            </div>
                            <div className={`p-4 rounded-2xl bg-red-50/50 border border-red-100 space-y-3`}>
                                <p className="text-xs font-bold text-red-600">
                                    You need <span className="text-lg font-black">{pointsNeeded}</span> more weighted points to reach a 10.00 average.
                                </p>
                                <div className="grid gap-2">
                                    <div className="flex justify-between text-[10px] font-black uppercase text-red-400">
                                        <span>In a module (Coef 3)</span>
                                        <span className="text-red-600">+ {(pointsNeeded / 3).toFixed(2)} pts</span>
                                    </div>
                                    <div className="flex justify-between text-[10px] font-black uppercase text-red-400">
                                        <span>In a module (Coef 2)</span>
                                        <span className="text-red-600">+ {(pointsNeeded / 2).toFixed(2)} pts</span>
                                    </div>
                                    <div className="flex justify-between text-[10px] font-black uppercase text-red-400">
                                        <span>In a module (Coef 1)</span>
                                        <span className="text-red-600">+ {pointsNeeded} pts</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className={`pt-8 border-t text-center text-[9px] font-bold tracking-tighter ${theme.isDark ? 'border-gray-800 text-gray-700' : 'border-slate-50 text-slate-300'}`}>
                        ENSSEA GPA CALCULATOR • BY ADEM TACHI
                    </div>
                </div>

                <div className="mt-8 space-y-3">
                    <button
                        onClick={() => navigate('/calculate', { state: { yearId: data.yearId, specialty: data.specialtyName } })}
                        className={`w-full flex items-center justify-center gap-2 p-5 rounded-2xl font-black transition-all active:scale-95 border-2 ${theme.isDark ? 'border-gray-800 text-gray-400 hover:text-white hover:bg-gray-800' : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`}
                    >
                        <CalcIcon size={20} /> Modify Current GPA
                    </button>
                    <button
                        onClick={() => navigate('/calculate', { state: { yearId: data.yearId, specialty: data.specialtyName, reset: true } })}
                        className={`w-full flex items-center justify-center gap-2 p-5 rounded-2xl font-black text-white shadow-xl transition-all active:scale-95 ${theme.btnBg} ${theme.btnShadow}`}
                    >
                        <RefreshCw size={20} /> New Calculation
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Result;
