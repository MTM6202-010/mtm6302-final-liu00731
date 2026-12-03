
/* =========================================
   MOMENTS OF JOY
   Daily Gratitude Journal
========================================= */


/* =========================================
   1. DATA & VARIABLES
========================================= */

let joys = [];
let selectedJoys = [];

let currentPage = 1;
const entriesPerPage = 7;

let currentSort = "newest";
let favoritesOnly = false;

let currentMemory = null;
let lastFocusedElement = null;

const STORAGE_KEY = "moments-of-joy-entries";


/* =========================================
   2. SELECT DOM ELEMENTS
========================================= */

// Form elements
const joyForm = document.querySelector("#joy-form");
const titleInput = document.querySelector("#joy-title");
const noteInput = document.querySelector("#joy-note");

const wordCount = document.querySelector("#word-count");
const wordGuidance = document.querySelector("#word-guidance");

const formError = document.querySelector("#form-error");
const formSuccess = document.querySelector("#form-success");

const dailyLimit = document.querySelector("#daily-limit");
const saveButton = document.querySelector("#save-joy");

// Journal list
const entriesList = document.querySelector("#entries-list");
const emptyState = document.querySelector("#empty-state");

// Sorting and filtering
const sortSelect = document.querySelector("#sort-select");
const resetSortButton = document.querySelector("#reset-sort");
const favoritesCheckbox = document.querySelector("#favorites-only");

// Selection and deletion
const selectAllCheckbox = document.querySelector("#select-all");
const selectedCount = document.querySelector("#selected-count");
const deleteSelectedButton = document.querySelector("#delete-selected");

// Pagination
const previousPageButton = document.querySelector("#previous-page");
const nextPageButton = document.querySelector("#next-page");
const pageInfo = document.querySelector("#page-info");

// Random memory buttons
const generateMemoryButton = document.querySelector("#generate-memory");
const generateMemoryTopButton = document.querySelector("#generate-memory-top");

// Memory modal
const memoryModal = document.querySelector("#memory-modal");
const closeModalButton = document.querySelector("#close-modal");

const modalTitle = document.querySelector("#modal-title");
const modalNote = document.querySelector("#modal-note");
const modalYear = document.querySelector("#modal-year");

const modalFavoriteButton = document.querySelector("#modal-favorite");

// Optional Clear Data button.
// Add an element with id="clear-data" to HTML to use it.
const clearDataButton = document.querySelector("#clear-data");


/* =========================================
   3. HELPER FUNCTIONS
========================================= */

// Get the user's local date.
// This avoids UTC date problems.

function getLocalDate() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


// Create a unique ID for each entry.

function createEntryId() {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
        return crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}


// Count words in the journal note.

function countWords() {
    const text = noteInput.value.trim();

    if (text === "") {
        return 0;
    }

    return text.split(/\s+/).length;
}


// Display a readable date.

function formatDate(dateString) {
    const [year, month, day] = dateString.split("-");

    const date = new Date(
        Number(year),
        Number(month) - 1,
        Number(day)
    );

    return date.toLocaleDateString("en-CA", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}


// Show an error message.

function showError(message) {
    if (formError) {
        formError.textContent = message;
        formError.hidden = false;
    }

    if (formSuccess) {
        formSuccess.textContent = "";
        formSuccess.hidden = true;
    }
}


// Show a success message.

function showSuccess(message) {
    if (formSuccess) {
        formSuccess.textContent = message;
        formSuccess.hidden = false;
    }

    if (formError) {
        formError.textContent = "";
        formError.hidden = true;
    }
}


// Clear form messages.

function clearMessages() {
    if (formError) {
        formError.textContent = "";
        formError.hidden = true;
    }

    if (formSuccess) {
        formSuccess.textContent = "";
        formSuccess.hidden = true;
    }
}


/* =========================================
   4. LOCAL STORAGE
========================================= */

// Load saved entries.

function loadJoys() {
    try {
        const rawData = localStorage.getItem(STORAGE_KEY);

        if (!rawData) {
            joys = [];
            return;
        }

        const savedData = JSON.parse(rawData);

        if (Array.isArray(savedData)) {
            joys = savedData.filter(entry => {
                return (
                    entry &&
                    typeof entry.id === "string" &&
                    typeof entry.title === "string" &&
                    typeof entry.note === "string" &&
                    typeof entry.date === "string"
                );
            });

            // Restore favorite status if it exists.
            joys = joys.map(entry => ({
                ...entry,
                favorite: entry.favorite === true
            }));

        } else {
            joys = [];
        }

    } catch (error) {
        console.error("Unable to load saved entries:", error);

        joys = [];

        showError(
            "Saved data could not be loaded. Please check your browser storage."
        );
    }
}


// Save entries.

function saveJoys() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(joys)
        );

        return true;

    } catch (error) {
        console.error("Unable to save entries:", error);

        showError(
            "Your changes could not be saved. Browser storage may be unavailable or full."
        );

        return false;
    }
}


