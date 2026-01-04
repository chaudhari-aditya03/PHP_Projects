document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer for all pages
    const currentYearElements = document.querySelectorAll('[id^="current-year"]');
    currentYearElements.forEach(element => {
        element.textContent = new Date().getFullYear();
    });

    // Product Data (Centralized for easy management)
    const productCategoriesData = [
        {
            name: "Tablets",
            iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pill text-blue-600">
                        <path d="m10.5 20.5 9.5-9.5a4.5 4.5 0 0 0-6.36-6.36l-9.5 9.5a4.5 4.5 0 0 0 6.36 6.36Z" />
                        <path d="m8 12 6-6" />
                      </svg>`,
            items: [
                { id: 'T1', name: `Paracetamol 500mg`, spec: `Effective for fever and mild to moderate pain relief.`, image: `images/product-tablet-1.jpg` },
                { id: 'T2', name: `Ibuprofen 400mg`, spec: `Non-steroidal anti-inflammatory drug (NSAID) for pain and inflammation.`, image: `images/product-tablet-2.jpg` },
                { id: 'T3', name: `Antacid Chewable`, spec: `Fast relief from heartburn and indigestion.`, image: `images/product-tablet-3.jpg` },
                { id: 'T4', name: `Multivitamin Tablet`, spec: `Comprehensive daily multivitamin for overall health.`, image: `images/product-tablet-4.jpg` },
                { id: 'T5', name: `Antibiotic Z-Pack`, spec: `Potent antibiotic for respiratory and skin infections.`, image: `images/product-tablet-5.jpg` },
                { id: 'T6', name: `BP Control Tablet`, spec: `Helps maintain healthy blood pressure levels.`, image: `images/product-tablet-6.jpg` },
                { id: 'T7', name: `Thyroid Support`, spec: `Formulated to support healthy thyroid function.`, image: `images/product-tablet-7.jpg` },
                { id: 'T8', name: `Diabetic Care`, spec: `Aids in blood sugar management.`, image: `images/product-tablet-8.jpg` },
                { id: 'T9', name: `Allergy Relief`, spec: `Non-drowsy formula for seasonal allergies.`, image: `images/product-tablet-9.jpg` },
                { id: 'T10', name: `Iron Supplement`, spec: `Essential for red blood cell formation and energy.`, image: `images/product-tablet-10.jpg` }
            ]
        },
        {
            name: "Capsules",
            iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-capsules text-blue-600">
                        <path d="M18 6h-3a4 4 0 0 0-4 4v2a4 4 0 0 0 4 4h3a4 4 0 0 0 4-4V10a4 4 0 0 0-4-4Z" />
                        <path d="M4 8h3a4 4 0 0 0 4 4v2a4 4 0 0 0-4 4H4a4 4 0 0 0-4-4V12a4 4 0 0 0 4-4Z" />
                      </svg>`,
            items: [
                { id: 'C1', name: `Omeprazole 20mg`, spec: `Proton pump inhibitor for acid reflux and ulcers.`, image: `images/product-capsule-1.jpg` },
                { id: 'C2', name: `Probiotic Blend`, spec: `Supports digestive health and gut flora balance.`, image: `images/product-capsule-2.jpg` },
                { id: 'C3', name: `Omega-3 Fish Oil`, spec: `Promotes heart and brain health.`, image: `images/product-capsule-3.jpg` },
                { id: 'C4', name: `Vitamin D3 1000IU`, spec: `Essential for bone health and immune support.`, image: `images/product-capsule-4.jpg` },
                { id: 'C5', name: `Joint Support`, spec: `Advanced formula for cartilage and joint flexibility.`, image: `images/product-capsule-5.jpg` },
                { id: 'C6', name: `Hair & Nail Growth`, spec: `Biotin and collagen blend for stronger hair and nails.`, image: `images/product-capsule-6.jpg` },
                { id: 'C7', name: `Immunity Booster`, spec: `Herbal blend to enhance natural defenses.`, image: `images/product-capsule-7.jpg` },
                { id: 'C8', name: `Sleep Aid`, spec: `Natural ingredients to promote restful sleep.`, image: `images/product-capsule-8.jpg` },
                { id: 'C9', name: `Weight Management`, spec: `Supports healthy metabolism and fat burning.`, image: `images/product-capsule-9.jpg` },
                { id: 'C10', name: `Liver Detox`, spec: `Herbal extracts for liver cleansing and function.`, image: `images/product-capsule-10.jpg` }
            ]
        },
        {
            name: "Oral Liquids (Syrups & Suspensions)",
            iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-flask-conical text-blue-600">
                        <path d="M14.4 8.4V2.5L2 7.5l12.4 5V22l7.6-5Z" />
                      </svg>`,
            items: [
                { id: 'L1', name: `Cough Syrup (Dry Cough)`, spec: `Soothes irritated throat and suppresses dry cough.`, image: `images/product-liquid-1.jpg` },
                { id: 'L2', name: `Cough Syrup (Wet Cough)`, spec: `Expectorant for productive cough relief.`, image: `images/product-liquid-2.jpg` },
                { id: 'L3', name: `Pediatric Paracetamol`, spec: `Gentle fever and pain relief for children.`, image: `images/product-liquid-3.jpg` },
                { id: 'L4', name: `Multivitamin Syrup`, spec: `Essential vitamins for growing children.`, image: `images/product-liquid-4.jpg` },
                { id: 'L5', name: `Iron Tonic`, spec: `Liquid iron supplement for anemia.`, image: `images/product-liquid-5.jpg` },
                { id: 'L6', name: `Antacid Suspension`, spec: `Quick relief from acidity and heartburn.`, image: `images/product-liquid-6.jpg` },
                { id: 'L7', name: `Antibiotic Suspension`, spec: `Oral antibiotic for pediatric infections.`, image: `images/product-liquid-7.jpg` },
                { id: 'L8', name: `Appetite Stimulant`, spec: `Helps improve appetite in children and adults.`, image: `images/product-liquid-8.jpg` },
                { id: 'L9', name: `Digestive Enzyme Syrup`, spec: `Aids in better digestion and nutrient absorption.`, image: `images/product-liquid-9.jpg` },
                { id: 'L10', name: `Oral Rehydration Solution (Liquid)`, spec: `Ready-to-drink solution for electrolyte balance.`, image: `images/product-liquid-10.jpg` }
            ]
        },
        {
            name: "Oral Rehydration Salts (ORS)",
            iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-droplet text-blue-600">
                        <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-4-3.6-4-6.5c0-1.4-1.2-2.5-2.5-2.5S7 1.6 7 3c0 2.9-2 4.5-4 6.5S2 13 2 15a7 7 0 0 0 7 7h3Z" />
                      </svg>`,
            items: [
                { id: 'O1', name: `ORS Powder (Orange)`, spec: `WHO formula, orange flavor for rapid rehydration.`, image: `images/product-ors-1.jpg` },
                { id: 'O2', name: `ORS Powder (Lemon)`, spec: `WHO formula, refreshing lemon flavor.`, image: `images/product-ors-2.jpg` },
                { id: 'O3', name: `ORS Powder (Mixed Fruit)`, spec: `WHO formula, mixed fruit flavor for general use.`, image: `images/product-ors-3.jpg` },
                { id: 'O4', name: `ORS Powder (Pediatric)`, spec: `Mild formula for infant and child rehydration.`, image: `images/product-ors-4.jpg` },
                { id: 'O5', name: `ORS Sachet (Grape)`, spec: `Convenient single-dose sachet, grape flavor.`, image: `images/product-ors-5.jpg` },
                { id: 'O6', name: `ORS Sachet (Plain)`, spec: `Unflavored ORS for sensitive stomachs.`, image: `images/product-ors-6.jpg` },
                { id: 'O7', name: `ORS Tablet (Effervescent)`, spec: `Dissolvable tablet for quick preparation.`, image: `images/product-ors-7.jpg` },
                { id: 'O8', name: `ORS Electrolyte Mix`, spec: `Advanced electrolyte blend for intense rehydration.`, image: `images/product-ors-8.jpg` },
                { id: 'O9', name: `ORS with Zinc`, spec: `Combats dehydration and aids in recovery.`, image: `images/product-ors-9.jpg` },
                { id: 'O10', name: `Sports ORS`, spec: `Enhanced formula for athletes' rehydration.`, image: `images/product-ors-10.jpg` }
            ]
        },
        {
            name: "Ointments",
            iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-container text-blue-600">
                        <rect width="18" height="18" x="3" y="3" rx="4" ry="4"/>
                        <path d="M7 7h10"/>
                        <path d="M7 11h10"/>
                        <path d="M7 15h10"/>
                      </svg>`,
            items: [
                { id: 'M1', name: `Antiseptic Cream`, spec: `For minor cuts, scrapes, and burns.`, image: `images/product-ointment-1.jpg` },
                { id: 'M2', name: `Pain Relief Ointment`, spec: `Topical relief for muscle and joint pain.`, image: `images/product-ointment-2.jpg` },
                { id: 'M3', name: `Anti-Fungal Cream`, spec: `Treats common fungal skin infections.`, image: `images/product-ointment-3.jpg` },
                { id: 'M4', name: `Dermatitis Ointment`, spec: `Soothes and heals irritated skin conditions.`, image: `images/product-ointment-4.jpg` },
                { id: 'M5', name: `Burn Relief Gel`, spec: `Cooling and soothing gel for minor burns.`, image: `images/product-ointment-5.jpg` },
                { id: 'M6', name: `Antibiotic Ointment`, spec: `Prevents infection in wounds and abrasions.`, image: `images/product-ointment-6.jpg` },
                { id: 'M7', name: `Hemorrhoid Cream`, spec: `Provides relief from discomfort and itching.`, image: `images/product-ointment-7.jpg` },
                { id: 'M8', name: `Moisturizing Cream (Intensive)`, spec: `Deep hydration for very dry skin.`, image: `images/product-ointment-8.jpg` },
                { id: 'M9', name: `Anti-itch Cream`, spec: `Fast relief from insect bites and skin irritation.`, image: `images/product-ointment-9.jpg` },
                { id: 'M10', name: `Scar Treatment Gel`, spec: `Helps reduce the appearance of old and new scars.`, image: `images/product-ointment-10.jpg` }
            ]
        }
    ];

    // Helper function to get query parameters from URL
    function getQueryParams() {
        const params = {};
        window.location.search.substring(1).split('&').forEach(param => {
            const parts = param.split('=');
            if (parts.length === 2) {
                params[decodeURIComponent(parts[0])] = decodeURIComponent(parts[1]);
            }
        });
        return params;
    }

    // --- Product Listing Page Logic (products.html) ---
    // Function to render product categories
    function renderProductCategories() {
        const container = document.getElementById('product-categories-container');
        if (!container) return; // Only run on products.html

        container.innerHTML = ''; // Clear existing content before rendering

        productCategoriesData.forEach(category => {
            const categoryDiv = document.createElement('div');
            categoryDiv.className = 'bg-blue-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300';
            categoryDiv.innerHTML = `
                <div class="flex justify-center mb-4">
                    ${category.iconSvg}
                </div>
                <h3 class="text-xl font-semibold text-blue-700 mb-4 text-center">${category.name}</h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4" id="items-${category.name.replace(/\s/g, '-')}-container">
                    <!-- Items will be appended here -->
                </div>
                ${category.items.length > 2 ? `
                    <div class="mt-6 text-center">
                        <button
                            class="text-blue-600 hover:underline font-semibold text-sm px-4 py-2 rounded-full border border-blue-600 hover:bg-blue-50 transition-colors duration-200 shake-on-hover toggle-products-btn"
                            data-category="${category.name.replace(/\s/g, '-')}"
                        >
                            Show All Products
                        </button>
                    </div>
                ` : ''}
            `;
            container.appendChild(categoryDiv);

            const itemsContainer = document.getElementById(`items-${category.name.replace(/\s/g, '-')}-container`);
            const initialItems = category.items.slice(0, 2); // Show only first 2 initially

            initialItems.forEach(item => {
                const itemDiv = document.createElement('div');
                // Added cursor-pointer and a class for event delegation
                itemDiv.className = 'flex items-center space-x-3 bg-white p-3 rounded-md shadow-sm cursor-pointer product-card-link';
                itemDiv.dataset.productId = item.id; // Store product ID
                itemDiv.innerHTML = `
                    <img
                        src="${item.image}"
                        alt="${item.name}"
                        class="w-12 h-12 object-cover rounded-md flex-shrink-0"
                        onerror="this.onerror=null; this.src='https://placehold.co/48x48/cccccc/333333?text=Item';"
                    />
                    <div>
                        <h4 class="font-medium text-gray-800 text-md">${item.name}</h4>
                        <p class="text-gray-600 text-sm">${item.spec}</p>
                    </div>
                `;
                itemsContainer.appendChild(itemDiv);
            });
        });

        // Add event listeners for "Show All Products" buttons
        document.querySelectorAll('.toggle-products-btn').forEach(button => {
            button.addEventListener('click', function() {
                const categoryName = this.dataset.category;
                const categoryData = productCategoriesData.find(cat => cat.name.replace(/\s/g, '-') === categoryName);
                const itemsContainer = document.getElementById(`items-${categoryName}-container`);

                if (this.textContent === 'Show All Products') {
                    // Clear existing and add all
                    itemsContainer.innerHTML = '';
                    categoryData.items.forEach(item => {
                        const itemDiv = document.createElement('div');
                        itemDiv.className = 'flex items-center space-x-3 bg-white p-3 rounded-md shadow-sm cursor-pointer product-card-link';
                        itemDiv.dataset.productId = item.id; // Store product ID
                        itemDiv.innerHTML = `
                            <img
                                src="${item.image}"
                                alt="${item.name}"
                                class="w-12 h-12 object-cover rounded-md flex-shrink-0"
                                onerror="this.onerror=null; this.src='https://placehold.co/48x48/cccccc/333333?text=Item';"
                            />
                            <div>
                                <h4 class="font-medium text-gray-800 text-md">${item.name}</h4>
                                <p class="text-gray-600 text-sm">${item.spec}</p>
                            </div>
                        `;
                        itemsContainer.appendChild(itemDiv);
                    });
                    this.textContent = 'Show Less';
                } else {
                    // Clear existing and add only first 2
                    itemsContainer.innerHTML = '';
                    categoryData.items.slice(0, 2).forEach(item => {
                        const itemDiv = document.createElement('div');
                        itemDiv.className = 'flex items-center space-x-3 bg-white p-3 rounded-md shadow-sm cursor-pointer product-card-link';
                        itemDiv.dataset.productId = item.id; // Store product ID
                        itemDiv.innerHTML = `
                            <img
                                src="${item.image}"
                                alt="${item.name}"
                                class="w-12 h-12 object-cover rounded-md flex-shrink-0"
                                onerror="this.onerror=null; this.src='https://placehold.co/48x48/cccccc/333333?text=Item';"
                            />
                            <div>
                                <h4 class="font-medium text-gray-800 text-md">${item.name}</h4>
                                <p class="text-gray-600 text-sm">${item.spec}</p>
                            </div>
                        `;
                        itemsContainer.appendChild(itemDiv);
                    });
                    this.textContent = 'Show All Products';
                }
            });
        });

        // Add click listener to all product cards on products.html
        document.querySelectorAll('.product-card-link').forEach(card => {
            card.addEventListener('click', function() {
                const productId = this.dataset.productId;
                window.location.href = `product-gallery.html?productId=${productId}`;
            });
        });
    }

    // Call render function if on products.html
    if (document.getElementById('product-categories-container')) {
        renderProductCategories();
    }


    // --- Product Gallery Page Logic (product-gallery.html) ---
    const productGalleryContainer = document.getElementById('product-gallery-container');
    const productDetailModal = document.getElementById('product-detail-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalProductImage = document.getElementById('modal-product-image');
    const modalProductName = document.getElementById('modal-product-name');
    const modalProductSpec = document.getElementById('modal-product-spec');

    // Function to render all products in the gallery
    function renderProductGallery() {
        if (!productGalleryContainer) return; // Only run on product-gallery.html

        productGalleryContainer.innerHTML = ''; // Clear existing content

        productCategoriesData.forEach(category => {
            category.items.forEach(item => {
                const productCard = document.createElement('div');
                productCard.className = 'bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer flex flex-col items-center text-center';
                productCard.dataset.productId = item.id; // Store product ID for detail view

                productCard.innerHTML = `
                    <img
                        src="${item.image}"
                        alt="${item.name}"
                        class="w-32 h-32 object-contain mb-4 rounded-md"
                        onerror="this.onerror=null; this.src='https://placehold.co/128x128/cccccc/333333?text=Product';"
                    />
                    <h4 class="font-semibold text-lg text-gray-800 mb-2">${item.name}</h4>
                    <p class="text-gray-600 text-sm line-clamp-2">${item.spec}</p>
                `;
                productGalleryContainer.appendChild(productCard);

                // Add click listener to open modal
                productCard.addEventListener('click', () => openProductModal(item));
            });
        });

        // Check if a specific product needs to be opened from URL
        const queryParams = getQueryParams();
        if (queryParams.productId) {
            let foundProduct = null;
            for (const category of productCategoriesData) {
                foundProduct = category.items.find(item => item.id === queryParams.productId);
                if (foundProduct) break;
            }
            if (foundProduct) {
                openProductModal(foundProduct);
            }
        }
    }

    // Function to open the product detail modal
    function openProductModal(product) {
        modalProductImage.src = product.image;
        modalProductImage.alt = product.name;
        modalProductName.textContent = product.name;
        modalProductSpec.textContent = product.spec;
        productDetailModal.classList.add('open');
        document.body.style.overflow = 'hidden'; // Prevent scrolling background
    }

    // Function to close the product detail modal
    function closeProductModal() {
        productDetailModal.classList.remove('open');
        document.body.style.overflow = ''; // Restore scrolling
    }

    // Event listeners for modal
    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeProductModal);
    }
    if (productDetailModal) {
        productDetailModal.addEventListener('click', (event) => {
            // Close if clicked outside the modal content
            if (event.target === productDetailModal) {
                closeProductModal();
            }
        });
    }

    // Call render function if on product-gallery.html
    if (productGalleryContainer) {
        renderProductGallery();
    }


    // --- Contact Form Logic (contact.html) ---
    const contactForm = document.getElementById('contact-form');
    const statusMessage = document.getElementById('status-message');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent default form submission

            // In a real application, you would send this data to a backend server (e.g., using fetch API).
            // For this static website, we'll just simulate a submission message.
            const formData = new FormData(contactForm);
            const data = {};
            for (let [key, value] of formData.entries()) {
                data[key] = value;
            }
            console.log('Form submitted:', data);

            statusMessage.textContent = 'Thank you for your message! We will get back to you shortly.';
            contactForm.reset(); // Clear form fields

            setTimeout(() => {
                statusMessage.textContent = ''; // Clear message after 5 seconds
            }, 5000);
        });
    }
});


