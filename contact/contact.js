document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");

    form.addEventListener("submit", function (event) {
        event.preventDefault(); // Prevent page reload

        const firstName = document.getElementById("firstName").value.trim();
        const secondName = document.getElementById("secondName").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();

        let isValid = true;

        // Reset previous error styles
        document.querySelectorAll("input").forEach(input => {
            input.classList.remove("error");
        });

        if (firstName === "" || secondName === "" || phone === "" || email === "") {
            alert("Please fill out all fields.");
            isValid = false;
        }

        if (!/^\d{10}$/.test(phone)) {
            alert("Please enter a valid 10-digit phone number.");
            document.getElementById("phone").classList.add("error");
            isValid = false;
        }

        if (!email.includes("@")) {
            alert("Please enter a valid email.");
            document.getElementById("email").classList.add("error");
            isValid = false;
        }

        if (isValid) {
            alert("Thank you for reaching out! We'll get back to you soon.");
            form.reset();
            updateCharCount(); // Reset character count
        }
    });

    // Live Character Count
    document.querySelectorAll("input").forEach(input => {
        input.addEventListener("input", updateCharCount);
    });

    function updateCharCount() {
        document.querySelectorAll("input").forEach(input => {
            let countSpan = input.nextElementSibling;
            if (!countSpan || !countSpan.classList.contains("char-count")) {
                countSpan = document.createElement("span");
                countSpan.classList.add("char-count");
                input.parentNode.insertBefore(countSpan, input.nextSibling);
            }
            countSpan.textContent = `(${input.value.length} chars)`;
        });
    }

    // Phone Number Input Mask
    document.getElementById("phone").addEventListener("input", function (event) {
        this.value = this.value.replace(/\D/g, "").slice(0, 10); 
    });

    // Add Tooltip on Focus
    document.querySelectorAll("input").forEach(input => {
        input.addEventListener("focus", function () {
            let tooltip = document.createElement("div");
            tooltip.classList.add("tooltip");
            tooltip.textContent = `Enter ${input.name.replace(/([A-Z])/g, ' $1')}`;
            input.parentNode.appendChild(tooltip);
        });

        input.addEventListener("blur", function () {
            document.querySelectorAll(".tooltip").forEach(tooltip => tooltip.remove());
        });
    });
});
