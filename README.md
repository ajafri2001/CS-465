### Architecture

In my full stack project, I worked with both Express-rendered HTML and an Angular SPA, and they felt very different. With Express, the frontend was mostly server-rendered, meaning every click triggered a new page request and the server handled routing and HTML generation. When I moved to the SPA, most of the logic shifted to the client side, where Angular handled routing, UI updates, and API communication without full page reloads. It felt more dynamic and interactive compared to the traditional request-response cycle. The backend used a NoSQL MongoDB database because it stores data in flexible, JSON-like documents, which made it easier to work with changing data structures and connect smoothly with JavaScript-based technologies.

### Functionality

I learned that JSON is just a lightweight data format used to transfer data, while JavaScript is a full programming language. JSON basically acts as the bridge between the frontend and backend, since the server sends and receives data in JSON format and the Angular app consumes it. During the project, I refactored code by moving repeated HTTP logic into Angular services and breaking UI sections into reusable components instead of duplicating code. This made the app cleaner, easier to maintain, and more efficient. Reusable UI components also made it easier to scale the project because I could update functionality in one place and have it reflected everywhere.

### Testing

Through testing, I gained a better understanding of how HTTP methods like GET and PUT work with specific API endpoints to retrieve and update data. I tested endpoints directly before connecting them to the frontend to make sure they returned the correct status codes and JSON responses. I also realized that adding authentication and security layers makes testing more complex, since you have to account for tokens, permissions, and protected routes. It showed me how important it is to clearly define endpoints and validate data on both the client and server sides in a full stack application.

### Reflection

This course really helped me understand how all the pieces of a full stack application connect together, from the database to the frontend interface. I developed stronger skills in JavaScript, API development, working with Angular, and debugging across both client and server environments. I also feel more confident reading documentation and solving integration issues. Overall, I think these skills make me a more marketable candidate because I now understand how to design, build, and test a complete web application rather than just working on one layer of it.
