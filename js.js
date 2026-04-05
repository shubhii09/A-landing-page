// Smooth Scroll JavaScript (manual animation)
document.querySelectorAll('a[href^="#homu"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      // Get the target section's ID
      const targetId = this.getAttribute('href').substring(1); // Remove the '#' from the href
      const targetElement = document.getElementById(targetId);
  
      // If the target element exists, scroll to it
      if (targetElement) {
        // Get the offset position of the target element
        const targetPosition = targetElement.offsetTop;
  
        // Smooth scrolling animation
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });


  document.querySelectorAll('a[href^="#brosu"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      // Get the target section's ID
      const targetId = this.getAttribute('href').substring(1); // Remove the '#' from the href
      const targetElement = document.getElementById(targetId);
  
      // If the target element exists, scroll to it
      if (targetElement) {
        // Get the offset position of the target element
        const targetPosition = targetElement.offsetTop;
  
        // Smooth scrolling animation
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
  

  document.querySelectorAll('a[href^="#worku"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      // Get the target section's ID
      const targetId = this.getAttribute('href').substring(1); // Remove the '#' from the href
      const targetElement = document.getElementById(targetId);
  
      // If the target element exists, scroll to it
      if (targetElement) {
        // Get the offset position of the target element
        const targetPosition = targetElement.offsetTop;
  
        // Smooth scrolling animation
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
  

  




document.querySelectorAll('a[href^="#faku"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      // Get the target section's ID
      const targetId = this.getAttribute('href').substring(1); // Remove the '#' from the href
      const targetElement = document.getElementById(targetId);
  
      // If the target element exists, scroll to it
      if (targetElement) {
        // Get the offset position of the target element
        const targetPosition = targetElement.offsetTop;
  
        // Smooth scrolling animation
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
  

  document.querySelectorAll('a[href^="#contu"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      // Get the target section's ID
      const targetId = this.getAttribute('href').substring(1); // Remove the '#' from the href
      const targetElement = document.getElementById(targetId);
  
      // If the target element exists, scroll to it
      if (targetElement) {
        // Get the offset position of the target element
        const targetPosition = targetElement.offsetTop;
  
        // Smooth scrolling animation
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });


  document.querySelectorAll('a[href^="#footu"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      // Get the target section's ID
      const targetId = this.getAttribute('href').substring(1); // Remove the '#' from the href
      const targetElement = document.getElementById(targetId);
  
      // If the target element exists, scroll to it
      if (targetElement) {
        // Get the offset position of the target element
        const targetPosition = targetElement.offsetTop;
  
        // Smooth scrolling animation
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
  
  
// FAQ Toggle Functionality
document.querySelectorAll(".faq-toggle").forEach(button => {
    button.addEventListener("click", () => {
        const content = button.nextElementSibling;
        const icon = button.querySelector(".icon");
        const parent = button.parentElement;

        // Toggle visibility of the answer
        if (content.classList.contains("hidden")) {
            content.classList.remove("hidden");
            content.style.maxHeight = content.scrollHeight + "px";
            button.classList.add("bg-blue-600", "text-white");
            parent.classList.add("border-blue-500");
            icon.textContent = "▲"; 
        } else {
            content.classList.add("hidden");
            content.style.maxHeight = "0";
            button.classList.remove("bg-blue-600", "text-white");
            parent.classList.remove("border-blue-500");
            icon.textContent = "▼";
        }
    });
});


// JavaScript for Tab Functionality
document.addEventListener("DOMContentLoaded", () => {
    const tabs = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            // Remove active class from all tabs
            tabs.forEach((t) =>
                t.classList.remove("border-b-2", "border-blue-500", "text-gray-800")
            );

            // Hide all tab contents
            tabContents.forEach((content) => content.classList.add("hidden"));

            // Add active class to clicked tab
            tab.classList.add("border-b-2", "border-blue-500", "text-gray-800");

            // Show the corresponding tab content
            const target = tab.getAttribute("data-tab");
            document.getElementById(target).classList.remove("hidden");
        });
    });

    // Set the first tab as active on page load
    tabs[0].classList.add("border-b-2", "border-blue-500", "text-gray-800");
    tabContents[0].classList.remove("hidden");
});
