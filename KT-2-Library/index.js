"use strict";
class Publisher {
    title;
    author;
    pubYear;
    copies;
    constructor(title, author, pubYear, copies) {
        this.title = title;
        this.author = author;
        this.pubYear = pubYear;
        this.copies = copies;
    }
    getTitle() {
        return this.title;
    }
    setTitle(title) {
        this.title = title;
    }
    getAuthor() {
        return this.author;
    }
    setAuthor(author) {
        this.author = author;
    }
    getPubYear() {
        return this.pubYear;
    }
    setPubYear(year) {
        this.pubYear = year;
    }
    getCopies() {
        return this.copies;
    }
    setCopies(copies) {
        this.copies = copies;
    }
    increaseCopies() {
        this.copies++;
    }
    decreaseCopies() {
        this.copies--;
    }
}
class Book extends Publisher {
    pages;
    constructor(title, author, pubYear, copies, pages) {
        super(title, author, pubYear, copies);
        this.pages = pages;
    }
    getPages() {
        return this.pages;
    }
    setPages(pages) {
        this.pages = pages;
    }
    showInfo() {
        console.log(`Книга: ${this.getTitle()}, Автор: ${this.getAuthor()}, Год: ${this.getPubYear()}, Страниц: ${this.pages}, Экземпляров: ${this.getCopies()}`);
    }
    delivery(reader) {
        if (this.getCopies() <= 0) {
            console.log(`Книга "${this.getTitle()}" отсутствует.`);
            return;
        }
        if (!reader.canTakeMore()) {
            console.log(`${reader.getFirstName()} уже взял максимальное количество изданий.`);
            return;
        }
        reader.takeItem(this);
        this.decreaseCopies();
        console.log(`${reader.getFirstName()} получил книгу "${this.getTitle()}"`);
    }
    receive(reader) {
        if (!reader.returnItem(this)) {
            console.log(`${reader.getFirstName()} не брал эту книгу.`);
            return;
        }
        this.increaseCopies();
        console.log(`${reader.getFirstName()} вернул книгу "${this.getTitle()}"`);
    }
}
class Magazine extends Publisher {
    issue;
    constructor(title, author, pubYear, copies, issue) {
        super(title, author, pubYear, copies);
        this.issue = issue;
    }
    getIssue() {
        return this.issue;
    }
    setIssue(issue) {
        this.issue = issue;
    }
    showInfo() {
        console.log(`Журнал: ${this.getTitle()}, Издатель: ${this.getAuthor()}, Год: ${this.getPubYear()}, Номер: ${this.issue}, Экземпляров: ${this.getCopies()}`);
    }
    delivery(reader) {
        if (this.getCopies() <= 0) {
            console.log(`Журнал "${this.getTitle()}" отсутствует.`);
            return;
        }
        if (!reader.canTakeMore()) {
            console.log(`${reader.getFirstName()} уже взял максимальное количество изданий.`);
            return;
        }
        reader.takeItem(this);
        this.decreaseCopies();
        console.log(`${reader.getFirstName()} получил журнал "${this.getTitle()}"`);
    }
    receive(reader) {
        if (!reader.returnItem(this)) {
            console.log(`${reader.getFirstName()} не брал этот журнал.`);
            return;
        }
        this.increaseCopies();
        console.log(`${reader.getFirstName()} вернул журнал "${this.getTitle()}"`);
    }
}
class Reader {
    firstName;
    lastName;
    items = [];
    maxItems = 3;
    constructor(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
    }
    getFirstName() {
        return this.firstName;
    }
    setFirstName(name) {
        this.firstName = name;
    }
    getLastName() {
        return this.lastName;
    }
    setLastName(name) {
        this.lastName = name;
    }
    getItems() {
        return [...this.items];
    }
    setItems(items) {
        this.items = [...items];
    }
    canTakeMore() {
        return this.items.length < this.maxItems;
    }
    takeItem(item) {
        this.items.push(item);
    }
    returnItem(item) {
        const index = this.items.indexOf(item);
        if (index === -1) {
            return false;
        }
        this.items.splice(index, 1);
        return true;
    }
    printItems() {
        console.log(`Издания у ${this.firstName} ${this.lastName}:`);
        if (this.items.length === 0) {
            console.log("Нет изданий.");
            return;
        }
        this.items.forEach(item => console.log(item.getTitle()));
    }
}
class Library {
    items = [];
    addItem(item) {
        this.items.push(item);
        console.log(`Издание "${item.getTitle()}" добавлено в библиотеку.`);
    }
    removeItem(title) {
        this.items = this.items.filter(item => item.getTitle() !== title);
        console.log(`Издание "${title}" удалено из библиотеки.`);
    }
    printLibrary() {
        console.log("\nСписок изданий в библиотеке:");
        this.items.forEach(item => item.showInfo());
    }
}
// СОЗДАНИЕ БИБЛИОТЕКИ
const library = new Library();
// СОЗДАНИЕ ИЗДАНИЙ
const book1 = new Book("Война и мир", "Лев Толстой", 1869, 2, 1200);
const book2 = new Book("1984", "Джордж Оруэлл", 1949, 1, 350);
const magazine1 = new Magazine("Science", "AAAS", 2023, 2, 10);
// ДОБАВЛЕНИЕ ИЗДАНИЙ
library.addItem(book1);
library.addItem(book2);
library.addItem(magazine1);
library.printLibrary();
// СОЗДАНИЕ ЧИТАТЕЛЕЙ
const reader1 = new Reader("Иван", "Иванов");
const reader2 = new Reader("Анна", "Петрова");
// ВЫДАЧА ИЗДАНИЙ
console.log("\n--- Выдача изданий ---");
book1.delivery(reader1);
book2.delivery(reader1);
magazine1.delivery(reader1);
// ПОПЫТКА ВЗЯТЬ ЧЕТВЁРТОЕ ИЗДАНИЕ
book1.delivery(reader1);
// СПИСОК ИЗДАНИЙ ЧИТАТЕЛЯ
console.log("\n--- Издания читателя ---");
reader1.printItems();
// ВОЗВРАТ ИЗДАНИЯ
console.log("\n--- Возврат издания ---");
book1.receive(reader1);
reader1.printItems();
// ПРОВЕРКА КОЛИЧЕСТВА ЭКЗЕМПЛЯРОВ
console.log("\nОстаток книги:", book1.getCopies());
// ПРОВЕРКА ИЗМЕНЕНИЯ СВОЙСТВ
console.log("\n--- Изменение данных ---");
book1.setPages(1300);
book1.setTitle("Война и мир (новое издание)");
reader1.setFirstName("Пётр");
book1.showInfo();
console.log("Новое имя читателя:", reader1.getFirstName());
// УДАЛЕНИЕ ИЗДАНИЯ
console.log("\n--- Удаление издания ---");
library.removeItem("1984");
library.printLibrary();
