class Observer {
    updateNotifier(info) {
        console.log(`${info}`); // Log the received information to the console
        console.log(`Call received from: ${info}`); // Log a message indicating that a call was received from the provided information
    }
}
   


class telephone {
    constructor() {
        this.observers = []; // List to hold observers
    }   

    //add observers
    addObserver(observer) {
        this.observers.push(observer);
    }   

    //remover observers
    removeObserver(observer) {
        this.observers = this.observers.filter(obs => obs !== observer);
    }

    //notify observers
    notifyObservers(info) {
        this.observers.forEach(observer => observer.updateNotifier(info));
    }

    dial(phoneNumber) {
        console.log(`Now Dialing ${phoneNumber}`); // Simulate dialing a phone number
        this.notifyObservers(phoneNumber); // Notify observers when a call is made
    }
}



const phone = new telephone(); // Create an instance of the telephone class
const observer1 = new Observer()
const observer2 = new Observer(); // Create an instance of the Observer class and pass the phone instance to it


phone.addObserver(observer2)
phone.removeObserver(observer2) // Remove observer2 from the phone's list of observers (if it was added previously)

phone.addObserver(observer1); // Add the observer to the phone's list of observers
phone.dial("0804-456-7890"); // Simulate dialing a phone number, which will trigger the notification to observers
