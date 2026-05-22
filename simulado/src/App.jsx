import { useState, useEffect } from 'react';
import { QUESTIONS } from './questions';
import StartScreen from './componentes/StartScreen';
import QuizScreen from './componentes/QuizScreen';
import ResultScreen from './componentes/ResultScreen';

// Nome da chave para o localStorage (igual ao seu script.js original)
const STORAGE_KEY = 'simulado_enade_si_historico';

function App() {
  // Estados de navegação e dados
  const [screen, setScreen] = useState('START'); // START, QUIZ, RESULT
  const [config, setConfig] = useState({ name: '', qtd: 10, tema: '', dificuldade: '', timer: true, embaralhar: true });
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState({});
  const [totalTime, setTotalTime] = useState(0);
  const [historico, setHistorico] = useState([]);

  // Carregar histórico do localStorage ao iniciar
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setHistorico(JSON.parse(saved));
    }
  }, []);

  // Função para iniciar o Simulado (Equivalente ao iniciarSimulado do seu script.js)
  const handleStartQuiz = (setup) => {
    setConfig(setup);

    let list = [...QUESTIONS];

    // Aplicar Filtros
    if (setup.tema) {
      list = list.filter(q => q.theme === setup.tema);
    }
    if (setup.dificuldade) {
      list = list.filter(q => q.difficulty === setup.dificuldade);
    }

    // Embaralhar (Lógica idêntica ao seu shuffle)
    if (setup.embaralhar) {
      list.sort(() => Math.random() - 0.5);
    }

    // Limitar quantidade
    const finalSelection = list.slice(0, parseInt(setup.qtd));

    setFilteredQuestions(finalSelection);
    setUserAnswers({});
    setScreen('QUIZ');
  };

  // Função para finalizar e salvar resultado
  const handleFinishQuiz = (timeInSeconds) => {
    setTotalTime(timeInSeconds);

    // Calcular acertos para o histórico
    const acertos = filteredQuestions.filter((q, idx) => userAnswers[idx] === q.answer).length;
    const porcentagem = Math.round((acertos / filteredQuestions.length) * 100);

    const novaTentativa = {
      data: new Date().toISOString(),
      nome: config.name || 'Anônimo',
      qtd: filteredQuestions.length,
      acertos: acertos,
      pct: porcentagem,
      tempo: timeInSeconds,
      tema: config.tema || 'Todos',
      dif: config.dificuldade || 'Todas',
      // Mudei isso:
      questoesOriginais: filteredQuestions,
      respostasDadas: userAnswers
    };

    const novoHistorico = [novaTentativa, ...historico].slice(0, 20);
    setHistorico(novoHistorico);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(novoHistorico));

    setScreen('RESULT');
  };

  const limparHistorico = () => {
    setHistorico([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  const revisarSimulado = (tentativa) => {
    setFilteredQuestions(tentativa.questoesOriginais);
    setUserAnswers(tentativa.respostasDadas);
    setTotalTime(tentativa.tempo);
    setScreen('RESULT');
  };

  // E passe ela para o StartScreen no return do App.jsx:
  {
    screen === 'START' && (
      <StartScreen
        questions={QUESTIONS}
        onStart={handleStartQuiz}
        historico={historico}
        onLimparHistorico={limparHistorico}
        onRevisar={revisarSimulado} // Nova prop
      />
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased text-slate-800">
      <header className="bg-gradient-to-r from-[#1F4E78] to-[#2E75B6] text-white py-6 shadow-md">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-2xl font-bold">📚 Simulado ENADE</h1>
          <p className="text-blue-100 text-sm opacity-90">Bacharelado em Sistemas de Informação</p>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8">
        {screen === 'START' && (
          <StartScreen
            questions={QUESTIONS}
            onStart={handleStartQuiz}
            historico={historico}
            onLimparHistorico={limparHistorico}
            onRevisar={revisarSimulado} // Garanta que esta linha esteja aqui
          />
        )}

        {screen === 'QUIZ' && (
          <QuizScreen
            questions={filteredQuestions}
            userAnswers={userAnswers}
            setUserAnswers={setUserAnswers}
            useTimer={config.timer}
            onFinish={handleFinishQuiz}
          />
        )}

        {screen === 'RESULT' && (
          <ResultScreen
            questions={filteredQuestions}
            userAnswers={userAnswers}
            totalTime={totalTime}
            onRestart={() => setScreen('START')}
          />
        )}
      </main>

      <footer className="bg-[#243B53] text-[#cdd9e4] py-6 text-center text-xs">
        <p>Simulado ENADE — Sistemas de Informação</p>
        <p className="mt-1 opacity-70">Trabalho Final de Redes 2</p>
      </footer>
    </div>
  );
}

export default App;