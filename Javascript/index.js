  // Hamburger menu functionality
        document.addEventListener('DOMContentLoaded', function() {
            const hamburger = document.getElementById('hamburger-menu');
            const nav = document.getElementById('main-nav');
            
            // Toggle navigation
            hamburger.addEventListener('click', function(e) {
                e.stopPropagation();
                nav.classList.toggle('active');
                hamburger.classList.toggle('active');
                
                const icon = this.querySelector('i');
                if (nav.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
            
            // Close menu when clicking on a link
            const navLinks = document.querySelectorAll('#main-nav a');
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    nav.classList.remove('active');
                    hamburger.classList.remove('active');
                    hamburger.querySelector('i').classList.remove('fa-times');
                    hamburger.querySelector('i').classList.add('fa-bars');
                });
            });
            
            // Close menu when clicking outside
            document.addEventListener('click', function(event) {
                if (nav.classList.contains('active') && 
                    !nav.contains(event.target) && 
                    !hamburger.contains(event.target)) {
                    nav.classList.remove('active');
                    hamburger.classList.remove('active');
                    hamburger.querySelector('i').classList.remove('fa-times');
                    hamburger.querySelector('i').classList.add('fa-bars');
                }
            });
            
            // Filter buttons functionality
            const filterButtons = document.querySelectorAll('.filter-btn');
            filterButtons.forEach(button => {
                button.addEventListener('click', function() {
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Here you would typically filter the archive items
                    // This is just a placeholder for the functionality
                    console.log('Filtering by: ' + this.textContent);
                });
            });
            
            // Responsive adjustments
            function checkScreenSize() {
                if (window.innerWidth <= 768) {
                    // Mobile view
                    nav.style.display = 'block';
                    nav.classList.remove('active');
                    hamburger.style.display = 'block';
                    hamburger.classList.remove('active');
                    const icon = hamburger.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                } else {
                    // Desktop view
                    nav.style.display = 'block';
                    nav.classList.remove('active');
                    hamburger.style.display = 'none';
                    const icon = hamburger.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
            
            // Initial check
            checkScreenSize();
            
            // Listen for window resize
            window.addEventListener('resize', checkScreenSize);
            
            // Smooth scrolling for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        });