/* =========================================
   5. WORD COUNTER & VALIDATION
========================================= */

// Update the word counter while typing.

function updateWordCount() {
    const totalWords = countWords();

    if (wordCount) {
        wordCount.textContent = totalWords;
    }

    if (wordGuidance) {
        if (totalWords < 90) {
            wordGuidance.textContent =
                "Your note needs at least 90 words.";

        } else if (totalWords > 120) {
            wordGuidance.textContent =
                "Your note cannot exceed 120 words.";

        } else {
            wordGuidance.textContent =
                "Your note meets the word requirement.";
        }
    }
}


// Validate a new journal entry.

function validateJoy() {
    const note = noteInput.value.trim();
    const totalWords = countWords();

    if (note === "") {
        showError("Please write your journal note.");
        return false;
    }

    if (totalWords < 90) {
        showError("Your note must contain at least 90 words.");
        return false;
    }

    if (totalWords > 120) {
        showError("Your note cannot contain more than 120 words.");
        return false;
    }

    if (getTodayCount() >= 3) {
        showError("You have reached the daily limit of 3 entries.");
        return false;
    }

    return true;
}


/* =========================================
   6. DAILY ENTRY LIMIT
========================================= */

// Count entries created today.

function getTodayCount() {
    const today = getLocalDate();

    return joys.filter(entry => entry.date === today).length;
}


// Update the daily entry limit message.

function updateDailyLimit() {
    const count = getTodayCount();
    const remaining = Math.max(0, 3 - count);

    if (dailyLimit) {
        dailyLimit.textContent =
            `${remaining} ${remaining === 1 ? "entry" : "entries"} remaining today.`;
    }

    if (saveButton) {
        saveButton.disabled = remaining === 0;
    }
}


/* =========================================
   7. F1 — ADD A JOY
========================================= */

// Handle form submission.

function handleAddJoy(event) {
    event.preventDefault();

    clearMessages();

    const title = titleInput.value.trim();
    const note = noteInput.value.trim();

    if (!validateJoy()) {
        return;
    }

    const today = getLocalDate();

    const newEntry = {
        id: createEntryId(),
        title: title || formatDate(today),
        note: note,
        date: today,
        favorite: false
    };

    joys.unshift(newEntry);

    if (!saveJoys()) {
        joys.shift();
        return;
    }

    // Reset form and update the interface.
    joyForm.reset();

    currentPage = 1;
    selectedJoys = [];

    updateWordCount();
    updateDailyLimit();

    displayJoys();

    showSuccess("Your joy has been saved successfully.");
}


/* =========================================
   8. F2 — FILTER, SORT & DISPLAY
========================================= */

// Get entries after applying filters and sorting.

function getFilteredJoys() {
    let filteredEntries = [...joys];

    // Apply Favorites Only filter.
    if (favoritesOnly) {
        filteredEntries = filteredEntries.filter(
            entry => entry.favorite
        );
    }

    // Apply sorting.
    if (currentSort === "newest") {
        filteredEntries.sort((a, b) => {
            return b.date.localeCompare(a.date) ||
                b.id.localeCompare(a.id);
        });

    } else if (currentSort === "oldest") {
        filteredEntries.sort((a, b) => {
            return a.date.localeCompare(b.date) ||
                a.id.localeCompare(b.id);
        });
    }

    return filteredEntries;
}


// Create one journal card.

