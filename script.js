    const defaultConfig = {
      company_email: "robertmbise19@gmail.com",
      company_phone: "+255 762 040 425",
      company_location: "Zanzibar Tanzania",
      hero_headline: "Where Every Journey Shines Like a Star !",
      hero_subtext: "Welcome to Kimondo Adventures Tours & Safaris — Your Zanzibar Experience Awaits",
      about_title: "About Kimondo Adventures",
      mission_text: "To offer unforgettable safari experiences while promoting sustainable tourism",
      footer_about: "Your trusted safari partner in Tanzania. We create unforgettable experiences that connect you with Africa's incredible wildlife and landscapes.",
      background_color: "#FFFFFF",
      primary_color: "#308231",
      accent_color: "#895621",
      text_color: "#000000",
      secondary_text_color: "#555555",
      font_family: "Open Sans",
      font_size: 14
    };

    async function onConfigChange(config) {
      const customFont = config.font_family || defaultConfig.font_family;
      const baseSize = config.font_size || defaultConfig.font_size;
      const baseFontStack = 'Arial, sans-serif';
      
      document.body.style.fontFamily = `${customFont}, ${baseFontStack}`;
      document.body.style.fontSize = `${baseSize}px`;
      document.body.style.background = config.background_color || defaultConfig.background_color;
      document.body.style.color = config.text_color || defaultConfig.text_color;
      
      const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
      headings.forEach(h => {
        h.style.fontFamily = `'Poppins', ${customFont}, ${baseFontStack}`;
      });
      
      document.querySelectorAll('h1').forEach(h => h.style.fontSize = `${baseSize * 2.5}px`);
      document.querySelectorAll('h2').forEach(h => h.style.fontSize = `${baseSize * 2}px`);
      document.querySelectorAll('h3').forEach(h => h.style.fontSize = `${baseSize * 1.5}px`);
      
      const primaryColor = config.primary_color || defaultConfig.primary_color;
      const accentColor = config.accent_color || defaultConfig.accent_color;
      const textColor = config.text_color || defaultConfig.text_color;
      const secondaryTextColor = config.secondary_text_color || defaultConfig.secondary_text_color;
      
      document.querySelectorAll('.top-bar').forEach(el => el.style.background = primaryColor);
      document.querySelectorAll('.btn-primary').forEach(el => el.style.background = primaryColor);
      document.querySelectorAll('.btn-secondary').forEach(el => el.style.background = accentColor);
      document.querySelectorAll('.section-title, .logo, .card-title').forEach(el => el.style.color = primaryColor);
      document.querySelectorAll('.stat-number').forEach(el => el.style.color = primaryColor);
      document.querySelectorAll('.itinerary-header').forEach(el => el.style.background = primaryColor);
      document.querySelectorAll('.filter-btn').forEach(el => {
        el.style.borderColor = primaryColor;
        el.style.color = primaryColor;
      });
      document.querySelectorAll('.filter-btn.active').forEach(el => {
        el.style.background = primaryColor;
        el.style.color = '#FFFFFF';
      });
      
      document.querySelectorAll('.card-text, .section-subtitle').forEach(el => el.style.color = secondaryTextColor);
      
      document.getElementById('header-email').textContent = config.company_email || defaultConfig.company_email;
      document.getElementById('header-phone').textContent = config.company_phone || defaultConfig.company_phone;
      document.getElementById('header-location').textContent = config.company_location || defaultConfig.company_location;
      document.getElementById('hero-headline').textContent = config.hero_headline || defaultConfig.hero_headline;
      document.getElementById('hero-subtext').textContent = config.hero_subtext || defaultConfig.hero_subtext;
      document.getElementById('about-title').textContent = config.about_title || defaultConfig.about_title;
      document.getElementById('mission-text').textContent = config.mission_text || defaultConfig.mission_text;
      document.getElementById('footer-about').textContent = config.footer_about || defaultConfig.footer_about;
    }

    if (window.elementSdk) {
      window.elementSdk.init({
        defaultConfig,
        onConfigChange,
        mapToCapabilities: (config) => ({
          recolorables: [
            {
              get: () => config.background_color || defaultConfig.background_color,
              set: (value) => {
                config.background_color = value;
                window.elementSdk.setConfig({ background_color: value });
              }
            },
            {
              get: () => config.primary_color || defaultConfig.primary_color,
              set: (value) => {
                config.primary_color = value;
                window.elementSdk.setConfig({ primary_color: value });
              }
            },
            {
              get: () => config.accent_color || defaultConfig.accent_color,
              set: (value) => {
                config.accent_color = value;
                window.elementSdk.setConfig({ accent_color: value });
              }
            },
            {
              get: () => config.text_color || defaultConfig.text_color,
              set: (value) => {
                config.text_color = value;
                window.elementSdk.setConfig({ text_color: value });
              }
            },
            {
              get: () => config.secondary_text_color || defaultConfig.secondary_text_color,
              set: (value) => {
                config.secondary_text_color = value;
                window.elementSdk.setConfig({ secondary_text_color: value });
              }
            }
          ],
          borderables: [],
          fontEditable: {
            get: () => config.font_family || defaultConfig.font_family,
            set: (value) => {
              config.font_family = value;
              window.elementSdk.setConfig({ font_family: value });
            }
          },
          fontSizeable: {
            get: () => config.font_size || defaultConfig.font_size,
            set: (value) => {
              config.font_size = value;
              window.elementSdk.setConfig({ font_size: value });
            }
          }
        }),
        mapToEditPanelValues: (config) => new Map([
          ["company_email", config.company_email || defaultConfig.company_email],
          ["company_phone", config.company_phone || defaultConfig.company_phone],
          ["company_location", config.company_location || defaultConfig.company_location],
          ["hero_headline", config.hero_headline || defaultConfig.hero_headline],
          ["hero_subtext", config.hero_subtext || defaultConfig.hero_subtext],
          ["about_title", config.about_title || defaultConfig.about_title],
          ["mission_text", config.mission_text || defaultConfig.mission_text],
          ["footer_about", config.footer_about || defaultConfig.footer_about]
        ])
      });
    }

    function toggleMobileMenu() {
      const mobileMenu = document.getElementById('mobile-menu');
      const hamburger = document.querySelector('.hamburger');
      mobileMenu.classList.toggle('active');
      hamburger.classList.toggle('active');
    }

    function showPage(pageId, param) {
      document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
      const targetPage = document.getElementById(pageId + '-page');
      if (targetPage) {
        targetPage.classList.add('active');
        window.scrollTo(0, 0);
      }
    }

    function toggleItinerary(header) {
      const content = header.nextElementSibling;
      const arrow = header.querySelector('span:last-child');
      content.classList.toggle('active');
      arrow.textContent = content.classList.contains('active') ? '▲' : '▼';
    }

    function openEnquiryModal() {
      document.getElementById('enquiry-modal').classList.add('active');
    }

    function closeEnquiryModal() {
      document.getElementById('enquiry-modal').classList.remove('active');
    }

    function handleEnquirySubmit(event) {
      event.preventDefault();
      const formData = {
        trip: document.getElementById('enquiry-trip').value,
        name: document.getElementById('enquiry-name').value,
        email: document.getElementById('enquiry-email').value,
        country: document.getElementById('enquiry-country').value,
        contact: document.getElementById('enquiry-contact').value,
        adults: document.getElementById('enquiry-adults').value,
        children: document.getElementById('enquiry-children').value,
        subject: document.getElementById('enquiry-subject').value,
        message: document.getElementById('enquiry-message').value
      };
      
      const successMessage = document.createElement('div');
      successMessage.style.cssText = 'position: fixed; top: 20px; right: 20px; background: #308231; color: white; padding: 20px; border-radius: 8px; z-index: 3000; box-shadow: 0 4px 12px rgba(0,0,0,0.2);';
      successMessage.textContent = 'Thank you! Your enquiry has been submitted successfully.';
      document.body.appendChild(successMessage);
      
      setTimeout(() => {
        successMessage.remove();
        closeEnquiryModal();
        event.target.reset();
      }, 3000);
    }

    function handleContactSubmit(event) {
      event.preventDefault();
      const formData = {
        name: document.getElementById('contact-name').value,
        email: document.getElementById('contact-email').value,
        subject: document.getElementById('contact-subject').value,
        message: document.getElementById('contact-message').value
      };
      
      const successMessage = document.createElement('div');
      successMessage.style.cssText = 'position: fixed; top: 20px; right: 20px; background: #308231; color: white; padding: 20px; border-radius: 8px; z-index: 3000; box-shadow: 0 4px 12px rgba(0,0,0,0.2);';
      successMessage.textContent = 'Thank you! Your message has been sent successfully.';
      document.body.appendChild(successMessage);
      
      setTimeout(() => {
        successMessage.remove();
        event.target.reset();
      }, 3000);
    }

    function filterDestinations(category) {
      const cards = document.querySelectorAll('#destinations-grid .card');
      const buttons = document.querySelectorAll('.filter-btn');
      
      buttons.forEach(btn => btn.classList.remove('active'));
      event.target.classList.add('active');
      
      cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    }

    function searchDestinations(query) {
      const cards = document.querySelectorAll('#destinations-grid .card');
      const searchTerm = query.toLowerCase();
      
      cards.forEach(card => {
        const title = card.querySelector('.card-title').textContent.toLowerCase();
        const text = card.querySelector('.card-text').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || text.includes(searchTerm)) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    }

    const destinationSliderImages = [
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&h=400&fit=crop',
      'https://images.unsplash.com/photo-1535338454770-20ea0ce2c8f9?w=1200&h=400&fit=crop',
      'https://images.unsplash.com/photo-1549366021-9f761d450615?w=1200&h=400&fit=crop'
    ];
    let currentDestinationSlide = 0;
    let destinationSliderInterval;

    function changeDestinationSlide(direction) {
      const slider = document.getElementById('destination-hero-slider');
      if (!slider) return;
      
      currentDestinationSlide = (currentDestinationSlide + direction + destinationSliderImages.length) % destinationSliderImages.length;
      updateDestinationSliderImage();
      
      clearInterval(destinationSliderInterval);
      startDestinationAutoSlide();
    }

    function updateDestinationSliderImage() {
      const slider = document.getElementById('destination-hero-slider');
      if (!slider) return;
      
      slider.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('${destinationSliderImages[currentDestinationSlide]}')`;
    }

    function startDestinationAutoSlide() {
      destinationSliderInterval = setInterval(() => {
        currentDestinationSlide = (currentDestinationSlide + 1) % destinationSliderImages.length;
        updateDestinationSliderImage();
      }, 4000);
    }

    // Carousel functionality
    let currentCarouselIndex = 0;
    let carouselAutoSlideInterval;
    let isCarouselTransitioning = false;

    function getCardsPerView() {
      const width = window.innerWidth;
      if (width <= 768) return 1;
      if (width <= 1024) return 2;
      return 4;
    }

    function moveCarousel(direction) {
      if (isCarouselTransitioning) return;
      
      const track = document.getElementById('carousel-track');
      const cards = track.querySelectorAll('.card');
      const totalCards = cards.length;
      const cardsPerView = getCardsPerView();
      
      currentCarouselIndex += direction;
      
      if (currentCarouselIndex < 0) {
        currentCarouselIndex = 0;
      } else if (currentCarouselIndex > totalCards - cardsPerView) {
        currentCarouselIndex = totalCards - cardsPerView;
      }
      
      updateCarouselPosition();
      resetCarouselAutoSlide();
    }

    function updateCarouselPosition() {
      const track = document.getElementById('carousel-track');
      const cards = track.querySelectorAll('.card');
      
      if (cards.length === 0) return;
      
      const cardWidth = cards[0].offsetWidth;
      const gap = 30;
      const offset = -(currentCarouselIndex * (cardWidth + gap));
      
      isCarouselTransitioning = true;
      track.style.transform = `translateX(${offset}px)`;
      
      setTimeout(() => {
        isCarouselTransitioning = false;
      }, 600);
    }

    function autoSlideCarousel() {
      const track = document.getElementById('carousel-track');
      const cards = track.querySelectorAll('.card');
      const totalCards = cards.length;
      const cardsPerView = getCardsPerView();
      
      currentCarouselIndex++;
      
      if (currentCarouselIndex > totalCards - cardsPerView) {
        currentCarouselIndex = 0;
      }
      
      updateCarouselPosition();
    }

    function startCarouselAutoSlide() {
      carouselAutoSlideInterval = setInterval(autoSlideCarousel, 4000);
    }

    function resetCarouselAutoSlide() {
      clearInterval(carouselAutoSlideInterval);
      startCarouselAutoSlide();
    }

    window.addEventListener('resize', () => {
      updateCarouselPosition();
    });

    document.addEventListener('DOMContentLoaded', () => {
      onConfigChange(defaultConfig);
      updateDestinationSliderImage();
      startDestinationAutoSlide();
      startCarouselAutoSlide();
      updateCarouselPosition();
    });