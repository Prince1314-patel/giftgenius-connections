import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lottie from 'lottie-react';
import { Eye, EyeOff } from 'lucide-react';
import { sha256 } from 'js-sha256'; // npm install js-sha256

import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface AuthPageProps {
  onLogin: (email: string, password: string) => Promise<any>;
  onSignup: (name: string, email: string, password: string) => Promise<any>; // name included
  setAuthUser: (user: any) => void;
  isLoading: boolean;
  error: string | null;
}

export function AuthPage({
  onLogin,
  onSignup,
  setAuthUser,
  isLoading,
  error,
}: AuthPageProps) {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [name, setName] = useState(''); // ✅ name input
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // 🎁 Animation
  const [showSuccess, setShowSuccess] = useState(false);
  const [animationData, setAnimationData] = useState<any>(null);

  // 🎮 Game
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [winner, setWinner] = useState<string | null>(null);
  const [players, setPlayers] = useState<number | null>(null);
  const [isXTurn, setIsXTurn] = useState(true);

  // 🌐 Online/Offline
  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  // 🎁 Load animation
  useEffect(() => {
    fetch('/animations/birthday_box.json')
      .then((res) => res.json())
      .then((data) => setAnimationData(data))
      .catch(() => console.log('Animation load failed'));
  }, []);

  // ✅ LOGIN / SIGNUP HANDLER
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      let user;
      if (isLoginMode) {
        const hashedPassword = sha256(password); // compare hash
        user = await onLogin(email, hashedPassword);
      } else {
        const hashedPassword = sha256(password); // store hash
        user = await onSignup(name, email, hashedPassword);
      }

      // 🎁 Show animation FIRST
      setShowSuccess(true);

      setTimeout(() => {
        setShowSuccess(false);
        setAuthUser(user); // navigate dashboard
      }, 3000);
    } catch (err) {
      console.log(err);
    }
  };

  // 🎮 GAME LOGIC
  const checkWinner = (b: (string | null)[]) => {
    const lines = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];
    for (let [a, b1, c] of lines) {
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) return b[a];
    }
    return null;
  };

  const makeComputerMove = (newBoard: (string | null)[]) => {
    const empty = newBoard.map((v,i) => v === null ? i : null).filter(v => v !== null) as number[];
    if (!empty.length) return newBoard;
    const randomIndex = empty[Math.floor(Math.random() * empty.length)];
    newBoard[randomIndex] = 'O';
    return newBoard;
  };

  const handleClick = (index: number) => {
    if (board[index] || winner) return;

    let newBoard = [...board];
    if (players === 1) {
      newBoard[index] = 'X';
      let win = checkWinner(newBoard);
      if (win) return setWinner(win);
      newBoard = makeComputerMove(newBoard);
      win = checkWinner(newBoard);
      setBoard(newBoard);
      if (win) setWinner(win);
    } else {
      newBoard[index] = isXTurn ? 'X' : 'O';
      const win = checkWinner(newBoard);
      setBoard(newBoard);
      setIsXTurn(!isXTurn);
      if (win) setWinner(win);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setIsXTurn(true);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-background p-4 overflow-hidden">
      {/* 🎨 Floating Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 18 }).map((_, i) => {
          const icons = ['🎁', '🎉', '🎈', '✨', '💎'];
          return (
            <motion.div
              key={i}
              animate={{ y: [-20, -80, -20], rotate: [0,360] }}
              transition={{ duration: 6+i, repeat: Infinity }}
              className="absolute text-2xl opacity-30"
              style={{ left: `${(i*13)%100}%`, top: `${(i*7)%100}%` }}
            >
              {icons[i%icons.length]}
            </motion.div>
          );
        })}
      </div>

      {/* 🎁 Success Overlay */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            exit={{ opacity:0 }}
            className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-md z-50"
          >
            <motion.div
              initial={{ scale:0.7, y:40 }}
              animate={{ scale:1, y:0 }}
              className="bg-card rounded-2xl p-6 text-center shadow-2xl w-[300px]"
            >
              <div className="w-[200px] h-[200px] mx-auto">
                {animationData ? <Lottie animationData={animationData} loop={false} /> : <p>Loading...</p>}
              </div>
              <h2 className="text-xl font-semibold mt-4">🎉 Login Successful!</h2>
              <p className="text-muted-foreground text-sm mt-2">Welcome 🎂</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Card */}
      <motion.div className="w-full max-w-md relative z-10">
        <div className="rounded-2xl bg-card/80 backdrop-blur-xl p-8 shadow-xl border">

          <div className="flex justify-center mb-8">
            <Logo size="large" />
          </div>

          {!isOnline ? (
            <div className="text-center space-y-4">
              {!players ? (
                <>
                  <h2>Select Players 🎮</h2>
                  <div className="flex gap-2 justify-center">
                    <Button onClick={() => setPlayers(1)}>1 Player</Button>
                    <Button onClick={() => setPlayers(2)}>2 Players</Button>
                  </div>
                </>
              ) : (
                <>
                  <div className="grid grid-cols-3 gap-2">
                    {board.map((cell, index) => (
                      <button key={index} onClick={() => handleClick(index)} className="h-16 bg-muted rounded-lg">
                        {cell}
                      </button>
                    ))}
                  </div>
                  {winner && <p>🎉 Winner: {winner}</p>}
                  <Button onClick={resetGame}>Restart</Button>
                </>
              )}
            </div>
          ) : (
            <>
              <form onSubmit={handleSubmit} className="space-y-2">
                {!isLoginMode && (
                  <>
                    <Label>Name</Label>
                    <Input
                      type="text"
                      placeholder="Enter your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </>
                )}

                <Label>Email</Label>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <Label>Password</Label>
                <div className="relative">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                <Button type="submit" className="w-full">
                  {isLoading ? 'Processing...' : isLoginMode ? 'Sign In' : 'Create Account'}
                </Button>
              </form>

              <div className="mt-4 text-center">
                <button
                  onClick={() => setIsLoginMode(!isLoginMode)}
                  className="text-sm text-muted-foreground"
                >
                  {isLoginMode ? 'Create new account' : 'Already have an account?'}
                </button>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}