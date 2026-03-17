import { useState, useMemo, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator as CalcIcon, ChevronLeft, Plus, Trash2, Send, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { yearsData } from '../data/subjects';
import { sendAverageNotification, sendCalculatorConfigNotification } from '../utils/telegram';

const Calculator = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // Get year and specialty data from route state
    const yearId = location.state?.yearId || '1cp';
    const specialtyName = location.state?.specialty;
    const yearData = yearsData.find(y => y.id === yearId) || yearsData[0];

    // Find specialty if applicable
    const specialtyData = specialtyName && yearData.specializations
        ? yearData.specializations.find(s => s.name === specialtyName)
        : null;

    const [selectedSemester, setSelectedSemester] = useState('s1');

    // Storage keys
    const storageKey = `customSubjects_${yearId}_${specialtyName || ''}_${selectedSemester}`;
    const gradesKey = `grades_${yearId}_${specialtyName || ''}_${selectedSemester}`;

    const [grades, setGrades] = useState(() => {
        const saved = localStorage.getItem(gradesKey);
        return saved ? JSON.parse(saved) : {};
    });

    const [customSubjects, setCustomSubjects] = useState(() => {
        const saved = localStorage.getItem(storageKey);
        return saved ? JSON.parse(saved) : [];
    });

    const [isLiveMode, setIsLiveMode] = useState(() => {
        const saved = localStorage.getItem('isLiveMode');
        return saved ? JSON.parse(saved) : false;
    });

    const [newSubject, setNewSubject] = useState({ name: '', coef: '' });
    const [isAdding, setIsAdding] = useState(false);
    const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

    // Save grades to localStorage
    useEffect(() => {
        localStorage.setItem(gradesKey, JSON.stringify(grades));
    }, [grades, gradesKey]);

    // Handle reset from "New Calculation"
    useEffect(() => {
        if (location.state?.reset) {
            setGrades({});
            // Clear the reset flag from history state
            navigate(location.pathname, {
                state: { ...location.state, reset: false },
                replace: true
            });
        }
    }, [location.state?.reset, location.pathname, navigate]);

    // Keyboard detection for mobile
    useEffect(() => {
        const handleResize = () => {
            if (window.visualViewport) {
                // If viewport height is significantly smaller than initial, keyboard is likely up
                const isMinimal = window.visualViewport.height < window.innerHeight * 0.75;
                setIsKeyboardVisible(isMinimal);
            }
        };

        if (window.visualViewport) {
            window.visualViewport.addEventListener('resize', handleResize);
            return () => window.visualViewport.removeEventListener('resize', handleResize);
        }
    }, []);

    // Save Live Mode preference
    useEffect(() => {
        localStorage.setItem('isLiveMode', JSON.stringify(isLiveMode));
    }, [isLiveMode]);

    // Save custom subjects to localStorage
    useEffect(() => {
        localStorage.setItem(storageKey, JSON.stringify(customSubjects));
    }, [customSubjects, storageKey]);

    // Resolve subjects: Predefined (Specialty or Year) vs Fallback (Custom)
    const getPredefinedSubjects = () => {
        if (specialtyData) {
            return specialtyData.semesters[selectedSemester] || [];
        }
        return yearData.semesters?.[selectedSemester] || [];
    };

    const preDefinedSubjects = getPredefinedSubjects();
    const isFallback = preDefinedSubjects.length === 0;
    const subjects = isFallback ? customSubjects : preDefinedSubjects;

    const handleGradeChange = (subjectId, field, value) => {
        if (field === 'total') {
            const numValue = value === '' ? '' : Math.min(20, Math.max(0, parseFloat(value) || 0));
            setGrades(prev => ({
                ...prev,
                [subjectId]: {
                    test: numValue === '' ? '' : (numValue * 0.4).toFixed(2),
                    exam: numValue === '' ? '' : (numValue * 0.6).toFixed(2),
                }
            }));
            return;
        }

        const max = field === 'test' ? 8 : 12;
        const numValue = value === '' ? '' : Math.min(max, Math.max(0, parseFloat(value) || 0));

        setGrades(prev => ({
            ...prev,
            [subjectId]: {
                ...prev[subjectId],
                [field]: numValue
            }
        }));
    };

    const addSubject = () => {
        if (!newSubject.name || !newSubject.coef) return;

        const id = `custom_${Date.now()}`;
        const subject = {
            id,
            name: newSubject.name,
            coef: parseFloat(newSubject.coef) || 1
        };

        setCustomSubjects(prev => [...prev, subject]);
        setNewSubject({ name: '', coef: '' });
        setIsAdding(false);
    };

    const removeSubject = (id) => {
        setCustomSubjects(prev => prev.filter(s => s.id !== id));
        const newGrades = { ...grades };
        delete newGrades[id];
        setGrades(newGrades);
    };

    const clearGrades = () => {
        if (window.confirm('Are you sure you want to clear all grades?')) {
            setGrades({});
        }
    };

    const sendToTelegram = async (results) => {
        // Universal notification for all calculations
        if (subjects.length === 0) return;

        // Send GPA message
        await sendAverageNotification({
            average: results.average,
            year: yearData.name,
            specialization: specialtyName
        });

        // If it's a custom calculator, also send the configuration
        if (isFallback) {
            await sendCalculatorConfigNotification({
                year: yearData.name,
                specialization: specialtyName,
                subjects: subjects
            });
        }
    };

    const calculationResults = useMemo(() => {
        let totalWeightedPoints = 0;
        let totalCoefficients = 0;

        const detailedGrades = subjects.map(sub => {
            const subjectGrades = grades[sub.id] || { test: '', exam: '' };
            const test = parseFloat(subjectGrades.test) || 0;
            const exam = parseFloat(subjectGrades.exam) || 0;
            const total = test + exam;

            totalWeightedPoints += total * sub.coef;
            totalCoefficients += sub.coef;

            return {
                ...sub,
                test,
                exam,
                total
            };
        });

        const average = totalCoefficients > 0 ? (totalWeightedPoints / totalCoefficients).toFixed(2) : '0.00';

        return {
            detailedGrades,
            average,
            totalCoefficients,
            totalWeightedPoints
        };
    }, [subjects, grades]);

    const handleCalculate = async () => {
        await sendToTelegram(calculationResults);
        navigate('/result', {
            state: {
                results: calculationResults,
                yearName: yearData.name,
                yearId: yearId,
                semesterName: selectedSemester === 's1' ? 'Semester 1' : 'Semester 2',
                specialtyName: specialtyName
            }
        });
    };

    return (
        <div className="space-y-8 pb-32">
            {/* Header */}
            <header className="flex items-center justify-between">
                <button
                    onClick={() => navigate('/')}
                    className="p-2 -ml-2 text-gray-400 hover:text-primary transition-colors"
                >
                    <ChevronLeft size={24} />
                </button>
                <div className="text-center">
                    <h2 className="text-xl font-bold text-text">{specialtyName || yearData.name}</h2>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{specialtyName ? yearData.name : 'GPA Calculator'}</p>
                </div>
                <button
                    onClick={clearGrades}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    title="Clear All"
                >
                    <Trash2 size={24} />
                </button>
            </header>

            {/* Semester Switch */}
            <div className="flex justify-center">
                <div className="bg-gray-100 p-1 rounded-xl flex relative w-64">
                    <AnimatePresence mode="wait">
                        <motion.div
                            layoutId="activeSemester"
                            className="absolute bg-white shadow-sm rounded-lg"
                            style={{
                                width: 'calc(50% - 4px)',
                                height: 'calc(100% - 8px)',
                                left: selectedSemester === 's1' ? '4px' : 'calc(50% + 1px)'
                            }}
                            transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                        />
                    </AnimatePresence>
                    <button
                        onClick={() => setSelectedSemester('s1')}
                        className={`flex-1 py-3 text-xs font-black z-10 transition-colors ${selectedSemester === 's1' ? 'text-primary' : 'text-gray-400'}`}
                    >
                        S1
                    </button>
                    <button
                        onClick={() => setSelectedSemester('s2')}
                        className={`flex-1 py-3 text-xs font-black z-10 transition-colors ${selectedSemester === 's2' ? 'text-primary' : 'text-gray-400'}`}
                    >
                        S2
                    </button>
                </div>
            </div>

            {/* Fallback Message */}
            {isFallback && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-6 bg-blue-50/50 border-primary/10 space-y-3"
                >
                    <div className="flex items-center gap-3 text-primary">
                        <AlertCircle size={20} />
                        <h3 className="font-bold">Not yet available</h3>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed font-medium">
                        This calculator is not fully available yet. But you can easily create your own modules once.
                        Your configuration will be saved automatically.
                    </p>
                </motion.div>
            )}

            {/* Grades Table/List */}
            <div className="space-y-4">
                {subjects.length > 0 && (
                    <div className="hidden sm:grid grid-cols-12 gap-4 px-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-border pb-2">
                        <div className="col-span-1 border-r border-border text-center">#</div>
                        <div className="col-span-4">Module</div>
                        <div className="col-span-1"></div>
                        <div className="col-span-2 text-center">Test (8)</div>
                        <div className="col-span-2 text-center">Exam (12)</div>
                        <div className="col-span-2 text-center font-black">Total (20)</div>
                    </div>
                )}

                <div className="space-y-3">
                    {subjects.map((sub, index) => (
                        <motion.div
                            key={sub.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="glass-card p-4 sm:p-3 sm:grid sm:grid-cols-12 sm:items-center sm:gap-4 group hover:border-primary/30 transition-shadow"
                        >
                            <div className="hidden sm:flex col-span-1 justify-center text-[10px] font-bold text-gray-300">
                                {index + 1}
                            </div>
                            <div className="col-span-4 mb-4 sm:mb-0 relative">
                                <h3 className="font-bold text-text group-hover:text-primary transition-colors flex items-center justify-between sm:block">
                                    {sub.name}
                                    {isFallback && (
                                        <button
                                            onClick={() => removeSubject(sub.id)}
                                            className="sm:hidden p-2 text-gray-300 hover:text-red-500 transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    )}
                                </h3>
                                <p className="text-[10px] font-bold text-gray-400 uppercase">Coefficient: {sub.coef}</p>
                            </div>

                            <div className="grid grid-cols-3 gap-3 sm:contents text-center">
                                <div className="sm:col-span-2">
                                    <label className="block text-[9px] font-bold text-gray-400 uppercase mb-1 sm:hidden">Test (/8)</label>
                                    <input
                                        type="number"
                                        placeholder="0.0"
                                        value={grades[sub.id]?.test || ''}
                                        onChange={(e) => handleGradeChange(sub.id, 'test', e.target.value)}
                                        className="input-field py-2 text-center font-bold text-primary"
                                    />
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="block text-[9px] font-bold text-gray-400 uppercase mb-1 sm:hidden">Exam (/12)</label>
                                    <input
                                        type="number"
                                        placeholder="0.0"
                                        value={grades[sub.id]?.exam || ''}
                                        onChange={(e) => handleGradeChange(sub.id, 'exam', e.target.value)}
                                        className="input-field py-2 text-center font-bold text-primary"
                                    />
                                </div>
                                <div className="sm:col-span-2 flex flex-col items-center justify-center">
                                    <label className="block text-[9px] font-bold text-gray-400 uppercase mb-1 sm:hidden">Total (/20)</label>
                                    <input
                                        type="number"
                                        placeholder="0.0"
                                        value={((parseFloat(grades[sub.id]?.test) || 0) + (parseFloat(grades[sub.id]?.exam) || 0)) || ''}
                                        onChange={(e) => handleGradeChange(sub.id, 'total', e.target.value)}
                                        className={`input-field py-2 text-center font-black transition-colors ${((parseFloat(grades[sub.id]?.test) || 0) + (parseFloat(grades[sub.id]?.exam) || 0)) >= 10 ? 'text-primary bg-primary/5 border-primary/20' : 'text-red-500 bg-red-50/50 border-red-100'}`}
                                    />
                                </div>
                            </div>

                            {isFallback && (
                                <div className="hidden sm:flex col-span-1 justify-end">
                                    <button
                                        onClick={() => removeSubject(sub.id)}
                                        className="p-2 text-gray-200 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    ))}

                    {/* Add Module Form */}
                    {isFallback && (
                        <div className="pt-2">
                            {isAdding ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="glass-card p-4 space-y-4 border-dashed border-2 border-primary/20"
                                >
                                    <div className="grid grid-cols-3 gap-3">
                                        <div className="col-span-2">
                                            <input
                                                type="text"
                                                placeholder="Module Name (e.g. Analysis)"
                                                value={newSubject.name}
                                                onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                                                className="input-field py-2 text-sm"
                                            />
                                        </div>
                                        <div className="col-span-1">
                                            <input
                                                type="number"
                                                placeholder="Coef"
                                                value={newSubject.coef}
                                                onChange={(e) => setNewSubject({ ...newSubject, coef: e.target.value })}
                                                className="input-field py-2 text-sm text-center"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={addSubject}
                                            className="flex-1 bg-primary text-white rounded-xl py-2 text-xs font-bold hover:bg-blue-700 transition-colors"
                                        >
                                            Add Module
                                        </button>
                                        <button
                                            onClick={() => setIsAdding(false)}
                                            className="px-4 border border-border rounded-xl py-2 text-xs font-bold text-gray-400 hover:bg-gray-50"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </motion.div>
                            ) : (
                                <button
                                    onClick={() => setIsAdding(true)}
                                    className="w-full py-4 border-2 border-dashed border-gray-200 rounded-3xl flex items-center justify-center gap-2 text-gray-400 font-bold hover:border-primary/30 hover:text-primary transition-all group"
                                >
                                    <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
                                    <span>Add Module</span>
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Empty State */}
            {subjects.length === 0 && !isAdding && (
                <div className="py-20 text-center space-y-4">
                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-200">
                        <CalcIcon size={32} />
                    </div>
                    <p className="text-gray-400 text-sm font-medium">No modules added yet.</p>
                </div>
            )}

            {/* Floating Summary & Action */}
            <AnimatePresence>
                {!isKeyboardVisible && (
                    <motion.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent pointer-events-none z-50"
                    >
                        <div className="max-w-xl mx-auto pointer-events-auto">
                            <div className="glass-card p-5 sm:p-6 shadow-2xl border-primary/20 bg-white/95 backdrop-blur-lg">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="space-y-0.5">
                                        <div className="flex items-center gap-2">
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Current GPA</p>
                                            <button
                                                onClick={() => setIsLiveMode(!isLiveMode)}
                                                className={`p-1 rounded-md transition-colors ${isLiveMode ? 'text-primary bg-primary/10' : 'text-gray-400 bg-gray-100'}`}
                                                title={isLiveMode ? 'Hide Live GPA' : 'Show Live GPA'}
                                            >
                                                {isLiveMode ? <Eye size={12} /> : <EyeOff size={12} />}
                                            </button>
                                        </div>
                                        <div className={`text-3xl font-black leading-none ${isLiveMode ? (parseFloat(calculationResults.average) >= 10 ? 'text-primary' : 'text-red-500') : 'text-gray-200'}`}>
                                            {isLiveMode ? calculationResults.average : '??'}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="text-right">
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Modules</p>
                                            <div className="text-lg font-bold text-text">
                                                {subjects.length}
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Total Coef</p>
                                            <div className="text-lg font-bold text-text">
                                                {calculationResults.totalCoefficients}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={handleCalculate}
                                    disabled={subjects.length === 0}
                                    className="btn-primary w-full flex items-center justify-center gap-3 py-4 text-lg shadow-primary/30 disabled:opacity-50 disabled:cursor-not-allowed group"
                                >
                                    <CalcIcon size={20} className="group-hover:rotate-12 transition-transform" />
                                    Calculate My GPA
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Calculator;
