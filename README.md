# Online Food Delivery System

## Project Description
The Online Food Delivery System is a web-based application that displays restaurant details dynamically. It allows users to view restaurant names, food categories, and locations by retrieving information from a JSON file.

## Technologies Used
- HTML – Creates the webpage structure.
- CSS – Provides styling and layout.
- JavaScript – Handles functionality and DOM manipulation.
- JSON – Stores restaurant information.
- Fetch API – Retrieves data from the JSON file.
- Async/Await – Handles asynchronous operations.

## Project Structure
```text
Online-Food-Delivery-System/
│
├── index.html
├── style.css
├── script.js
├── restaurants.json
└── README.md
```

## Features
1. Displays the Online Food Delivery System heading.
2. Retrieves restaurant information from a JSON file.
3. Displays restaurant names, food categories, and locations.
4. Uses the Fetch API with async/await.
5. Loads restaurant details when the Load Restaurants button is clicked.
6. Uses try...catch for error handling.
7. Provides a responsive and user-friendly interface.

## Sample Restaurant Details

| Restaurant | Category | Location |
|---|---|---|
| Spice Garden | South Indian | Vijayawada |
| Food Palace | North Indian | Hyderabad |
| Pizza Corner | Fast Food | Coimbatore |
| Tasty Bites | Chinese | Chennai |
| Green Leaf | Vegetarian | Madurai |

## How to Run the Project

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if required.
4. Right-click on `index.html`.
5. Select **Open with Live Server**.
6. Click the **Load Restaurants** button.
7. View all five restaurant details on the webpage.

Note: Use Live Server or another local HTTP server because Fetch API may not work correctly when opening the HTML file directly.

## Expected Output
When the user clicks the Load Restaurants button, five restaurant cards are dynamically displayed with their names, food categories, and locations.

## Author
**PADALA TANUSHRI**

**Student ID:** 2600030936

## Conclusion
This project demonstrates how HTML, CSS, JavaScript, JSON, Fetch API, async/await, and DOM manipulation can be used together to develop a simple Online Food Delivery System.