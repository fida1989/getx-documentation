// GetX Simplified Documentation SPA Application Logic

document.addEventListener('DOMContentLoaded', () => {
  // --- STATE VARIABLES ---
  let currentArticleId = '';
  
  // --- DOM SELECTORS ---
  const sidebarNav = document.getElementById('sidebar-nav');
  const contentContainer = document.getElementById('content-container');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const themeToggle = document.getElementById('theme-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  
  const searchInput = document.getElementById('search-input');
  const searchContainer = searchInput.parentElement;
  
  // Create mobile search input listener support
  const mobileSearchInput = document.getElementById('mobile-search-input');
  const mobileSearchContainer = mobileSearchInput.parentElement;
  
  // --- RENDER SIDEBAR ---
  const renderSidebar = () => {
    // Group documents by category
    const categories = {};
    GETX_DOCS.forEach(doc => {
      if (!categories[doc.category]) {
        categories[doc.category] = [];
      }
      categories[doc.category].push(doc);
    });

    let sidebarHtml = '';
    
    // Group ordering: Basics, Pillars, Utilities, Advanced
    const groupOrder = ['Basics', 'Pillars', 'Utilities', 'Advanced'];
    
    groupOrder.forEach(categoryName => {
      if (categories[categoryName]) {
        sidebarHtml += `
          <div class="sidebar-group">
            <h3 class="sidebar-title">${categoryName}</h3>
            <ul class="sidebar-list">
        `;
        
        categories[categoryName].forEach(doc => {
          sidebarHtml += `
            <li>
              <a href="#${doc.id}" class="sidebar-item-link" id="nav-${doc.id}">
                ${doc.title}
              </a>
            </li>
          `;
        });
        
        sidebarHtml += `
            </ul>
          </div>
        `;
      }
    });

    sidebarNav.innerHTML = sidebarHtml;
    
    // Auto close sidebar on mobile click
    sidebarNav.querySelectorAll('.sidebar-item-link').forEach(link => {
      link.addEventListener('click', () => {
        sidebarNav.classList.remove('mobile-open');
      });
    });
  };

  // --- DART/YAML SYNTAX HIGHLIGHTER ---
  const escapeHTML = (str) => {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  };

  const highlightCode = (code, language) => {
    if (language === 'yaml') {
      return code
        .replace(/([a-zA-Z0-9_\-]+):/g, '<span class="token-keyword">$1</span>:')
        .replace(/(\^[\d\.]+)/g, '<span class="token-string">$1</span>');
    }
    
    const keywords = new Set([
      'import', 'void', 'class', 'extends', 'var', 'int', 'final', 'return', 
      'null', 'async', 'await', 'super', 'override', 'bool', 'new', 'with', 
      'then', 'double', 'String', 'get', 'set', 'late'
    ]);
    
    // Tokenize strings, comments, words, or symbol blocks in a single pass to avoid corrupting injected tags
    const tokenRegex = /(\/\/.*)|("[^"\\]*(?:\\.[^"\\]*)*"|'[^'\\]*(?:\\.[^'\\]*)*')|([a-zA-Z_][a-zA-Z0-9_]*)|([^\s\w]+)/g;
    
    return code.replace(tokenRegex, (match, comment, string, word, operator) => {
      if (comment) {
        return `<span class="token-comment">${escapeHTML(comment)}</span>`;
      }
      if (string) {
        return `<span class="token-string">${escapeHTML(string)}</span>`;
      }
      if (word) {
        if (keywords.has(word)) {
          return `<span class="token-keyword">${word}</span>`;
        }
        if (word[0] === word[0].toUpperCase() && word[0] !== word[0].toLowerCase()) {
          return `<span class="token-type">${word}</span>`;
        }
        return word;
      }
      return escapeHTML(match);
    });
  };


  // --- RENDER ARTICLE ---
  const renderArticle = (id) => {
    const article = GETX_DOCS.find(doc => doc.id === id) || GETX_DOCS[0];
    currentArticleId = article.id;

    let html = `
      <h1 class="article-title">${article.title}</h1>
      <p class="article-summary">${article.summary}</p>
    `;

    article.blocks.forEach(block => {
      switch (block.type) {
        case 'heading':
          html += `<h2 class="doc-heading" id="${block.text.toLowerCase().replace(/[^a-z0-9]+/g, '-')}">${block.text}</h2>`;
          break;
        case 'paragraph':
          html += `<p class="doc-paragraph">${block.text}</p>`;
          break;
        case 'list':
          html += '<ul class="doc-list">';
          block.items.forEach(item => {
            html += `<li>${item}</li>`;
          });
          html += '</ul>';
          break;
        case 'note':
          html += `<div class="doc-note">${block.text}</div>`;
          break;
        case 'code':
          const highlighted = highlightCode(block.code, block.language);
          html += `
            <div class="code-container">
              <div class="code-header">
                <span>${block.language.toUpperCase()}</span>
                <button class="copy-btn" onclick="copyCode(this)">
                  <i class="fa-regular fa-copy"></i> Copy
                </button>
              </div>
              <div class="code-body">
                <pre><code>${highlighted}</code></pre>
              </div>
            </div>
          `;
          break;
        case 'table':
          html += `
            <div class="doc-table-container">
              <table class="doc-table">
                <thead>
                  <tr>
          `;
          block.headers.forEach(h => {
            html += `<th>${h}</th>`;
          });
          html += `
                  </tr>
                </thead>
                <tbody>
          `;
          block.rows.forEach(row => {
            html += '<tr>';
            row.forEach(cell => {
              html += `<td>${cell}</td>`;
            });
            html += '</tr>';
          });
          html += `
                </tbody>
              </table>
            </div>
          `;
          break;
        case 'simulator':
          html += `<div id="${block.simulatorId}"></div>`;
          break;
      }
    });

    contentContainer.innerHTML = html;

    // Initialize Simulators if they exist in DOM
    if (document.getElementById('state-simulator')) {
      window.GetXSimulators.initStateSimulator(document.getElementById('state-simulator'));
    }
    if (document.getElementById('route-simulator')) {
      window.GetXSimulators.initRouteSimulator(document.getElementById('route-simulator'));
    }
    if (document.getElementById('dependency-simulator')) {
      window.GetXSimulators.initDependencySimulator(document.getElementById('dependency-simulator'));
    }

    // Highlight Sidebar active link
    sidebarNav.querySelectorAll('.sidebar-item-link').forEach(link => {
      link.classList.remove('active');
    });
    const activeLink = document.getElementById(`nav-${article.id}`);
    if (activeLink) activeLink.classList.add('active');

    // Page navigation footer updates
    const idx = GETX_DOCS.findIndex(doc => doc.id === article.id);
    
    if (idx > 0) {
      prevBtn.style.visibility = 'visible';
      prevBtn.onclick = () => { window.location.hash = `#${GETX_DOCS[idx - 1].id}`; };
    } else {
      prevBtn.style.visibility = 'hidden';
    }

    if (idx < GETX_DOCS.length - 1) {
      nextBtn.style.visibility = 'visible';
      nextBtn.onclick = () => { window.location.hash = `#${GETX_DOCS[idx + 1].id}`; };
    } else {
      nextBtn.style.visibility = 'hidden';
    }

    // Scroll back to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- HASH ROUTING ---
  const handleRouting = () => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      renderArticle(hash);
    } else {
      renderArticle(GETX_DOCS[0].id);
    }
  };

  // --- THEME MANAGEMENT ---
  const initTheme = () => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    
    if (savedTheme === 'light') {
      document.body.classList.add('light-theme');
      themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
      document.body.classList.remove('light-theme');
      themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
  };

  themeToggle.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light-theme');
    
    if (isLight) {
      localStorage.setItem('theme', 'light');
      themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
      localStorage.setItem('theme', 'dark');
      themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
  });

  // --- MOBILE SIDEBAR DRAWER TOGGLE ---
  menuToggle.addEventListener('click', () => {
    sidebarNav.classList.toggle('mobile-open');
  });

  // Close mobile drawer when clicking content
  contentContainer.addEventListener('click', () => {
    sidebarNav.classList.remove('mobile-open');
  });

  // --- SEARCH SYSTEM ---
  const setupSearch = () => {
    // 1. Create dropdown menus for desktop and mobile search
    const desktopDropdown = document.createElement('div');
    desktopDropdown.className = 'search-results-dropdown';
    searchContainer.appendChild(desktopDropdown);

    const mobileDropdown = document.createElement('div');
    mobileDropdown.className = 'search-results-dropdown';
    mobileSearchContainer.appendChild(mobileDropdown);

    // Search Execution Function
    const executeSearch = (query, dropdown) => {
      const q = query.trim().toLowerCase();
      if (!q) {
        dropdown.classList.remove('active');
        dropdown.innerHTML = '';
        return;
      }

      const results = [];

      GETX_DOCS.forEach(doc => {
        let score = 0;
        let matchText = '';

        if (doc.title.toLowerCase().includes(q)) {
          score += 10;
        }
        if (doc.summary.toLowerCase().includes(q)) {
          score += 5;
          matchText = doc.summary;
        }

        // Search in block contents (paragraphs, headings, notes, lists, tables)
        doc.blocks.forEach(block => {
          if (block.type === 'paragraph' && block.text.toLowerCase().includes(q)) {
            score += 2;
            if (!matchText) matchText = block.text;
          }
          if (block.type === 'heading' && block.text.toLowerCase().includes(q)) {
            score += 4;
          }
          if (block.type === 'note' && block.text.toLowerCase().includes(q)) {
            score += 2;
            if (!matchText) matchText = block.text.replace(/<[^>]*>?/gm, '');
          }
          if (block.type === 'list') {
            block.items.forEach(item => {
              if (item.toLowerCase().includes(q)) {
                score += 2;
                if (!matchText) matchText = item.replace(/<[^>]*>?/gm, '');
              }
            });
          }
          if (block.type === 'table') {
            block.rows.forEach(row => {
              row.forEach(cell => {
                if (cell.toLowerCase().includes(q)) {
                  score += 2;
                  if (!matchText) matchText = cell;
                }
              });
            });
          }
        });

        if (score > 0) {
          results.push({
            doc,
            score,
            snippet: matchText || doc.summary
          });
        }
      });

      // Sort by score
      results.sort((a, b) => b.score - a.score);

      // Render search items
      if (results.length === 0) {
        dropdown.innerHTML = `<div class="search-no-results">No results found for "${escapeHTML(query)}"</div>`;
      } else {
        let itemsHtml = '';
        results.slice(0, 6).forEach(res => {
          // Highlight match term
          const termRegex = new RegExp(`(${q})`, 'gi');
          const highlightedTitle = res.doc.title.replace(termRegex, '<span class="search-highlight">$1</span>');
          
          let snippet = res.snippet;
          if (snippet.length > 80) {
            const startIdx = Math.max(0, snippet.toLowerCase().indexOf(q) - 20);
            snippet = (startIdx > 0 ? '...' : '') + snippet.slice(startIdx, startIdx + 85) + (snippet.length > startIdx + 85 ? '...' : '');
          }
          const highlightedSnippet = escapeHTML(snippet).replace(termRegex, '<span class="search-highlight">$1</span>');

          itemsHtml += `
            <a href="#${res.doc.id}" class="search-result-item">
              <span class="search-result-category">${res.doc.category}</span>
              <span class="search-result-title">${highlightedTitle}</span>
              <span class="search-result-snippet">${highlightedSnippet}</span>
            </a>
          `;
        });
        dropdown.innerHTML = itemsHtml;
      }

      dropdown.classList.add('active');

      // Bind click triggers to close dropdown
      dropdown.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', () => {
          searchInput.value = '';
          mobileSearchInput.value = '';
          dropdown.classList.remove('active');
        });
      });
    };

    // Listeners
    searchInput.addEventListener('input', (e) => {
      executeSearch(e.target.value, desktopDropdown);
    });

    mobileSearchInput.addEventListener('input', (e) => {
      executeSearch(e.target.value, mobileDropdown);
    });

    // Close search dropdowns when clicking outside
    document.addEventListener('click', (e) => {
      if (!searchContainer.contains(e.target)) {
        desktopDropdown.classList.remove('active');
      }
      if (!mobileSearchContainer.contains(e.target)) {
        mobileDropdown.classList.remove('active');
      }
    });
  };

  // --- INITIALIZE APPLICATION ---
  renderSidebar();
  initTheme();
  setupSearch();
  
  // Listen for routing changes
  window.addEventListener('hashchange', handleRouting);
  // Run on initial page load
  handleRouting();

  // Show mobile search bar if window is narrow on start
  const checkWidthForSearch = () => {
    const mobileSearch = document.getElementById('mobile-search-bar');
    if (window.innerWidth <= 900) {
      mobileSearch.style.display = 'block';
    } else {
      mobileSearch.style.display = 'none';
    }
  };
  
  window.addEventListener('resize', checkWidthForSearch);
  checkWidthForSearch();

  // Back to Top button scroll handler
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});

// --- GLOBAL UTILITY: COPY CODE TO CLIPBOARD ---
window.copyCode = function(button) {
  const codeContainer = button.closest('.code-container');
  const codeText = codeContainer.querySelector('code').innerText;
  
  navigator.clipboard.writeText(codeText).then(() => {
    button.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
    button.style.backgroundColor = 'var(--success-color)';
    button.style.borderColor = 'var(--success-color)';
    button.style.color = 'white';

    setTimeout(() => {
      button.innerHTML = '<i class="fa-regular fa-copy"></i> Copy';
      button.style.backgroundColor = '';
      button.style.borderColor = '';
      button.style.color = '';
    }, 2000);
  }).catch(err => {
    console.error('Failed to copy text: ', err);
    alert('Failed to copy to clipboard.');
  });
};
