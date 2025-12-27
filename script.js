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
    // Ask the user what they are looking for (since we don't have the AI brain yet)
    const item = prompt("What is in this photo? (e.g. 'beige blazer')");

    if (item && item.trim() !== "") {
        // the Canadian brands
        const stores = [
            "aritzia.com", 
            "zara.com/ca", 
            "simons.ca", 
            "thebay.com", 
            "ssense.com", 
            "garageclothing.com",
            "sephora.ca", 
            "shoppersdrugmart.ca",
            "lululemon.com", 
            "nike.ca", 
            "adidas.ca",
            "indigo.ca"
        ];

        // 3. Build the Google Search URL that filters for these sites
        const siteFilter = stores.map(s => `site:${s}`).join(" OR ");
        const finalUrl = `https://www.google.com/search?q=${encodeURIComponent(item)} ${siteFilter}`;

        // 4. Open it in a new tab!
        window.open(finalUrl, '_blank');
    }
});