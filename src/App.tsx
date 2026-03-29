/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Mail, 
  Bell, 
  Palette, 
  Layout, 
  BookOpen, 
  User, 
  Briefcase,
  Coffee,
  Github,
  Twitter,
  Linkedin,
  Gamepad2,
  Monitor,
  X
} from 'lucide-react';
import MapComponent from './MapComponent';

// 添加垂直文字样式
const style = document.createElement('style');
style.textContent = `
  .writing-vertical {
    writing-mode: vertical-rl;
    text-orientation: upright;
    letter-spacing: 10px;
  }
`;
document.head.appendChild(style);

// --- Types ---
type Tab = '首页' | '关于我' | '作品' | '我想对你说';

// --- Components ---

const Navbar = ({ activeTab, setActiveTab }: { activeTab: Tab, setActiveTab: (tab: Tab) => void }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-center">
        <div className="flex items-center gap-6 md:gap-12 overflow-x-auto no-scrollbar w-full justify-center">
          {(['首页', '关于我', '作品', '我想对你说'] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-base md:text-xl lg:text-2xl font-bold transition-all whitespace-nowrap px-4 py-2 rounded-full ${
                activeTab === tab 
                  ? 'text-white bg-brand-orange shadow-md transform scale-105' 
                  : 'text-gray-600 hover:text-brand-orange hover:bg-orange-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  const [showContact, setShowContact] = useState(false);

  return (
    <section className="relative overflow-hidden pt-20 pb-32 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center">
              <img 
                src="https://media2.giphy.com/media/3oriO7yG4k1oZ2tY8c/giphy.gif" 
                alt="小猫追捕蝴蝶" 
                className="w-full h-full object-contain" 
              />
            </div>
            <div className="inline-flex items-center gap-3 bg-orange-100 text-orange-800 px-8 py-4 rounded-2xl font-bold text-2xl md:text-3xl lg:text-4xl">
              <span className="text-3xl md:text-4xl lg:text-5xl">👋</span> 你好
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-normal md:leading-snug lg:leading-normal mb-8">
            这里是
            <span className="bg-pink-100 px-4 py-2 rounded-3xl mx-2 inline-block align-middle">
              刘梦瑶（tinko）
            </span><br />
            <span className="text-gray-700 text-3xl md:text-4xl lg:text-5xl mt-6 inline-block leading-normal">
              一名estj与istj之间反复横跳的“淡人”
            </span>
          </h1>
          <div className="flex flex-wrap gap-6 mt-10">
            <div className="flex flex-col items-center gap-3">
              <a 
                href="https://www.szu.edu.cn/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-brand-yellow hover:bg-yellow-500 text-white px-10 py-5 rounded-2xl font-bold text-xl md:text-2xl flex items-center justify-center transition-all shadow-xl group inline-flex"
              >
                深圳大学
              </a>
              <span className="text-orange-500 font-medium text-sm md:text-base italic bg-orange-50 px-4 py-1 rounded-full border border-orange-100 shadow-sm">
                ✨ 点击看看我们美丽的SZU吧！✨
              </span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <button 
                onClick={() => setShowContact(true)}
                className="border-2 border-gray-800 text-gray-800 px-10 py-5 rounded-2xl font-bold text-xl md:text-2xl hover:bg-gray-800 hover:text-white transition-all shadow-md self-start"
              >
                联系我
              </button>
              <span className="text-purple-500 font-medium text-sm md:text-base italic bg-purple-50 px-4 py-1 rounded-full border border-purple-100 shadow-sm flex items-center gap-1">
                🎈 来找我玩 🎈
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center items-center"
        >
          <div className="relative z-30">
            <div className="rounded-full w-[400px] h-[400px] md:w-[450px] md:h-[450px] overflow-hidden shadow-2xl relative flex items-center justify-center">
              <img 
                src="/hero.png" 
                alt="刘梦瑶（tinko）" 
                className="w-full h-full object-cover transition-all duration-500 hover:scale-105"
                style={{ objectPosition: '58% 40%', filter: 'saturate(1.05) contrast(1.03)' }}
              />
            </div>
          </div>
          
          {/* Floating Badges */}
          {/* 左上角：保卫萝卜 */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
            className="absolute top-10 -left-4 md:-left-8 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 z-10"
          >
            <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
              <Gamepad2 size={20} />
            </div>
            <span className="font-bold text-blue-900 tracking-wider">保卫萝卜</span>
          </motion.div>

          {/* 右上角：旅游 */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute top-10 -right-4 md:-right-8 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 z-10"
          >
            <div className="bg-yellow-100 p-2 rounded-lg text-yellow-600">
              <Bell size={20} />
            </div>
            <span className="font-bold text-blue-900 tracking-wider">旅游</span>
          </motion.div>

          {/* 左下角：登山 */}
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute bottom-20 -left-4 md:-left-8 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 z-10"
          >
            <div className="bg-orange-100 p-2 rounded-lg text-orange-600">
              <Palette size={20} />
            </div>
            <span className="font-bold text-blue-900 tracking-wider">登山</span>
          </motion.div>

          {/* 右下角：沉浸式作业 */}
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity }}
            className="absolute bottom-20 -right-4 md:-right-8 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 z-10"
          >
            <div className="bg-purple-100 p-2 rounded-lg text-purple-600">
              <Monitor size={20} />
            </div>
            <span className="font-bold text-blue-900 tracking-wider">沉浸式作业</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Contact Modal */}
      <AnimatePresence>
        {showContact && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowContact(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white rounded-[2rem] p-8 md:p-10 w-full max-w-sm shadow-2xl z-10"
            >
              <button 
                onClick={() => setShowContact(false)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-800 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
              
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-2">联系我</h3>
                <p className="text-gray-500">扫一扫加我为朋友，或直接拨打电话</p>
              </div>

              <div className="bg-gray-50 rounded-2xl p-6 mb-6 flex flex-col items-center">
                <div className="w-56 h-auto bg-white rounded-xl shadow-sm border border-gray-100 p-2 mb-4">
                  <img 
                    src="/wechat_qr.jpg" 
                    alt="微信二维码" 
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.currentTarget.src = "/wechat_qr_temp.jpg";
                    }}
                  />
                </div>
              </div>

              <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4 flex items-center justify-between group cursor-pointer hover:bg-orange-100 transition-colors">
                <div>
                  <p className="text-sm text-orange-600 font-medium mb-1">手机号码</p>
                  <p className="text-xl font-bold text-gray-900">151 1802 7140</p>
                </div>
                <a 
                  href="tel:15118027140"
                  className="w-10 h-10 bg-white rounded-full shadow-sm flex items-center justify-center text-brand-orange group-hover:scale-110 transition-transform"
                >
                  📞
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

const CaseStudyCard = ({ title, description, image, images, color }: { title: string, description: React.ReactNode, image?: string, images?: string[], color: string }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="bg-white rounded-[40px] overflow-hidden shadow-sm border border-gray-100 flex flex-col md:flex-row items-center p-8 md:p-12 gap-12 relative"
      style={{
        background: 'linear-gradient(135deg, #ffffff 0%, #f9f9f9 100%)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.05), 0 1px 3px rgba(0,0,0,0.1)'
      }}
    >
      {/* 装饰性元素 */}
      <div className="absolute top-6 left-6 w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center opacity-70">
        <span className="text-2xl">✨</span>
      </div>
      <div className="absolute top-6 right-6 w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center opacity-70">
        <span className="text-2xl">🌸</span>
      </div>
      <div className="absolute bottom-6 left-6 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center opacity-70">
        <span className="text-2xl">🌟</span>
      </div>
      <div className="absolute bottom-6 right-6 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center opacity-70">
        <span className="text-2xl">🌿</span>
      </div>
      <div className="flex-1">
        <h3 className="text-3xl font-bold mb-4 text-brand-orange font-[Comic Neue] tracking-wide">{title}</h3>
        <p className="text-gray-600 text-lg leading-relaxed">
          {description}
        </p>
      </div>
      <div className={`flex-1 w-full ${images?.length === 4 ? 'aspect-square' : images?.length ? '' : 'aspect-video'} rounded-3xl overflow-hidden ${color} p-4`}>
        {images?.length === 2 ? (
          <div className="w-full flex flex-col gap-3">
            <div className="rounded-2xl overflow-hidden shadow-lg bg-white/90 p-2 h-48 md:h-56">
              <div className="w-full h-full rounded-xl overflow-hidden bg-white">
                <img
                  src={images[0]}
                  alt={`${title}-图1`}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg border border-gray-100 flex items-center gap-2">
                <span className="font-bold text-gray-800">画风突变</span>
                <span className="inline-flex text-brand-orange rotate-90">
                  <ArrowRight size={18} />
                </span>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-lg bg-white/90 p-2 h-48 md:h-56">
              <div className="w-full h-full rounded-xl overflow-hidden bg-white">
                <img
                  src={images[1]}
                  alt={`${title}-图2`}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        ) : images?.length ? (
          <div className="grid grid-cols-2 gap-3 w-full h-full">
            {images.slice(0, 4).map((src) => (
              <div key={src} className="w-full h-full rounded-2xl overflow-hidden shadow-lg bg-white">
                <img
                  src={src}
                  alt={title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        ) : (
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover rounded-2xl shadow-lg"
            referrerPolicy="no-referrer"
          />
        )}
      </div>
    </motion.div>
  );
};

const CaseStudies = () => {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            我过去干了哪些
            <span className="mx-2 inline-block px-4 py-1 rounded-3xl bg-pink-100 text-pink-700">
              有趣
            </span>
            的事
          </h2>
        </div>

        <div className="space-y-12">
          <CaseStudyCard 
            title="深圳大学-心行醒性儿童性教育公益项目运营"
            description="刚上大学时，我参加了蓝信封乡村儿童笔友活动。在和笔友妹妹通信时，她告诉我，班上同学常会拿儿童青春期正常的性发育现象开玩笑。我突然想起我小时候这样的现象似乎也有发生，在给她回信后，我总想着做些什么。由此便投身进了儿童性教育科普事业中。后来作为深圳大学心行醒性项目运营负责人，我和团队伙伴一起寓教于乐，把好玩又有用的性教育科普带进社区与乡村，前后落地了6场活动，陪 3000 多位小朋友快乐长大。还记得我们有一次落地完活动后受到了社区负责人的积极反馈，激动开心了好几天！"
            images={[
              "/公益项目图1.jpg",
              "/公益项目图2.jpg",
              "/公益项目图3.jpg",
              "/公益项目图4.jpg"
            ]}
            color="bg-yellow-50"
          />
          <CaseStudyCard 
            title="探索运营个人小红书账号"
            description="开始是想通过小红书账号内容运营宣传公益知识来的，也在公益项目推广的过程当中，遇到了很多温暖的人。最忙的一天后台回复了50多个关于“蓝信封——寻找乡村笔友”的项目咨询信息，可谓是痛并快乐着。后来用账号分享日常生活的过程中，不知不觉居然走上了搞笑博主的画风。偶然还发现，在小红书上给大家提供情绪价值，涨粉真的好快呀哈哈哈哈哈。"
            images={[
              "/小红书运营图1.jpg",
              "/小红书运营图2.jpg"
            ]}
            color="bg-orange-50"
          />
          <CaseStudyCard 
            title="拍摄了一条xx宣传广告"
            description={<>从选题开始就踌躇纠结了好久，最后终于定下是<a href="#" onClick={(e) => { e.preventDefault(); document.querySelector('button:nth-child(3)')?.click(); }} className="inline-block text-brand-orange font-bold hover:scale-110 transition-transform">🔮（点我点我）</a>，在社交媒体上参考学习了好多优秀的广告案例，所以虽然分镜之间的衔接、配音都还有些许稚嫩，但这也算是我拍的第一条广告啦！</>}
            image="/广告图.jpg"
            color="bg-blue-50"
          />
        </div>
      </div>
    </section>
  );
};



const SkillMinesweeper = ({ setActiveTab }: { setActiveTab: (tab: string) => void }) => {
  type Cell = {
    isMine: boolean
    isRevealed: boolean
    isFlagged: boolean
    neighbor: number
    content?: string
  }

  type Difficulty = 'easy' | 'medium' | 'hard'
  
  const difficultySettings = {
    easy: { size: 8, mines: 10 },
    medium: { size: 12, mines: 25 },
    hard: { size: 16, mines: 50 }
  }

  const [difficulty, setDifficulty] = useState<Difficulty>('easy')
  const [size, setSize] = useState(difficultySettings.easy.size)
  const [mines, setMines] = useState(difficultySettings.easy.mines)

  const skills = [
    "React ⭐⭐⭐⭐",
    "市场营销 ⭐⭐⭐⭐",
    "项目执行 ⭐⭐⭐",
    "运营策划 ⭐⭐⭐⭐",
    "信息收集 ⭐⭐⭐⭐",
    "数据分析 ⭐⭐"
  ]

  function generateBoard(): Cell[][] {
    const board: Cell[][] = []
    let skillIndex = 0

    for (let i = 0; i < size; i++) {
      const row: Cell[] = []
      for (let j = 0; j < size; j++) {
        row.push({
          isMine: false,
          isRevealed: false,
          isFlagged: false,
          neighbor: 0,
          content: skills[skillIndex++ % skills.length]
        })
      }
      board.push(row)
    }

    let minesPlaced = 0
    while (minesPlaced < mines) {
      const x = Math.floor(Math.random() * size)
      const y = Math.floor(Math.random() * size)
      if (!board[x][y].isMine) {
        board[x][y].isMine = true
        minesPlaced++
      }
    }

    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        if (board[i][j].isMine) continue

        let count = 0
        for (let dx = -1; dx <= 1; dx++) {
          for (let dy = -1; dy <= 1; dy++) {
            const nx = i + dx
            const ny = j + dy
            if (
              nx >= 0 &&
              nx < size &&
              ny >= 0 &&
              ny < size &&
              board[nx][ny].isMine
            ) {
              count++
            }
          }
        }
        board[i][j].neighbor = count
      }
    }

    return board
  }

  const [board, setBoard] = useState<Cell[][]>(generateBoard())
  const [gameOver, setGameOver] = useState(false)
  const [isWin, setIsWin] = useState(false)
  const [time, setTime] = useState(0)
  const [gameStarted, setGameStarted] = useState(false)
  const [longPressTimer, setLongPressTimer] = useState<NodeJS.Timeout | null>(null)

  // 计算剩余雷数
  const flaggedCount = board.flat().filter(cell => cell.isFlagged).length
  const remainingMines = mines - flaggedCount

  useEffect(() => {
    if (gameOver || isWin || !gameStarted) return
    const timer = setInterval(() => {
      setTime((prev) => prev + 1)
    }, 1000)
    return () => clearInterval(timer)
  }, [gameOver, isWin, gameStarted])

  // 切换难度
  const handleDifficultyChange = (newDifficulty: Difficulty) => {
    setDifficulty(newDifficulty)
    setSize(difficultySettings[newDifficulty].size)
    setMines(difficultySettings[newDifficulty].mines)
    resetGame()
  }

  const revealCell = (x: number, y: number) => {
    if (gameOver || isWin) return

    // 如果游戏还没开始，点击单元格时开始游戏
    if (!gameStarted) {
      setGameStarted(true)
    }

    const newBoard = board.map(row => row.map(cell => ({ ...cell })))
    const cell = newBoard[x][y]

    if (cell.isRevealed || cell.isFlagged) return

    cell.isRevealed = true

    if (cell.isMine) {
      // 显示所有地雷和错误的旗帜
      newBoard.forEach((row, i) => {
        row.forEach((c, j) => {
          if (c.isMine) {
            c.isRevealed = true
          } else if (c.isFlagged) {
            c.isRevealed = true
          }
        })
      })
      setBoard(newBoard)
      setGameOver(true)
      return
    }

    // 递归翻开空白单元格
    if (cell.neighbor === 0) {
      const revealAround = (row: number, col: number) => {
        for (let dx = -1; dx <= 1; dx++) {
          for (let dy = -1; dy <= 1; dy++) {
            if (dx === 0 && dy === 0) continue
            const nx = row + dx
            const ny = col + dy
            if (
              nx >= 0 &&
              nx < size &&
              ny >= 0 &&
              ny < size
            ) {
              const neighborCell = newBoard[nx][ny]
              if (!neighborCell.isRevealed && !neighborCell.isFlagged) {
                neighborCell.isRevealed = true
                if (neighborCell.neighbor === 0) {
                  revealAround(nx, ny)
                }
              }
            }
          }
        }
      }
      revealAround(x, y)
    }

    setBoard(newBoard)
    checkWin(newBoard)
  }

  const toggleFlag = (x: number, y: number) => {
    if (gameOver || isWin) return

    const newBoard = board.map(row => row.map(cell => ({ ...cell })))
    const cell = newBoard[x][y]

    if (cell.isRevealed) return

    cell.isFlagged = !cell.isFlagged
    setBoard(newBoard)
    checkWin(newBoard)
  }

  const checkWin = (board: Cell[][]) => {
    // 检查所有地雷是否被正确标记
    const allMinesFlagged = board.flat().every(cell => {
      if (cell.isMine) {
        return cell.isFlagged
      }
      return true
    })

    // 检查标记数量是否等于地雷数量
    const flaggedCount = board.flat().filter(cell => cell.isFlagged).length
    const flagsEqualMines = flaggedCount === mines

    if (allMinesFlagged && flagsEqualMines) {
      setIsWin(true)
      // 胜利时触发彩带动画
      if (typeof window !== 'undefined' && window.confetti) {
        window.confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        })
      }
    }
  }

  const resetGame = () => {
    setBoard(generateBoard())
    setGameOver(false)
    setIsWin(false)
    setTime(0)
    setGameStarted(false)
  }
  
  const handlePlayGame = () => {
    setGameStarted(true)
  }
  
  const handleSkipGame = () => {
    // 跳转到关于我界面
    setActiveTab('关于我')
  }

  // 长按处理
  const handleTouchStart = (x: number, y: number) => {
    const timer = setTimeout(() => {
      toggleFlag(x, y)
    }, 400)
    setLongPressTimer(timer)
  }

  const handleTouchEnd = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer)
      setLongPressTimer(null)
    }
  }

  return (
    <section className="py-20 px-6 bg-gradient-to-br from-pink-50 to-blue-50">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-start mb-12">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg mr-4">
            <span className="text-3xl">🐱</span>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-lg text-gray-700 font-medium">这是我小时候最爱玩的游戏~你要不要试一试！</p>
            <button 
              onClick={handlePlayGame}
              className="bg-brand-yellow hover:bg-yellow-500 text-white px-4 py-2 rounded-xl font-bold transition-all text-sm"
            >
              要！
            </button>
            <button 
              onClick={handleSkipGame}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-xl font-bold transition-all text-sm"
            >
              我不爱玩儿这个！
            </button>
          </div>
        </div>
        <div className="text-center mb-16">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
            <Gamepad2 className="text-brand-orange" size={40} />
          </div>
          <h2 className="text-4xl font-bold mb-4 text-gray-800">解锁我的能力图谱</h2>
          <p className="text-gray-600 mb-6">测试你的运气和推理能力，同时了解我的技能！</p>
          
          {/* 难度选择 */}
          <div className="flex justify-center gap-4 mb-8">
            <button
              onClick={() => handleDifficultyChange('easy')}
              className={`px-6 py-2 rounded-xl font-bold transition-all ${difficulty === 'easy' ? 'bg-brand-yellow text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            >
              简单
            </button>
            <button
              onClick={() => handleDifficultyChange('medium')}
              className={`px-6 py-2 rounded-xl font-bold transition-all ${difficulty === 'medium' ? 'bg-brand-yellow text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            >
              中等
            </button>
            <button
              onClick={() => handleDifficultyChange('hard')}
              className={`px-6 py-2 rounded-xl font-bold transition-all ${difficulty === 'hard' ? 'bg-brand-yellow text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            >
              困难
            </button>
          </div>
          
          <div className="flex justify-center gap-8 mb-8">
            <div className="bg-white px-6 py-3 rounded-2xl shadow-md">
              <span className="text-sm text-gray-500">剩余Bug数</span>
              <div className="text-2xl font-bold text-gray-800">{remainingMines}</div>
            </div>
            <div className="bg-white px-6 py-3 rounded-2xl shadow-md">
              <span className="text-sm text-gray-500">时间</span>
              <div className="text-2xl font-bold text-gray-800">{time}s</div>
            </div>
          </div>
        </div>
        
        <div className="flex justify-center mb-8">
          <div 
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${size}, minmax(30px, 50px))`,
              gap: "5px",
              justifyContent: "center"
            }}
          >
            {board.map((row, x) =>
              row.map((cell, y) => (
                <div
                  key={`${x}-${y}`}
                  onClick={() => revealCell(x, y)}
                  onContextMenu={(e) => {
                    e.preventDefault()
                    toggleFlag(x, y)
                  }}
                  onTouchStart={() => handleTouchStart(x, y)}
                  onTouchEnd={handleTouchEnd}
                  onTouchCancel={handleTouchEnd}
                  style={{
                    width: "100%",
                    aspectRatio: "1/1",
                    background: cell.isRevealed
                      ? cell.isMine
                        ? "#ff4d4f"
                        : cell.isFlagged && !cell.isMine
                        ? "#ff7875"
                        : "#f9f9f9"
                      : cell.isFlagged
                      ? "#1890ff"
                      : "#e0e0e0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    fontSize: size > 12 ? "8px" : "10px",
                    padding: "4px",
                    borderRadius: "8px",
                    transition: "all 0.2s ease",
                    border: "1px solid #ddd",
                    userSelect: "none"
                  }}
                  onMouseEnter={(e) => {
                    if (!cell.isRevealed && !cell.isFlagged) {
                      e.currentTarget.style.background = "#f0f0f0"
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!cell.isRevealed && !cell.isFlagged) {
                      e.currentTarget.style.background = "#e0e0e0"
                    }
                  }}
                >
                  {cell.isRevealed ? (
                    cell.isMine ? (
                      "🐞"
                    ) : cell.isFlagged ? (
                      "�"
                    ) : cell.neighbor > 0 ? (
                      cell.neighbor
                    ) : (
                      cell.content
                    )
                  ) : cell.isFlagged ? (
                    "🚩"
                  ) : null}
                </div>
              ))
            )}
          </div>
        </div>
        
        {(gameOver || isWin) && (
          <div className="text-center mt-8">
            <h3 className="text-2xl font-bold mb-4 text-gray-800">
              {gameOver
                ? "💥 踩到 Bug 了，再调试一次！"
                : "🎉 恭喜解锁全部技能！"}
            </h3>
            <button
              onClick={resetGame}
              className="bg-brand-yellow hover:bg-yellow-500 text-white px-8 py-3 rounded-2xl font-bold shadow-lg transition-all"
            >
              重新挑战
            </button>
          </div>
        )}
        
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>操作说明：左键点击揭示单元格，右键或长按标记旗帜</p>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1">
          <h2 className="text-5xl md:text-7xl font-bold leading-tight mb-10">
            让我们一起合作，让一切变得超级可爱且超级有用。
          </h2>
        </div>
        
        <div className="flex flex-col items-center md:items-end gap-8">
          <div className="flex gap-6">
            <a href="#" className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-brand-yellow hover:text-white transition-all">
              <Twitter size={24} />
            </a>
            <a href="#" className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-brand-yellow hover:text-white transition-all">
              <Linkedin size={24} />
            </a>
            <a href="#" className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-brand-yellow hover:text-white transition-all">
              <Github size={24} />
            </a>
          </div>
          <p className="text-gray-400 font-medium">© 2026 刘梦瑶（tinko）. 保留所有权利。</p>
        </div>
      </div>
    </footer>
  );
};

// --- Page Content ---

const Timeline = () => {
  const experiences = [
    {
      year: "2025-至今",
      title: "探索AI+",
      description: "",
      icon: "⭐",
      color: "bg-purple-100 text-purple-600"
    },
    {
      year: "2024",
      title: "心行醒性我们的第一场线下嘉年华，终于落地了！",
      description: "",
      icon: "⭐",
      color: "bg-green-100 text-green-600",
      image: "/首场活动.jpg"
    },
    {
      year: "2024",
      title: "加入深圳大学公益创新专才班",
      description: "",
      icon: "⭐",
      color: "bg-blue-100 text-blue-600",
      image: "/益才班.jpg"
    },
    {
      year: "2023",
      title: "蓝信封行动我来啦！",
      description: "后来回想，这段书信之旅中，不仅仅是一份公益。甚至有时跟我的\"小笔友\"写信的时光，是我一周最沉浸式总结自己的时间。在信息科技飞速发展的当下，书信似乎更加能够彰显别样的浪漫。",
      icon: "⭐",
      color: "bg-purple-100 text-purple-600",
      image: "/蓝信封.jpg"
    },
    {
      year: "2022",
      title: "开启公益新篇章",
      description: "",
      icon: "🚀",
      color: "bg-orange-100 text-orange-600"
    },
    {
      year: "2022",
      title: "我想要做点“温暖”的事情",
      description: "踏入大学初期，我经历了一段迷茫期，不再有明确的奋斗目标、没人为你规划未来发展方向。我想了好久，我大学要干些什么。嗯，我明白，我要做一些对自己和他人都产生意义的事情！",
      icon: "💻",
      color: "bg-blue-100 text-blue-600"
    },
    {
      year: "2022",
      title: "我高考结束啦！！Hi SZU",
      description: "工商管理选科，与Markting结缘",
      icon: "🌱",
      color: "bg-green-100 text-green-600"
    },
    {
      year: "2004年",
      title: "HELLO WORLD！",
      description: "",
      icon: "⭐",
      color: "bg-purple-100 text-purple-600"
    }
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">我的公益项目成长之旅</h2>
          <p className="text-gray-600 text-lg">一段不断探索、横跳与沉淀的旅程</p>
        </div>
        
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[40px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gray-100 rounded-full"></div>
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex items-center md:justify-between gap-8 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'
                }`}
              >
                {/* Center Icon Node */}
                <div className="absolute left-[40px] md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border-4 border-white bg-white shadow-lg z-10 flex items-center justify-center">
                  <div className={`w-full h-full rounded-full flex items-center justify-center text-xl ${exp.color}`}>
                    {exp.icon}
                  </div>
                </div>

                {/* Content Card */}
                <div className="ml-[80px] md:ml-0 md:w-[45%] bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 p-6 md:p-8 rounded-[2rem] border border-gray-100 relative group">
                  <span className="inline-block px-4 py-1 rounded-full bg-white shadow-sm text-sm font-bold text-gray-800 mb-4">
                    {exp.year}
                  </span>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-2xl font-bold text-gray-900 group-hover:text-brand-orange transition-colors">
                      {exp.title}
                    </h3>
                    {exp.year === "2004年" && (
                      <div className="w-48 h-32 rounded-xl overflow-hidden ml-4">
                        <img 
                          src="/你好.jpg" 
                          alt="你好" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                  {exp.image && (
                    <div className="mb-4 rounded-xl overflow-hidden">
                      <img 
                        src={exp.image} 
                        alt={exp.title} 
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  )}
                  <p className="text-gray-600 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const HomePage = ({ setActiveTab }: { setActiveTab: (tab: string) => void }) => (
  <>
    <Hero />
    <CaseStudies />
    <SkillMinesweeper setActiveTab={setActiveTab} />
  </>
);

const AboutPage = () => (
  <div className="max-w-7xl mx-auto">
    <div className="max-w-4xl mx-auto py-20 px-6">
      <h1 className="text-5xl font-bold mb-8">关于我</h1>
      <div className="prose prose-lg text-gray-600">

        <div className="my-8">
          <h3 className="text-3xl font-bold mb-4">我的足迹</h3>
          <MapComponent />
        </div>
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 my-12">
          <h3 className="text-2xl font-bold mb-4">下一个想去的地方</h3>
          <div className="flex flex-wrap gap-3">
            <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">云南</span>
            <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">南京</span>
          </div>
        </div>
      </div>
    </div>
    {/* 在关于我页面底部添加时间轴 */}
    <Timeline />
  </div>
);

const WorksPage = () => {
  const [playingVideoId, setPlayingVideoId] = useState<number | null>(null);
  
  const works = [
    {
      id: 1,
      title: "没错！这就是那个神秘的广告视频~",
      type: "video",
      videoUrl: "/广告视频.mp4",
      thumbnail: "/广告图.jpg",
      category: "视频拍摄",
      year: "2024"
    }
  ];

  const handleVideoClick = (id: number) => {
    setPlayingVideoId(playingVideoId === id ? null : id);
  };

  return (
    <div className="max-w-7xl mx-auto py-20 px-6">
      <h1 className="text-5xl font-bold mb-12">我的作品</h1>
      <div className="grid grid-cols-1 gap-12">
        {works.map(work => (
          <div key={work.id} className="group cursor-pointer">
            <div className="aspect-video bg-gray-100 rounded-3xl overflow-hidden mb-4 relative">
              {work.title === "" ? (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-b from-gray-200 to-gray-100">
                  <div className="writing-vertical text-4xl font-bold text-gray-300">
                    <span style={{ opacity: 0.8 }}>待</span>
                    <span style={{ opacity: 0.6 }}>解</span>
                    <span style={{ opacity: 0.4 }}>锁</span>
                    <span style={{ opacity: 0.3 }}>i</span>
                    <span style={{ opacity: 0.2 }}>n</span>
                    <span style={{ opacity: 0.1 }}>g</span>
                  </div>
                </div>
              ) : work.type === "image" ? (
                <img 
                  src={work.imageUrl} 
                  alt={work.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="relative w-full h-full">
                  {playingVideoId === work.id ? (
                    <video 
                      src={work.videoUrl} 
                      className="w-full h-full object-cover"
                      controls
                      autoPlay
                    />
                  ) : (
                    <>
                      <img 
                        src={work.thumbnail} 
                        alt={work.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                        onClick={() => handleVideoClick(work.id)}
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer" onClick={() => handleVideoClick(work.id)}>
                        <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-orange">
                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                          </svg>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
            <h3 className="text-2xl font-bold">{work.title}</h3>
            <p className="text-gray-500">{work.category} • {work.year}</p>
          </div>
        ))}
        <div className="flex justify-center items-center">
          <div className="w-20 h-96 bg-transparent rounded-3xl flex items-center justify-center">
            <div className="writing-vertical text-5xl font-bold text-gray-300">
              <span style={{ opacity: 0.8 }}>待</span>
              <span style={{ opacity: 0.6 }}>解</span>
              <span style={{ opacity: 0.4 }}>锁</span>
              <span style={{ opacity: 0.3 }}>i</span>
              <span style={{ opacity: 0.2 }}>n</span>
              <span style={{ opacity: 0.1 }}>g</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MessagePage = () => {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // 模拟发送过程
    setTimeout(() => {
      console.log('发送联系方式:', formData);
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', contact: '', message: '' });
      
      // 3秒后重置成功状态
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 3000);
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto py-20 px-6">
      <h1 className="text-5xl font-bold mb-12">我想对你说</h1>
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-gray-100 mb-8">
        <div className="prose prose-lg text-gray-600 max-w-none">
          <p className="mb-6">
            嘿，你好！
          </p>
          <p className="mb-6">
            感谢你来到我的个人作品集网站。这里记录了我的成长历程、公益项目经历和一些创意作品。
          </p>
          <p className="mb-6">
            我是一个热爱生活、充满好奇心的人，喜欢尝试各种新鲜事物，也热衷于通过自己的力量为社会做出一些贡献。
          </p>
          <p className="mb-6">
            如果你有任何想法、建议或者合作意向，都可以通过下方的表单与我联系。我期待与你建立连接，一起创造更多美好的事物！
          </p>
          <p className="font-bold text-right">
            祝一切顺利！
            <br />
            刘梦瑶（tinko）
          </p>
        </div>
      </div>
      
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-gray-100">
        <h2 className="text-3xl font-bold mb-6">联系我</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-gray-700 font-medium mb-2">你的名字</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all"
              placeholder="请输入你的名字"
            />
          </div>
          <div>
            <label htmlFor="contact" className="block text-gray-700 font-medium mb-2">联系方式（微信/邮箱/手机号）</label>
            <input
              type="text"
              id="contact"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all"
              placeholder="请输入你的联系方式"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-gray-700 font-medium mb-2">留言内容</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all resize-none"
              placeholder="请输入你的留言内容"
            ></textarea>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-brand-orange hover:bg-orange-500 text-white font-bold py-3 px-6 rounded-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                发送中...
              </>
            ) : submitSuccess ? (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                发送成功！
              </>
            ) : (
              '发送留言'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

const ArticlesPage = () => (
  <div className="max-w-4xl mx-auto py-20 px-6">
    <h1 className="text-5xl font-bold mb-12">我的文章</h1>
    <div className="space-y-12">
      {[1, 2, 3].map(i => (
        <article key={i} className="flex gap-8 items-start">
          <div className="w-32 h-32 bg-gray-100 rounded-2xl flex-shrink-0 overflow-hidden">
            <img src={`https://picsum.photos/seed/blog${i}/200/200`} alt="博客" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div>
            <div className="text-brand-orange font-bold text-sm mb-2 uppercase tracking-wider">设计理论</div>
            <h3 className="text-3xl font-bold mb-4 hover:text-brand-orange transition-colors cursor-pointer">
              如何为您的品牌创建一致的视觉语言
            </h3>
            <p className="text-gray-600 line-clamp-2">
              在本文中，我们将探讨视觉一致性的基本原则，以及它如何影响用户信任和品牌认可度。
            </p>
          </div>
        </article>
      ))}
    </div>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('首页');

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === '首页' && <HomePage setActiveTab={setActiveTab} />}
            {activeTab === '关于我' && <AboutPage />}
            {activeTab === '作品' && <WorksPage />}
            {activeTab === '我想对你说' && <MessagePage />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
