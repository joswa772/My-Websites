// Background images for carousel
const backgroundImages = [
    'assests/pexels-pritam-sengupta-685216574-17928233.jpg',
    'assests/pexels-nandhukumar-14844302.jpg',
    'assests/pexels-josy-2002327-3623285.jpg',
    'assests/pexels-prakaachu-12157092.jpg',
    'assests/pexels-gsn-travel-28448929.jpg'
];

const videoElement = document.querySelector('.carousel-slide video');
const carouselSlide = document.querySelector('.carousel-slide');
const prevButton = document.querySelector('.carousel-button.prev');
const nextButton = document.querySelector('.carousel-button.next');
let currentIndex = 0;

// Function to play the video
function playVideo() {
    videoElement.style.opacity = 1; // Show the video
    videoElement.play(); // Play the video
    carouselSlide.style.backgroundImage = 'none'; // Remove the background image

    // After 7 seconds, start showing the images
    setTimeout(() => {
        videoElement.style.opacity = 0; // Hide the video
        videoElement.pause(); // Pause the video
        showImages(); // Start showing images
    }, 7000); // Video duration: 7 seconds
}

// Function to show images in sequence
function showImages() {
    carouselSlide.style.backgroundImage = `url(${backgroundImages[currentIndex]})`;

    const imageInterval = setInterval(() => {
        currentIndex = (currentIndex + 1) % backgroundImages.length;
        carouselSlide.style.backgroundImage = `url(${backgroundImages[currentIndex]})`;

        if (currentIndex === 0) {
            clearInterval(imageInterval);
            playVideo();
        }
    }, 3000); // Change image every 3 seconds
}

// Function to show the previous image
function showPreviousImage() {
    currentIndex = (currentIndex - 1 + backgroundImages.length) % backgroundImages.length;
    carouselSlide.style.backgroundImage = `url(${backgroundImages[currentIndex]})`;
}

// Function to show the next image
function showNextImage() {
    currentIndex = (currentIndex + 1) % backgroundImages.length;
    carouselSlide.style.backgroundImage = `url(${backgroundImages[currentIndex]})`;
}

// Add event listeners to the buttons
prevButton.addEventListener('click', showPreviousImage);
nextButton.addEventListener('click', showNextImage);

// Start the sequence by playing the video
playVideo();
