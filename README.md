# 📝 Smart To-Do List Web App

<p align="center">
  <strong>A modern, responsive, notebook-inspired, and localStorage-enabled To-Do List application built using HTML, CSS, and JavaScript.</strong>
</p>

<p align="center">
  Grid Paper UI • Responsive Layout • Task Management • localStorage Support
</p>

<p align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge\&logo=html5\&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge\&logo=css3\&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)
![Responsive](https://img.shields.io/badge/Responsive-Design-00C7B7?style=for-the-badge)
![localStorage](https://img.shields.io/badge/localStorage-Enabled-4CAF50?style=for-the-badge)

</p>

---

## 📖 About The Project

**Smart To-Do List Web App** is a stylish productivity application built using **pure HTML5, CSS3, and Vanilla JavaScript**.

The project combines a **notebook / grid-paper inspired user interface** with practical task management functionality. It demonstrates how modern front-end development techniques can be used to create a clean, interactive, and responsive web application without using any external frameworks.

This project demonstrates:

* Semantic HTML structure
* Responsive CSS Grid and Flexbox layouts
* Modern notebook-inspired UI design
* Dynamic DOM manipulation
* Event handling for user interactions
* Persistent task storage using **localStorage**
* Clean and maintainable JavaScript code

This project is ideal for:

* 🎓 Front-end development practice
* 💼 Portfolio projects
* 🧑‍💻 JavaScript learning
* 📱 Responsive web design practice
* 🚀 Beginner-friendly web application development

---

## ✨ Key Features

### 📋 Task Management

* ➕ Add new tasks dynamically
* ✅ Mark tasks as **completed**
* 🔄 Undo completed tasks
* 🗑️ Delete individual tasks
* 📊 Real-time task statistics
* 🔍 Filter tasks by **All / Pending / Completed**
* 🧹 Clear all tasks
* 💾 Automatic saving with **localStorage**

### 🎨 Modern Notebook UI

* Grid paper background
* Handwritten-style typography
* Sticky note design elements
* Doodle illustrations and icons
* Rounded task cards with soft shadows
* Interactive hover animations
* Clean visual hierarchy

### 📱 Fully Responsive

The application adapts perfectly to:

* Desktop
* Laptop
* Tablet
* Mobile
* Small mobile screens

Responsive behavior is implemented using **CSS Grid**, **Flexbox**, and media queries.

---

# 🛠️ Tech Stack

| Technology               | Purpose                       |
| ------------------------ | ----------------------------- |
| HTML5                    | Semantic page structure       |
| CSS3                     | Styling and layout            |
| CSS Grid                 | Task and button layout        |
| CSS Flexbox              | Alignment and responsiveness  |
| CSS Gradients            | Background and visual effects |
| CSS Transitions          | Hover and animation effects   |
| Vanilla JavaScript (ES6) | Application logic             |
| DOM Manipulation         | Dynamic UI updates            |
| localStorage API         | Persistent browser storage    |

---

# 📂 Project Structure

```text
todo-list-app/
│
├── index.html      # Main HTML structure
├── style.css       # Styling and responsive layout
├── script.js       # To-Do List functionality
└── README.md       # Project documentation
```

---

# 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/todo-list-app.git
```

### 2. Open the project folder

```bash
cd todo-list-app
```

### 3. Run the application

Simply open **index.html** in your browser.

No additional libraries or frameworks are required.

---

# 🖥️ User Interactions

| Action             | Description                              |
| ------------------ | ---------------------------------------- |
| **Add Task**       | Creates a new task dynamically           |
| **Done**           | Marks a task as completed                |
| **Undo**           | Changes a completed task back to pending |
| **Delete**         | Removes the selected task                |
| **Enter Key**      | Quickly adds a task from the keyboard    |
| **Filter Buttons** | Shows All, Pending, or Completed tasks   |
| **Clear All**      | Removes all tasks from the list          |

---

# 📸 Preview

```text
 ------------------------------------------------
|                My To-Do List                    |
|         Stay organized, stay productive         |
 ------------------------------------------------
| What do you want to do?          | Add Task |
 ------------------------------------------------
| All | Pending | Completed                    |
 ------------------------------------------------
| ○ Complete JavaScript Assignment               |
| ✓ Go to the Gym                                |
| ✓ Read 20 pages of a book                      |
| ○ Learn React.js                               |
 ------------------------------------------------
| Total: 4 | Completed: 2 | Pending: 2           |
 ------------------------------------------------
```

---

# 📋 Main JavaScript Functions

| Function           | Purpose                                      |
| ------------------ | -------------------------------------------- |
| `addTask()`        | Adds a new task to the list                  |
| `renderTasks()`    | Dynamically displays all tasks               |
| `saveTasks()`      | Saves tasks to localStorage                  |
| `loadTasks()`      | Loads saved tasks on page refresh            |
| `toggleComplete()` | Changes task completion status               |
| `deleteTask()`     | Removes a task from the array and UI         |
| `updateStats()`    | Updates total, completed, and pending counts |
| `filterTasks()`    | Displays tasks based on selected filter      |

---

# 💾 localStorage Example

```javascript
// Save tasks
localStorage.setItem("tasks", JSON.stringify(tasks));

// Load tasks
const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
```

This ensures that tasks remain available even after refreshing or reopening the browser.

---

# 📱 Responsive Design

The application uses **Flexbox** for alignment and **CSS Grid** for organizing task controls.

### Mobile Optimization

```css
@media (max-width: 480px) {
  .input-group {
    flex-direction: column;
  }

  .input-group button {
    width: 100%;
  }
}
```

Features include:

* Flexible input and button layout
* Proper spacing on all devices
* Touch-friendly controls
* Readable typography on small screens

---

# 🧪 Example Tasks

| Task                           | Status    |
| ------------------------------ | --------- |
| Complete JavaScript Assignment | Pending   |
| Go to the Gym                  | Completed |
| Read 20 pages of a book        | Completed |
| Learn React.js                 | Pending   |

---

# 🎯 Learning Outcomes

By building this project, the following concepts are practiced:

* DOM selection and manipulation
* Creating and removing HTML elements dynamically
* Handling browser events
* Working with arrays and objects in JavaScript
* Updating the UI based on application state
* Using **localStorage** for persistent data
* Designing responsive layouts with **CSS Grid** and **Flexbox**
* Building a visually appealing front-end application

---

# 🤝 Contributing

Contributions are welcome!

### 1. Fork the project

### 2. Create a new branch

```bash
git checkout -b feature-name
```

### 3. Commit your changes

```bash
git commit -m "Add new feature"
```

### 4. Push to the branch

```bash
git push origin feature-name
```

### 5. Open a Pull Request

---

# 👨‍💻 Author

**Param Shah**

* MScIT in Computer Science
* Gujarat University
* Front-End & Full-Stack Developer

---

# 📌 Conclusion

The **Smart To-Do List Web App** successfully fulfills the requirements of a **JavaScript Mini Project** by implementing:

✅ Dynamic DOM manipulation
✅ Proper user interaction handling
✅ Responsive modern UI
✅ localStorage support
✅ Clean and maintainable code structure
✅ Attractive **grid-paper notebook design**

This project is a great demonstration of practical **HTML, CSS, JavaScript, DOM manipulation, and browser storage** concepts and can be used as a **portfolio-ready front-end project**.

---

⭐ If you found this project helpful, consider giving it a **star** on GitHub!