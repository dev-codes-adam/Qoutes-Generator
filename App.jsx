import React, { useState } from 'react';

const quotesDatabase = [
  {
    quote: "The only way to do great work is to love what you do.",
    author: "Steve Jobs"
  },
  {
    quote: "In the middle of difficulty lies opportunity.",
    author: "Albert Einstein"
  },
  {
    quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill"
  },
  {
    quote: "Be yourself; everyone else is already taken.",
    author: "Oscar Wilde"
  },
  {
    quote: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt"
  },
  {
    quote: "It is never too late to be what you might have been.",
    author: "George Eliot"
  },
  {
    quote: "Life is what happens when you're busy making other plans.",
    author: "John Lennon"
  },
  {
    quote: "The only impossible journey is the one you never begin.",
    author: "Tony Robbins"
  },
  {
    quote: "Everything you’ve ever wanted is sitting on the other side of fear.",
    author: "George Addair"
  },
  {
    quote: "Happiness is not something ready made. It comes from your own actions.",
    author: "Dalai Lama"
  }
];

function QuotesGenerator() {
  const [currentQuote, setCurrentQuote] = useState(quotesDatabase[0]);
  const [isAnimating, setIsAnimating] = useState(false);

  const generateNewQuote = () => {
    setIsAnimating(true);
    
    // Get a random quote different from the current one
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * quotesDatabase.length);
    } while (quotesDatabase[randomIndex].quote === currentQuote.quote);

    setTimeout(() => {
      setCurrentQuote(quotesDatabase[randomIndex]);
      setIsAnimating(false);
    }, 300);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        maxWidth: '700px',
        width: '100%',
        borderRadius: '20px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
        padding: '50px 40px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative quote marks */}
        <div style={{
          fontSize: '120px',
          opacity: 0.1,
          position: 'absolute',
          top: '-20px',
          left: '20px',
          color: '#667eea',
          fontFamily: 'Georgia, serif'
        }}>
          “
        </div>

        <div style={{
          transition: 'all 0.3s ease',
          opacity: isAnimating ? 0 : 1,
          transform: isAnimating ? 'translateY(20px)' : 'translateY(0)'
        }}>
          <p style={{
            fontSize: '28px',
            lineHeight: '1.6',
            color: '#333',
            fontStyle: 'italic',
            marginBottom: '30px',
            minHeight: '180px'
          }}>
            "{currentQuote.quote}"
          </p>

          <div style={{
            marginTop: '20px'
          }}>
            <p style={{
              fontSize: '22px',
              color: '#667eea',
              fontWeight: '600',
              margin: '0'
            }}>
              — {currentQuote.author}
            </p>
          </div>
        </div>

        <button 
          onClick={generateNewQuote}
          style={{
            marginTop: '40px',
            padding: '14px 40px',
            fontSize: '18px',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            color: 'white',
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer',
            boxShadow: '0 10px 20px rgba(102, 126, 234, 0.3)',
            transition: 'all 0.3s ease',
            fontWeight: '600'
          }}
          onMouseOver={(e) => e.target.style.transform = 'translateY(-3px)'}
          onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
        >
          ✨ New Quote
        </button>

        <p style={{
          marginTop: '30px',
          color: '#888',
          fontSize: '14px'
        }}>
          Click the button to generate a new inspiring quote
        </p>
      </div>
    </div>
  );
}

export default QuotesGenerator;