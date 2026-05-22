import { useState, useEffect } from 'react';

export default function QuizScreen({ questions, userAnswers, setUserAnswers, useTimer, onFinish }) {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [timeLeft, setTimeLeft] = useState(questions.length * 120); // 2 min por questão
    const [startTime] = useState(Math.floor(Date.now() / 1000));

    // Efeito para o Temporizador
    useEffect(() => {
        if (!useTimer) return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    handleFinish();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [useTimer]);

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    };

    const handleSelect = (optionIdx) => {
        setUserAnswers({ ...userAnswers, [currentIdx]: optionIdx });
    };

    const handleFinish = () => {
        const endTime = Math.floor(Date.now() / 1000);
        onFinish(endTime - startTime);
    };

    const q = questions[currentIdx];
    const progress = ((currentIdx + 1) / questions.length) * 100;

    return (
        <div className="space-y-4">
            {/* Header do Quiz */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-bold text-slate-500">Questão {currentIdx + 1} de {questions.length}</span>
                    <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2.5 py-1 rounded-full">{q.theme}</span>
                    <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2.5 py-1 rounded-full">{q.difficulty}</span>
                </div>

                {useTimer && (
                    <div className={`font-mono text-lg font-bold px-3 py-1 border-2 rounded-lg transition-colors ${timeLeft < 60 ? 'border-red-500 text-red-600 animate-pulse' : 'border-blue-900 text-blue-900'}`}>
                        ⏱ {formatTime(timeLeft)}
                    </div>
                )}
            </div>

            {/* Barra de Progresso */}
            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                    className="h-full bg-gradient-to-r from-blue-600 to-green-500 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>

            {/* Card da Questão */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
                <h2 className="text-lg font-medium text-slate-800 leading-relaxed mb-1 whitespace-pre-wrap">
                    {q.question}
                </h2>
                <p className="text-xs text-slate-400 italic mb-6">{q.origem}</p>

                <div className="space-y-3">
                    {q.options.map((option, idx) => {
                        const letter = String.fromCharCode(65 + idx);
                        const isSelected = userAnswers[currentIdx] === idx;

                        return (
                            <button
                                key={idx}
                                onClick={() => handleSelect(idx)}
                                className={`w-full flex items-start gap-3 p-4 border-2 rounded-xl text-left transition-all group ${isSelected
                                        ? 'bg-blue-50 border-blue-500 shadow-sm'
                                        : 'border-slate-100 hover:border-slate-300 hover:bg-slate-50'
                                    }`}
                            >
                                <span className={`font-bold ${isSelected ? 'text-blue-600' : 'text-blue-400 group-hover:text-blue-600'}`}>
                                    {letter})
                                </span>
                                <span className={isSelected ? 'text-blue-900 font-medium' : 'text-slate-600'}>
                                    {option}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Navegação */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100">
                    <button
                        disabled={currentIdx === 0}
                        onClick={() => setCurrentIdx(currentIdx - 1)}
                        className="px-4 py-2 text-sm font-bold text-slate-500 hover:text-slate-700 disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                        ← Anterior
                    </button>

                    {currentIdx < questions.length - 1 ? (
                        <button
                            onClick={() => setCurrentIdx(currentIdx + 1)}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-bold transition-all"
                        >
                            Próxima →
                        </button>
                    ) : (
                        <button
                            onClick={handleFinish}
                            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-bold transition-all shadow-md shadow-green-200"
                        >
                            Finalizar Simulado ✓
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}