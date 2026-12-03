# Moments of Joy — Event Flows and JavaScript Concepts

## 1. Overview

This document explains how users interact with the Moments of Joy application and how JavaScript handles each interaction.

The application uses HTML, CSS, vanilla JavaScript, and Local Storage. No external API or backend is required.

The main interaction flow is:

**User Action → Event Listener → Handler Function → Validation → Data Update → DOM Update → Local Storage**

The application has three main features:

- **F1 – Daily Joys Notes:** Users can write and save daily joy notes.
- **F2 – List of Your Joys:** Users can view, sort, favorite, select, and delete saved entries.
- **F3 – Saved Memories:** Users can generate and view a random memory.

---

## 2. JavaScript Concepts

The application uses all seven JavaScript concepts identified in the Milestone 2 Application Plan.

### 2.1 Variables and Data Types

Variables store the application's data and current interface state.

Examples:

- `joys`: stores all saved joy entries.
- `selectedJoys`: stores the IDs of selected entries.
- `currentPage`: stores the current pagination page.
- `currentSort`: stores the selected sorting order.
- `favoritesOnly`: stores whether the favorites filter is active.
- `currentMemory`: stores the memory currently displayed in the modal.
- `entriesPerPage`: stores the maximum number of cards displayed per page.

Data types include:

- String: entry title, note, date, and ID.
- Boolean: favorite status and favorites filter.
- Number: current page and entries per page.
- Array: saved entries and selected entry IDs.
- Object: each individual joy entry.

### 2.2 Arrays

Arrays store and organize multiple joy entries.

The `joys` array contains all saved entries.

The application uses array methods to:

- Add a new entry using `unshift()`.
- Filter favorite entries using `filter()`.
- Sort entries using `sort()`.
- Display entries for the current page using `slice()`.
- Find an entry using `find()`.
- Remove entries by creating a filtered array.

The `selectedJoys` array stores the IDs of entries selected for bulk deletion.

### 2.3 Objects

Each joy entry is stored as an object.

Example:

```javascript
{
    id: "unique-id",
    title: "A sunny afternoon",
    note: "A happy moment from my day.",
    date: "2026-11-26",
    favorite: false
}
```

Each object contains:

- `id`: a unique identifier.
- `title`: the entry title.
- `note`: the written memory.
- `date`: the date the entry was created.
- `favorite`: whether the entry is a favorite.

Objects allow the application to keep related information together and update individual entries.

### 2.4 Functions

Functions organize the application logic into reusable actions.

Important functions include:

- `initializeApp()` – Starts the application.
- `loadJoys()` – Loads saved entries from Local Storage.
- `saveJoys()` – Saves entries to Local Storage.
- `handleAddJoy()` – Validates and adds a new entry.
- `displayJoys()` – Displays the entry cards.
- `toggleFavorite()` – Changes an entry's favorite status.
- `deleteJoy()` – Deletes one entry.
- `deleteSelectedJoys()` – Deletes selected entries.
- `changePage()` – Changes the current page.
- `generateMemory()` – Selects and displays a random memory.
- `closeMemoryModal()` – Closes the memory modal.
- `clearSavedData()` – Clears all saved entries.

Reusable functions help keep the code organized and make it easier to maintain.

### 2.5 Conditionals

Conditionals control what happens when different conditions are met.

Examples:

- Check whether the note contains 90–120 words.
- Check whether the user has reached the daily limit of three entries.
- Check whether an entry is a favorite.
- Check whether the Favorites Only filter is active.
- Check whether the user confirms a deletion.
- Check whether saved data exists.
- Check whether the current page is the first or last page.
- Check whether the memory modal should be displayed.

These conditions help the application respond correctly to different user actions.

### 2.6 Loops

Loops allow the application to process multiple entries.

Examples:

- Use `forEach()` to create and display multiple joy cards.
- Use `forEach()` to check selected entries and update their selection states.
- Process multiple selected entries when the user chooses Select All.
- Create the visible cards for the current page.

Loops reduce repeated code and allow the application to work with different numbers of entries.

### 2.7 DOM Manipulation and Events

