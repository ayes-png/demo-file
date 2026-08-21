/* =========================================================
   AYESHA-E-GUL
   MAIN JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       1. CART
    ===================================================== */

    let cart = JSON.parse(localStorage.getItem("ayeshaCart")) || [];

    const cartButtons = document.querySelectorAll(".add-cart");

    cartButtons.forEach(button => {

        button.addEventListener("click", () => {

            const card = button.closest(".product-card");

            if (!card) return;

            const name = card.querySelector("h3")?.textContent || "Fashion Item";
            const price = card.querySelector("p")?.textContent || "Price unavailable";
            const image = card.querySelector("img")?.src || "";

            const product = {
                id: Date.now(),
                name: name,
                price: price,
                image: image
            };

            cart.push(product);

            localStorage.setItem(
                "ayeshaCart",
                JSON.stringify(cart)
            );

            showToast(`${name} added to your cart 🛍️`);

            updateCartCount();
        });

    });


    /* =====================================================
       2. CART COUNT
    ===================================================== */

    function updateCartCount() {

        const cartButton = document.getElementById("cartBtn");

        if (!cartButton) return;

        cartButton.innerHTML = `🛍️ <span class="cart-count">${cart.length}</span>`;
    }

    updateCartCount();


    /* =====================================================
       3. CART BUTTON
    ===================================================== */

    const cartBtn = document.getElementById("cartBtn");

    if (cartBtn) {

        cartBtn.addEventListener("click", () => {

            if (cart.length === 0) {

                showToast("Your cart is empty 🛍️");

                return;
            }

            let cartMessage = "Your Cart:\n\n";

            cart.forEach((item, index) => {

                cartMessage +=
                    `${index + 1}. ${item.name} - ${item.price}\n`;

            });

            cartMessage += `\nTotal Items: ${cart.length}`;

            alert(cartMessage);
        });
    }


    /* =====================================================
       4. WISHLIST
    ===================================================== */

    let wishlist =
        JSON.parse(localStorage.getItem("ayeshaWishlist")) || [];

    const productCards =
        document.querySelectorAll(".product-card");

    productCards.forEach(card => {

        const wishlistButton = document.createElement("button");

        wishlistButton.className = "wishlist-heart";
        wishlistButton.innerHTML = "♡";
        wishlistButton.setAttribute(
            "aria-label",
            "Add to wishlist"
        );

        card.appendChild(wishlistButton);

        const name =
            card.querySelector("h3")?.textContent ||
            "Fashion Item";

        if (wishlist.includes(name)) {

            wishlistButton.innerHTML = "♥";
            wishlistButton.classList.add("liked");
        }

        wishlistButton.addEventListener("click", event => {

            event.stopPropagation();

            if (wishlist.includes(name)) {

                wishlist = wishlist.filter(
                    item => item !== name
                );

                wishlistButton.innerHTML = "♡";
                wishlistButton.classList.remove("liked");

                showToast("Removed from wishlist 🤍");

            } else {

                wishlist.push(name);

                wishlistButton.innerHTML = "♥";
                wishlistButton.classList.add("liked");

                showToast("Added to wishlist ❤️");
            }

            localStorage.setItem(
                "ayeshaWishlist",
                JSON.stringify(wishlist)
            );

        });

    });


    /* =====================================================
       5. WISHLIST NAVIGATION BUTTON
    ===================================================== */

    const wishlistBtn =
        document.getElementById("wishlistBtn");

    if (wishlistBtn) {

        wishlistBtn.addEventListener("click", () => {

            if (wishlist.length === 0) {

                showToast("Your wishlist is empty 🤍");

                return;
            }

            alert(
                "Your Wishlist ❤️\n\n" +
                wishlist.join("\n")
            );

        });
    }


    /* =====================================================
       6. PRODUCT FILTER
    ===================================================== */

    const filterButtons =
        document.querySelectorAll("[data-filter]");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const filter =
                button.getAttribute("data-filter");

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            productCards.forEach(card => {

                const category =
                    card.getAttribute("data-category");

                if (
                    filter === "all" ||
                    category === filter ||
                    !category && filter === "all"
                ) {

                    card.style.display = "block";

                    setTimeout(() => {
                        card.style.opacity = "1";
                        card.style.transform = "scale(1)";
                    }, 50);

                } else {

                    card.style.opacity = "0";
                    card.style.transform = "scale(0.9)";

                    setTimeout(() => {
                        card.style.display = "none";
                    }, 250);
                }

            });

        });

    });


    /* =====================================================
       7. SEARCH
    ===================================================== */

    const searchBtn =
        document.getElementById("searchBtn");

    if (searchBtn) {

        searchBtn.addEventListener("click", () => {

            const searchBox =
                document.createElement("div");

            searchBox.className = "search-overlay";

            searchBox.innerHTML = `
                <div class="search-box">
                    <button class="close-search">×</button>

                    <p>SEARCH AYESHA-E-GUL</p>

                    <h2>Find Your Perfect Style</h2>

                    <input
                        type="text"
                        id="searchInput"
                        placeholder="Search dresses..."
                    >

                    <div id="searchResults"></div>
                </div>
            `;

            document.body.appendChild(searchBox);

            const input =
                document.getElementById("searchInput");

            const results =
                document.getElementById("searchResults");

            input.focus();

            input.addEventListener("input", () => {

                const search =
                    input.value.toLowerCase().trim();

                if (search === "") {

                    results.innerHTML = "";

                    return;
                }

                const allProducts =
                    document.querySelectorAll(".product-card");

                let found = 0;

                allProducts.forEach(card => {

                    const name =
                        card.querySelector("h3")
                        ?.textContent
                        .toLowerCase() || "";

                    if (name.includes(search)) {

                        const productName =
                            card.querySelector("h3")
                            ?.textContent;

                        results.innerHTML += `
                            <div class="search-result">
                                ✨ ${productName}
                            </div>
                        `;

                        found++;
                    }
                });

                if (found === 0) {

                    results.innerHTML =
                        <p class="no-result">
                            No style found. Try another name.
                        </p>;
                }

            });

            const closeButton =
                document.querySelector(".close-search");

            closeButton.addEventListener("click", () => {
                searchBox.remove();
            });

            searchBox.addEventListener("click", event => {

                if (event.target === searchBox) {
                    searchBox.remove();
                }

            });

        });

    }


    /* =====================================================
       8. STYLE FINDER
    ===================================================== */

    const styleButtons =
        document.querySelectorAll(".style-buttons button");

    styleButtons.forEach(button => {

        button.addEventListener("click", () => {

            const occasion =
                button.textContent.trim();

            let recommendation = "";

            switch (occasion) {

                case "Wedding":
                    recommendation =
                        "We recommend our Royal Pakistani & Turkish Evening Collection 👑";
                    break;

                case "Party":
                    recommendation =
                        "Try our glamorous Party Wear Collection ✨";
                    break;

                case "Casual":
                    recommendation =
                        "Our Soft Bloom & New Arrivals are perfect for you 🌸";
                    break;

                case "Eid":
                    recommendation =
                        "Discover our elegant Eid Pakistani Collection 🌙";
                    break;

                default:
                    recommendation =
                        "Explore our complete collection.";
            }

            showToast(recommendation);
        });

    });


    /* =====================================================
       9. NEWSLETTER
    ===================================================== */

    const newsletterForm =
        document.querySelector(".newsletter form");

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", event => {

            event.preventDefault();

            const emailInput =
                newsletterForm.querySelector("input");

            const email =
                emailInput.value.trim();

            if (!email) {

                showToast("Please enter your email 📧");

                return;
            }

            if (!validateEmail(email)) {

                showToast("Please enter a valid email address.");

                return;
            }

            showToast(
                "Welcome to the Ayesha-e-Gul family! 🌸"
            );

            newsletterForm.reset();
        });

    }


    /* =====================================================
       10. CONTACT FORM
    ===================================================== */

    const contactForm =
        document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            const name =
                document.getElementById("name")?.value.trim();

            const email =
                document.getElementById("email")?.value.trim();

            const message =
                document.getElementById("message")?.value.trim();

            if (!name || !email || !message) {

                showToast(
                    "Please fill all required fields."
                );

                return;
            }

            if (!validateEmail(email)) {

                showToast(
                    "Please enter a valid email address."
                );

                return;
            }

            showToast(
                `Thank you ${name}! Your message has been sent 💌`
            );

            contactForm.reset();
        });

    }


    /* =====================================================
       11. EMAIL VALIDATION
    ===================================================== */

    function validateEmail(email) {

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return emailPattern.test(email);
    }


    /* =====================================================
       12. TOAST NOTIFICATION
    ===================================================== */

    function showToast(message) {

        const oldToast =
            document.querySelector(".toast");

        if (oldToast) {
            oldToast.remove();
        }

        const toast =
            document.createElement("div");

        toast.className = "toast";

        toast.textContent = message;

        document.body.appendChild(toast);

        setTimeout(() => {

            toast.style.opacity = "0";
            toast.style.transform = "translateX(100px)";

            setTimeout(() => {
                toast.remove();
            }, 400);

        }, 3000);

    }


    /* =====================================================
       13. PRODUCT QUICK VIEW
    ===================================================== */

    productCards.forEach(card => {

        card.addEventListener("dblclick", () => {

            const name =
                card.querySelector("h3")?.textContent ||
                "Fashion Item";

            const price =
                card.querySelector("p")?.textContent ||
                "";

            const image =
                card.querySelector("img")?.src || "";

            const modal =
                document.createElement("div");

            modal.className = "product-modal";

            modal.innerHTML = `
                <div class="modal-content">

                    <button class="close-modal">×</button>

                    <img src="${image}" alt="${name}">

                    <div class="modal-details">

                        <p class="section-tag">
                            AYESHA-E-GUL
                        </p>

                        <h2>${name}</h2>

                        <p class="modal-price">
                            ${price}
                        </p>

                        <p>
                            Discover elegant craftsmanship,
                            beautiful details and timeless style
                            from our exclusive collection.
                        </p>

                        <button class="modal-cart">
                            Add to Cart
                        </button>

                    </div>

                </div>
            `;

            document.body.appendChild(modal);

            modal
                .querySelector(".close-modal")
                .addEventListener("click", () => {
                    modal.remove();
                });

            modal.addEventListener("click", event => {

                if (event.target === modal) {
                    modal.remove();
                }

            });

            modal
                .querySelector(".modal-cart")
                .addEventListener("click", () => {

                    cart.push({
                        id: Date.now(),
                        name: name,
                        price: price,
                        image: image
                    });

                    localStorage.setItem(
                        "ayeshaCart",
                        JSON.stringify(cart)
                    );

                    updateCartCount();

                    showToast(
                        `${name} added to your cart 🛍️`
                    );

                    modal.remove();
                });

        });

    });


    /* =====================================================
       14. SCROLL REVEAL ANIMATION
    ===================================================== */

    const revealElements =
        document.querySelectorAll(
            ".product-card, .category-card, .value-card"
        );

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "show-element"
                        );

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

    revealElements.forEach(element => {

        element.classList.add("reveal-element");

        observer.observe(element);

    });


    /* =====================================================
       15. ACTIVE NAVIGATION LINK
    ===================================================== */

    const currentPage =
        window.location.pathname.split("/").pop() ||
        "index.html";

    const navigationLinks =
        document.querySelectorAll(".nav-links a");

    navigationLinks.forEach(link => {

        const linkPage =
            link.getAttribute("href");

        if (linkPage === currentPage) {

            link.classList.add("current-page");
        }

    });


    /* =====================================================
       16. ESC KEY
       Close Search / Modal
    ===================================================== */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            document
                .querySelector(".search-overlay")
                ?.remove();

            document
                .querySelector(".product-modal")
                ?.remove();

        }

    });

});