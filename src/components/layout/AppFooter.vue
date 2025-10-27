<template>
  <footer class="app-footer">
    <div class="container footer-container">
      <div class="footer-content">
        <div class="footer-brand">
          <h3 class="gradient-text">Vultter Downloader</h3>
          <p>Premium Social Media Content Downloader</p>
        </div>
        
        <div class="footer-links">
          <div class="footer-section">
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#platforms">Platforms</a>
            <a href="#pricing">Pricing</a>
          </div>
          
          <div class="footer-section">
            <h4>Support</h4>
            <a href="#help">Help Center</a>
            <a href="#contact">Contact</a>
            <a href="#faq">FAQ</a>
          </div>
          
          <div class="footer-section">
            <h4>Legal</h4>
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#cookies">Cookies</a>
          </div>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p>&copy; 2024 Vultter Downloader. Developed by Naufal Dzakwan.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  background-color: var(--color-surface);
  padding: var(--spacing-12) 0 var(--spacing-6);
  margin-top: auto;
}

.footer-container {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
}

.footer-content {
  display: grid;
  grid-template-columns: 2fr 3fr;
  gap: var(--spacing-8);
}

.footer-brand h3 {
  margin-bottom: var(--spacing-2);
  font-size: var(--font-size-xl);
}

.footer-brand p {
  color: var(--color-text-tertiary);
  margin: 0;
}

.footer-links {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-6);
}

.footer-section h4 {
  margin-bottom: var(--spacing-3);
  font-size: var(--font-size-base);
  color: var(--color-text-primary);
}

.footer-section a {
  display: block;
  margin-bottom: var(--spacing-2);
  color: var(--color-text-tertiary);
  font-size: var(--font-size-sm);
  transition: color var(--transition-fast);
}

.footer-section a:hover {
  color: var(--color-primary);
}

.footer-bottom {
  padding-top: var(--spacing-6);
  border-top: 1px solid var(--color-border);
  text-align: center;
}

.footer-bottom p {
  margin: 0;
  color: var(--color-text-tertiary);
  font-size: var(--font-size-sm);
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
  }
  
  .footer-links {
    grid-template-columns: 1fr;
  }
}
</style>