DOM manipulation allows JavaScript to update the HTML page without reloading it.

Examples:

- Use `querySelector()` to select HTML elements.
- Use `addEventListener()` to respond to user actions.
- Use `createElement()` to create entry cards and their controls.
- Use `textContent` to display entry information and messages.
- Use `replaceChildren()` to update the entry list.
- Update the visibility of the empty state and memory modal.
- Update the word counter, pagination, and selected-entry count.

Events include:

- `DOMContentLoaded` – Starts the application after the HTML is loaded.
- `submit` – Handles the Add Joy form.
- `input` – Updates the word counter while typing.
- `change` – Handles sorting, filtering, and selection.
- `click` – Handles buttons and entry actions.
- `keydown` – Handles keyboard actions such as Escape.

---

## 3. Application Startup Flow

When the application opens, it restores saved entries and displays the initial interface.

```mermaid
flowchart TD
    A[User opens the application] --> B[HTML loads]
    B --> C[DOMContentLoaded event]
    C --> D[initializeApp]
    D --> E[loadJoys]
    E --> F{Saved data exists?}
    F -->|Yes| G[Read and parse Local Storage data]
    F -->|No| H[Start with an empty joys array]
    G --> I[Set initial state]
    H --> I
    I --> J[Update word counter and daily limit]
    J --> K[Display joy entries]
    K --> L[Update pagination and selection]
    L --> M[Application is ready]
```

**JavaScript concepts used:**

- Variables and arrays store the application data.
- Objects represent individual entries.
- Functions load and display the data.
- Conditionals check whether saved data exists.
- DOM manipulation updates the interface.
- Events start the application after the HTML loads.

---

## 4. F1 — Daily Joys Notes

### 4.1 Word Counter

The word counter updates when the user types in the note field.

```mermaid
flowchart TD
    A[User types in the note field] --> B[input event]
    B --> C[Calculate word count]
    C --> D[Update word counter]
    D --> E{Word count valid?}
    E -->|Yes| F[Show valid word count]
    E -->|No| G[Show word count guidance]
```

The word counter provides immediate feedback before the user saves the entry.

### 4.2 Add a New Joy Entry

The user can save a note only when it meets the application requirements.

```mermaid
flowchart TD
    A[User clicks Save Joy] --> B[submit event]
    B --> C[handleAddJoy]
    C --> D[Read title and note]
    D --> E[Calculate word count]
    E --> F{Note has 90 to 120 words?}
    F -->|No| G[Show validation error]
    F -->|Yes| H{Already saved 3 entries today?}
    H -->|Yes| I[Show daily limit message]
    H -->|No| J[Create a new entry object]
    J --> K[Add entry to joys array]
    K --> L[Save data to Local Storage]
    L --> M{Save successful?}
    M -->|No| N[Restore previous data and show error]
    M -->|Yes| O[Reset the form]
    O --> P[Update word counter and daily limit]
    P --> Q[Display updated entry list]
    Q --> R[Show success message]
```

**Validation rules:**

- The note cannot be empty.
- The note must contain between 90 and 120 words.
- Users can save a maximum of three entries per day.
- The title is optional.
- The date is added automatically.

**Data changes:**

A new entry object is added to the `joys` array.

The application saves the updated array to Local Storage using the key:

`moments-of-joy-entries`

---

## 5. F2 — List of Your Joys

### 5.1 Display Joy Entries

The application displays saved entries as cards.

```mermaid
flowchart TD
    A[Application needs to display entries] --> B[displayJoys]
    B --> C[getFilteredJoys]
    C --> D[Copy saved entries]
    D --> E{Favorites Only active?}
    E -->|Yes| F[Filter favorite entries]
    E -->|No| G[Keep all entries]
    F --> H[Sort entries]
    G --> H
    H --> I[Calculate total pages]
    I --> J[Get entries for current page]
    J --> K[Create joy cards]
    K --> L[Update pagination]
    L --> M[Update selection information]
    M --> N[Display cards or empty state]
```

The application displays a maximum of seven cards per page.

### 5.2 Sort Entries

Users can change the order of their saved entries.

