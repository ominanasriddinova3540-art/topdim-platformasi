// ==================================
// TOPDIM - JAVASCRIPT
// ==================================

// 1. HTML ELEMENTLAR

const openForm = document.getElementById("openForm");
const heroAdd = document.getElementById("heroAdd");
const closeForm = document.getElementById("closeForm");

const itemModal = document.getElementById("itemModal");
const itemForm = document.getElementById("itemForm");

const itemsGrid = document.getElementById("itemsGrid");
const emptyMessage = document.getElementById("emptyMessage");

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

const categoryFilter = document.getElementById("categoryFilter");

const totalCount = document.getElementById("totalCount");
const lostCount = document.getElementById("lostCount");
const foundCount = document.getElementById("foundCount");

const filterButtons = document.querySelectorAll(".filter-btn");


// 2. LOCAL STORAGE

const STORAGE_KEY = "topdim_items";

let items = [];

try {
    const savedItems = localStorage.getItem(STORAGE_KEY);
    items = savedItems ? JSON.parse(savedItems) : [];

    if (!Array.isArray(items)) {
        items = [];
    }
} catch (error) {
    items = [];
}

let currentFilter = "all";


// 3. MA'LUMOTLARNI SAQLASH

function saveItems() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(items)
        );
    } catch (error) {
        alert("Ma'lumotni saqlashda xatolik yuz berdi!");
    }
}


// 4. MODALNI OCHISH

function showModal() {
    itemModal.classList.add("show");
}

openForm.addEventListener("click", showModal);
heroAdd.addEventListener("click", showModal);


// 5. MODALNI YOPISH

function hideModal() {
    itemModal.classList.remove("show");
}

closeForm.addEventListener("click", hideModal);

itemModal.addEventListener("click", function(event) {
    if (event.target === itemModal) {
        hideModal();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        hideModal();
    }
});


// 6. STATISTIKANI HISOBLASH

function updateStatistics() {

    const lostItems = items.filter(function(item) {
        return item.type === "lost";
    });

    const foundItems = items.filter(function(item) {
        return item.type === "found";
    });

    totalCount.textContent = items.length;
    lostCount.textContent = lostItems.length;
    foundCount.textContent = foundItems.length;
}


// 7. ELEMENT YARATISH

function createTextElement(tag, className, value) {

    const element = document.createElement(tag);

    element.className = className;
    element.textContent = value;

    return element;
}


// 8. E'LON KARTASINI YARATISH

function createItemCard(item) {

    const card = document.createElement("article");
    card.className = "item-card";

    // RASM

    if (item.image) {

        const image = document.createElement("img");

        image.className = "item-image";
        image.src = item.image;
        image.alt = item.name;
        image.loading = "lazy";

        image.addEventListener("error", function() {
            const placeholder = createTextElement(
                "div",
                "item-placeholder",
                "TOPDIM"
            );

            image.replaceWith(placeholder);
        });

        card.appendChild(image);

    } else {

        const placeholder = createTextElement(
            "div",
            "item-placeholder",
            "TOPDIM"
        );

        card.appendChild(placeholder);
    }


    // KARTOCHKA MA'LUMOTLARI

    const info = document.createElement("div");
    info.className = "item-info";

    const badge = createTextElement(
        "span",
        "item-badge " +
        (item.type === "lost" ? "badge-lost" : "badge-found"),
        item.type === "lost" ? "YO'QOLGAN" : "TOPILGAN"
    );

    const title = createTextElement(
        "h3",
        "",
        item.name
    );

    const category = createTextElement(
        "p",
        "",
        "Kategoriya: " + item.category
    );
    const location = createTextElement(
        "p",
        "",
        "Joylashuv: " + item.location
    );

    const date = createTextElement(
        "p",
        "",
        "Sana: " + item.date
    );

    const description = createTextElement(
        "p",
        "item-description",
        item.description
    );

    info.appendChild(badge);
    info.appendChild(title);
    info.appendChild(category);
    info.appendChild(location);
    info.appendChild(date);
    info.appendChild(description);

    card.appendChild(info);

    return card;
}


// 9. E'LONLARNI EKRANGA CHIQARISH

function displayItems() {

    itemsGrid.replaceChildren();

    const searchText = searchInput.value
        .trim()
        .toLowerCase();

    const selectedCategory = categoryFilter.value;

    const filteredItems = items.filter(function(item) {

        const matchesType =
            currentFilter === "all" ||
            item.type === currentFilter;

        const matchesCategory =
            selectedCategory === "all" ||
            item.category === selectedCategory;

        const searchableText = [
            item.name,
            item.category,
            item.location,
            item.description
        ].join(" ").toLowerCase();

        const matchesSearch =
            searchableText.includes(searchText);

        return (
            matchesType &&
            matchesCategory &&
            matchesSearch
        );
    });


    filteredItems.forEach(function(item) {

        const card = createItemCard(item);

        itemsGrid.appendChild(card);

    });


    // BO'SH NATIJA

    if (filteredItems.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    updateStatistics();
}


// 10. FILTER TUGMALARI

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        displayItems();

    });

});


// 11. QIDIRISH

searchButton.addEventListener("click", displayItems);

searchInput.addEventListener("input", displayItems);

searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        displayItems();
    }

});


// 12. KATEGORIYA BO'YICHA SARALASH

categoryFilter.addEventListener("change", displayItems);


// 13. YANGI E'LON QO'SHISH

itemForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("itemName").value.trim();

    const type = document.getElementById("itemType").value;

    const category = document.getElementById("itemCategory").value;

    const location = document.getElementById("itemLocation").value.trim();

    const date = document.getElementById("itemDate").value;

    const description = document.getElementById("itemDescription").value.trim();

    const image = document.getElementById("itemImage").value.trim();


    // MA'LUMOTLARNI TEKSHIRISH

    if (
        !name ||
        !type ||
        !category ||
        !location ||
        !date ||
        !description
    ) {

        alert("Iltimos, barcha majburiy maydonlarni to'ldiring!");

        return;
    }


    // RASM HAVOLASINI TEKSHIRISH

    if (image) {

        try {

            const imageURL = new URL(image);

            if (
                imageURL.protocol !== "https:" &&
                imageURL.protocol !== "http:"
            ) {
                alert("Rasm havolasi noto'g'ri!");
                return;
            }

        } catch (error) {

            alert("Rasm havolasini to'g'ri kiriting!");
            return;

        }
    }


    // YANGI E'LON

    const newItem = {

        id: Date.now(),

        name: name,

        type: type,

        category: category,

        location: location,

        date: date,

        description: description,

        image: image

    };


    // E'LONNI SAQLASH
    items.unshift(newItem);

    saveItems();

    // FILTRLARNI BOSHLANG'ICH HOLATGA QAYTARISH

    currentFilter = "all";

    searchInput.value = "";

    categoryFilter.value = "all";

    filterButtons.forEach(function(button) {

        button.classList.remove("active");

        if (button.dataset.filter === "all") {
            button.classList.add("active");
        }

    });


    // YANGILASH

    displayItems();

    itemForm.reset();

    hideModal();

    alert("E'loningiz muvaffaqiyatli joylashtirildi!");

});


// 14. SAYT ISHGA TUSHISHI

displayItems();

console.log("TOPDIM platformasi muvaffaqiyatli ishga tushdi!");