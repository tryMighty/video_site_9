import { useState, useEffect } from 'react'

function App() {
  const [timeLeft, setTimeLeft] = useState({ d: 8, h: 23, m: 42 })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.m > 0) return { ...prev, m: prev.m - 1 }
        if (prev.h > 0) return { ...prev, h: prev.h - 1, m: 59 }
        if (prev.d > 0) return { d: prev.d - 1, h: 23, m: 59 }
        return prev
      })
    }, 60000)
    return () => clearInterval(timer)
  }, [])

  // To solve local file loading, we'll try to load the generated images.
  // If Vite server blocks them, users should copy them to public.
  const truckImg = "C:\\Users\\Mighty\\.gemini\\antigravity-cli\\brain\\090932fa-853e-4569-8756-76c4d97b9d89\\truck_img_1784170093476.jpg"
  const logoImg = "C:\\Users\\Mighty\\.gemini\\antigravity-cli\\brain\\090932fa-853e-4569-8756-76c4d97b9d89\\logo_img_1784170080632.jpg"
  const sunImg = "C:\\Users\\Mighty\\.gemini\\antigravity-cli\\brain\\090932fa-853e-4569-8756-76c4d97b9d89\\sun_img_1784170104942.jpg"
  const plantImg = "C:\\Users\\Mighty\\.gemini\\antigravity-cli\\brain\\090932fa-853e-4569-8756-76c4d97b9d89\\plant_img_1784170112879.jpg"

  return (
    <>
      <div className="marquee-container">
        <div className="marquee-content">
          <span>💎 INTRODUCING THE ULTIMATE CRYPTO FUSION!</span>
          <span>💎 DISCOVER OUR UNIFIED PLATFORM TODAY!</span>
          <span>💎 EXPERIENCE THE SYNERGY!</span>
          <span>💎 INTRODUCING THE ULTIMATE CRYPTO FUSION!</span>
          <span>💎 DISCOVER OUR UNIFIED PLATFORM TODAY!</span>
          <span>💎 EXPERIENCE THE SYNERGY!</span>
        </div>
        <div className="marquee-content">
          <span>💎 INTRODUCING THE ULTIMATE CRYPTO FUSION!</span>
          <span>💎 DISCOVER OUR UNIFIED PLATFORM TODAY!</span>
          <span>💎 EXPERIENCE THE SYNERGY!</span>
          <span>💎 INTRODUCING THE ULTIMATE CRYPTO FUSION!</span>
          <span>💎 DISCOVER OUR UNIFIED PLATFORM TODAY!</span>
          <span>💎 EXPERIENCE THE SYNERGY!</span>
        </div>
      </div>

      <nav>
        <div className="logo">
          <div style={{width: 50, height: 50, borderRadius: '50%', border: '3px solid black', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
            <span style={{fontSize: '30px'}}>🐸</span>
          </div>
          DEGEN PEPE INU
        </div>
        <div className="nav-links">
          <a href="#" className="neo-btn btn-about">ABOUT</a>
          <a href="#" className="neo-btn btn-stake">STAKE</a>
          <a href="#" className="neo-btn btn-tokenomics">TOKENOMICS</a>
          <a href="#" className="neo-btn btn-roadmap">ROADMAP</a>
          <a href="#" className="neo-btn btn-faq">FAQ</a>
          <a href="#" className="neo-btn btn-swap">SWAP</a>
          <a href="#" className="neo-btn" style={{backgroundColor: 'white'}}>📄 WHITE PAPER</a>
        </div>
      </nav>

      <main className="main-content">
        <div className="left-content">
          <div className="hero-icons">
            <div style={{width: 40, height: 40, borderRadius: '50%', border: '3px solid black', background: '#ffd700', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><span style={{fontSize: '24px'}}>💰</span></div>
            <div style={{width: 40, height: 40, borderRadius: '50%', border: '3px solid black', background: '#4CAF50', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><span style={{fontSize: '24px'}}>🐸</span></div>
            <div style={{width: 40, height: 40, borderRadius: '50%', border: '3px solid black', background: '#FF9800', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><span style={{fontSize: '24px'}}>🐕</span></div>
          </div>
          <h1>WELCOME TO<br/>DEGEN PEPE INU<br/>TOKEN PRESALE</h1>
          
          <div className="progress-section">
            <div className="progress-text">USDT 6,345,114.12 / 10,000,000.00 involved</div>
            <div className="progress-bar-container">
              <div className="progress-bar"></div>
            </div>
          </div>
        </div>

        <div className="right-content">
          <div className="presale-card">
            <div className="card-header">
              <h2>Buy now</h2>
              <div className="timer">
                {String(timeLeft.d).padStart(2, '0')}d : {String(timeLeft.h).padStart(2, '0')}h : {String(timeLeft.m).padStart(2, '0')}m
              </div>
            </div>
            
            <div className="price-text">Next price = $0.0015</div>
            <div className="exchange-rate">1 DGPI = $0.002</div>

            <div className="payment-tabs">
              <div className="tab active">⬨ ETH</div>
              <div className="tab">₮ USDT</div>
              <div className="tab">💳 CARD</div>
            </div>

            <div className="input-group">
              <div className="input-box">
                <input type="text" defaultValue="1.4" />
                <div className="input-label">⬨ ETH</div>
              </div>
              <div className="arrow-down">⬇</div>
              <div className="input-box">
                <input type="text" defaultValue="2000000" />
                <div className="input-label">🐸</div>
              </div>
            </div>

            <button className="neo-btn btn-connect">CONNECT WALLET</button>

            <div className="card-footer">
              <a href="#" className="footer-link">BUY WITH ETH</a>
              <a href="#" className="footer-link">HOW TO BUY</a>
            </div>
          </div>
        </div>
      </main>

      <div className="animation-container">
        {/* We use emojis for placeholders in case local image loading is blocked by browser security */}
        <div className="sun" style={{fontSize: '100px', filter: 'drop-shadow(4px 4px 0 black)'}}>🌞</div>
        
        <div className="scenery">
          <div className="scenery-item plant1" style={{fontSize: '80px', filter: 'drop-shadow(4px 4px 0 black)'}}>🌴</div>
          <div className="scenery-item plant2" style={{fontSize: '100px', filter: 'drop-shadow(4px 4px 0 black)'}}>🌵</div>
          <div className="scenery-item sign" style={{fontSize: '80px', filter: 'drop-shadow(4px 4px 0 black)'}}>🪧</div>
          <div className="scenery-item plant3" style={{fontSize: '80px', filter: 'drop-shadow(4px 4px 0 black)'}}>🌴</div>
          <div className="scenery-item plant4" style={{fontSize: '100px', filter: 'drop-shadow(4px 4px 0 black)'}}>🌵</div>
          <div className="scenery-item sign2" style={{fontSize: '80px', filter: 'drop-shadow(4px 4px 0 black)'}}>🪧</div>
        </div>

        <div className="truck" style={{
          background: '#4CAF50', 
          border: '4px solid black', 
          borderRadius: '20px 20px 0 0', 
          width: '350px', 
          height: '150px', 
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative'
        }}>
          {/* Truck Wheels */}
          <div style={{position: 'absolute', bottom: '-20px', left: '30px', width: '50px', height: '50px', background: 'black', borderRadius: '50%', border: '4px solid white'}}></div>
          <div style={{position: 'absolute', bottom: '-20px', right: '30px', width: '50px', height: '50px', background: 'black', borderRadius: '50%', border: '4px solid white'}}></div>
          
          {/* Characters */}
          <div style={{fontSize: '60px', position: 'absolute', top: '-40px', left: '20px', filter: 'drop-shadow(2px 2px 0 black)'}}>🐕</div>
          <div style={{fontSize: '60px', position: 'absolute', top: '-40px', left: '100px', filter: 'drop-shadow(2px 2px 0 black)'}}>🐸</div>
          <div style={{fontSize: '60px', position: 'absolute', top: '-40px', right: '100px', filter: 'drop-shadow(2px 2px 0 black)'}}>🧔</div>
          <div style={{fontSize: '60px', position: 'absolute', top: '-40px', right: '20px', filter: 'drop-shadow(2px 2px 0 black)'}}>👽</div>
          
          <div style={{fontWeight: 900, fontSize: '24px', letterSpacing: '2px'}}>MEME TRUCK</div>
        </div>
      </div>
    </>
  )
}

export default App
