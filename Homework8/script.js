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
