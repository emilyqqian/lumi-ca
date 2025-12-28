const imageInput = document.getElementById('imageInput');
const imagePreview = document.getElementById('imagePreview');
const searchBtn = document.getElementById('searchBtn');

// show the image as soon as you pick it
imageInput.addEventListener('change', function() {
    const file = this.files[0];
    
    if (file) {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            imagePreview.src = e.target.result;
            imagePreview.style.display = 'block'; // Show the image

            document.querySelector('.upload-content').style.display = 'none';
        };
        
        reader.readAsDataURL(file);
    }
});

// search button logic
searchBtn.addEventListener('click', function() {
    // 1. Change button text immediately to show Lumi is "thinking"
    searchBtn.innerText = "Searching...";
    
    // 2. Use a tiny delay (500ms) so the user actually sees the "Searching..." state
    setTimeout(() => {
        const item = prompt("What is in this photo? (e.g. 'beige blazer')");

        if (item && item.trim() !== "") {
            const stores = [
                "aritzia.com", "zara.com/ca", "simons.ca", "thebay.com", 
                "ssense.com", "garageclothing.com", "sephora.ca", 
                "shoppersdrugmart.ca", "lululemon.com", "nike.ca", 
                "adidas.ca", "indigo.ca"
            ];

            const siteFilter = stores.map(s => `site:${s}`).join(" OR ");
            const finalUrl = `https://www.google.com/search?q=${encodeURIComponent(item)} ${siteFilter}`;

            // Add the new card to your grid locally
            const grid = document.getElementById('resultsGrid');
            const newCard = `
                <div class="product-card">
                    <div class="product-image-placeholder"></div>
                    <div class="product-info">
                        <span class="brand-name">Lumi Search</span>
                        <p class="product-name">${item}</p>
                        <p class="product-price">Finding best price...</p>
                    </div>
                </div>
            `;
            grid.innerHTML = newCard + grid.innerHTML; // Adds new search to the front of the grid

            window.open(finalUrl, '_blank');
        }

        // 3. Reset the button text back to original after the prompt is done
        searchBtn.innerText = "Search Canada";
    }, 500); 
});