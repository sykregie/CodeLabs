// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 100,
        behavior: 'smooth'
      });
    }
  });
});

// Header scroll effect
window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Animate card hover on homepage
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

  // Detect language by parent page URL or data attribute
  const pagePath = window.location.pathname.toLowerCase();
  let lang = 'html'; // default

  if (pagePath.includes('python')) lang = 'python';
  else if (pagePath.includes('java')) lang = 'java';
  else if (pagePath.includes('php')) lang = 'php';
  else if (pagePath.includes('sql')) lang = 'sql';
  else if (pagePath.includes('node')) lang = 'node';
  else if (pagePath.includes('css')) lang = 'css';
  else if (pagePath.includes('js')) lang = 'javascript';

  runBtn.addEventListener('click', () => {
    let code = textarea.value.trim();

    // Clear previous output
    output.innerHTML = '';
    output.style.height = 'auto';

    // Handle different languages
    if (lang === 'html' || lang === 'css' || lang === 'javascript') {
      // Render live in iframe (browser-safe)
      let wrappedCode = code;

      if (lang === 'css') {
        wrappedCode = `<style>${code}</style>`;
      } else if (lang === 'javascript') {
        wrappedCode = `<script>${code}</script>`;
      }

      const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CodeLabs Sandbox</title>
  <style>
    body { margin: 0; padding: 1rem; font-family: 'Inter', sans-serif; background: white; color: #1A1A1A; }
    pre { background: #f5f5f5; padding: 1rem; border-radius: 4px; overflow-x: auto; margin: 0; }
    code { font-family: 'Fira Code', monospace; color: #6A1B9A; }
  </style>
</head>
<body>
${wrappedCode}
</body>
</html>`;

      const encodedHtml = htmlContent
        .replace(/&/g, '&amp;')
        .replace(/</g, '<')
        .replace(/>/g, '>')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;');

      output.innerHTML = `<iframe srcdoc="${encodedHtml}" sandbox="allow-scripts"></iframe>`;
      output.style.height = '300px';
      output.style.border = '1px solid #eee';
      output.style.marginTop = '1rem';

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
      outputBox.style.marginTop = '1.5rem';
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
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.lesson-list a');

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
    { threshold: 0.5 }
  );

  sections.forEach(section => {
    observer.observe(section);
  });
});