function createJoyCard(entry) {
    const card = document.createElement("article");
    card.className = "joy-card";
    card.dataset.id = entry.id;

    // Card top section.
    const cardTop = document.createElement("div");
    cardTop.className = "card-top";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "entry-checkbox";
    checkbox.checked = selectedJoys.includes(entry.id);
    checkbox.setAttribute(
        "aria-label",
        `Select ${entry.title}`
    );

    checkbox.dataset.id = entry.id;

    const date = document.createElement("span");
    date.className = "card-date";
    date.textContent = formatDate(entry.date);

    cardTop.append(checkbox, date);

    // Entry title.
    const heading = document.createElement("h3");
    heading.textContent = entry.title;

    // Entry note.
    const note = document.createElement("p");
    note.className = "card-note";
    note.textContent = entry.note;

    // Card action buttons.
    const actions = document.createElement("div");
    actions.className = "card-actions";

    const favoriteButton = document.createElement("button");
    favoriteButton.type = "button";
    favoriteButton.className = "favorite-button";

    if (entry.favorite) {
        favoriteButton.classList.add("filled");
    }

    favoriteButton.dataset.action = "favorite";
    favoriteButton.dataset.id = entry.id;

    favoriteButton.textContent = entry.favorite
        ? "♥ Favorited"
        : "♡ Favorite";

    favoriteButton.setAttribute(
        "aria-pressed",
        String(entry.favorite)
    );

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.dataset.action = "delete";
    deleteButton.dataset.id = entry.id;
    deleteButton.textContent = "Delete";

    actions.append(favoriteButton, deleteButton);

    card.append(cardTop, heading, note, actions);

    return card;
}


// Display the journal entries.

function displayJoys() {
    if (!entriesList) {
        return;
    }

    const filteredEntries = getFilteredJoys();

    const totalPages = Math.max(
        1,
        Math.ceil(filteredEntries.length / entriesPerPage)
    );

    // Keep current page within the available range.
    currentPage = Math.min(currentPage, totalPages);

    const startIndex = (currentPage - 1) * entriesPerPage;

    const pageEntries = filteredEntries.slice(
        startIndex,
        startIndex + entriesPerPage
    );

    // Clear previous cards.
    entriesList.replaceChildren();

    // Create cards.
    pageEntries.forEach(entry => {
        entriesList.appendChild(createJoyCard(entry));
    });

    // Display Empty State.
    if (emptyState) {
        emptyState.hidden = filteredEntries.length > 0;
    }

    // Update pagination and selection.
    updatePagination(totalPages);
    updateSelection();
}


/* =========================================
   9. SORTING & FAVORITES
========================================= */

// Handle sorting changes.

function handleSortChange() {
    currentSort = sortSelect.value;

    currentPage = 1;

    displayJoys();
}


// Reset sorting and filtering.

function resetSort() {
    currentSort = "newest";
    favoritesOnly = false;

    if (sortSelect) {
        sortSelect.value = "newest";
    }

    if (favoritesCheckbox) {
        favoritesCheckbox.checked = false;
    }

    currentPage = 1;

    displayJoys();
}


// Toggle favorite status.

function toggleFavorite(id) {
    const entry = joys.find(item => item.id === id);

    if (!entry) {
        return;
    }

    const oldFavorite = entry.favorite;

    entry.favorite = !entry.favorite;

    if (!saveJoys()) {
        entry.favorite = oldFavorite;
        return;
    }

    displayJoys();

    // Update modal button if this is the current memory.
    if (currentMemory && currentMemory.id === id) {
        currentMemory = entry;
        updateModalFavoriteButton();
    }
}


// Handle Favorites Only filter.

function handleFavoritesFilter() {
    favoritesOnly = favoritesCheckbox.checked;

    currentPage = 1;

    displayJoys();
}


/* =========================================
   10. F2 — SINGLE DELETE
========================================= */

// Delete one journal entry.

function deleteJoy(id) {
    const entry = joys.find(item => item.id === id);

    if (!entry) {
        return;
    }

    const confirmed = confirm(
        `Are you sure you want to delete "${entry.title}"?`
    );

    if (!confirmed) {
        return;
    }

    const originalJoys = [...joys];

    joys = joys.filter(item => item.id !== id);

    selectedJoys = selectedJoys.filter(
        selectedId => selectedId !== id
    );

    if (!saveJoys()) {
        joys = originalJoys;
        return;
    }

    displayJoys();
    updateDailyLimit();
}


/* =========================================
   11. F2 — BULK SELECTION & DELETE
========================================= */

// Handle selecting all filtered entries.

function handleSelectAll() {
    const filteredEntries = getFilteredJoys();

    if (selectAllCheckbox.checked) {
        selectedJoys = filteredEntries.map(entry => entry.id);

    } else {
        const filteredIds = filteredEntries.map(entry => entry.id);

        selectedJoys = selectedJoys.filter(
            id => !filteredIds.includes(id)
        );
    }

    displayJoys();
}


// Update the selection information.

