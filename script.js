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

searchBtn.addEventListener('click', async () => {
    // 1. Using your constant: imageInput
    const file = imageInput.files[0]; 
    if (!file) {
        alert("Please upload an image first!");
        return;
    }

    // 2. Visual feedback
    searchBtn.innerText = "Lumi is analyzing...";
    searchBtn.disabled = true;

    // 3. Convert image to Base64
    const reader = new FileReader();
    reader.readAsDataURL(file);
    
    reader.onloadend = async () => {
        const base64Data = reader.result.split(',')[1];

        try {
            // 4. Send to your Local Server
            const response = await fetch('http://localhost:3000/analyze-image', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ imageBase64: base64Data })
            });

            if (!response.ok) throw new Error("Backend failed");

            const data = await response.json();
            const aiDescription = data.description; 

            // 5. Update your grid (Make sure your grid ID is 'resultsGrid')
            const grid = document.getElementById('resultsGrid');
            if (grid) {
                const newCard = `
                    <div class="product-card">
                        <div class="product-image-placeholder"></div>
                        <div class="product-info">
                            <span class="brand-name">Lumi AI</span>
                            <p class="product-name">${aiDescription}</p>
                            <p class="product-price">Scanning Canadian Stores...</p>
                        </div>
                    </div>
                `;
                grid.innerHTML = newCard + grid.innerHTML;
            }

            console.log("Success! Gemini sees:", aiDescription);

        } catch (error) {
            console.error("Error:", error);
            alert("Something went wrong with the AI analysis. Check your terminal!");
        } finally {
            // 6. Reset button
            searchBtn.innerText = "Search Canada";
            searchBtn.disabled = false;
        }
    };
});