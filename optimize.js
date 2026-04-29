const fs = require('fs');

const files = ['index.html', 'about.html', 'products.html', 'industries.html', 'apparel.html', 'contact.html'];

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');

    // 1. Make the "Execute_Enquiry" contact button responsive in navbar
    content = content.replace(/<a href="contact\.html" class="(?!hidden md:inline-block)(?!block px-6)/g, '<a href="contact.html" class="hidden md:inline-block ');

    // 2. Add Mobile Menu Button and Dropdown
    if (!content.includes('id="mobile-menu-btn"')) {
        const replacement = `
            <!-- Mobile Menu Button -->
            <button id="mobile-menu-btn" class="md:hidden text-primary p-2 focus:outline-none" aria-label="Toggle Menu">
                <span class="material-symbols-outlined text-3xl">menu</span>
            </button>
        </div>

        <!-- Mobile Menu Overlay -->
        <div id="mobile-menu" class="hidden md:hidden absolute top-16 left-0 w-full bg-surface/95 backdrop-blur-md border-b border-outline flex-col font-headline text-xs uppercase tracking-widest shadow-2xl">
            <a href="index.html" class="block px-6 py-4 text-on-surface border-b border-outline/30 hover:bg-surface-variant hover:text-primary">Home</a>
            <a href="about.html" class="block px-6 py-4 text-on-surface border-b border-outline/30 hover:bg-surface-variant hover:text-primary">About</a>
            <a href="products.html" class="block px-6 py-4 text-on-surface border-b border-outline/30 hover:bg-surface-variant hover:text-primary">Products</a>
            <a href="apparel.html" class="block px-6 py-4 text-on-surface border-b border-outline/30 hover:bg-surface-variant hover:text-primary">Apparel</a>
            <a href="industries.html" class="block px-6 py-4 text-on-surface border-b border-outline/30 hover:bg-surface-variant hover:text-primary">Industries</a>
            <a href="contact.html" class="block px-6 py-4 text-primary bg-primary/10 border-b border-outline/30 hover:bg-primary/20">Execute_Enquiry</a>
        </div>`;
        content = content.replace(/<\/div>\s*<\/nav>/, replacement + '\n    </nav>');
    }

    // 3. Add JS for Mobile Menu Toggle
    if (!content.includes('Mobile Menu Toggle')) {
        const jsReplacement = `
            // Mobile Menu Toggle
            const mobileMenuBtn = document.getElementById('mobile-menu-btn');
            const mobileMenu = document.getElementById('mobile-menu');
            if (mobileMenuBtn && mobileMenu) {
                mobileMenuBtn.addEventListener('click', () => {
                    if (mobileMenu.classList.contains('hidden')) {
                        mobileMenu.classList.remove('hidden');
                        mobileMenu.classList.add('flex');
                        mobileMenuBtn.innerHTML = '<span class="material-symbols-outlined text-3xl">close</span>';
                    } else {
                        mobileMenu.classList.add('hidden');
                        mobileMenu.classList.remove('flex');
                        mobileMenuBtn.innerHTML = '<span class="material-symbols-outlined text-3xl">menu</span>';
                    }
                });
            }
        });
    </script>
</body>`;
        content = content.replace(/}\);\s*<\/script>\s*<\/body>/, jsReplacement);
    }

    // 4. Fix Hero circles on index.html so they don't overflow mobile screen
    if (file === 'index.html') {
        content = content.replace(/w-\[600px\] h-\[600px\]/g, 'w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[600px] md:h-[600px]');
        content = content.replace(/w-\[400px\] h-\[400px\]/g, 'w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] md:w-[400px] md:h-[400px]');
        content = content.replace(/w-1\/2 h-full border-l/g, 'w-full md:w-1/2 h-full border-l-0 md:border-l opacity-30 md:opacity-100');
    }
    
    // 5. Fix typography sizing for mobile (make heading texts scale better)
    content = content.replace(/text-4xl md:text-6xl/g, 'text-3xl md:text-5xl lg:text-6xl');
    content = content.replace(/text-5xl md:text-7xl/g, 'text-4xl md:text-6xl lg:text-7xl');

    // 6. Fix px-12 which might be too squished on tablets, change to px-8 lg:px-12
    content = content.replace(/px-12/g, 'px-8 lg:px-12');

    // 7. Fix industries page dynamic navigation so it overflows nicely
    if (file === 'industries.html') {
        content = content.replace(/min-w-max/g, 'w-max'); 
    }

    fs.writeFileSync(file, content, 'utf8');
});

console.log('Mobile optimizations successfully applied to all pages.');
