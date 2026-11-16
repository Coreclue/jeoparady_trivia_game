console.log("javascript running")
// all of the dom elements we will need to reference in the code


// some constants we will use in the code
// the number of columns and rows in the table, and the possible states of a cell
const COLUMN_COUNT = 0;
const ROW_COUNT = 0;


// we need to first get all of the categories with the following url
// "https://rithm-jeopardy.herokuapp.com/api/categories?count=[**integer**]
// then we need to get all the game data for each category, with the following url
// "https://rithm-jeopardy.herokuapp.com/api/category?id=[**integer**]"
// we can do it with fetch or axios

// we need to build a data structure to feed into the table
let categoryIds= [];
let gameDataList = []; 

// Hint: render one table header per category title.
function renderCategoryHeaders(titles = Array(COLUMN_COUNT).fill("No Category")) {
}



// Hint: build the game grid with row/column cells and initial metadata.
function renderGameCells(rowCount = ROW_COUNT, colCount = COLUMN_COUNT) {
}



// Hint: fetch clue data for a single category id.
async function fetchQuestionsAnswers(categoryId) {
}
// Hint: fetch category ids and return them as an array.
async function fetchCategories() {
}


// if you want to use these functions, you can uncomment them and use them in your code. You can also write your own functions to handle the game logic and rendering.
// make sure to grab the variables from the dom elements at the top of the file.
// Hint: on start click, load data and render a fresh board.
// startButton.addEventListener("click", function() {
// });

// Hint: on reset click, clear state and rerender defaults.
// resetButton.addEventListener("click", function() {
// });

// Hint: on cell click, route the clicked cell to the reveal handler.
// gameTable.addEventListener("click", function(e) {
// });



// Hint: reveal question first, then answer, based on cell state.
function processCellClick(cell) {
}



// Hint: toggle spinner visibility and start-button disabled state.
function setLoading(isLoading) {
}



// Hint: choose unique random category ids up to column count.
function selectRandomCategoryIds(categoryIds, columnCount) {
}



// Hint: render the default board on page load.
window.addEventListener("load", function() {
});
