document.addEventListener('DOMContentLoaded', () => {
    const galleryGrid = document.getElementById('galleryGrid');
    
    // Extensions to try since we don't know the exact format of the images the user placed
    // We will assume .jpg is the primary, but normally a server returns the exact files.
    // Given the prompt "1 to 13 (включая форматы jpg, png, jpeg, webp)"
    // The easiest way on a static site is to try loading them.
    // For simplicity, we will assume they are .jpg. If some fail, they'll show an alt tag,
    // but the prompt implies they are named 1.jpg, 2.jpg... or similar.
    
    // Using a list of images 1 to 13.
    const images = [];
    for(let i = 1; i <= 13; i++) {
        // Here we just use .jpg by default. 
        // In a real frontend-only env without file system access, we try loading one extension.
        images.push(`${i}.jpg`);
    }

    // Render Gallery Cards
    images.forEach((imgSrc, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        // Add staggered animation delay
        item.style.animationDelay = `${index * 0.05}s`;
        
        item.innerHTML = `
            <img src="${imgSrc}" alt="Gallery Image ${index + 1}" loading="lazy" onerror="handleImageError(this, ${index + 1})">
            <i class="fa-solid fa-magnifying-glass-plus zoom-icon"></i>
        `;
        
        // Click event to open Lightbox
        item.addEventListener('click', () => {
            openLightbox(index);
        });

        galleryGrid.appendChild(item);
    });

    // Lightbox Logic
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    
    let currentIndex = 0;
    
    function openLightbox(index) {
        currentIndex = index;
        updateLightboxImage();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    function updateLightboxImage() {
        // Set the source to the current image in the array
        // If an image previously failed and fell back to .png/.jpeg, we grab the src from the DOM
        const imgElement = galleryGrid.children[currentIndex].querySelector('img');
        lightboxImg.src = imgElement.src;
    }
    
    function showNext() {
        currentIndex = (currentIndex + 1) % images.length;
        updateLightboxImage();
    }
    
    function showPrev() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateLightboxImage();
    }

    // Event Listeners
    closeBtn.addEventListener('click', closeLightbox);
    nextBtn.addEventListener('click', showNext);
    prevBtn.addEventListener('click', showPrev);

    // Close on outside click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'ArrowLeft') showPrev();
    });
});

// Fallback logic in case some images are .png or .webp instead of .jpg
const extensions = ['jpg', 'png', 'jpeg', 'webp'];
function handleImageError(img, imgNumber) {
    // Determine the current extension
    const currentSrc = img.src;
    const currentExt = currentSrc.split('.').pop();
    const extIndex = extensions.indexOf(currentExt);
    
    // Try the next extension
    if (extIndex > -1 && extIndex < extensions.length - 1) {
        const nextExt = extensions[extIndex + 1];
        img.src = `${imgNumber}.${nextExt}`;
    } else {
        // If all fail, display a placeholder
        img.src = `https://via.placeholder.com/800x600/f3f8fb/2196f3?text=Image+${imgNumber}+Not+Found`;
    }
}
