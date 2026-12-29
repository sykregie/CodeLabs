// ===== MOBILE NAVIGATION MENU =====
document.addEventListener('DOMContentLoaded', () => {
  const headerContainer = document.querySelector('.header .container');
  const nav = document.querySelector('.header .nav');

  if (headerContainer && nav) {
    let menuToggle = headerContainer.querySelector('.menu-toggle');
    if (!menuToggle) {
      menuToggle = document.createElement('button');
      menuToggle.className = 'menu-toggle';
      menuToggle.type = 'button';
      menuToggle.setAttribute('aria-label', 'Toggle navigation menu');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.innerHTML =
        '<span class="hamburger" aria-hidden="true"><span></span><span></span><span></span></span>';
      headerContainer.insertBefore(menuToggle, nav);
    }

    const closeNav = () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('click', (e) => {
      if (nav.classList.contains('open') && !headerContainer.contains(e.target)) {
        closeNav();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        closeNav();
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 992 && nav.classList.contains('open')) {
        closeNav();
      }
    });
  }

  // ===== MOBILE LESSON SIDEBAR TOGGLE =====
  const sidebar = document.querySelector('.lesson-container .sidebar');
  if (sidebar && sidebar.parentElement) {
    const titleEl = sidebar.querySelector('h3');
    const toggleLabel = titleEl ? titleEl.textContent.trim() : 'Lessons Menu';

    let sidebarToggle = sidebar.parentElement.querySelector('.sidebar-toggle');
    if (!sidebarToggle) {
      sidebarToggle = document.createElement('button');
      sidebarToggle.className = 'sidebar-toggle';
      sidebarToggle.type = 'button';
      sidebarToggle.setAttribute('aria-expanded', 'false');
      sidebarToggle.innerHTML = `
        <span>${toggleLabel}</span>
        <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      `;
      sidebar.parentElement.insertBefore(sidebarToggle, sidebar);
    }

    const closeSidebar = () => {
      sidebar.classList.remove('open');
      sidebarToggle.setAttribute('aria-expanded', 'false');
    };

    sidebarToggle.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('open');
      sidebarToggle.setAttribute('aria-expanded', String(isOpen));
    });

    sidebar.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 992) {
          closeSidebar();
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sidebar.classList.contains('open')) {
        closeSidebar();
        sidebarToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 992 && sidebar.classList.contains('open')) {
        closeSidebar();
      }
    });
  }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();
      const header = document.querySelector('.header');
      const headerOffset = header ? header.offsetHeight + 20 : 90;
      const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - headerOffset,
        behavior: 'smooth'
      });
    }
  });
});

// Header scroll effect
window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  if (!header) return;
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}, { passive: true });

// Animate cards on homepage
const observerOptions = { threshold: 0.1 };
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.card').forEach(card => {
  card.style.opacity = 0;
  card.style.transform = 'translateY(30px)';
  card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  cardObserver.observe(card);
});

