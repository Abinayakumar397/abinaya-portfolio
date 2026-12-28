
// Portfolio scroll reveal animation

const observer = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);

const animatedElements = document.querySelectorAll(
    ".reveal"
);

animatedElements.forEach((element) => {
    observer.observe(element);
});

console.log("Portfolio loaded successfully!");



function copyEmail(event) {
    event.preventDefault();

    const email = "abi586668@gmail.com";
    const button = document.getElementById("copyEmailBtn");

    navigator.clipboard.writeText(email)
        .then(() => {
            button.innerHTML =
                '<i class="fa-solid fa-check"></i> Copied!';

            setTimeout(() => {
                button.innerHTML =
                    'Copy Address <i class="fa-solid fa-copy"></i>';
            }, 2000);
        })
        .catch(() => {
            // Fallback for clipboard access issues
            const textarea = document.createElement("textarea");
            textarea.value = email;
            document.body.appendChild(textarea);
            textarea.select();

            const copied = document.execCommand("copy");
            textarea.remove();

            if (copied) {
                button.innerHTML =
                    '<i class="fa-solid fa-check"></i> Copied!';
            } else {
                alert("Please copy manually: " + email);
            }
        });
}
