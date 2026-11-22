
const form = document.getElementById("applicationForm");
const errorSummary = document.getElementById("errorSummary");
const errorList = document.getElementById("errorList");
const successMessage = document.getElementById("successMessage");

const fields = [
    { id: "fullName", label: "Full Name" },
    { id: "email", label: "Email Address" },
    { id: "phone", label: "Phone Number" },
    { id: "qualification", label: "Highest Qualification" },
    { id: "college", label: "College / University" },
    { id: "graduationYear", label: "Graduation Year" }
];

function validateForm() {
    const errors = [];

    fields.forEach(field => {
        const input = document.getElementById(field.id);
        const value = input.value.trim();

        if (!value) {
            errors.push(`${field.label} is required.`);
        }
    });

    const email = document.getElementById("email").value.trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push("Please enter a valid email address.");
    }

    const phone = document.getElementById("phone").value.trim();
    if (phone && !/^[6-9]\d{9}$/.test(phone)) {
        errors.push("Enter a valid 10-digit Indian phone number.");
    }

    const year = Number(document.getElementById("graduationYear").value);
    if (year && (year < 1950 || year > 2100)) {
        errors.push("Enter a valid graduation year.");
    }

    const selectedSkills = document.querySelectorAll(
        'input[name="skills"]:checked'
    );

    if (selectedSkills.length === 0) {
        errors.push("Please select at least one skill.");
    }

    return errors;
}

function showErrors(errors) {
    errorList.innerHTML = "";

    errors.forEach(error => {
        const li = document.createElement("li");
        li.textContent = error;
        errorList.appendChild(li);
    });

    errorSummary.hidden = errors.length === 0;
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    successMessage.hidden = true;

    const errors = validateForm();
    showErrors(errors);

    if (errors.length === 0) {
        successMessage.hidden = false;
        errorSummary.hidden = true;
        form.reset();
        localStorage.removeItem("jobApplicationDraft");
    }
});

const saveDraftButton = document.getElementById("saveDraft");

function getFormData() {
    return {
        fullName: document.getElementById("fullName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        qualification: document.getElementById("qualification").value,
        college: document.getElementById("college").value,
        graduationYear: document.getElementById("graduationYear").value,
        skills: Array.from(
            document.querySelectorAll('input[name="skills"]:checked')
        ).map(skill => skill.value)
    };
}

saveDraftButton.addEventListener("click", function() {
    const formData = getFormData();

    localStorage.setItem(
        "jobApplicationDraft",
        JSON.stringify(formData)
    );

    alert("Your application draft has been saved!");
});

function loadDraft() {
    const savedDraft = localStorage.getItem("jobApplicationDraft");

    if (!savedDraft) return;

    const data = JSON.parse(savedDraft);

    Object.keys(data).forEach(key => {
        if (key === "skills") {
            data.skills.forEach(skill => {
                const checkbox = document.querySelector(
                    `input[name="skills"][value="${skill}"]`
                );

                if (checkbox) checkbox.checked = true;
            });
        } else {
            const input = document.getElementById(key);

            if (input) {
                input.value = data[key];
            }
        }
    });
}

loadDraft();