```mermaid
flowchart TD
    A[User changes sort option] --> B[change event]
    B --> C[Update currentSort]
    C --> D[Get filtered entries]
    D --> E[Sort entries by date]
    E --> F[Set current page to 1]
    F --> G[Display updated entries]
```

The available sorting options are:

- Newest First.
- Oldest First.

The Reset Sort button restores the default sorting order.

### 5.3 Favorite and Unfavorite an Entry

Users can mark an entry as a favorite or remove its favorite status.

```mermaid
flowchart TD
    A[User clicks favorite button] --> B[click event]
    B --> C[toggleFavorite]
    C --> D[Find selected entry]
    D --> E[Change favorite value]
    E --> F[Save updated data]
    F --> G[Update entry list]
    G --> H[Update modal if the same entry is open]
```

The `favorite` property changes between `true` and `false`.

The updated status is saved to Local Storage.

### 5.4 Favorites Only Filter

Users can choose to display only favorite entries.

```mermaid
flowchart TD
    A[User changes Favorites Only] --> B[change event]
    B --> C[Update favoritesOnly]
    C --> D[Get all saved entries]
    D --> E{Filter active?}
    E -->|Yes| F[Keep favorite entries only]
    E -->|No| G[Keep all entries]
    F --> H[Set current page to 1]
    G --> H
    H --> I[Display updated entries]
```

If no favorite entries exist, the application displays the appropriate empty state.

### 5.5 Delete One Entry

Users can delete an individual entry.

```mermaid
flowchart TD
    A[User clicks Delete] --> B[click event]
    B --> C[deleteJoy]
    C --> D[Ask for confirmation]
    D --> E{User confirms?}
    E -->|No| F[Keep the entry]
    E -->|Yes| G[Remove entry from joys array]
    G --> H[Remove entry from selectedJoys]
    H --> I[Save updated data]
    I --> J[Update daily limit]
    J --> K[Display updated entries]
```

The application asks for confirmation before deleting an entry.

If the user cancels, the entry remains unchanged.

### 5.6 Select Multiple Entries and Select All

Users can select individual entries or select all entries currently shown by the filter.

```mermaid
flowchart TD
    A[User selects a checkbox] --> B[change event]
    B --> C[Update selectedJoys]
    C --> D[Update selected count]
    D --> E[Update Select All checkbox]
    E --> F[Update Delete Selected button]
```

For Select All:

```mermaid
flowchart TD
    A[User clicks Select All] --> B[handleSelectAll]
    B --> C[Get currently filtered entries]
    C --> D{Select All checked?}
    D -->|Yes| E[Add all filtered entry IDs to selectedJoys]
    D -->|No| F[Clear selectedJoys]
    E --> G[Update all visible checkboxes]
    F --> G
    G --> H[Update selected count]
```

The selected-entry count is updated whenever the selection changes.

### 5.7 Delete Selected Entries

Users can delete multiple selected entries at once.

```mermaid
flowchart TD
    A[User clicks Delete Selected] --> B[click event]
    B --> C[deleteSelectedJoys]
    C --> D{Any entries selected?}
    D -->|No| E[Do nothing]
    D -->|Yes| F[Ask for confirmation]
    F --> G{User confirms?}
    G -->|No| H[Keep selected entries]
    G -->|Yes| I[Remove selected entries from joys]
    I --> J[Clear selectedJoys]
    J --> K[Save updated data]
    K --> L[Update daily limit]
    L --> M[Display updated entries]
```

The application removes the selected entries from the saved data and updates the interface.

### 5.8 Pagination

Pagination allows users to browse entries when there are more than seven cards.

```mermaid
flowchart TD
    A[User clicks Previous or Next] --> B[click event]
    B --> C[changePage]
    C --> D[Calculate new page]
    D --> E{Page is within valid range?}
    E -->|No| F[Keep current page]
    E -->|Yes| G[Update currentPage]
    G --> H[Display entries for new page]
    H --> I[Update page information]
    I --> J[Update Previous and Next buttons]
```

The page information shows the current page and total number of pages.

---

## 6. F3 — Saved Memories

### 6.1 Generate a Random Memory

Users can generate a random memory from all saved entries.

