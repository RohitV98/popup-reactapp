(function () {
  function loadScript(src, onLoad, onError) {
    const script = document.createElement('script');
    script.src = src;
    script.async = false; // Synchronous loading to ensure order
    script.onload = onLoad;
    script.onerror = onError;
    document.head.appendChild(script);
  }

  function showPopup() {
    if (document.querySelector('#app1-popup')) return;

    const overlay = document.createElement('div');
    overlay.id = 'app1-popup';
    overlay.className = 'fixed inset-0 w-screen h-screen bg-black bg-opacity-50 flex items-center justify-center z-[9999] overflow-auto';
    document.body.style.overflow = 'hidden';

    const popup = document.createElement('div');
    popup.id = 'popup-root';
    overlay.appendChild(popup);
    document.body.appendChild(overlay);

    // Load scripts in strict order: React -> ReactDOM -> ReactRouterDOM -> Popup
    const scripts = [
      {
        src: 'https://cdn.jsdelivr.net/npm/react@18/umd/react.production.min.js',
        check: () => window.React && window.React.createContext,
      },
      {
        src: 'https://cdn.jsdelivr.net/npm/react-dom@18/umd/react-dom.production.min.js',
        check: () => window.ReactDOM && window.ReactDOM.createRoot,
      },
      {
        src: 'https://cdn.jsdelivr.net/npm/react-router-dom@6/dist/umd/react-router-dom.production.min.js',
        check: () => window.ReactRouterDOM,
      },
      {
        src: '/popup.bundle.js', // Adjust to your hosted URL for external apps
        check: () => window.Popup && typeof window.Popup === 'function',
      },
    ];

    let currentScriptIndex = 0;

    function loadNextScript() {
      if (currentScriptIndex >= scripts.length) {
        // All scripts loaded, render popup
        if (!window.Popup || typeof window.Popup !== 'function') {
          console.error('Popup component is not a valid React component. Ensure popup.bundle.js is loaded correctly and exports Popup properly.');
          return;
        }
        try {
          const root = window.ReactDOM.createRoot(document.getElementById('popup-root'));
          root.render(
            window.React.createElement(window.Popup, {
              onClose: () => {
                document.getElementById('app1-popup').remove();
                document.body.style.overflow = '';
                const prev = localStorage.getItem('lastValidPath') || '/';
                history.replaceState({}, '', prev);
              },
            })
          );
        } catch (e) {
          console.error('Failed to render Popup:', e);
        }
        return;
      }

      const { src, check } = scripts[currentScriptIndex];
      if (check()) {
        // Script already loaded, move to next
        currentScriptIndex++;
        loadNextScript();
      } else {
        loadScript(
          src,
          () => {
            if (!check()) {
              console.error(`Script ${src} loaded but required globals are missing.`);
              return;
            }
            currentScriptIndex++;
            loadNextScript();
          },
          () => {
            console.error(`Failed to load script: ${src}`);
          }
        );
      }
    }

    loadNextScript();
  }

  function handlePathChange(path) {
    if (path === '/test') {
      showPopup();
    } else {
      localStorage.setItem('lastValidPath', path);
    }
  }

  const currentPath = window.location.pathname;
  const lastValid = localStorage.getItem('lastValidPath') || '/';

  if (currentPath === '/test') {
    history.replaceState({}, '', lastValid);
    setTimeout(() => {
      showPopup();
      history.pushState({}, '', '/test');
    }, 100);
  } else {
    localStorage.setItem('lastValidPath', currentPath);
    if (currentPath === '/test') {
      showPopup();
    }
  }

  const originalPushState = history.pushState;
  history.pushState = function (...args) {
    originalPushState.apply(this, args);
    const newPath = args[2];
    if (typeof newPath === 'string') {
      handlePathChange(newPath);
    }
  };

  window.addEventListener('popstate', () => {
    handlePathChange(window.location.pathname);
  });
})();