// ===== SMART SANDBOX — CONTEXT-AWARE OUTPUT =====
document.querySelectorAll('.sandbox').forEach(sandbox => {
  const textarea = sandbox.querySelector('textarea');
  const runBtn = sandbox.querySelector('#run-btn');
  const output = sandbox.querySelector('#output');

  if (!textarea || !runBtn || !output) return;

  // Ensure textarea doesn't wrap code lines awkwardly on mobile
  textarea.setAttribute('wrap', 'off');

  // Detect language by parent page URL or data attribute
  const pagePath = window.location.pathname.toLowerCase();
  let lang = 'html'; // default

  if (pagePath.includes('typescript')) lang = 'typescript';
  else if (pagePath.includes('git')) lang = 'git';
  else if (pagePath.includes('cpp')) lang = 'cpp';
  else if (pagePath.includes('python')) lang = 'python';
  else if (pagePath.includes('java')) lang = 'java';
  else if (pagePath.includes('php')) lang = 'php';
  else if (pagePath.includes('sql')) lang = 'sql';
  else if (pagePath.includes('node')) lang = 'node';
  else if (pagePath.includes('react')) lang = 'react';
  else if (pagePath.includes('css')) lang = 'css';
  else if (pagePath.includes('js')) lang = 'javascript';

  runBtn.addEventListener('click', () => {
    let code = textarea.value.trim();

    // Clear previous output
    output.innerHTML = '';
    output.classList.remove('has-iframe');
    output.style.height = '';
    output.style.border = '';
    output.style.marginTop = '';

    // Handle different languages
    if (lang === 'html' || lang === 'css' || lang === 'javascript') {
      const baseStyles = `
        * { box-sizing: border-box; }
        html, body {
          margin: 0;
          padding: 0;
          width: 100%;
          max-width: 100%;
          overflow-x: hidden;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          background: #FFFFFF;
          color: #1A1A1A;
          line-height: 1.5;
          word-wrap: break-word;
        }
        body { padding: 1rem; }
        h1 { font-size: clamp(1.35rem, 6vw, 1.9rem); margin: 0 0 0.65rem; line-height: 1.25; }
        h2 { font-size: clamp(1.15rem, 5vw, 1.5rem); margin: 0 0 0.5rem; }
        p { font-size: 0.95rem; margin: 0 0 0.75rem; }
        a { color: #6A1B9A; word-break: break-word; }
        pre { background: #f5f5f5; padding: 0.85rem; border-radius: 6px; overflow-x: auto; margin: 0; font-family: 'Fira Code', monospace; font-size: 0.85rem; }
        code { font-family: 'Fira Code', monospace; color: #6A1B9A; }
        img, video, iframe { max-width: 100%; height: auto; }
      `;

      let htmlContent = '';

      if (lang === 'html') {
        if (/<html[\s>]/i.test(code)) {
          // Inject responsive viewport & base styles into existing HTML doc without double-wrapping
          const headInject = `<meta name="viewport" content="width=device-width, initial-scale=1.0"><style>${baseStyles}</style>`;
          if (/<head[\s>]/i.test(code)) {
            htmlContent = code.replace(/<head([^>]*)>/i, `<head$1>${headInject}`);
          } else {
            htmlContent = code.replace(/<html([^>]*)>/i, `<html$1><head>${headInject}</head>`);
          }
        } else {
          htmlContent = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><style>${baseStyles}</style></head><body>${code}</body></html>`;
        }
      } else if (lang === 'css') {
        htmlContent = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><style>${baseStyles}</style><style>${code}</style></head><body><div class="preview"><h2>CSS Preview</h2><p>Edit the CSS above and click Run Code.</p><button>Sample Button</button></div></body></html>`;
      } else if (lang === 'javascript') {
        const jsBody = `<pre id="console-out"></pre><script>
          const _out = document.getElementById('console-out');
          const _log = (...args) => { _out.textContent += args.map(a => typeof a === 'object' ? JSON.stringify(a, null, 2) : String(a)).join(' ') + '\\n'; };
          console.log = _log;
          console.error = _log;
          console.warn = _log;
          try {
            ${code}
          } catch (err) {
            _log('Error: ' + err.message);
          }
        <\/script>`;
        htmlContent = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><style>${baseStyles}</style></head><body>${jsBody}</body></html>`;
      }

      const iframe = document.createElement('iframe');
      iframe.setAttribute('sandbox', 'allow-scripts');
      iframe.setAttribute('title', 'CodeLabs Live Output');
      iframe.srcdoc = htmlContent;

      output.classList.add('has-iframe');
      output.appendChild(iframe);

    } else {
      // For Python, Java, PHP, SQL, Node.js → Show SIMULATED OUTPUT
      const outputBox = document.createElement('div');
      outputBox.className = 'simulated-output';
      outputBox.style.padding = '1rem';
      outputBox.style.backgroundColor = '#FAFAFA';
      outputBox.style.border = '1px solid #E0E0E0';
      outputBox.style.borderRadius = '8px';
      outputBox.style.fontFamily = "'Fira Code', monospace";
      outputBox.style.fontSize = '0.95rem';
      outputBox.style.color = '#1A1A1A';
      outputBox.style.whiteSpace = 'pre-wrap';
      outputBox.style.marginTop = '0.5rem';
      outputBox.style.lineHeight = '1.6';

      // Generate simulated output based on language
      let sampleOutput = '';

      switch (lang) {
        case 'python':
          sampleOutput = `>>> print("Hello from CodeLabs!")
Hello from CodeLabs!

>>> x = 5
>>> y = 10
>>> print(x + y)
15`;
          break;

        case 'java':
          sampleOutput = `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello from CodeLabs!");
    }
}

Output:
Hello from CodeLabs!`;
          break;

        case 'php':
          sampleOutput = `<?php
echo "Hello from CodeLabs!";
?>

Output:
Hello from CodeLabs!`;
          break;

        case 'sql':
          sampleOutput = `SELECT name, age FROM users WHERE age > 20;

Output:
name       | age
-----------|----
Alice      | 25
Bob        | 28
Charlie    | 30`;
          break;

        case 'node':
          sampleOutput = `// server.js
const http = require('http');

http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain'});
  res.end('Hello from CodeLabs!');
}).listen(3000);

Output:
Server running at http://localhost:3000/`;
          break;

        case 'react':
          sampleOutput = `// App.jsx
function App() {
  return <h1>Hello from CodeLabs React!</h1>;
}

Rendered Output:
Hello from CodeLabs React!`;
          break;

        case 'typescript':
          sampleOutput = `// Compiled with tsc (0 errors)
const user: { name: string; role: string } = {
  name: "Regie",
  role: "Developer"
};

Output:
Hello, Regie (Developer)!`;
          break;

        case 'git':
          sampleOutput = `$ git status
On branch main
Changes to be committed:
  new file:   index.html

$ git commit -m "Initial commit"
[main 1a2b3c4] Initial commit
 1 file changed, 24 insertions(+)`;
          break;

        case 'cpp':
          sampleOutput = `$ g++ main.cpp -o main && ./main

Output:
Hello from CodeLabs C++!
Sum: 15`;
          break;

        default:
          sampleOutput = "No output simulation available for this language.";
      }

      outputBox.textContent = sampleOutput;
      output.appendChild(outputBox);
    }
  });

  // Auto-run on load for demo
  setTimeout(() => {
    runBtn.click();
  }, 500);
});

// Highlight active lesson link in sidebar
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.content section[id]');
  const links = document.querySelectorAll('.lesson-list a');

  if (!sections.length || !links.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + entry.target.id) {
              link.classList.add('active');
            }
          });
        }
      });
    },
    { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
  );

  sections.forEach(section => {
    observer.observe(section);
  });
});
