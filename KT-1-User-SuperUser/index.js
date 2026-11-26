"use strict";
class User {
    static count = 0;
    _name;
    _login;
    _password;
    _grade;
    constructor(name, login, password, grade) {
        this._name = name;
        this._login = login;
        this._password = password;
        this._grade = grade;
        User.count++;
    }
    get name() {
        return this._name;
    }
    set name(value) {
        this._name = value;
    }
    get login() {
        return this._login;
    }
    set login(value) {
        console.log("Невозможно изменить логин!");
    }
    get password() {
        return "********";
    }
    set password(value) {
        this._password = value;
    }
    get grade() {
        return "Неизвестное свойство grade";
    }
    set grade(value) {
        console.log("Неизвестное свойство grade ");
    }
    showInfo() {
        console.log(`Name: ${this._name}, Login: ${this._login}`);
    }
    eq(user) {
        return this._grade === user._grade;
    }
    lt(user) {
        return this._grade < user._grade;
    }
    gt(user) {
        return this._grade > user._grade;
    }
}
class SuperUser extends User {
    static count = 0;
    _role;
    constructor(name, login, password, role, grade) {
        super(name, login, password, grade);
        User.count--;
        SuperUser.count++;
        this._role = role;
    }
    get role() {
        return this._role;
    }
    set role(value) {
        this._role = value;
    }
    showInfo() {
        console.log(`Name: ${this._name}, Login: ${this._login}, Role: ${this._role}`);
    }
}
// Создание пользователей
const user1 = new User('Paul McCartney', 'paul', '1234', 3);
const user2 = new User('George Harrison', 'george', '5678', 2);
const user3 = new User('Richard Starkey', 'ringo', '8523', 3);
const admin = new SuperUser('John Lennon', 'john', '0000', 'admin', 5);
// Вывод информации
user1.showInfo();
admin.showInfo();
// Подсчёт пользователей
let users = User.count;
let admins = SuperUser.count;
console.log(`Всего обычных пользователей: ${users}`);
console.log(`Всего супер-пользователей: ${admins}`);
// Сравнение пользователей
console.log(user1.lt(user2));
console.log(admin.gt(user3));
console.log(user1.eq(user3));
// Проверка свойств
user3.name = 'Ringo Starr';
user1.password = 'Pa$$w0rd';
console.log(user3.name);
console.log(user2.password);
console.log(user2.login);
user2.login = 'geo';
console.log(user3.grade);
admin.grade = 10;
