// Complete variable definitions and random functions
const customName = document.getElementById("custom-name");
const generateBtn = document.querySelector(".generate");
const story = document.querySelector(".story");

function randomValueFromArray(array) {
  const random = Math.floor(Math.random() * array.length);
  return array[random];
}

// Raw text strings array assignments
const characters = ["Willy the Goblin", "Big Daddy", "Father Christmas"];
const places = ["the soup kitchen", "Disneyland", "the White House"];
const events = ["spontaneously combusted", "melted into a puddle on the sidewalk", "turned into a slug and slithered away"];

// Generates a clean random baseline story string using template literals
function returnRandomStoryString() {
  const randomCharacter = randomValueFromArray(characters);
  const randomPlace = randomValueFromArray(places);
  const randomEvent = randomValueFromArray(events);

  const storyText = `It was 94 Fahrenheit outside, so ${randomCharacter} went for a walk. When they got to ${randomPlace}, they stared in horror for a few moments, then ${randomEvent}. Bob saw the whole thing, but was not surprised — ${randomCharacter} weighs 300 pounds, and it was a hot day.`;

  return storyText;
}

// Event listener and generate function logic
generateBtn.addEventListener("click", generateStory);

function generateStory() {
  // Pull a fresh template baseline text sequence
  let newStory = returnRandomStoryString();

  // If a custom name input exists, swap out the default name "Bob"
  if (customName.value !== "") {
    const name = customName.value;
    newStory = newStory.replace("Bob", name);
  }

  // Handle unit conversion if UK locale is targeted
  if (document.getElementById("uk").checked) {
    // Pounds to stones calculation: lbs / 14
    const weight = Math.round(300 / 14) + " stone";
    // Fahrenheit to Celsius calculation: (F - 32) * 5/9
    const temperature = Math.round((94 - 32) * 5 / 9) + " centigrade";

    // Swap original measurement strings out for the new local values
    newStory = newStory.replace("300 pounds", weight);
    newStory = newStory.replace("94 Fahrenheit", temperature);
  }

  // Bind the final string directly to the view layout frame
  story.textContent = newStory;
  story.style.visibility = "visible";
}