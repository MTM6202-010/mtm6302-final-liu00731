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
- `lastFocusedElement`: stores the element that opened the modal.
- `entriesPerPage`: stores the maximum number of cards displayed per page.
- `STORAGE_KEY`: stores the Local Storage key.

Data types include:

- String: entry title, note, date, and ID.
- Boolean: favorite status and favorites filter.
- Number: current page and entries per page.
- Array: saved entries and selected entry IDs.
- Object: each individual joy entry.
- Null: the initial value of `currentMemory`.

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
- Loop through entries using `forEach()`.
- Convert selected entries into IDs using `map()`.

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
- `getTodayCount()` – Counts entries created today.
- `validateJoy()` – Checks the journal note requirements.
- `displayJoys()` – Displays the entry cards.
- `getFilteredJoys()` – Filters and sorts saved entries.
- `toggleFavorite()` – Changes an entry's favorite status.
- `deleteJoy()` – Deletes one entry.
- `handleSelectAll()` – Selects or deselects filtered entries.
- `deleteSelectedJoys()` – Deletes selected entries.
- `changePage()` – Changes the current page.
- `generateMemory()` – Selects and displays a random memory.
- `toggleModalFavorite()` – Changes the favorite status of the current memory.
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
- Check whether saving data is successful.
- Check whether the current page is the first or last page.
- Check whether any entries are selected.
- Check whether the memory modal is displayed.

These conditions help the application respond correctly to different user actions.

### 2.6 Loops

Loops allow the application to process multiple entries.

Examples:

- Use `forEach()` to create and display multiple joy cards.
- Use `forEach()` to update visible entry checkboxes.
- Use `map()` to collect entry IDs for Select All.
- Use array methods to process selected entries.
- Create the visible cards for the current page.

These methods reduce repeated code and allow the application to work with different numbers of entries.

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
- Update button states and checkbox states.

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
    E --> F[Read Local Storage]
    F --> G{Saved data exists and is valid?}
    G -->|Yes| H[Parse and validate saved entries]
    G -->|No| I[Start with an empty joys array]
    H --> J[Set initial state]
    I --> J
    J --> K[Update word counter and daily limit]
    K --> L[Display joy entries]
    L --> M[Update pagination and selection]
    M --> N[Application is ready]
```

**JavaScript concepts used:**

- Variables and arrays store the application data.
- Objects represent individual entries.
- Functions load and display the data.
- Conditionals check whether saved data exists and is valid.
- DOM manipulation updates the interface.
- Events start the application after the HTML loads.

---

## 4. F1 — Daily Joys Notes

### 4.1 Word Counter

The word counter updates when the user types in the note field.

```mermaid
flowchart TD
    A[User types in the note field] --> B[input event]
    B --> C[updateWordCount]
    C --> D[Calculate word count]
    D --> E[Update word counter]
    E --> F{Word count status?}
    F -->|Below 90| G[Show minimum word guidance]
    F -->|90 to 120| H[Show valid word guidance]
    F -->|Above 120| I[Show maximum word guidance]
```

The word counter provides immediate feedback before the user saves the entry.

### 4.2 Add a New Joy Entry

The user can save a note only when it meets the application requirements.

```mermaid
flowchart TD
    A[User clicks Save Joy] --> B[submit event]
    B --> C[handleAddJoy]
    C --> D[Clear previous messages]
    D --> E[Read title and note]
    E --> F[validateJoy]
    F --> G{Note is empty?}
    G -->|Yes| H[Show empty note error]
    G -->|No| I{Note has 90 to 120 words?}
    I -->|No| J[Show word count error]
    I -->|Yes| K{Already saved 3 entries today?}
    K -->|Yes| L[Show daily limit error]
    K -->|No| M[Create a new entry object]
    M --> N[Add entry to joys array]
    N --> O[Save data to Local Storage]
    O --> P{Save successful?}
    P -->|No| Q[Remove new entry from joys and show error]
    P -->|Yes| R[Reset the form]
    R --> S[Reset current page and selection]
    S --> T[Update word counter and daily limit]
    T --> U[Display updated entry list]
    U --> V[Show success message]
