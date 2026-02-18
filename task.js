// Personalized Notification Generator (Lexical Scope)
// You are building a notification system for an app.
// The system should allow you to:
// Set a default app name.
// Create different notification senders.

// Each sender should remember:
// The app name
// The message template
// The urgency level

// Requirements
// Write a function createNotifier(appName) that:
// Returns another function setTemplate(template)
// That returns another function send(userName)
// The final function should output a customized message.


function createNotifier(appName) {
    return function setTemplate(template) {
        return function send(userName) {
            console.log(`[${appName}] ${template.replace('{user}', userName)}`);
        }
    }
}

// Example Usage:
const myAppNotifier = createNotifier('MyApp');
const welcomeTemplate = myAppNotifier('Welcome, {user}!');
welcomeTemplate('Alice'); // Output: [MyApp] Welcome, Alice!

const alertTemplate = myAppNotifier('Alert: {user}, you have a new message!');
alertTemplate('Bob'); // Output: [MyApp] Alert: Bob, you have a new message!


