const WEBHOOK_URL = "webhook url"

const form = document.getElementById("enquiryForm");
const submitBtn = document.getElementById("submitBtn");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    

    const formData = {
        Name: document.getElementById("name").value.trim(),
        Email: document.getElementById("email").value.trim(),
        Phone: document.getElementById("phone").value.trim(),
        Enquiry: document.getElementById("enquiry").value.trim()
    };

    if (!formData.Name || !formData.Email ||
        !formData.Phone || !formData.Enquiry) {
        formMessage.textContent = "Please fill in all required fields.";
        return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";
    formMessage.textContent = "";

    try {
        const response = await fetch(WEBHOOK_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });

        if (!response.ok) {
            throw new Error("Request failed");
        }

        formMessage.textContent =
            "Thank you! Your enquiry has been submitted successfully.";

        form.reset();

    } catch (error) {
        console.error("Webhook error:", error);

        formMessage.textContent =
            "Unable to submit your enquiry. Please try again later.";

    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit Enquiry →";
    }
});