import { useState } from 'react';

export default function StartScreen({ questions, onStart, historico, onLimparHistorico, onRevisar }) {
    // Extrai temas únicos do banco de questões
    // Nota: Verifique se no seu questions.js o campo é 'theme' ou 'tema'
    const temas = [...new Set(questions.map((q) => q.theme || q.tema))];

    const [formData, setFormData] = useState({
        name: '',
        qtd: '10',
        tema: '',
        dificuldade: '',
        timer: true,
        embaralhar: true,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onStart(formData);
    };

    return (
        <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
                <h2 className="text-xl font-bold text-blue-900 mb-2">Bem-vindo(a) ao Simulado</h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                    Este simulado foi elaborado a partir das provas oficiais do <strong>ENADE/INEP</strong> para o curso de Bacharelado em Sistemas de Informação.
                </p>

                {/* Info Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    <div className="bg-blue-50/50 border-l-4 border-blue-600 p-4 rounded-r-xl">
                        <span className="block text-3xl font-black text-blue-900">{questions.length}</span>
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Questões no banco</span>
                    </div>
                    <div className="bg-green-50/50 border-l-4 border-green-600 p-4 rounded-r-xl">
                        <span className="block text-3xl font-black text-green-900">3</span>
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Anos de origem</span>
                    </div>
                    <div className="bg-purple-50/50 border-l-4 border-purple-600 p-4 rounded-r-xl">
                        <span className="block text-3xl font-black text-purple-900">{temas.length}</span>
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Temas cobertos</span>
                    </div>
                </div>

                {/* Config Form */}
                <form onSubmit={handleSubmit} className="space-y-4 border-t border-slate-100 pt-6">
                    <h3 className="text-base font-bold text-slate-800 mb-2">Configurar simulado</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Seu nome (opcional):</label>
                            <input
                                type="text"
                                maxLength={50}
                                placeholder="Ex: Maria Silva"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-sm"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Quantidade de questões:</label>
                            <select
                                value={formData.qtd}
                                onChange={(e) => setFormData({ ...formData, qtd: e.target.value })}
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-sm"
                            >
                                <option value="5">5 questões (~10 min)</option>
                                <option value="10">10 questões (~20 min)</option>
                                <option value="20">20 questões (~40 min)</option>
                                <option value={questions.length}>Todas as questões ({questions.length})</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Filtrar por tema:</label>
                            <select
                                value={formData.tema}
                                onChange={(e) => setFormData({ ...formData, tema: e.target.value })}
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-sm"
                            >
                                <option value="">Todos os temas</option>
                                {temas.map((t, idx) => (
                                    <option key={idx} value={t}>{t}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Filtrar por dificuldade:</label>
                            <select
                                value={formData.dificuldade}
                                onChange={(e) => setFormData({ ...formData, dificuldade: e.target.value })}
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-sm"
                            >
                                <option value="">Todas</option>
                                <option value="Fácil">Fácil</option>
                                <option value="Média">Média</option>
                                <option value="Difícil">Difícil</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-4 pt-2">
                        <label className="flex items-center gap-2 text-sm text-slate-600 select-none cursor-pointer">
                            <input
                                type="checkbox"
                                checked={formData.timer}
                                onChange={(e) => setFormData({ ...formData, timer: e.target.checked })}
                                className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
                            />
                            Ativar temporizador
                        </label>

                        <label className="flex items-center gap-2 text-sm text-slate-600 select-none cursor-pointer">
                            <input
                                type="checkbox"
                                checked={formData.embaralhar}
                                onChange={(e) => setFormData({ ...formData, embaralhar: e.target.checked })}
                                className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
                            />
                            Embaralhar questões
                        </label>
                    </div>

                    <button
                        type="submit"
                        className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg shadow-sm transition-all active:scale-[0.98]"
                    >
                        ▶ Iniciar Simulado
                    </button>
                </form>

                {/* Histórico local */}
                <div className="mt-8 pt-6 border-t border-slate-100">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-sm font-bold text-slate-700 flex items-center gap-2">
                            <span>📜</span> Histórico de tentativas
                        </h3>
                        {historico.length > 0 && (
                            <button
                                type="button"
                                onClick={onLimparHistorico}
                                className="text-xs font-semibold text-red-500 hover:text-red-700 transition-colors"
                            >
                                Limpar tudo
                            </button>
                        )}
                    </div>

                    <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                        {historico.length === 0 ? (
                            <p className="text-sm text-slate-400 italic text-center py-6">
                                Nenhum simulado realizado ainda neste dispositivo.
                            </p>
                        ) : (
                            historico.map((h, idx) => (
                                <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-hover hover:border-slate-300">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                                {new Date(h.data).toLocaleDateString('pt-BR')}
                                            </span>
                                            <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                                                {h.tema}
                                            </span>
                                        </div>
                                        <p className="text-sm font-bold text-slate-700">
                                            {h.nome} — <span className="text-blue-600">{h.acertos}/{h.qtd}</span> acertos ({h.pct}%)
                                        </p>
                                    </div>

                                    {/* Botão de Revisão */}
                                    {h.questoesOriginais && (
                                        <button
                                            type="button"
                                            onClick={() => onRevisar(h)}
                                            className="w-full sm:w-auto text-xs bg-white border border-slate-200 text-slate-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 px-4 py-2 rounded-lg font-bold transition-all shadow-sm flex items-center justify-center gap-2"
                                        >
                                            👁️ Revisar
                                        </button>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}