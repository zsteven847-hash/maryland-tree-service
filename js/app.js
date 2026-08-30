/**
 * Maryland Tree Service - High-Converting Lead Generation
 * GoHighLevel Form Integration, Smooth Navigation, and UI Interactivity
 */

document.addEventListener('DOMContentLoaded', () => {
  // -------------------------------------------------------------
  // 1. Configuration & Contact
  // -------------------------------------------------------------
  const CONFIG = {
    companyPhone: '(240) 555-0199',
    rawPhone: '2405550199',
    companyEmail: 'estimates@marylandtreeservice.com'
  };

  // -------------------------------------------------------------
  // 2. Smooth Scroll to GoHighLevel Estimate Form
  // -------------------------------------------------------------
  const scrollToEstimate = () => {
    const estimateSection = document.getElementById('estimate');
    if (estimateSection) {
      estimateSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Attach smooth scrolling to all Estimate buttons & triggers
  document.querySelectorAll('[data-open-estimate-modal], .service-estimate-trigger, a[href="#estimate"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToEstimate();
    });
  });

  // -------------------------------------------------------------
  // 3. Mobile Navigation Drawer Toggle
  // -------------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-menu-drawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
      mobileDrawer.classList.toggle('hidden');
    });

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // -------------------------------------------------------------
  // 4. FAQ Accordion Logic
  // -------------------------------------------------------------
  const accordionItems = document.querySelectorAll('.accordion-item');

  accordionItems.forEach(item => {
    const trigger = item.querySelector('.accordion-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('is-active');

      // Close other open accordions
      accordionItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('is-active');
          const otherTrigger = otherItem.querySelector('.accordion-trigger');
          if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current accordion
      if (isActive) {
        item.classList.remove('is-active');
        trigger.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('is-active');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // -------------------------------------------------------------
  // 5. Sticky Header Shadow on Scroll
  // -------------------------------------------------------------
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header?.classList.add('shadow-md');
    } else {
      header?.classList.remove('shadow-md');
    }
  });

  console.log('🌲 Maryland Tree Service loaded with GoHighLevel form integration.');
});
