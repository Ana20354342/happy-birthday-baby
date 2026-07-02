// ================================
// Wait until page loads
// ================================

document.addEventListener("DOMContentLoaded", () => {

    const book = document.getElementById("book");
    const openBtn = document.getElementById("openBook");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const music = document.getElementById("music");
    const hearts = document.getElementById("floating-hearts");

    // -----------------------------
    // Create the flipbook
    // -----------------------------

    const pageFlip = new St.PageFlip(book, {

        width: 500,
        height: 700,

        size: "stretch",

        minWidth: 320,
        maxWidth: 1000,

        minHeight: 420,
        maxHeight: 1350,

        maxShadowOpacity: 0.5,

        showCover: true,

        mobileScrollSupport: false,

        usePortrait: true,

        autoSize: true

    });

    pageFlip.loadFromHTML(
        document.querySelectorAll(".page")
    );

    // -----------------------------
    // Open the book
    // -----------------------------

    openBtn.addEventListener("click", () => {

        music.play().catch(() => {});

        pageFlip.flipNext();

    });

    // -----------------------------
    // Navigation
    // -----------------------------

    nextBtn.addEventListener("click", () => {

        pageFlip.flipNext();

    });

    prevBtn.addEventListener("click", () => {

        pageFlip.flipPrev();

    });

    // -----------------------------
    // Keyboard Support
    // -----------------------------

    document.addEventListener("keydown", (e) => {

        if (e.key === "ArrowRight") {

            pageFlip.flipNext();

        }

        if (e.key === "ArrowLeft") {

            pageFlip.flipPrev();

        }

    });

    // -----------------------------
    // Floating Hearts
    // -----------------------------

    function createHeart() {

        const heart = document.createElement("div");

        heart.className = "heart";

        heart.innerHTML = "❤️";

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.fontSize =
            (16 + Math.random() * 18) + "px";

        heart.style.animationDuration =
            (5 + Math.random() * 5) + "s";

        hearts.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 9000);

    }

    setInterval(createHeart, 700);

})