```

**Validation rules:**

- The note cannot be empty.
- The note must contain between 90 and 120 words.
- Users can save a maximum of three entries per day.
- The title is optional.
- If no title is provided, the current date is used as the title.
- The date is added automatically.

**Data changes:**

A new entry object is added to the `joys` array using `unshift()`.

The application saves the updated array to Local Storage using the key:

`moments-of-joy-entries`

If saving fails, the new entry is removed from the array and an error message is displayed.

### 4.3 Daily Entry Limit

The application checks how many entries have been created on the current local date.

```mermaid
flowchart TD
    A[User submits a new entry] --> B[getTodayCount]
    B --> C[Get today's local date]
    C --> D[Filter entries with today's date]
    D --> E[Count today's entries]
    E --> F{Three or more entries?}
    F -->|Yes| G[Prevent saving and show daily limit message]
    F -->|No| H[Allow the user to save an entry]
    H --> I[Update remaining entry count]
```

The daily limit is based on the number of entries currently saved for today.

If a user deletes an entry created today, the remaining daily allowance increases.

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
    M --> N{Any filtered entries?}
    N -->|Yes| O[Display entry cards]
    N -->|No| P[Display empty state]
```

The application displays a maximum of seven cards per page.

### 5.2 Sort Entries

Users can change the order of their saved entries.

```mermaid
flowchart TD
    A[User changes sort option] --> B[change event]
    B --> C[handleSortChange]
    C --> D[Update currentSort]
    D --> E[Set current page to 1]
    E --> F[Get filtered entries]
    F --> G[Sort entries by date]
    G --> H[Display updated entries]
```

The available sorting options are:

- Newest First.
- Oldest First.

The Reset Sort button restores the default sorting order and turns off the Favorites Only filter.

### 5.3 Favorite and Unfavorite an Entry

Users can mark an entry as a favorite or remove its favorite status.

```mermaid
flowchart TD
    A[User clicks favorite button] --> B[click event]
    B --> C[toggleFavorite]
    C --> D[Find selected entry]
    D --> E{Entry exists?}
    E -->|No| F[Stop action]
    E -->|Yes| G[Store previous favorite status]
    G --> H[Change favorite value]
    H --> I[Save updated data]
    I --> J{Save successful?}
    J -->|No| K[Restore previous favorite status]
    J -->|Yes| L[Update entry list]
    L --> M{Same entry is open in modal?}
    M -->|Yes| N[Update modal favorite button]
    M -->|No| O[Finish]
    N --> O
```

The `favorite` property changes between `true` and `false`.

The updated status is saved to Local Storage.

If saving fails, the previous favorite status is restored.

### 5.4 Favorites Only Filter

Users can choose to display only favorite entries.

```mermaid
flowchart TD
    A[User changes Favorites Only] --> B[change event]
    B --> C[handleFavoritesFilter]
    C --> D[Update favoritesOnly]
    D --> E[Get all saved entries]
    E --> F{Filter active?}
    F -->|Yes| G[Keep favorite entries only]
    F -->|No| H[Keep all entries]
    G --> I[Set current page to 1]
    H --> I
    I --> J[Display updated entries]
```

If no entries match the filter, the application displays the empty state.

### 5.5 Delete One Entry

Users can delete an individual entry.

```mermaid
flowchart TD
    A[User clicks Delete] --> B[click event]
    B --> C[deleteJoy]
    C --> D[Find selected entry]
    D --> E{Entry exists?}
    E -->|No| F[Stop action]
    E -->|Yes| G[Ask for confirmation]
    G --> H{User confirms?}
    H -->|No| I[Keep the entry]
    H -->|Yes| J[Store previous entries]
    J --> K[Remove entry from joys array]
    K --> L[Remove entry from selectedJoys]
    L --> M[Save updated data]
    M --> N{Save successful?}
    N -->|No| O[Restore previous entries]
    N -->|Yes| P[Display updated entries]
    P --> Q[Update daily limit]
```

The application asks for confirmation before deleting an entry.

If the user cancels, the entry remains unchanged.

If saving fails, the previous entries are restored.

Deleting an entry created today also updates the remaining daily allowance.

### 5.6 Select Multiple Entries and Select All

Users can select individual entries or select all entries currently included in the filter.

**Individual selection:**

```mermaid
flowchart TD
    A[User changes an entry checkbox] --> B[change event]
    B --> C[handleIndividualSelection]
    C --> D{Checkbox checked?}
    D -->|Yes| E[Add entry ID to selectedJoys]
    D -->|No| F[Remove entry ID from selectedJoys]
    E --> G[Update selection information]
    F --> G
    G --> H[Update selected count and Select All checkbox]
```

**Select All:**

```mermaid
flowchart TD
    A[User clicks Select All] --> B[handleSelectAll]
    B --> C[Get currently filtered entries]
    C --> D[Collect filtered entry IDs]
    D --> E{Select All checked?}
    E -->|Yes| F[Add all filtered entry IDs to selectedJoys]
    E -->|No| G[Remove filtered IDs from selectedJoys]
    F --> H[Update visible checkboxes]
    G --> H
    H --> I[Update selected count]
```

Select All applies to all entries that match the current filter, including entries on other pages.

The selected-entry count is updated whenever the selection changes.

### 5.7 Delete Selected Entries

Users can delete multiple selected entries at once.

```mermaid
flowchart TD
    A[User clicks Delete Selected] --> B[click event]
    B --> C[deleteSelectedJoys]
    C --> D[Get filtered entry IDs]
    D --> E[Find selected entries within the filter]
    E --> F{Any entries selected?}
    F -->|No| G[Show selection alert]
    F -->|Yes| H[Ask for confirmation]
    H --> I{User confirms?}
    I -->|No| J[Keep selected entries]
    I -->|Yes| K[Store previous entries]
    K --> L[Remove selected entries from joys]
    L --> M[Remove deleted IDs from selectedJoys]
    M --> N[Save updated data]
    N --> O{Save successful?}
    O -->|No| P[Restore previous entries]
    O -->|Yes| Q[Set current page to 1]
    Q --> R[Display updated entries]
    R --> S[Update daily limit]
```

The application removes the selected entries that match the current filter.

If the user cancels, no entries are deleted.

If saving fails, the previous entries are restored.

### 5.8 Pagination

Pagination allows users to browse entries when there are more than seven cards.

```mermaid
flowchart TD
    A[User clicks Previous or Next] --> B[click event]
    B --> C[changePage]
    C --> D[Calculate total pages]
    D --> E[Calculate new page]
    E --> F{Page is within valid range?}
    F -->|No| G[Keep current page]
    F -->|Yes| H[Update currentPage]
    H --> I[Display entries for new page]
    I --> J[Update page information]
    J --> K[Update Previous and Next buttons]
```

The page information shows the current page and total number of pages.

The Previous button is disabled on the first page.

The Next button is disabled on the last page.

---

## 6. F3 — Saved Memories

### 6.1 Generate a Random Memory

Users can generate a random memory from all saved entries.

```mermaid
flowchart TD
    A[User clicks Generate Memory] --> B[click event]
    B --> C[generateMemory]
    C --> D{Any saved entries?}
    D -->|No| E[Show empty memory alert]
    D -->|Yes| F[Generate random index]
    F --> G[Select entry from joys array]
    G --> H[Set currentMemory]
    H --> I[Store previous focused element]
    I --> J[Display title and note]
    J --> K[Display year]
    K --> L[Show memory modal]
    L --> M[Move keyboard focus to close button]
```

The random memory is selected from the complete `joys` array.

Both favorite and non-favorite entries can be selected.

The application stores the previously focused element so that keyboard focus can return to it when the modal closes.

### 6.2 Favorite a Memory in the Modal

Users can change the favorite status of the memory while viewing it.

```mermaid
flowchart TD
    A[User clicks modal favorite button] --> B[click event]
    B --> C[toggleModalFavorite]
    C --> D[Check currentMemory]
    D --> E{Memory exists?}
    E -->|No| F[Stop action]
    E -->|Yes| G[Call toggleFavorite]
    G --> H[Update favorite status]
    H --> I[Save updated data]
    I --> J[Update modal favorite button]
    J --> K[Update entry list]
```

The change is also reflected in the main entry list.

If saving fails, the previous favorite status is restored.

### 6.3 Close the Memory Modal

Users can close the modal in three ways:

- Click the close button.
- Click outside the modal content.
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
    H --> I{Previous focused element exists?}
    I -->|Yes| J[Restore previous keyboard focus]
    I -->|No| K[Finish]
    J --> K
```

The modal moves keyboard focus to the close button when opened and restores focus to the previous element when closed.

The Escape key can also close the modal.

A full keyboard focus trap is not currently implemented.

The modal closes without deleting the saved memory.

---

## 7. Clear All Data

Users can clear all saved entries using the Clear All Data button.

```mermaid
flowchart TD
    A[User clicks Clear All Data] --> B[click event]
    B --> C[clearSavedData]
    C --> D{Any saved entries?}
    D -->|No| E[Show no entries alert]
    D -->|Yes| F[Ask for confirmation]
    F --> G{User confirms?}
    G -->|No| H[Keep existing data]
    G -->|Yes| I[Store previous entries]
    I --> J[Set joys to an empty array]
    J --> K[Clear selectedJoys]
    K --> L[Save empty array to Local Storage]
    L --> M{Save successful?}
    M -->|No| N[Restore previous entries]
    M -->|Yes| O[Reset page, sorting, and filter]
    O --> P[Reset control values]
    P --> Q[Display empty state]
    Q --> R[Update daily limit]
    R --> S[Show completion message]
```

After clearing the data, the application returns to its empty state.

The empty array is saved to Local Storage under `moments-of-joy-entries`.

If saving fails, the previous entries are restored.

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
    C --> D{Data exists?}
    D -->|No| E[Use an empty array]
    D -->|Yes| F[Parse JSON data]
    F --> G{Data is an array?}
    G -->|No| E
    G -->|Yes| H[Validate individual entries]
    H --> I[Restore favorite status]
    I --> J[Display saved entries]
    E --> J
```

If there is no saved data, the application starts with an empty list.

If the saved data cannot be parsed, the application displays an error message and starts with an empty array.

### 8.3 Saving Data

```mermaid
flowchart TD
    A[Entry data changes] --> B[saveJoys]
    B --> C[Convert joys array to JSON]
    C --> D[Save to Local Storage]
    D --> E{Save successful?}
    E -->|Yes| F[Return true]
    E -->|No| G[Show error message]
    G --> H[Return false]
    F --> I[Continue application]
    H --> J[Calling function restores previous data when implemented]
```

The `saveJoys()` function returns `true` when saving is successful and `false` when an error occurs.

The calling functions use this result to restore previous data when necessary.

For example:

- `handleAddJoy()` removes the new entry if saving fails.
- `toggleFavorite()` restores the previous favorite status.
- `deleteJoy()` restores the previous entries.
- `deleteSelectedJoys()` restores the previous entries.
- `clearSavedData()` restores the previous entries.

This prevents unsuccessful storage operations from being treated as completed changes.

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