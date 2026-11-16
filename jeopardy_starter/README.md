# Jeopardy Starter: Implementation Guide

This project contains a stripped game skeleton. Use the function hints in `index.js` to rebuild behavior.

## Goal

Implement a playable Jeopardy-style board that:

- Loads random categories from the API
- Renders category headers and clue values
- Reveals question on first click and answer on second click
- Supports reset and loading state

## API Endpoints

Use these endpoints:

- Categories list: `https://rithm-jeopardy.herokuapp.com/api/categories?count=100`
- Category detail: `https://rithm-jeopardy.herokuapp.com/api/category?id=<CATEGORY_ID>`

## Data Model Expectations

Keep or rebuild these structures:

- `categoryIds`: array of category ids fetched from API
- `gameDataList`: array of category objects for the board columns

Recommended `gameDataList` item shape:

```js
{
  title: "category title",
  data: [
    { question: "...", answer: "...", coords: { x: 0, y: 0 } },
    // ...
  ]
}
```

## Function-by-Function Instructions

### 1) `renderCategoryHeaders(titles)`

- Clear the header row first
- Create exactly `COLUMN_COUNT` `<th>` cells
- Fill each header from `titles[col]`
- Fallback to a default label when missing (for example: `Category 1`)

### 2) `renderGameCells(rowCount, colCount)`

- Clear table body first
- Create `rowCount` `<tr>` rows
- In each row create `colCount` `<td>` cells
- For each cell:
  - Add class `gameCell`
  - Set `data-state` to `CELL_STATE.UNCLICKED`
  - Set `data-coords` as `"<col>-<row>"`
  - Set initial text to dollar value, e.g. `(row + 1) * 100`

### 3) `fetchQuestionsAnswers(categoryId)`

- Request category detail endpoint with `categoryId`
- Return parsed data object
- Catch and log errors, and return a safe fallback (`null` or `undefined`)

### 4) `fetchCategories()`

- Request categories endpoint
- Extract `id` values into an array
- Return that id array
- Catch and log errors, and return a safe fallback (empty array preferred)

### 5) Start button click handler

- Call `setLoading(true)` immediately
- In `try/finally`, always call `setLoading(false)` in `finally`
- Reset `gameDataList`
- Fetch category ids with `fetchCategories()`
- Select `COLUMN_COUNT` random unique ids using `selectRandomCategoryIds(...)`
- For each selected id:
  - Fetch category data
  - Map clues into `{ question, answer, coords }`
  - Push a normalized category object into `gameDataList`
- Render headers with fetched category titles
- Ensure the board cells exist (render or rerender if needed)

### 6) Reset button click handler

- Clear `categoryIds`
- Clear `gameDataList`
- Render default headers
- Render default cells

### 7) Table click handler

- Ignore clicks not on `.gameCell`
- Optionally guard against empty `gameDataList`
- Pass clicked cell to `processCellClick(cell)`

### 8) `processCellClick(cell)`

- Read `x/y` from `cell.dataset.coords`
- Locate clue data from `gameDataList[x].data[y]`
- If state is `UNCLICKED`:
  - Show question text
  - Set state to `CLICKED`
- If state is `CLICKED`:
  - Show answer text
  - Set state to `REVEALED`
- If state is `REVEALED`:
  - Do nothing
- Include guard checks for missing data

### 9) `setLoading(isLoading)`

- Toggle spinner class (for example `is-loading`)
- Update `aria-hidden` on spinner
- Disable/enable start button based on `isLoading`

### 10) `selectRandomCategoryIds(categoryIds, columnCount)`

- Return up to `columnCount` unique ids
- Avoid duplicates
- Handle short source arrays safely

### 11) Window load handler

- Render default headers
- Render default grid cells

## Suggested Build Order

1. `renderCategoryHeaders`
2. `renderGameCells`
3. `setLoading`
4. `fetchCategories`
5. `fetchQuestionsAnswers`
6. `selectRandomCategoryIds`
7. Start handler
8. `processCellClick`
9. Table click handler
10. Reset handler
11. Window load handler

## Manual Test Checklist

- Page load shows empty/default board
- Clicking Start shows spinner and disables Start
- Headers update to fetched category titles
- Cells display dollar values initially
- First click on a cell shows question
- Second click on same cell shows answer
- Third click does not change content
- Reset restores defaults
- Network/API error does not crash page