function updateSelection() {
    const filteredEntries = getFilteredJoys();

    const filteredIds = filteredEntries.map(entry => entry.id);

    const selectedInFilter = selectedJoys.filter(
        id => filteredIds.includes(id)
    );

    if (selectedCount) {
        selectedCount.textContent =
            `${selectedInFilter.length} selected`;
    }

    if (deleteSelectedButton) {
        deleteSelectedButton.disabled =
            selectedInFilter.length === 0;
    }

    if (selectAllCheckbox) {
        selectAllCheckbox.checked =
            filteredIds.length > 0 &&
            filteredIds.every(id => selectedJoys.includes(id));

        selectAllCheckbox.indeterminate =
            selectedInFilter.length > 0 &&
            selectedInFilter.length < filteredIds.length;
    }

    // Update visible checkboxes.
    if (entriesList) {
        entriesList.querySelectorAll(".entry-checkbox").forEach(box => {
            box.checked = selectedJoys.includes(box.dataset.id);
        });
    }
}


// Handle individual checkbox changes.

function handleIndividualSelection(checkbox) {
    const id = checkbox.dataset.id;

    if (checkbox.checked) {
        if (!selectedJoys.includes(id)) {
            selectedJoys.push(id);
        }

    } else {
        selectedJoys = selectedJoys.filter(
            selectedId => selectedId !== id
        );
    }

    updateSelection();
}


// Delete selected entries.

function deleteSelectedJoys() {
    const filteredEntries = getFilteredJoys();

    const filteredIds = filteredEntries.map(entry => entry.id);

    const idsToDelete = selectedJoys.filter(
        id => filteredIds.includes(id)
    );

    if (idsToDelete.length === 0) {
        alert("Please select at least one entry.");
        return;
    }

    const confirmed = confirm(
        `Are you sure you want to delete ${idsToDelete.length} selected entries?`
    );

    if (!confirmed) {
        return;
    }

    const originalJoys = [...joys];

    joys = joys.filter(
        entry => !idsToDelete.includes(entry.id)
    );

    selectedJoys = selectedJoys.filter(
        id => !idsToDelete.includes(id)
    );

    if (!saveJoys()) {
        joys = originalJoys;
        return;
    }

    currentPage = 1;

    displayJoys();
    updateDailyLimit();
}


/* =========================================
   12. F2 — PAGINATION
========================================= */

// Update pagination controls.

function updatePagination(totalPages) {
    if (pageInfo) {
        pageInfo.textContent =
            `Page ${currentPage} of ${totalPages}`;
    }

    if (previousPageButton) {
        previousPageButton.disabled = currentPage <= 1;
    }

    if (nextPageButton) {
        nextPageButton.disabled = currentPage >= totalPages;
    }
}


// Change the current page.

function changePage(direction) {
    const filteredEntries = getFilteredJoys();

    const totalPages = Math.max(
        1,
        Math.ceil(filteredEntries.length / entriesPerPage)
    );

    const newPage = currentPage + direction;

    if (newPage < 1 || newPage > totalPages) {
        return;
    }

    currentPage = newPage;

    displayJoys();
}


/* =========================================
   13. F3 — RANDOM MEMORY
========================================= */

// Generate a random memory from all saved entries.

function generateMemory() {
    if (joys.length === 0) {
        alert("You don't have any saved memories yet.");
        return;
    }

    // Include favorite and non-favorite entries.
    const randomIndex = Math.floor(
        Math.random() * joys.length
    );

    currentMemory = joys[randomIndex];

    // Remember the element that opened the modal.
    lastFocusedElement = document.activeElement;

    // Display memory information.
    modalTitle.textContent = currentMemory.title;
    modalNote.textContent = currentMemory.note;

    const year = currentMemory.date.split("-")[0];

    modalYear.textContent = year;

    updateModalFavoriteButton();

    // Open the modal.
    memoryModal.hidden = false;

    if (closeModalButton) {
        closeModalButton.focus();
    }
}


// Update favorite button in the modal.

function updateModalFavoriteButton() {
    if (!currentMemory || !modalFavoriteButton) {
        return;
    }

    modalFavoriteButton.textContent =
        currentMemory.favorite
            ? "♥ Favorited"
            : "♡ Add to Favorites";

    modalFavoriteButton.classList.toggle(
        "filled",
        currentMemory.favorite
    );

    modalFavoriteButton.setAttribute(
        "aria-pressed",
        String(currentMemory.favorite)
    );
}


// Toggle favorite status in the modal.

function toggleModalFavorite() {
    if (!currentMemory) {
        return;
    }

    toggleFavorite(currentMemory.id);
}


