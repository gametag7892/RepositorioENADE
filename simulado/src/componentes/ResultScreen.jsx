import React from 'react';

export default function ResultScreen({ questions, userAnswers, totalTime, onRestart }) {
    // Cálculos de desempenho
    const acertos = questions.filter((q, idx) => userAnswers[idx] === q.answer).length;
    const porcentagem = Math.round((acertos / questions.length) * 100);

    const formatarTempo = (seg) => {
        const m = Math.floor(seg / 60).toString().padStart(2, '0');
        const s = Math.floor(seg % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    };

    const getStatus = (p) => {
        if (p >= 90) return { label: 'Excelente!', color: 'bg-green-100 text-green-800', border: 'border-green-500' };
        if (p >= 70) return { label: 'Bom desempenho!', color: 'bg-blue-100 text-blue-800', border: 'border-blue-500' };
        if (p >= 50) return { label: 'Regular', color: 'bg-yellow-100 text-yellow-800', border: 'border-yellow-500' };
        return { label: 'Precisa estudar mais', color: 'bg-red-100 text-red-800', border: 'border-red-500' };
    };

    const status = getStatus(porcentagem);

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-100 text-center">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Resultado Final</h2>

                {/* Círculo de Score */}
                <div className="relative inline-flex items-center justify-center w-32 h-32 mb-4">
                    <svg className="w-full h-full transform -rotate-90">
                        <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-slate-100" />
                        <circle
                            cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="10" fill="transparent"
                            strokeDasharray={364.4}
                            strokeDashoffset={364.4 - (364.4 * porcentagem) / 100}
                            className="text-blue-600 transition-all duration-1000 ease-out"
                        />
                    </svg>
                    <span className="absolute text-3xl font-black text-slate-800">{porcentagem}%</span>
                </div>

                <div className={`mt-2 px-6 py-1.5 rounded-full inline-block font-bold text-sm ${status.color}`}>
                    {status.label}
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-slate-50">
                    <div>
                        <span className="block text-2xl font-bold text-green-600">{acertos}</span>
                        <span className="text-xs font-medium text-slate-400 uppercase">Acertos</span>
                    </div>
                    <div>
                        <span className="block text-2xl font-bold text-red-500">{questions.length - acertos}</span>
                        <span className="text-xs font-medium text-slate-400 uppercase">Erros</span>
                    </div>
                    <div>
                        <span className="block text-2xl font-bold text-slate-700">{formatarTempo(totalTime)}</span>
                        <span className="text-xs font-medium text-slate-400 uppercase">Tempo</span>
                    </div>
                </div>
            </div>

            {/* Gabarito Comentado */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
                <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <span className="bg-slate-100 p-1.5 rounded-lg">📋</span> Gabarito Comentado
                </h3>

                <div className="space-y-4">
                    {questions.map((q, idx) => {
                        const isCorrect = userAnswers[idx] === q.answer;
                        const letterSelected = String.fromCharCode(65 + userAnswers[idx]);
                        const letterCorrect = String.fromCharCode(65 + q.answer);

                        return (
                            <div
                                key={idx}
                                className={`p-5 rounded-xl transition-all border ${isCorrect
                                        ? 'bg-green-100 border-green-200' // Equivalente ao seu --success-bg
                                        : 'bg-red-100 border-red-200'     // Equivalente ao seu --error-bg
                                    }`}
                            >
                                <div className="flex justify-between items-start mb-3">
                                    <h4 className={`font-bold text-sm ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                                        Questão {idx + 1}
                                    </h4>
                                    <span className={`text-[10px] font-black px-2 py-0.5 rounded uppercase ${isCorrect ? 'bg-green-200 text-green-900' : 'bg-red-200 text-red-900'
                                        }`}>
                                        {isCorrect ? 'Correta' : 'Incorreta'}
                                    </span>
                                </div>

                                <p className="text-sm text-slate-800 mb-4 font-medium leading-relaxed">
                                    {q.question}
                                </p>

                                <div className="space-y-2 bg-white/50 p-3 rounded-lg border border-black/5">
                                    {!isCorrect && (
                                        <p className="text-xs text-red-700 font-bold">
                                            ❌ Sua resposta: ({letterSelected}) {q.options[userAnswers[idx]]}
                                        </p>
                                    )}
                                    <p className="text-xs text-green-800 font-bold">
                                        ✅ Resposta correta: ({letterCorrect}) {q.options[q.answer]}
                                    </p>
                                </div>

                                <div className="mt-4 pt-3 border-t border-black/5">
                                    <p className="text-xs text-slate-700 leading-relaxed italic">
                                        <span className="font-bold not-italic text-slate-900">💡 Comentário:</span> {q.explanation}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <button
                onClick={onRestart}
                className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-4 rounded-xl transition-all shadow-lg active:scale-[0.98]"
            >
                🔄 Tentar Novamente
            </button>
        </div>
    );
}