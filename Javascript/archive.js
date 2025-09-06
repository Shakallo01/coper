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
            
            // Filter functionality
            const applyFiltersBtn = document.getElementById('apply-filters');
            const searchInput = document.getElementById('search-input');
            const searchButton = document.getElementById('search-button');
            
            function applyFilters() {
                const incidentType = document.getElementById('incident-type').value;
                const status = document.getElementById('status').value;
                const mediaType = document.getElementById('media-type').value;
                const dateFrom = document.getElementById('date-from').value;
                const dateTo = document.getElementById('date-to').value;
                const searchTerm = searchInput.value.toLowerCase();
                
                // Here you would typically make an API call or filter data
                // For this example, we'll just log the filter values
                console.log('Applying filters:', {
                    incidentType,
                    status,
                    mediaType,
                    dateFrom,
                    dateTo,
                    searchTerm
                });
                
                // Show a message that filters were applied
                const resultsCount = document.querySelector('.results-count');
                resultsCount.textContent = "Filters applied. Showing 6 of 48 incidents";
                
                // In a real application, you would filter and display the results
            }
            
            applyFiltersBtn.addEventListener('click', applyFilters);
            searchButton.addEventListener('click', applyFilters);
            
            searchInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    applyFilters();
                }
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
        });