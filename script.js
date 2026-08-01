/**
 * Portfolio JavaScript Interactivity
 * Candidate: Nischith S Jain (Data Analytics Apprenticeship)
 */

document.addEventListener('DOMContentLoaded', () => {
  const EMAIL_ADDRESS = 'nischithsjain14@gmail.com';

  // DOM Elements
  const toast = document.getElementById('toast');
  const copyEmailHeaderBtn = document.getElementById('copy-email-btn');
  const copyEmailFooterBtn = document.getElementById('copy-email-btn-footer');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  /**
   * Display Toast Notification
   * @param {string} message 
   */
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  /**
   * Copy Email to Clipboard
   */
  async function copyEmailToClipboard() {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(EMAIL_ADDRESS);
        showToast('Email address copied to clipboard!');
      } else {
        // Fallback for older browsers
        const tempInput = document.createElement('textarea');
        tempInput.value = EMAIL_ADDRESS;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        showToast('Email address copied to clipboard!');
      }
    } catch (err) {
      showToast('Email: ' + EMAIL_ADDRESS);
    }
  }

  // Event Listeners for Copy Buttons
  if (copyEmailHeaderBtn) {
    copyEmailHeaderBtn.addEventListener('click', copyEmailToClipboard);
  }

  if (copyEmailFooterBtn) {
    copyEmailFooterBtn.addEventListener('click', copyEmailToClipboard);
  }

  /**
   * Active Navigation Link Observer on Scroll
   */
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    observer.observe(section);
  });
});
