export const yearsData = [
    {
        id: '1cp',
        name: '1st Year Preparatory',
        semesters: {
            s1: [
                { id: 'alg', name: 'Algebra', coef: 3 },
                { id: 'math_an', name: 'Mathematical Analysis', coef: 3 },
                { id: 'stat', name: 'Statistics', coef: 2 },
                { id: 'fin_acc', name: 'Financial Accounting', coef: 2 },
                { id: 'gen_econ', name: 'General Economics', coef: 2 },
                { id: 'comp_sci', name: 'Computer Science', coef: 2 },
                { id: 'eng', name: 'English', coef: 1 },
                { id: 'fr', name: 'French', coef: 1 },
                { id: 'phil', name: 'Philosophy', coef: 1 },
                { id: 'pub_law', name: 'Public Law', coef: 1 },
            ],
            s2: [
                { id: 'alg2', name: 'Algebra II', coef: 3 },
                { id: 'math_an2', name: 'Mathematical Analysis II', coef: 3 },
                { id: 'stat2', name: 'Statistics II', coef: 2 },
                { id: 'fin_acc2', name: 'Financial Accounting II', coef: 2 },
                { id: 'gen_econ2', name: 'General Economics II', coef: 2 },
                { id: 'comp_sci2', name: 'Computer Science II', coef: 2 },
                { id: 'eng2', name: 'English II', coef: 1 },
                { id: 'fr2', name: 'French II', coef: 1 },
                { id: 'civics', name: 'Civics', coef: 1 },
                { id: 'his', name: 'History of Economic Thought', coef: 1 },
            ],
        },
    },
    {
        id: '2cp',
        name: '2nd Year Preparatory',
        semesters: {
            s1: [
                { id: 'algebra_s3', name: 'Algebra', coef: 3 },
                { id: 'probability_s3', name: 'Probability', coef: 3 },
                { id: 'analytical_math_s3', name: 'Analytical Mathematics', coef: 3 },
                { id: 'financial_analysis_s3', name: 'Financial Analysis', coef: 2 },
                { id: 'microeconomics_s3', name: 'Microeconomics', coef: 2 },
                { id: 'computer_science_s3', name: 'Computer Science', coef: 2 },
                { id: 'english_s3', name: 'English', coef: 1 },
                { id: 'french_s3', name: 'French', coef: 1 },
                { id: 'geography_s3', name: 'Geography', coef: 1 },
            ],
            s2: [
                { id: 'algebra_s4', name: 'Algebra', coef: 3 },
                { id: 'probability_s4', name: 'Probability', coef: 3 },
                { id: 'analytical_math_s4', name: 'Analytical Mathematics', coef: 3 },
                { id: 'analytical_accounting_s4', name: 'Analytical Accounting', coef: 2 },
                { id: 'microeconomics_s4', name: 'Microeconomics', coef: 2 },
                { id: 'computer_science_s4', name: 'Computer Science', coef: 2 },
                { id: 'english_s4', name: 'English', coef: 1 },
                { id: 'french_s4', name: 'French', coef: 1 },
                { id: 'history_s4', name: 'History', coef: 1 },
            ]
        },
    },
    {
        id: '3cs',
        name: '3rd Year Common Lessons',
        semesters: {
            s1: [
                { id: 'dynamic_math_s5', name: 'Dynamic Mathematics', coef: 3 },
                { id: 'stat_math_s5', name: 'Mathematical Statistics', coef: 3 },
                { id: 'national_accounting_s5', name: 'National Accounting', coef: 2 },
                { id: 'microeconomics_s5', name: 'Microeconomics', coef: 2 },
                { id: 'linear_programming_s5', name: 'Linear Programming', coef: 2 },
                { id: 'english_s5', name: 'English', coef: 1 },
                { id: 'programming_s5', name: 'Programming', coef: 1 },
                { id: 'entrepreneurship_s5', name: 'Entrepreneurship', coef: 1 },
                { id: 'economy_of_algeria_s5', name: 'Economy of Algeria', coef: 1 },
                { id: 'monetary_economics_s5', name: 'Monetary Economics', coef: 1 },
            ],
            s2: [
                { id: 'time_series_s6', name: 'Série temporelle', coef: 3 },
                { id: 'econometrics_s6', name: 'Économètrie', coef: 3 },
                { id: 'optimization_s6', name: 'Méthode d’optimisation', coef: 3 },
                { id: 'macro_adv_s6', name: 'Macro économie', coef: 2 },
                { id: 'econ_history_s6', name: 'Histoire des faits économiques', coef: 1 },
                { id: 'intl_econ_relations_s6', name: 'Relations extérieurs', coef: 1 },
                { id: 'public_finance_s6', name: 'Finance publique', coef: 2 },
                { id: 'programming_s6', name: 'Programmation', coef: 1 },
                { id: 'english_s6', name: 'Anglais', coef: 1 },
            ]
        },
    },
    {
        id: '4cs',
        name: '4th Year Specializations',
        specializations: [
            {
                id: 'stats_data_science',
                name: 'Statistics and Data Science',
                semesters: {
                    s1: [
                        { id: 'ml', name: 'Machine Learning', coef: 3 },
                        { id: 'big_data', name: 'Big Data Architecture', coef: 3 },
                        { id: 'prog_r', name: 'Programming with R', coef: 2 },
                        { id: 'deep_learning', name: 'Deep Learning', coef: 2 },
                    ],
                    s2: []
                }
            },
            {
                id: 'finance_actuarial',
                name: 'Finance and Actuarial Science',
                semesters: {
                    s1: [
                        { id: 'fin_math', name: 'Financial Mathematics', coef: 3 },
                        { id: 'risk_mgmt', name: 'Risk Management', coef: 3 },
                        { id: 'insurance', name: 'Insurance Mathematics', coef: 2 },
                    ],
                    s2: []
                }
            },
            {
                id: 'applied_stats',
                name: 'Applied Statistics',
                semesters: { s1: [], s2: [] }
            },
            {
                id: 'stats_econ_foresight',
                name: 'Statistics and Economics Foresight',
                semesters: { s1: [], s2: [] }
            },
            {
                id: 'demography',
                name: 'Demography and Population Science',
                semesters: { s1: [], s2: [] }
            }
        ]
    },
    {
        id: '5cs',
        name: '5th Year Specializations',
        specializations: [
            {
                id: 'applied_econ_foresight_5',
                name: 'Applied Economics and Foresight',
                semesters: {
                    s1: [],
                    s2: []
                }
            },
            {
                id: 'stats_econ_foresight_5',
                name: 'Statistics and Economics Foresight',
                semesters: { s1: [], s2: [] }
            },
            {
                id: 'finance_actuarial_5',
                name: 'Finance and Actuarial Science',
                semesters: { s1: [], s2: [] }
            },
            {
                id: 'applied_stats_5',
                name: 'Applied Statistics',
                semesters: { s1: [], s2: [] }
            },
            {
                id: 'stats_data_science_5',
                name: 'Statistics and Data Science',
                semesters: { s1: [], s2: [] }
            },
            {
                id: 'demography_5',
                name: 'Demography and Population Science',
                semesters: { s1: [], s2: [] }
            }
        ]
    },
];
