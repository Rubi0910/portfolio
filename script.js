// Simple smooth scroll for footer "Back to Top"
document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});