interface Reception {
    delivery(reader: Reader): void;
    receive(reader: Reader): void;
}

abstract class Publisher {
    private title: string;
    private author: string;
    private pubYear: number;
    private copies: number;

    constructor(title: string, author: string, pubYear: number, copies: number) {
        this.title = title;
        this.author = author;
        this.pubYear = pubYear;
        this.copies = copies;
    }

    getTitle(): string {
        return this.title;
    }

    setTitle(title: string): void {
        this.title = title;
    }

    getAuthor(): string {
        return this.author;
    }

    setAuthor(author: string): void {
        this.author = author;
    }

    getPubYear(): number {
        return this.pubYear;
    }

    setPubYear(year: number): void {
        this.pubYear = year;
    }

    getCopies(): number {
        return this.copies;
    }

    setCopies(copies: number): void {
        this.copies = copies;
    }

    increaseCopies(): void {
        this.copies++;
    }

    decreaseCopies(): void {
        this.copies--;
    }

    abstract showInfo(): void;
}

class Book extends Publisher implements Reception {
    private pages: number;

    constructor(title: string, author: string, pubYear: number, copies: number, pages: number) {
        super(title, author, pubYear, copies);
        this.pages = pages;
    }

    getPages(): number {
        return this.pages;
    }

    setPages(pages: number): void {
        this.pages = pages;
    }

    showInfo(): void {
        console.log(`Книга: ${this.getTitle()}, Автор: ${this.getAuthor()}, Год: ${this.getPubYear()}, Страниц: ${this.pages}, Экземпляров: ${this.getCopies()}`);
    }

    delivery(reader: Reader): void {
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

    receive(reader: Reader): void {
        if (!reader.returnItem(this)) {
            console.log(`${reader.getFirstName()} не брал эту книгу.`);
            return;
        }

        this.increaseCopies();
        console.log(`${reader.getFirstName()} вернул книгу "${this.getTitle()}"`);
    }
}

class Magazine extends Publisher implements Reception {
    private issue: number;

    constructor(title: string, author: string, pubYear: number, copies: number, issue: number) {
        super(title, author, pubYear, copies);
        this.issue = issue;
    }

    getIssue(): number {
        return this.issue;
    }

    setIssue(issue: number): void {
        this.issue = issue;
    }

    showInfo(): void {
        console.log(`Журнал: ${this.getTitle()}, Издатель: ${this.getAuthor()}, Год: ${this.getPubYear()}, Номер: ${this.issue}, Экземпляров: ${this.getCopies()}`);
    }

    delivery(reader: Reader): void {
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

    receive(reader: Reader): void {
        if (!reader.returnItem(this)) {
            console.log(`${reader.getFirstName()} не брал этот журнал.`);
            return;
        }

        this.increaseCopies();
        console.log(`${reader.getFirstName()} вернул журнал "${this.getTitle()}"`);
    }
}

class Reader {
    private firstName: string;
    private lastName: string;
    private items: Publisher[] = [];
    private maxItems: number = 3;

    constructor(firstName: string, lastName: string) {
        this.firstName = firstName;
        this.lastName = lastName;
    }

    getFirstName(): string {
        return this.firstName;
    }

    setFirstName(name: string): void {
        this.firstName = name;
    }

    getLastName(): string {
        return this.lastName;
    }

    setLastName(name: string): void {
        this.lastName = name;
    }

    getItems(): Publisher[] {
        return [...this.items];
    }

    setItems(items: Publisher[]): void {
        this.items = [...items];
    }

    canTakeMore(): boolean {
        return this.items.length < this.maxItems;
    }

    takeItem(item: Publisher): void {
        this.items.push(item);
    }

    returnItem(item: Publisher): boolean {
        const index = this.items.indexOf(item);

        if (index === -1) {
            return false;
        }

        this.items.splice(index, 1);
        return true;
    }

    printItems(): void {
        console.log(`Издания у ${this.firstName} ${this.lastName}:`);

        if (this.items.length === 0) {
            console.log("Нет изданий.");
            return;
        }

        this.items.forEach(item => console.log(item.getTitle()));
    }
}

class Library {
    private items: Publisher[] = [];

    addItem(item: Publisher): void {
        this.items.push(item);
        console.log(`Издание "${item.getTitle()}" добавлено в библиотеку.`);
    }

    removeItem(title: string): void {
        this.items = this.items.filter(item => item.getTitle() !== title);
        console.log(`Издание "${title}" удалено из библиотеки.`);
    }

    printLibrary(): void {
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
