// Store all course thingies in a JavaScript list
const courses = [
  {
    name: "Basic Applied Statistics",
    description: "In this class we learn the basics of statistics and how to apply/use them"
  },
  {
    name: "Foundations of Writing",
    description: "Learn foundations of writing."
  },
  {
    name: "Programming for Everyone 1",
    description: "Learn basics of Python"
  },
  {
    name: "Web Development",
    description: "Students learn HTML, CSS, JavaScript, and how to host their own website through GitHub Pages!"
  },
  {
    name: "Macroeconomics",
    description: "Learn about Macroeconomics."
  },
  {
    name: "Journey to Academic Success",
    description: "Learn about resources and tips to do well academically."
  }
];

const courseList = document.querySelector(".course-list");
const searchInput = document.querySelector("#searchInput");
const searchBtn = document.querySelector("#searchBtn");

// add every course from the JS list into .course-list when the page loads
for (let i = 0; i < courses.length; i++) {
  const card = document.createElement("div");
  card.classList.add("course-card");

  const title = document.createElement("h2");
  title.classList.add("course-name");
  title.textContent = courses[i].name;

  const desc = document.createElement("p");
  desc.textContent = courses[i].description;

  card.appendChild(title);
  card.appendChild(desc);
  courseList.appendChild(card);
}

// Filters course cards when search is clicked
function searchCourses() {
  const searchedString = searchInput.value.trim();
  const cards = document.querySelectorAll(".course-card");

  for (let i = 0; i < cards.length; i++) {
    const elementText = cards[i].textContent;

    if (elementText.toLowerCase().includes(searchedString.toLowerCase())) {
      // Display element
      cards[i].classList.remove("hidden");
    } else {
      // Hide element
      cards[i].classList.add("hidden");
    }
  }
}

searchBtn.addEventListener("click", searchCourses);

