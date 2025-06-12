/* eslint-disable react/no-unescaped-entities */
"use client"

import { useState, useEffect } from "react"
import { Heart, Sparkles, Star, Gift, Cake, ArrowRight } from "lucide-react"

export default function DisneyBirthdayCard() {
  const [currentStage, setCurrentStage] = useState(0)
  const [showMessage1, setShowMessage1] = useState(false)
  const [showMessage2, setShowMessage2] = useState(false)
  const [showMessage3, setShowMessage3] = useState(false)
  const [showFinalMessage, setShowFinalMessage] = useState(false)

  const handleCardClick = () => {
    console.log("Card clicked!")
    setCurrentStage(1)
  }

  const handleNextStage = () => {
    setCurrentStage(currentStage + 1)
  }

  useEffect(() => {
    if (currentStage === 1) {
      const timer1 = setTimeout(() => setShowMessage1(true), 1000)
      return () => clearTimeout(timer1)
    }
    if (currentStage === 2) {
      const timer2 = setTimeout(() => setShowMessage2(true), 1000)
      return () => clearTimeout(timer2)
    }
    if (currentStage === 3) {
      const timer3 = setTimeout(() => setShowMessage3(true), 1000)
      return () => clearTimeout(timer3)
    }
    if (currentStage === 4) {
      const timer4 = setTimeout(() => setShowFinalMessage(true), 1000)
      return () => clearTimeout(timer4)
    }
  }, [currentStage])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4 overflow-hidden relative">
      {/* Elegant starfield background */}
      <div className="absolute inset-0">
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          >
            <div className="w-1 h-1 bg-white rounded-full opacity-60"></div>
          </div>
        ))}
      </div>

      {/* Subtle moving stars */}
      <div className="absolute inset-0">
        {[...Array(5)].map((_, i) => (
          <div
            key={`moving-${i}`}
            className="absolute animate-[moveAcross_20s_linear_infinite]"
            style={{
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 20}s`,
            }}
          >
            <Star className="w-2 h-2 text-yellow-200 fill-current opacity-40" />
          </div>
        ))}
      </div>

      {currentStage === 0 && (
        // Stage 0: Elegant opening card
        <div className="relative cursor-pointer group" onClick={handleCardClick}>
          <div className="w-96 h-[500px] bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-500 flex flex-col items-center justify-center border border-slate-700 relative z-10 overflow-hidden">
            {/* Disney castle silhouette */}
            <div className="absolute inset-0 opacity-50">
              <img
                src="disney-castle-shadow.jpg"
                alt="Disney Castle Silhouette"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="text-center text-white pointer-events-none relative z-10 px-8">
              <div className="text-7xl mb-6">✨</div>
              <h1 className="text-3xl font-bold mb-3 font-serif text-slate-100">A Magical</h1>
              <h2 className="text-4xl font-bold mb-6 font-serif bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
                Birthday Journey
              </h2>
              <p className="text-sm opacity-70 animate-pulse font-light tracking-wide">Click to begin your adventure</p>
            </div>

            {/* Elegant border glow */}
            <div className="absolute inset-0 rounded-2xl border border-purple-400/30 group-hover:border-purple-400/60 transition-all duration-500"></div>
          </div>

          {/* Subtle glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-all duration-500 -z-10"></div>
        </div>
      )}

      {currentStage === 1 && (
        // Stage 1: Welcome with character image
        <div className="w-full max-w-5xl mx-auto">
          <div className="bg-slate-800/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-slate-700 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400"></div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400"></div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Character image side */}
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden border border-slate-600">
                  <img
                    src="disney-castle-belle.jpg"
                    alt="Disney Princess Belle"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -top-4 -right-4 text-4xl animate-pulse">✨</div>
              </div>

              {/* Content side */}
              <div className="space-y-6">
                <div className="transform transition-all duration-1000 translate-y-0 opacity-100">
                  <h1 className="text-5xl font-bold text-white font-serif mb-4">Happy Birthday! 🎉</h1>
                  <div className="flex space-x-3 text-3xl mb-6">
                    <span className="animate-pulse" style={{ animationDelay: "0s" }}>
                      🎂
                    </span>
                    <span className="animate-pulse" style={{ animationDelay: "0.5s" }}>
                      🎈
                    </span>
                    <span className="animate-pulse" style={{ animationDelay: "1s" }}>
                      🎁
                    </span>
                    <span className="animate-pulse" style={{ animationDelay: "1.5s" }}>
                      ✨
                    </span>
                  </div>
                </div>

                {showMessage1 && (
                  <div className="transform transition-all duration-1000 translate-y-0 opacity-100 space-y-6">
                    <div className="bg-slate-700/50 backdrop-blur-sm rounded-xl p-6 border border-slate-600">
                      <h2 className="text-2xl font-bold text-purple-300 mb-4">Welcome to Your Special Day! 🌟</h2>
                      <p className="text-slate-200 leading-relaxed">
                        Today is all about celebrating YOU! Even though I'm here in Mars and you're in i dont know where you are, I
                        wanted to create something magical to make your birthday extra special.
                        <br />
                        <br />
                        Get ready for a Disney-inspired birthday adventure! ✨
                      </p>
                    </div>

                    <button
                      onClick={handleNextStage}
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center gap-2 mx-auto border border-purple-500/50"
                    >
                      <Gift className="w-5 h-5" />
                      Continue the Magic
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {currentStage === 2 && (
        // Stage 2: Personal message with romantic Disney scene
        <div className="w-full max-w-5xl mx-auto">
          <div className="bg-slate-800/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-slate-700 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400"></div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400"></div>

            <div className="text-center space-y-8">
              <h1 className="text-4xl font-bold text-white font-serif mb-6">A Message From My Heart 💝</h1>

              {/* Beautiful Disney scene as background */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-600 mb-8">
                <img
                  src="disney-romantic.jpg"
                  alt="Disney Romantic Scene"
                  className="w-full h-72 object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
              </div>

              {showMessage2 && (
                <div className="transform transition-all duration-1000 translate-y-0 opacity-100 space-y-6">
                  <div className="bg-slate-700/50 backdrop-blur-sm rounded-xl p-8 border border-slate-600">
                    <p className="text-lg text-slate-200 leading-relaxed mb-4">
                      Even though we're miles apart, you're always close to my heart. 💕
                    </p>
                    <p className="text-lg text-slate-200 leading-relaxed mb-4">
                      Just like Disney magic brings joy to the world, you bring magic to my life every day. Your smile
                      is brighter than any Disney princess, and your heart is as pure as Snow White's.
                    </p>
                    <p className="text-lg text-slate-200 leading-relaxed">
                      I wish I could be there to celebrate with you, to see your face light up, and to give you the
                      biggest birthday hug (just kidding). But for now, I hope this little surprise brings a smile to your face! 🌟
                    </p>
                  </div>

                  <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
                    <p className="text-xl font-semibold text-purple-200 mb-2">
                      "The flower that blooms in adversity is the most rare and beautiful of all." - Mulan 🌸
                    </p>
                    <p className="text-purple-300">
                      Just like Mulan, you've grown into someone strong, beautiful, and inspiring!
                    </p>
                  </div>

                  <button
                    onClick={handleNextStage}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center gap-2 mx-auto border border-purple-500/50"
                  >
                    <Heart className="w-5 h-5" />
                    More Magic Awaits
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {currentStage === 3 && (
        // Stage 3: Disney character wishes with actual character images
        <div className="w-full max-w-6xl mx-auto">
          <div className="bg-slate-800/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-slate-700 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400"></div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400"></div>

            <div className="text-center space-y-8">
              <h1 className="text-4xl font-bold text-white font-serif mb-6">Disney Birthday Wishes 🏰</h1>

              {showMessage3 && (
                <div className="transform transition-all duration-1000 translate-y-0 opacity-100 space-y-8">
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Tinker Bell */}
                    <div className="bg-slate-700/50 backdrop-blur-sm rounded-xl p-6 border border-slate-600 hover:border-green-400/50 transition-all duration-300">
                      <div className="aspect-square rounded-lg overflow-hidden mb-4 border border-slate-600">
                        <img
                          src="tinkerbell.jpeg"
                          alt="Tinker Bell"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h3 className="text-lg font-bold text-green-300 mb-2">Tinker Bell's Wish</h3>
                      <p className="text-slate-300 text-sm">
                        May your day be filled with pixie dust and all your dreams come true!
                      </p>
                    </div>

                    {/* Belle */}
                    <div className="bg-slate-700/50 backdrop-blur-sm rounded-xl p-6 border border-slate-600 hover:border-yellow-400/50 transition-all duration-300">
                      <div className="aspect-square rounded-lg overflow-hidden mb-4 border border-slate-600">
                        <img
                          src="belle.jpeg"
                          alt="Princess Belle"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h3 className="text-lg font-bold text-yellow-300 mb-2">Princess Belle's Wish</h3>
                      <p className="text-slate-300 text-sm">
                        May your birthday be as beautiful and adventurous as your favorite story!
                      </p>
                    </div>

                    {/* Simba */}
                    <div className="bg-slate-700/50 backdrop-blur-sm rounded-xl p-6 border border-slate-600 hover:border-orange-400/50 transition-all duration-300">
                      <div className="aspect-square rounded-lg overflow-hidden mb-4 border border-slate-600">
                        <img
                          src="simba.jpeg"
                          alt="Simba"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h3 className="text-lg font-bold text-orange-300 mb-2">Simba's Wish</h3>
                      <p className="text-slate-300 text-sm">
                        Remember who you are - you're amazing and loved beyond measure!
                      </p>
                    </div>

                    {/* Ariel */}
                    <div className="bg-slate-700/50 backdrop-blur-sm rounded-xl p-6 border border-slate-600 hover:border-blue-400/50 transition-all duration-300">
                      <div className="aspect-square rounded-lg overflow-hidden mb-4 border border-slate-600">
                        <img
                          src="ariel.jpeg"
                          alt="Ariel"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h3 className="text-lg font-bold text-blue-300 mb-2">Ariel's Wish</h3>
                      <p className="text-slate-300 text-sm">
                        May your birthday be part of a wonderful world of happiness!
                      </p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 backdrop-blur-sm rounded-xl p-6 border border-yellow-500/30">
                    <div className="text-3xl mb-3">🎂</div>
                    <p className="text-lg font-semibold text-yellow-200">
                      Time for the birthday cake! Make a wish and blow out the candles! 🕯️✨
                    </p>
                  </div>

                  <button
                    onClick={handleNextStage}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center gap-2 mx-auto border border-purple-500/50"
                  >
                    <Cake className="w-5 h-5" />
                    Make a Birthday Wish
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {currentStage === 4 && (
        // Stage 4: Final wishes with magical Disney castle
        <div className="w-full max-w-5xl mx-auto">
          <div className="bg-slate-800/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-slate-700 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400"></div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400"></div>

            {/* Disney castle background */}
            <div className="absolute inset-0 opacity-10">
              <img
                src="disney-castle-shadow.jpg"
                alt="Disney Castle at Night"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="text-center space-y-8 relative z-10">
              <h1 className="text-4xl font-bold   text-white font-serif mb-6">Your Magical Birthday Wish! ✨</h1>

              {showFinalMessage && (
                <div className="transform transition-all duration-1000 translate-y-0 opacity-100 space-y-8">
                  <div className="bg-slate-700/70 backdrop-blur-sm rounded-xl p-8 border border-slate-600">
                    <p className="text-xl font-semibold text-purple-200 mb-6">
                      Close your eyes, make your most special birthday wish, and click the magic button! ✨
                    </p>

                    <button
                      onClick={() => {
                        alert(
                          "🎉✨ Your wish has been sent to the Disney stars! ✨🎉\n\nMay all your dreams come true\n\nHappy Birthday Naisya Harjimen",
                        )
                      }}
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-10 rounded-full text-xl shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center gap-3 mx-auto border border-purple-500/50"
                    >
                      <Heart className="w-6 h-6" />
                      Send My Wish to the Stars
                      <Sparkles className="w-6 h-6 animate-spin" />
                    </button>
                  </div>

                  <div className="bg-slate-700/50 backdrop-blur-sm rounded-xl p-6 border border-slate-600">
                    <p className="text-lg text-slate-200 leading-relaxed mb-4">
                      "All our dreams can come true, if we have the courage to pursue them." - Walt Disney
                    </p>
                    <p className="text-lg text-slate-200 leading-relaxed">
                      I hope your birthday is as wonderful as you are, and I can't wait to hear all about your special
                      day!
                    </p>
                  </div>
                  <div className="text-xl font-bold text-white bg-gradient-to-r from-purple-900/50 to-pink-900/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/30">
                    Happy Birthday from me to u. "Naisya Harjimen"
                    <br />
                    <span className="text-lg text-purple-200">With love and Disney magic! ✨💕</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Custom CSS animations */}
      <style jsx>{`
        @keyframes moveAcross {
          0% { transform: translateX(-100px); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateX(calc(100vw + 100px)); opacity: 0; }
        }
      `}</style>
    </div>
  )
}
