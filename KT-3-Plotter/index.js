"use strict";
var CarriageState;
(function (CarriageState) {
    CarriageState[CarriageState["UP"] = 0] = "UP";
    CarriageState[CarriageState["DOWN"] = 1] = "DOWN";
})(CarriageState || (CarriageState = {}));
class LogToConsole {
    log(message) {
        console.log(message);
    }
}
class Plotter {
    position = { x: 0, y: 0 };
    angle = 0;
    color = 'Black';
    carriageState = CarriageState.UP;
    logger;
    constructor(logger) {
        this.logger = logger;
    }
    colorName(color) {
        switch (color) {
            case 'Black':
                return 'чёрный';
            case 'Red':
                return 'красный';
            case 'Green':
                return 'зелёный';
        }
    }
    calcNewPosition(distance) {
        const angleInRads = this.angle * (Math.PI / 180);
        const x = this.position.x + distance * Math.cos(angleInRads);
        const y = this.position.y + distance * Math.sin(angleInRads);
        return {
            x: Math.round(x),
            y: Math.round(y)
        };
    }
    drawLine(from, to) {
        this.logger.log(`...Чертим линию из (${from.x}, ${from.y}) в (${to.x}, ${to.y}) используя ${this.colorName(this.color)} цвет.`);
    }
    move(distance) {
        const newPosition = this.calcNewPosition(distance);
        if (this.carriageState === CarriageState.DOWN) {
            this.drawLine(this.position, newPosition);
        }
        else {
            this.logger.log(`Передвигаем на ${distance} от точки (${this.position.x}, ${this.position.y})`);
        }
        this.position = newPosition;
    }
    turn(angle) {
        this.logger.log(`Поворачиваем на ${angle} градусов`);
        this.angle = (this.angle + angle) % 360;
    }
    carriageUp() {
        this.logger.log('Поднимаем каретку');
        this.carriageState = CarriageState.UP;
    }
    carriageDown() {
        this.logger.log('Опускаем каретку');
        this.carriageState = CarriageState.DOWN;
    }
    setColor(color) {
        this.color = color;
        this.logger.log(`Устанавливаем ${this.colorName(color)} цвет линии.`);
    }
    setPosition(position) {
        this.position = position;
        this.logger.log(`Устанавливаем позицию каретки в (${position.x}, ${position.y}).`);
    }
}
// Функция для рисования треугольника
function drawTriangle(plt, size) {
    plt.setColor('Green');
    for (let i = 0; i < 3; ++i) {
        plt.carriageDown();
        plt.move(size);
        plt.carriageUp();
        plt.turn(120.0);
    }
}
// Создание плоттера и запуск программы
const plotter = new Plotter(new LogToConsole());
drawTriangle(plotter, 100.0);
