
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameState, Character, ProblemType, GameMessage, Problem, LootItem } from './types';
import { INITIAL_ENERGY, MAX_ENERGY, MISSIONS, RANKS, LOOT_TABLE } from './constants';
import { generateWordProblem } from './services/geminiService';
import StatusBar from './components/StatusBar';
import GameLog from './components/GameLog';
import InputBar from './components/InputBar';

export default function App() {
  const [gameState, setGameState] = useState<GameState>(GameState.START_SCREEN);
  const [messages, setMessages] = useState<GameMessage[]>([]);
  const [energy, setEnergy] = useState(INITIAL_ENERGY);
  const [rank, setRank] = useState(RANKS[0]);
  const [inventory, setInventory] = useState<LootItem[]>([]);
  
  const [currentMissionIndex, setCurrentMissionIndex] = useState(0);
  const [problemsSolved, setProblemsSolved] = useState(0);
  const [currentProblem, setCurrentProblem] = useState<Problem | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = document.getElementById('background-music') as HTMLAudioElement;
    if (audioRef.current) {
        audioRef.current.volume = 0.2; // A bit quieter for background
    }
  }, []);

  const addMessage = useCallback((character: Character, text: string, isProblem: boolean = false) => {
    setMessages(prev => [...prev, { character, text, isProblem }]);
  }, []);

  const resetGame = useCallback(() => {
    setGameState(GameState.START_SCREEN);
    setMessages([]);
    setEnergy(INITIAL_ENERGY);
    setRank(RANKS[0]);
    setInventory([]);
    setCurrentMissionIndex(0);
    setProblemsSolved(0);
    setCurrentProblem(null);
    setIsLoading(false);
    
    addMessage(Character.ASTROBOT, "🚀 Добро пожаловать в SPACE MATH: Rise of the Star Hero!\nТебя вызывает Космическая Академия. Звёзды тускнеют, и только ты можешь вернуть им свет.\nЯ — АстроБот 🤖, твой спутник и друг.\n\nГотов начать первую миссию?\nОтвечай: Да или Готов!");
  }, [addMessage]);
  
  useEffect(() => {
    resetGame();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (energy <= 0 && gameState !== GameState.GAME_OVER) {
      setGameState(GameState.GAME_OVER);
      addMessage(Character.SYSTEM, "💥 КРИТИЧЕСКАЯ ОШИБКА! 💥\nЭнергия корабля на нуле. Связь прервана...\n\nИгра окончена.");
    }
  }, [energy, addMessage, gameState]);

  const generateNewProblem = useCallback(async () => {
    setIsLoading(true);
    const mission = MISSIONS[currentMissionIndex];
    let newProblem: Problem;

    switch(mission.problemType) {
        case ProblemType.ADDITION: {
            const a = Math.floor(Math.random() * 20) + 1;
            const b = Math.floor(Math.random() * 20) + 1;
            newProblem = { question: `Сколько будет ${a} + ${b}?`, answer: a + b };
            break;
        }
        case ProblemType.ADD_SUBTRACT: {
            const a = Math.floor(Math.random() * 30) + 10;
            const b = Math.floor(Math.random() * a) + 1;
            if (Math.random() > 0.5) {
                newProblem = { question: `Сколько будет ${a} + ${b}?`, answer: a + b };
            } else {
                newProblem = { question: `Сколько будет ${a} - ${b}?`, answer: a - b };
            }
            break;
        }
        case ProblemType.MULTIPLY_DIVIDE: {
             if (Math.random() > 0.5) {
                const a = Math.floor(Math.random() * 9) + 2;
                const b = Math.floor(Math.random() * 9) + 2;
                newProblem = { question: `Сколько будет ${a} × ${b}?`, answer: a * b };
            } else {
                const b = Math.floor(Math.random() * 9) + 2;
                const answer = Math.floor(Math.random() * 9) + 2;
                const a = b * answer;
                newProblem = { question: `Сколько будет ${a} ÷ ${b}?`, answer };
            }
            break;
        }
        case ProblemType.WORD_PROBLEM:
        case ProblemType.FINAL_BOSS: {
            addMessage(Character.SYSTEM, 'Генерация зашифрованного задания от Gemini...');
            const problemData = await generateWordProblem();
            newProblem = { question: problemData.problem, answer: problemData.answer };
            break;
        }
        default:
             newProblem = { question: '1+1?', answer: 2 };
    }
    
    setCurrentProblem(newProblem);
    if (mission.problemType === ProblemType.FINAL_BOSS) {
        addMessage(Character.NECRON, newProblem.question, true);
    } else {
        addMessage(Character.ASTROBOT, `Задание ${problemsSolved + 1} из ${mission.problemsToSolve}:\n\n${newProblem.question}`, true);
    }
    setIsLoading(false);
  }, [currentMissionIndex, problemsSolved, addMessage]);


  const startMission = useCallback(() => {
    const mission = MISSIONS[currentMissionIndex];
    setGameState(GameState.IN_MISSION);
    addMessage(Character.ASTROBOT, `Отлично! Начинаем миссию: "${mission.name}". ${mission.description}`);
    setProblemsSolved(0);
    generateNewProblem();
  }, [currentMissionIndex, addMessage, generateNewProblem]);

  const handleLoot = useCallback(() => {
    if (Math.random() < 0.6) { // 60% chance to get loot
        const loot = LOOT_TABLE[Math.floor(Math.random() * LOOT_TABLE.length)];
        addMessage(Character.SYSTEM, `✨ Вы получили предмет: ${loot.item}!\n${loot.effect}`);
        
        switch(loot.item) {
            case LootItem.STAR_SPARKLE:
                setEnergy(prev => Math.min(MAX_ENERGY, prev + 5));
                break;
            case LootItem.MIND_CRYSTAL:
                if(!inventory.includes(LootItem.MIND_CRYSTAL)) {
                    setInventory(prev => [...prev, loot.item]);
                }
                break;
            default:
                 if(!inventory.includes(loot.item)) {
                    setInventory(prev => [...prev, loot.item]);
                }
        }
    }
  }, [addMessage, inventory]);

  const handleCorrectAnswer = useCallback(() => {
    addMessage(Character.ASTROBOT, '✅ Отлично! Ответ верный! Системы в норме.');
    setEnergy(prev => Math.min(MAX_ENERGY, prev + 2));
    
    const newProblemsSolved = problemsSolved + 1;
    setProblemsSolved(newProblemsSolved);

    const mission = MISSIONS[currentMissionIndex];

    if (newProblemsSolved >= mission.problemsToSolve) {
        if (gameState === GameState.FINAL_BATTLE) {
            setGameState(GameState.VICTORY);
            setRank(mission.rankAwarded);
            addMessage(Character.NECRON, 'НЕЕЕТ! Свет... он... он сжигает меня! Аааа...');
            addMessage(Character.NARRATOR, 'Тёмный Прах рассеивается, и звёзды вновь сияют ярко! Галактика спасена!');
            addMessage(Character.LYRA, `Ты сделал это! Ты — настоящий ${mission.rankAwarded}! Вся вселенная благодарит тебя.`);
            addMessage(Character.ASTROBOT, 'Мы победили! Урааа! Ты лучший капитан в космосе! 🥳');
        } else {
            setGameState(GameState.MISSION_COMPLETE);
            addMessage(Character.SYSTEM, `🎉 МИССИЯ "${mission.name}" ВЫПОЛНЕНА! 🎉`);
            setRank(mission.rankAwarded);
            addMessage(Character.ASTROBOT, `Твой ранг повышен! Теперь ты — ${mission.rankAwarded}!`);
            handleLoot();

            if (Math.random() < 0.3) { // 30% chance for Lyra to appear
                addMessage(Character.LYRA, 'Прекрасная работа, юный герой! Твои знания — это свет, что разгоняет тьму. Прими мой дар!');
                setEnergy(prev => Math.min(MAX_ENERGY, prev + 3));
                addMessage(Character.SYSTEM, '✨ Энергия восстановлена на 3 единицы!');
            }
        }
    } else {
        generateNewProblem();
    }
  }, [problemsSolved, currentMissionIndex, addMessage, handleLoot, generateNewProblem, gameState]);

  const handleIncorrectAnswer = useCallback(() => {
    addMessage(Character.ASTROBOT, `❌ Ой-ой! Неверный код. Попробуй ещё раз. Щит немного пострадал.`);
    setEnergy(prev => prev - 2);

    if (inventory.includes(LootItem.MIND_CRYSTAL)) {
        addMessage(Character.ASTROBOT, `💎 Кристалл Разума шепчет... правильный ответ где-то рядом с ${currentProblem?.answer}!`);
        setInventory(prev => prev.filter(item => item !== LootItem.MIND_CRYSTAL));
    } else if (Math.random() < 0.5) {
        addMessage(Character.ASTROBOT, `Псс... Мне кажется, ответ больше ${Math.floor(currentProblem!.answer * 0.8)}... или меньше ${Math.ceil(currentProblem!.answer * 1.2)}!`);
    }
  }, [addMessage, currentProblem, inventory]);

  const playMusic = () => {
    if (audioRef.current && audioRef.current.paused) {
        audioRef.current.play().catch(error => {
            console.log("Audio autoplay was prevented by browser:", error);
        });
    }
  };


  const handleSubmit = (value: string) => {
    playMusic();
    addMessage(Character.PLAYER, value);

    switch (gameState) {
      case GameState.START_SCREEN:
        if (value.toLowerCase() === 'да' || value.toLowerCase() === 'готов') {
          setGameState(GameState.MISSION_BRIEFING);
          const mission = MISSIONS[0];
          addMessage(Character.ASTROBOT, `Приём, ${rank}! Первая миссия: "${mission.name}". Нам нужно восстановить связь с лунным аванпостом. Готов начать вычисления?`);
        } else {
          addMessage(Character.ASTROBOT, 'Я тебя не понял. Скажи "Да" или "Готов", когда будешь готов начать приключение!');
        }
        break;

      case GameState.IN_MISSION:
      case GameState.FINAL_BATTLE:
        const userAnswer = parseInt(value, 10);
        if (isNaN(userAnswer)) {
          addMessage(Character.ASTROBOT, "Хм, это не похоже на число. Вводи только цифры, пожалуйста!");
          return;
        }
        if (userAnswer === currentProblem?.answer) {
          handleCorrectAnswer();
        } else {
          handleIncorrectAnswer();
        }
        break;
    }
  };

  const handleButtonClick = () => {
    playMusic();
    if (gameState === GameState.MISSION_BRIEFING) {
        startMission();
    } else if (gameState === GameState.MISSION_COMPLETE) {
        const nextMissionIndex = currentMissionIndex + 1;
        setCurrentMissionIndex(nextMissionIndex);
        const nextMission = MISSIONS[nextMissionIndex];
        if (nextMission.problemType === ProblemType.FINAL_BOSS) {
            setGameState(GameState.FINAL_BATTLE);
            addMessage(Character.NECRON, "ЖАЛКИЙ ВЫСКОЧКА! ТЫ ДУМАЛ, Я ТЕБЯ НЕ ЗАМЕЧУ? ТВОЙ СВЕТ ЗДЕСЬ ЗАКОНЧИТСЯ! РЕШИ МОИ ЗАГАДКИ, ЕСЛИ СМОЖЕШЬ!");
            setProblemsSolved(0);
            generateNewProblem();
        } else {
            setGameState(GameState.MISSION_BRIEFING);
            addMessage(Character.ASTROBOT, `Отличная работа! Следующая цель: "${nextMission.name}". Готов к новому заданию?`);
        }
    } else if (gameState === GameState.GAME_OVER || gameState === GameState.VICTORY) {
        resetGame();
    }
  }

  const getInputConfig = () => {
    switch(gameState) {
      case GameState.START_SCREEN:
        return { placeholder: 'Введи "Да" или "Готов"', buttonText: 'Ответить', disabled: false };
      case GameState.IN_MISSION:
      case GameState.FINAL_BATTLE:
        return { placeholder: 'Введи ответ...', buttonText: 'Ввод', disabled: isLoading };
      case GameState.MISSION_BRIEFING:
      case GameState.MISSION_COMPLETE:
      case GameState.GAME_OVER:
      case GameState.VICTORY:
        return { placeholder: 'Нажми кнопку ниже', buttonText: '...', disabled: true };
      default:
        return { placeholder: 'Загрузка...', buttonText: '...', disabled: true };
    }
  }

  const getActionButton = () => {
    switch(gameState) {
      case GameState.MISSION_BRIEFING:
        return <button onClick={handleButtonClick} className="w-full bg-green-600 text-white font-bold py-3 px-6 rounded-md hover:bg-green-500 focus:outline-none focus:ring-2 focus:ring-green-400 transition-colors">Начать миссию!</button>;
      case GameState.MISSION_COMPLETE:
        return <button onClick={handleButtonClick} className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-md hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-colors">К следующей миссии!</button>;
      case GameState.GAME_OVER:
        return <button onClick={handleButtonClick} className="w-full bg-red-600 text-white font-bold py-3 px-6 rounded-md hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-red-400 transition-colors">Попробовать снова</button>;
      case GameState.VICTORY:
        return <button onClick={handleButtonClick} className="w-full bg-yellow-500 text-black font-bold py-3 px-6 rounded-md hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-300 transition-colors">Начать заново</button>;
      default:
        return null;
    }
  }

  const { placeholder, buttonText, disabled } = getInputConfig();

  return (
    <div 
      className="h-screen w-screen bg-cover bg-center bg-fixed p-4 flex flex-col" 
      style={{backgroundImage: "url('https://picsum.photos/seed/space/1920/1080')"}}
    >
      <div className="bg-gray-900/70 backdrop-blur-md rounded-xl border border-cyan-500/20 shadow-2xl shadow-cyan-500/10 flex flex-col flex-grow max-w-4xl mx-auto w-full p-4 overflow-hidden">
        <StatusBar rank={rank} energy={energy} inventory={inventory} />
        <GameLog messages={messages} />
        <div className="mt-auto">
            {getActionButton() ? 
                <div className="p-2">{getActionButton()}</div>
                :
                <InputBar 
                    onSubmit={handleSubmit}
                    placeholder={placeholder}
                    buttonText={buttonText}
                    disabled={disabled}
                />
            }
        </div>
      </div>
    </div>
  );
}