```mermaid
flowchart TD
    A[User clicks Generate Memory] --> B[click event]
    B --> C[generateMemory]
    C --> D{Any saved entries?}
    D -->|No| E[Show empty state or message]
    D -->|Yes| F[Generate random index]
    F --> G[Select entry from joys array]
    G --> H[Set currentMemory]
    H --> I[Display title and note]
    I --> J[Display year]
    J --> K[Show memory modal]
    K --> L[Move keyboard focus to modal]
```

The random memory is selected from the complete `joys` array.

Both favorite and non-favorite entries can be selected.

### 6.2 Favorite a Memory in the Modal

Users can change the favorite status of the memory while viewing it.

```mermaid
flowchart TD
    A[User clicks modal favorite button] --> B[click event]
    B --> C[toggleModalFavorite]
    C --> D[Update current memory favorite status]
    D --> E[Save updated data]
    E --> F[Update modal favorite button]
    F --> G[Update entry list]
```

The change is also reflected in the main entry list.

### 6.3 Close the Memory Modal

Users can close the modal in three ways:

- Click the close button.
- Click outside the modal.
- Press the Escape key.

```mermaid
flowchart TD
    A[User requests to close modal] --> B{Which action?}
    B -->|Close button| C[Close button click event]
    B -->|Outside click| D[Modal click event]
    B -->|Escape key| E[keydown event]
    C --> F[closeMemoryModal]
    D --> F
    E --> F
    F --> G[Hide modal]
    G --> H[Clear currentMemory]
    H --> I[Restore previous keyboard focus]
```

The modal closes without deleting the saved memory.

---

## 7. Clear All Data

Users can clear all saved entries using the Clear All Data button.

```mermaid
flowchart TD
    A[User clicks Clear All Data] --> B[click event]
    B --> C[clearSavedData]
    C --> D[Ask for confirmation]
    D --> E{User confirms?}
    E -->|No| F[Keep existing data]
    E -->|Yes| G[Set joys to an empty array]
    G --> H[Clear selectedJoys]
    H --> I[Reset sort, filter, and page]
    I --> J[Save empty array to Local Storage]
    J --> K[Update daily limit]
    K --> L[Display empty state]
    L --> M[Show completion message]
```

After clearing the data, the application returns to its empty state.

The empty array is saved to Local Storage under `moments-of-joy-entries`.

---

## 8. Data Storage and Error Handling

### 8.1 Local Storage

The application uses Local Storage to keep entries after the browser is refreshed or reopened.

The storage key is:

`moments-of-joy-entries`

The application uses:

- `localStorage.getItem()` to read saved data.
- `JSON.parse()` to convert saved JSON into JavaScript data.
- `JSON.stringify()` to convert the entries array into JSON.
- `localStorage.setItem()` to save updated data.

### 8.2 Loading Saved Data

```mermaid
flowchart TD
    A[Application starts] --> B[loadJoys]
    B --> C[Read Local Storage]
    C --> D{Data available and valid?}
    D -->|Yes| E[Parse and prepare entries]
    D -->|No| F[Use an empty array]
    E --> G[Display entries]
    F --> G
```

If there is no saved data, the application starts with an empty list.

### 8.3 Saving Data

```mermaid
flowchart TD
    A[Entry data changes] --> B[saveJoys]
    B --> C[Convert joys array to JSON]
    C --> D[Save to Local Storage]
    D --> E{Save successful?}
    E -->|Yes| F[Continue application]
    E -->|No| G[Return failure status]
    G --> H[Show error feedback or restore previous data]
```

The application handles storage errors so that users receive feedback if data cannot be saved.

---

## 9. Summary

The event flows show how the application responds to user actions and how each feature updates the data and interface.

The seven JavaScript concepts are used throughout the application:

1. Variables and data types store application state.
2. Arrays organize and process multiple entries.
3. Objects represent individual joy entries.
4. Functions organize reusable application logic.
5. Conditionals handle validation and different situations.
6. Loops process multiple entries and interface elements.
7. DOM manipulation and events connect user actions with interface updates.

All saved entries are managed locally using Local Storage. The application does not require an external API or backend.