// Close the modal.

function closeMemoryModal() {
    if (!memoryModal) {
        return;
    }

    memoryModal.hidden = true;

    currentMemory = null;

    // Return keyboard focus to the previous element.
    if (lastFocusedElement && document.contains(lastFocusedElement)) {
        lastFocusedElement.focus();
    }
}


/* =========================================
   14. CLEAR ALL SAVED DATA
========================================= */

// Clear all saved journal entries.

function clearSavedData() {
    if (joys.length === 0) {
        alert("There are no saved entries to clear.");
        return;
    }

    const confirmed = confirm(
        "Are you sure you want to delete all saved entries? This action cannot be undone."
    );

    if (!confirmed) {
        return;
    }

    const originalData = [...joys];

    joys = [];
    selectedJoys = [];

    if (!saveJoys()) {
        joys = originalData;
        return;
    }

    currentPage = 1;
    currentSort = "newest";
    favoritesOnly = false;

    if (sortSelect) {
        sortSelect.value = "newest";
    }

    if (favoritesCheckbox) {
        favoritesCheckbox.checked = false;
    }

    if (selectAllCheckbox) {
        selectAllCheckbox.checked = false;
        selectAllCheckbox.indeterminate = false;
    }

    displayJoys();
    updateDailyLimit();

    alert("All saved entries have been cleared.");
}


/* =========================================
   15. EVENT LISTENERS
========================================= */

// Add a new joy.
joyForm.addEventListener("submit", handleAddJoy);


// Update word count while typing.
noteInput.addEventListener("input", () => {
    updateWordCount();
    clearMessages();
});


// Sorting.
sortSelect.addEventListener("change", handleSortChange);


// Reset sorting.
resetSortButton.addEventListener("click", resetSort);


// Favorites Only filter.
favoritesCheckbox.addEventListener(
    "change",
    handleFavoritesFilter
);


// Select All.
selectAllCheckbox.addEventListener(
    "change",
    handleSelectAll
);


// Bulk delete.
deleteSelectedButton.addEventListener(
    "click",
    deleteSelectedJoys
);


// Individual selection.
entriesList.addEventListener("change", event => {
    if (event.target.classList.contains("entry-checkbox")) {
        handleIndividualSelection(event.target);
    }
});


// Favorite and delete buttons.
// Event delegation supports dynamically created cards.
entriesList.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const id = button.dataset.id;
    const action = button.dataset.action;

    if (action === "favorite") {
        toggleFavorite(id);
    }

    if (action === "delete") {
        deleteJoy(id);
    }
});


// Pagination.
previousPageButton.addEventListener("click", () => {
    changePage(-1);
});

nextPageButton.addEventListener("click", () => {
    changePage(1);
});


// Random memory buttons.
generateMemoryButton.addEventListener("click", generateMemory);

generateMemoryTopButton.addEventListener(
    "click",
    generateMemory
);


// Close modal.
closeModalButton.addEventListener(
    "click",
    closeMemoryModal
);


// Favorite button inside the modal.
modalFavoriteButton.addEventListener(
    "click",
    toggleModalFavorite
);


// Close modal when clicking outside the content.
memoryModal.addEventListener("click", event => {
    if (event.target === memoryModal) {
        closeMemoryModal();
    }
});


// Close modal with Escape.
document.addEventListener("keydown", event => {
    if (
        event.key === "Escape" &&
        memoryModal &&
        !memoryModal.hidden
    ) {
        closeMemoryModal();
    }
});


// Optional Clear Data button.
if (clearDataButton) {
    clearDataButton.addEventListener(
        "click",
        clearSavedData
    );
}


/* =========================================
   16. APP INITIALIZATION
========================================= */

function initializeApp() {
    // Restore saved entries.
    loadJoys();

    // Restore default settings.
    currentPage = 1;
    currentSort = "newest";
    favoritesOnly = false;

    selectedJoys = [];

    // Set default control values.
    if (sortSelect) {
        sortSelect.value = "newest";
    }

    if (favoritesCheckbox) {
        favoritesCheckbox.checked = false;
    }

    if (selectAllCheckbox) {
        selectAllCheckbox.checked = false;
    }

    // Update initial interface.
    updateWordCount();
    updateDailyLimit();

    displayJoys();

    // Start with the modal closed.
    if (memoryModal) {
        memoryModal.hidden = true;
    }
}


// Start application after HTML loads.
document.addEventListener(
    "DOMContentLoaded",
    initializeApp
);
