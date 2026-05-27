# Telephone Observer Pattern

This project demonstrates the **Observer Design Pattern** in JavaScript using a simple telephone notification system.

The application allows a telephone class to notify subscribed observers whenever a phone number is dialed.

---

# Features

- Add observers
- Remove observers
- Notify observers automatically
- Simulate phone dialing
- Demonstrates the Observer Design Pattern in JavaScript

---

# Technologies Used

- OOP (Object-Oriented Programming)

---

# Code Explanation

## Observer Class

The `Observer` class listens for updates from the `telephone` class.

```javascript
class Observer {
    updateNotifier(info) {
        console.log(`${info}`);
        console.log(`Call received from: ${info}`);
    }
}
```

### Responsibilities

- Receives notifications
- Displays dialed phone number
- Reacts when a call is made

---

## Telephone Class

The `telephone` class manages observers and sends notifications.

```javascript
class telephone {
    constructor() {
        this.observers = [];
    }
}
```

### Responsibilities

- Store observers
- Add observers
- Remove observers
- Notify observers
- Dial phone numbers

---

# Methods

| Method | Description |
|---|---|
| `addObserver()` | Adds a new observer |
| `removeObserver()` | Removes an observer |
| `notifyObservers()` | Notifies all observers |
| `dial()` | Simulates phone dialing |

---

# How It Works

1. Create a telephone object
2. Create observer objects
3. Add observers to the telephone
4. Dial a phone number
5. All observers receive updates automatically

---

# Example Usage

```javascript
const phone = new telephone();

const observer1 = new Observer();
const observer2 = new Observer();

phone.addObserver(observer1);

phone.dial("0804-456-7890");
```

---

# Example Output

```text
Now Dialing 0804-456-7890
0804-456-7890
Call received from: 0804-456-7890
```

---

# Concepts Demonstrated

- Classes
- Constructors
- Arrays
- Methods
- Object Instantiation
- Observer Design Pattern
- Encapsulation
- OOP Principles

---

# Author

Developed as a JavaScript OOP and Design Pattern practice project by Tolueen