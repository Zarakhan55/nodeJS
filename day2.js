// Why Non-Blocking is Powerful?

// Handles 1000s of users

// High performance

// Less memory usage

// Perfect for APIs

// 📌 Real life:
// Netflix streams, not blocks

console.log("Start");
setTimeout(()=>{
    console.log("processing..........");
},2000);
console.log("End");

// Non-blocking I/O means JavaScript does not wait for slow tasks (like file reading or network requests) to finish.
// It sends those tasks to the background and continues running other code.
// When the task is done, the result is handled later using callbacks, promises, or async/await.