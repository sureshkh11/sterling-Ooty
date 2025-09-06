function toggleMenu() {
    document.querySelector(".nav-menu").classList.toggle("active");
}


let index = 0;
        function changeImage() {
            let slides = document.querySelectorAll('.slide');
            slides.forEach(slide => slide.classList.remove('active'));
            index = (index + 1) % slides.length;
            slides[index].classList.add('active');
        }
        setInterval(changeImage, 3000);

// CONTACT-US
document.getElementById("contactUsBtn").addEventListener("click", function() {
    window.location.href = "tel:+918447109460";
});


// CALL-NOW
        function callNumber() {
            window.location.href = "tel:+918447109460";
        }

         // Function to forward call
         function callNumber() {
            window.location.href = "tel:+918447109460";
        }

        // Slider Functionality (Ensuring Each Slide Works)
        let slides = document.querySelectorAll('.slide');
        let currentIndex = 0;

        function showNextSlide() {
            slides[currentIndex].classList.remove('active'); // Hide current slide
            currentIndex = (currentIndex + 1) % slides.length; // Move to next slide
            slides[currentIndex].classList.add('active'); // Show next slide
        }

        setInterval(showNextSlide, 5000); // Auto-switch slides every 5 seconds


        document.getElementById("sec4-button-link").addEventListener("click", function(event) {
            event.preventDefault(); // Prevent immediate redirect
        
            let userConfirm = confirm("Do you want to proceed with the payment?");
            
            if (userConfirm) {
                window.location.href = "upi://pay?pa=Q517862668@ybl&pn=Kohinoor Palace&tn=Deluxe Room Booking&am=1000&cu=INR";
            }
        });

// BOOKING SECTION

document.addEventListener("DOMContentLoaded", function () {
            let checkin = document.getElementById("checkin");
            let checkout = document.getElementById("checkout");
            let roomType = document.getElementById("roomType");
            let adults = document.getElementById("adults");
            let totalPriceElement = document.getElementById("totalPrice");
            let bookNowButton = document.getElementById("bookNow");
        
            function calculateTotal() {
                let checkinDate = new Date(checkin.value);
                let checkoutDate = new Date(checkout.value);
                let nights = (checkoutDate - checkinDate) / (1000 * 60 * 60 * 24);
        
                if (isNaN(nights) || nights <= 0) {
                    nights = 1; // Minimum 1 night
                }
        
                let roomPrice = parseInt(roomType.value);
                let totalPrice = roomPrice * nights;
        
                totalPriceElement.innerText = totalPrice;
        
                // Generate the UPI payment link with amount (editable in Google Pay)
                let upiLink = `upi://pay?pa=Q517862668@indianbk&pn=Kohinoor Palace&tn=Room Booking&am=${totalPrice}&cu=INR`;
        
                bookNowButton.dataset.upi = upiLink; // Store the link in a data attribute
            }
        
            bookNowButton.addEventListener("click", function (event) {
                event.preventDefault(); // Prevents default navigation
        
                let upiLink = bookNowButton.dataset.upi;
        
                if (upiLink) {
                    window.location.href = upiLink; // Redirect to payment app
                } else {
                    alert("Please select valid check-in and check-out dates.");
                }
            });
        
            checkin.addEventListener("change", calculateTotal);
            checkout.addEventListener("change", calculateTotal);
            roomType.addEventListener("change", calculateTotal);
            adults.addEventListener("change", calculateTotal);
        
            // Default Calculation on Page Load
            calculateTotal();
        });
        
        function callNumber() {
    window.location.href = "tel:+918447109460";
}

document.getElementById("callNowBtn").addEventListener("click", callNumber);
