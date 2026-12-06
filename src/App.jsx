import { useState } from 'react';

function App() {
  // Keep track of whether the greeting has been shown.
  // Updating this state makes React render the component again.
  const [isGreetingVisible, setIsGreetingVisible] = useState(false);

  // Flip the greeting on or off each time the button is clicked.
  function toggleGreeting() {
    setIsGreetingVisible((isVisible) => !isVisible);
  }

  return (
    <main className="page">
      <section className="greeting-card" aria-labelledby="page-title">
        <p className="eyebrow">A little React starter</p>
        <h1 id="page-title">Hello, World!</h1>
        <p className="subtitle">
          A simple, welcoming place to start building something great.
        </p>

        <button
          className="greeting-button"
          type="button"
          onClick={toggleGreeting}
          aria-expanded={isGreetingVisible}
          aria-controls="greeting-message"
        >
          {isGreetingVisible ? 'Hide greeting' : 'Show greeting'}
        </button>

        {/* Only render the extra message when the button is toggled on. */}
        {isGreetingVisible && (
          <p className="greeting-message" id="greeting-message" role="status">
            Welcome! It’s lovely to have you here. ✨
          </p>
        )}
      </section>
    </main>
  );
}

export default App;
