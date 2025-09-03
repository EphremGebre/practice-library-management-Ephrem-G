// Step 1: Create a Base Class
class LibraryItem {
  constructor(title, id) {
    this.title = title;
    this.id = id;
    this.isAvailable = true;
  }

  checkOut() {
    if (this.isAvailable) {
      this.isAvailable = false;
      console.log(`'${this.title}' has been checked out.`);
    } else {
      console.log(`'${this.title}' is currently unavailable.`);
    }
  }

  returnItem() {
    this.isAvailable = true;
    console.log(`'${this.title}' has been returned.`);
  }

  displayStatus() {
    const status = this.isAvailable ? "Available" : "Unavailable";
    console.log(`Title: ${this.title} | ID: ${this.id} | Status: ${status}`);
  }
}

// Step 2: Extend the Base Class
class Book extends LibraryItem {
  constructor(title, id, author, genre) {
    super(title, id);
    this.author = author;
    this.genre = genre;
  }

  displayDetails() {
    super.displayStatus();
    console.log(`Author: ${this.author} | Genre: ${this.genre}`);
  }
}

class DVD extends LibraryItem {
  constructor(title, id, director, duration) {
    super(title, id);
    this.director = director;
    this.duration = duration;
  }

  displayDetails() {
    super.displayStatus();
    console.log(`Director: ${this.director} | Duration: ${this.duration} minutes`);
  }
}

class Magazine extends LibraryItem {
  constructor(title, id, issueNumber, publisher) {
    super(title, id);
    this.issueNumber = issueNumber;
    this.publisher = publisher;
  }

  displayDetails() {
    super.displayStatus();
    console.log(`Issue Number: ${this.issueNumber} | Publisher: ${this.publisher}`);
  }
}

// Step 3: Instantiate Objects
console.log("--- Creating Library Items ---");
const book1 = new Book("The Hitchhiker's Guide to the Galaxy", "B001", "Douglas Adams", "Science Fiction");
const dvd1 = new DVD("Inception", "D001", "Christopher Nolan", 148);
const magazine1 = new Magazine("National Geographic", "M001", "1024", "National Geographic Society");

// Step 4: Test the Inheritance
console.log("\n--- Testing Shared Methods ---");
console.log("Initial status:");
book1.displayStatus();
dvd1.displayStatus();
magazine1.displayStatus();

console.log("\nChecking out items:");
book1.checkOut();
dvd1.checkOut();
magazine1.checkOut();
console.log("\nNew status after checkout:");
book1.displayStatus();
dvd1.displayStatus();
magazine1.displayStatus();

console.log("\nReturning items:");
book1.returnItem();
dvd1.returnItem();
magazine1.returnItem();
console.log("\nNew status after return:");
book1.displayStatus();
dvd1.displayStatus();
magazine1.displayStatus();

console.log("\n--- Testing Unique Properties and Methods ---");
console.log("Book details:");
book1.displayDetails();
console.log("\nDVD details:");
dvd1.displayDetails();
console.log("\nMagazine details:");
magazine1.displayDetails();