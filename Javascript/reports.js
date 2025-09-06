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
            
            // File upload functionality
            const dropArea = document.getElementById('drop-area');
            const fileInput = document.querySelector('.file-input');
            const uploadPreview = document.getElementById('upload-preview');
            
            // Open file dialog when clicking on the drop area
            dropArea.addEventListener('click', function() {
                fileInput.click();
            });
            
            // Prevent default drag behaviors
            ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
                dropArea.addEventListener(eventName, preventDefaults, false);
            });
            
            function preventDefaults(e) {
                e.preventDefault();
                e.stopPropagation();
            }
            
            // Highlight drop area when item is dragged over it
            ['dragenter', 'dragover'].forEach(eventName => {
                dropArea.addEventListener(eventName, highlight, false);
            });
            
            ['dragleave', 'drop'].forEach(eventName => {
                dropArea.addEventListener(eventName, unhighlight, false);
            });
            
            function highlight() {
                dropArea.style.borderColor = 'var(--primary)';
                dropArea.style.backgroundColor = 'rgba(44, 95, 161, 0.05)';
            }
            
            function unhighlight() {
                dropArea.style.borderColor = '#ddd';
                dropArea.style.backgroundColor = 'transparent';
            }
            
            // Handle dropped files
            dropArea.addEventListener('drop', handleDrop, false);
            
            function handleDrop(e) {
                const dt = e.dataTransfer;
                const files = dt.files;
                handleFiles(files);
            }
            
            // Handle selected files from file input
            fileInput.addEventListener('change', function() {
                handleFiles(this.files);
            });
            
            function handleFiles(files) {
                for (let i = 0; i < files.length; i++) {
                    const file = files[i];
                    if (file.type.startsWith('image/')) {
                        previewImage(file);
                    } else {
                        // For non-image files, create a generic preview
                        previewOtherFile(file);
                    }
                }
            }
            
            function previewImage(file) {
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onloadend = function() {
                    const previewItem = document.createElement('div');
                    previewItem.className = 'preview-item';
                    
                    const img = document.createElement('img');
                    img.src = reader.result;
                    
                    const removeBtn = document.createElement('div');
                    removeBtn.className = 'remove-btn';
                    removeBtn.innerHTML = '<i class="fas fa-times"></i>';
                    removeBtn.addEventListener('click', function() {
                        previewItem.remove();
                    });
                    
                    previewItem.appendChild(img);
                    previewItem.appendChild(removeBtn);
                    uploadPreview.appendChild(previewItem);
                };
            }
            
            function previewOtherFile(file) {
                const previewItem = document.createElement('div');
                previewItem.className = 'preview-item';
                previewItem.style.backgroundColor = '#f0f0f0';
                previewItem.style.display = 'flex';
                previewItem.style.flexDirection = 'column';
                previewItem.style.alignItems = 'center';
                previewItem.style.justifyContent = 'center';
                previewItem.style.padding = '10px';
                
                let iconClass = 'fa-file';
                if (file.type.includes('pdf')) iconClass = 'fa-file-pdf';
                else if (file.type.includes('word')) iconClass = 'fa-file-word';
                else if (file.type.includes('video')) iconClass = 'fa-file-video';
                
                const icon = document.createElement('i');
                icon.className = `fas ${iconClass}`;
                icon.style.fontSize = '2rem';
                icon.style.color = 'var(--gray)';
                icon.style.marginBottom = '10px';
                
                const fileName = document.createElement('span');
                fileName.textContent = file.name.length > 15 ? file.name.substring(0, 12) + '...' : file.name;
                fileName.style.fontSize = '0.8rem';
                fileName.style.textAlign = 'center';
                
                const removeBtn = document.createElement('div');
                removeBtn.className = 'remove-btn';
                removeBtn.innerHTML = '<i class="fas fa-times"></i>';
                removeBtn.addEventListener('click', function() {
                    previewItem.remove();
                });
                
                previewItem.appendChild(icon);
                previewItem.appendChild(fileName);
                previewItem.appendChild(removeBtn);
                uploadPreview.appendChild(previewItem);
            }
            
            // Form submission
            const reportForm = document.getElementById('incident-report-form');
            const successModal = document.getElementById('success-modal');
            const modalClose = document.getElementById('modal-close');
            
            reportForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Here you would typically send the form data to a server
                // For this example, we'll just show the success modal
                
                successModal.classList.add('active');
            });
            
            modalClose.addEventListener('click', function() {
                successModal.classList.remove('active');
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