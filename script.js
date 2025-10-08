function toggleAdditional() {
            const additional = document.getElementById('additionalFeatures');
            const btn = document.querySelector('.toggle-btn');
            
            if (additional.classList.contains('show')) {
                additional.classList.remove('show');
                btn.textContent = 'Click if you are an Admin';
            } else {
                additional.classList.add('show');
                btn.textContent = 'Hide Admin';
            }
        }

        // Add hover effect animation to feature items
        document.querySelectorAll('.features-list li').forEach(item => {
            item.addEventListener('mouseenter', function() {
                this.style.background = 'linear-gradient(to right, #e8ebff, #ffffff)';
            });
            
            item.addEventListener('mouseleave', function() {
                this.style.background = 'linear-gradient(to right, #f8f9ff, #ffffff)';
            });
        });