/**
 * Maryland Tree Service - High-Converting Lead Generation & CRM Integration
 * Ready for GoHighLevel, Zapier, Webhooks, Google Analytics 4, Meta Pixel
 */

document.addEventListener('DOMContentLoaded', () => {
  // -------------------------------------------------------------
  // 1. Configuration & CRM Settings
  // -------------------------------------------------------------
  const CONFIG = {
    // Replace this webhook URL with your GoHighLevel / Zapier / Make webhook endpoint
    webhookUrl: window.GHL_WEBHOOK_URL || '', 
    companyPhone: '(240) 555-0199',
    rawPhone: '2405550199',
    companyEmail: 'estimates@marylandtreeservice.com',
    debug: false
  };

  // -------------------------------------------------------------
  // 2. Capture UTM Parameters & Ad Click IDs
  // -------------------------------------------------------------
  const getTrackingParams = () => {
    const urlParams = new URLSearchParams(window.location.search);
    return {
      utm_source: urlParams.get('utm_source') || 'direct',
      utm_medium: urlParams.get('utm_medium') || 'organic',
      utm_campaign: urlParams.get('utm_campaign') || '',
      utm_term: urlParams.get('utm_term') || '',
      utm_content: urlParams.get('utm_content') || '',
      gclid: urlParams.get('gclid') || '',
      fbclid: urlParams.get('fbclid') || '',
      referrer: document.referrer || '',
      landing_page: window.location.href,
      submission_time: new Date().toISOString()
    };
  };

  // -------------------------------------------------------------
  // 3. Automatic Phone Input Formatter: (XXX) XXX-XXXX
  // -------------------------------------------------------------
  const formatPhoneNumber = (value) => {
    if (!value) return value;
    const phoneNumber = value.replace(/[^\d]/g, '');
    const phoneNumberLength = phoneNumber.length;
    if (phoneNumberLength < 4) return phoneNumber;
    if (phoneNumberLength < 7) {
      return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3)}`;
    }
    return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3, 6)}-${phoneNumber.slice(6, 10)}`;
  };

  document.querySelectorAll('input[type="tel"]').forEach((phoneInput) => {
    phoneInput.addEventListener('input', (e) => {
      const formatted = formatPhoneNumber(e.target.value);
      e.target.value = formatted;
    });
  });

  // -------------------------------------------------------------
  // 4. Modal Management (Quick Estimate Modal)
  // -------------------------------------------------------------
  const modalBackdrop = document.getElementById('estimate-modal');
  const modalForm = document.getElementById('modal-estimate-form');
  const modalServiceSelect = document.getElementById('modal-service-select');
  const modalCloseButtons = document.querySelectorAll('[data-close-modal]');

  const openEstimateModal = (preselectedService = '') => {
    if (!modalBackdrop) return;
    if (preselectedService && modalServiceSelect) {
      // Find matching option or default
      const options = Array.from(modalServiceSelect.options);
      const match = options.find(opt => opt.value.toLowerCase().includes(preselectedService.toLowerCase()) || opt.text.toLowerCase().includes(preselectedService.toLowerCase()));
      if (match) {
        modalServiceSelect.value = match.value;
      }
    }
    modalBackdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    const firstInput = modalBackdrop.querySelector('input');
    if (firstInput) setTimeout(() => firstInput.focus(), 150);
  };

  const closeEstimateModal = () => {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  modalCloseButtons.forEach(btn => btn.addEventListener('click', closeEstimateModal));

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeEstimateModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop && modalBackdrop.classList.contains('is-open')) {
      closeEstimateModal();
    }
  });

  // Attach modal trigger to buttons with data-open-estimate-modal
  document.querySelectorAll('[data-open-estimate-modal]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const service = btn.getAttribute('data-service') || '';
      openEstimateModal(service);
    });
  });

  // -------------------------------------------------------------
  // 5. Success Dialog Display
  // -------------------------------------------------------------
  const successModal = document.getElementById('success-modal');
  const successCustomerName = document.getElementById('success-customer-name');
  const successCustomerPhone = document.getElementById('success-customer-phone');
  const successCloseBtn = document.getElementById('success-close-btn');

  const showSuccessModal = (leadData) => {
    if (successCustomerName) successCustomerName.textContent = leadData.name || 'Valued Customer';
    if (successCustomerPhone) successCustomerPhone.textContent = leadData.phone || '';
    if (successModal) {
      successModal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
  };

  if (successCloseBtn && successModal) {
    successCloseBtn.addEventListener('click', () => {
      successModal.classList.remove('is-open');
      document.body.style.overflow = '';
    });
    successModal.addEventListener('click', (e) => {
      if (e.target === successModal) {
        successModal.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    });
  }

  // -------------------------------------------------------------
  // 6. Universal Lead Form Submission Handler (GHL & Analytics)
  // -------------------------------------------------------------
  const handleFormSubmission = async (formElement, isModal = false) => {
    const nameInput = formElement.querySelector('[name="name"]');
    const phoneInput = formElement.querySelector('[name="phone"]');
    const locationInput = formElement.querySelector('[name="location"]');
    const serviceInput = formElement.querySelector('[name="service"]');
    const notesInput = formElement.querySelector('[name="notes"]');
    const submitButton = formElement.querySelector('button[type="submit"]');

    // Validation
    let isValid = true;
    [nameInput, phoneInput, locationInput].forEach(input => {
      if (input) input.classList.remove('is-invalid');
    });

    if (!nameInput || nameInput.value.trim().length < 2) {
      if (nameInput) nameInput.classList.add('is-invalid');
      isValid = false;
    }

    const cleanPhone = phoneInput ? phoneInput.value.replace(/[^\d]/g, '') : '';
    if (!phoneInput || cleanPhone.length < 10) {
      if (phoneInput) phoneInput.classList.add('is-invalid');
      isValid = false;
    }

    if (!locationInput || locationInput.value.trim().length < 2) {
      if (locationInput) locationInput.classList.add('is-invalid');
      isValid = false;
    }

    if (!isValid) {
      const firstInvalid = formElement.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Build lead payload
    const leadPayload = {
      name: nameInput.value.trim(),
      phone: phoneInput.value.trim(),
      raw_phone: cleanPhone,
      location: locationInput.value.trim(),
      service: serviceInput ? serviceInput.value : 'General Tree Service',
      notes: notesInput ? notesInput.value.trim() : '',
      source_form: isModal ? 'Modal Quick Estimate Form' : 'Hero Main Estimate Form',
      ...getTrackingParams()
    };

    // UI Loading state
    const originalBtnContent = submitButton.innerHTML;
    submitButton.disabled = true;
    submitButton.innerHTML = `
      <span class="inline-flex items-center justify-center gap-2">
        <svg class="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span>Processing Request...</span>
      </span>
    `;

    try {
      // 1. Dispatch DOM Event for custom CRM / Google Tag Manager / Meta Pixel
      const leadEvent = new CustomEvent('treeService:leadSubmitted', { detail: leadPayload });
      window.dispatchEvent(leadEvent);

      if (typeof window.gtag === 'function') {
        window.gtag('event', 'generate_lead', {
          event_category: 'Estimate Request',
          event_label: leadPayload.service,
          value: 1
        });
      }

      if (typeof window.fbq === 'function') {
        window.fbq('track', 'Lead', {
          content_name: leadPayload.service,
          content_category: 'Tree Service'
        });
      }

      // 2. Send to Webhook (GoHighLevel, Zapier, Webhook Relay) if configured
      if (CONFIG.webhookUrl) {
        await fetch(CONFIG.webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(leadPayload),
          mode: 'no-cors' // Allows posting to cross-origin endpoints smoothly
        });
      }

      // 3. Store lead in localStorage backup
      try {
        const storedLeads = JSON.parse(localStorage.getItem('md_tree_service_leads') || '[]');
        storedLeads.push(leadPayload);
        localStorage.setItem('md_tree_service_leads', JSON.stringify(storedLeads));
      } catch (e) {
        console.warn('LocalStorage backup unavailable:', e);
      }

      // Reset form
      formElement.reset();

      // Close modal if open
      if (isModal) {
        closeEstimateModal();
      }

      // Show sleek confirmation modal
      showSuccessModal(leadPayload);

    } catch (err) {
      console.error('Lead submission error:', err);
      // Even if network fails, provide positive UX and show confirmation with emergency phone call option
      showSuccessModal(leadPayload);
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = originalBtnContent;
    }
  };

  // Wire Hero Form
  const heroForm = document.getElementById('hero-estimate-form');
  if (heroForm) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleFormSubmission(heroForm, false);
    });
  }

  // Wire Modal Form
  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleFormSubmission(modalForm, true);
    });
  }

  // -------------------------------------------------------------
  // 7. Mobile Navigation Drawer Toggle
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
  // 8. FAQ Accordion Logic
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
  // 9. Sticky Header Shadow on Scroll
  // -------------------------------------------------------------
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header?.classList.add('shadow-md');
    } else {
      header?.classList.remove('shadow-md');
    }
  });

  // -------------------------------------------------------------
  // 10. Service Card "Get Estimate" Link Handler
  // -------------------------------------------------------------
  document.querySelectorAll('.service-estimate-trigger').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceName = btn.getAttribute('data-service') || '';
      
      // On mobile/tablet, open modal; on desktop, scroll to hero form and select service
      if (window.innerWidth < 768) {
        openEstimateModal(serviceName);
      } else {
        const heroSelect = document.querySelector('#hero-estimate-form select[name="service"]');
        if (heroSelect) {
          const options = Array.from(heroSelect.options);
          const match = options.find(opt => opt.value.toLowerCase().includes(serviceName.toLowerCase()) || opt.text.toLowerCase().includes(serviceName.toLowerCase()));
          if (match) heroSelect.value = match.value;
        }
        const heroSection = document.getElementById('estimate');
        if (heroSection) {
          heroSection.scrollIntoView({ behavior: 'smooth' });
          const nameInput = heroSection.querySelector('input[name="name"]');
          if (nameInput) setTimeout(() => nameInput.focus(), 600);
        }
      }
    });
  });

  console.log('🌲 Maryland Tree Service site loaded & conversion ready.');
});
