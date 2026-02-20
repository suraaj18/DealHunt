 // Search functionality
        document.querySelector('.search-btn').addEventListener('click', function() {
            const searchTerm = document.querySelector('.search-input').value;
            if (searchTerm.trim()) {
                alert(`Searching for: ${searchTerm}`);
            }
        });

        // Enter key search
        document.querySelector('.search-input').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const searchTerm = this.value;
                if (searchTerm.trim()) {
                    alert(`Searching for: ${searchTerm}`);
                }
            }
        });

        // Cart functionality
        let cartCount = 3;
        document.querySelector('.cart-icon').addEventListener('click', function() {
            alert(`Cart clicked! Items: ${cartCount}`);
        });

        // Navigation link clicks
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const linkText = this.textContent.trim();
                alert(`Navigating to: ${linkText}`);
            });
        });

        // Offer buttons
        document.querySelectorAll('.offer-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const offerTitle = this.parentElement.querySelector('.offer-title').textContent;
                alert(`Exploring offer: ${offerTitle}`);
            });
        });

        // Add to cart functionality
        document.querySelectorAll('.add-to-cart').forEach(btn => {
            btn.addEventListener('click', function() {
                const productTitle = this.parentElement.querySelector('.product-title').textContent;
                const productPrice = this.parentElement.querySelector('.current-price').textContent;
                
                // Update cart count
                cartCount++;
                document.querySelector('.cart-count').textContent = cartCount;
                
                // Change button text temporarily
                const originalText = this.textContent;
                this.textContent = '✅ Added!';
                this.style.background = 'linear-gradient(45deg, #27ae60, #2ecc71)';
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.background = 'linear-gradient(45deg, #3498db, #2980b9)';
                }, 2000);
                
                alert(`${productTitle} added to cart for ${productPrice}!`);
            });
        });

        // CTA Button
        document.querySelector('.cta-button').addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        });

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
                
            });
            
        });
        function scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        // Add smooth scrolling for all anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Add loading animation for links
        document.querySelectorAll('.footer a').forEach(link => {
            link.addEventListener('click', function(e) {
                if (this.getAttribute('href').startsWith('#')) {
                    e.preventDefault();
                    // Simulate loading for demo
                    this.style.opacity = '0.6';
                    setTimeout(() => {
                        this.style.opacity = '1';
                        console.log('Navigating to:', this.getAttribute('href'));
                    }, 200);
                }
            });
        });