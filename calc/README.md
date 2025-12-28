Custom Calculator

1. Task

    The goal of this project is to implement a calculator application in JavaScript using the Command Pattern.
    Each user action (digit input, operation, memory action, clear, etc.) is represented as a separate command object.
    The task description can be found here:
    https://docs.google.com/document/d/1YeXCY18OwuCQnag5vSqKBcFtodb9Ijg-/edit

2. How to run the app

    Clone or download the repository.
    
    Open the project folder.
    
    Install dependencies (if applicable):
    
    `npm install
    `
    
    Start the application:
    
    `npm start
    `
    
    or open index.html directly in a browser if no build step is required.
    
    The calculator will be displayed in the browser.

3. Architecture / Design

    The application is structured using the Command Pattern:
    
    Each calculator action is implemented as a separate command class (e.g. digit input, binary operation, unary operation,
    memory, clear).
    
    A central calculator engine holds the current state (display, accumulator, pending operation, memory).
    
    Button clicks are handled using event delegation and mapped to command objects using a command factory.
    
    The UI is separated from the logic and only triggers commands, without containing calculation logic.
    
    This design makes the application easy to extend and test.

4. Functionality

    The calculator supports:
    
    Basic arithmetic operations (+, −, ×, ÷)
    
    Decimal numbers
    
    Unary operations (sign change, square, cube, square root, inverse, factorial, etc.)
    
    Binary advanced operations (power, root, percent)
    
    Memory operations (MC, MR, M+, M−)
    
    Clear entry (CE) and clear all (AC)
    
    iOS-style numeric keypad with an additional panel for advanced functions