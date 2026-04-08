"use strict";

//  Створи об'єкт, що описує автомобіль (виробник, модель, рік випуску, середня швидкість, обсяг паливного бака,
// середня витрата палива на 100 км, водії), і наступні методи для роботи з цим об'єктом:

//    1. Метод, який виводить на екран інформацію про автомобіль.
//    2.Додавання ім’я водія у список
//    3.Перевірка водія на наявність його ім’я у списку
//    4.Підрахунок необхідного часу та кількості палива для подолання переданої відстані з середньою швидкістю. Враховуй,
//      що через кожні 4 години дороги водієві необхідно робити перерву на 1 годину.

// 1. Створюємо об'єкт Car

const car = {
  brand: "BMW",
  model: "330i",
  year: 2017,
  avgSpeed: 90,
  fuelTankCapacity: 70,
  avgFuelConsumption: 10,
  drivers: [],

  // 1. Метод, який виводить на екран інформацію про автомобіль.
  carInformation() {
    console.log(`Інформация про автомобіль: 
            Марка: ${this.brand}
            Модель: ${this.model}
            Рік: ${this.year}
            Середня швидкість: ${this.avgSpeed} км/год
            Об'єм бака: ${this.fuelTankCapacity} л
            Середня витрата пального: ${this.avgFuelConsumption} л/100км
            Водій: ${this.drivers}`);
  },

  // 2.Додаємо ім’я водія у список

  addDrivers(name) {
    this.drivers.push(name);
  },

  // 3. Перевірка водія на наявність його ім’я у списку

  checkDrivers(name) {
    if (this.drivers.includes(name)) {
      console.log(`Водій ${name} е у списку`);
    } else {
      console.log(`Водія ${name} немає у списку`);
    }
  },

  // 4. Підрахунок поїздки

  calcTrip(distance) {
    let drivingTime = distance / this.avgSpeed;
    let breaks = Math.floor(drivingTime / 4);
    let totalTime = drivingTime + breaks;
    let fuelNeeded = (distance / 100) * this.avgFuelConsumption;

    console.log(`Відстань: ${distance} км`);
    console.log(`Час у дорозі без перерв: ${drivingTime.toFixed(2)} год`);
    console.log(`Кількість перерв: ${breaks}`);
    console.log(`Загальний час у дорозі: ${totalTime.toFixed(2)} год`);
    console.log(`Необхідно пального: ${fuelNeeded.toFixed(2)} л`);
  },
};

car.addDrivers("Alex");

car.carInformation();

car.checkDrivers("Ivan");

car.calcTrip(800);




const time = {
    hours: 20,
    minutes: 59,
    seconds: 45,

    showTime() {
        const h = String(this.hours).padStart(2, '0');
        const m = String(this.minutes).padStart(2, '0');
        const s = String(this.seconds).padStart(2, '0');

        console.log(`${h}:${m}:${s}`);
    },

    addSeconds(sec) {
        let totalSeconds = this.hours * 3600 + this.minutes * 60 + this.seconds + sec;
        this.updateTime(totalSeconds);
    },

    addMinutes(min) {
        let totalSeconds = this.hours * 3600 + this.minutes * 60 + this.seconds + min * 60;
        this.updateTime(totalSeconds);
    },

    addHours(hour) {
        let totalSeconds = this.hours * 3600 + this.minutes * 60 + this.seconds + hour * 3600;
        this.updateTime(totalSeconds);
    },

    updateTime(totalSeconds) {
        totalSeconds = totalSeconds % (24 * 3600);

        if (totalSeconds < 0) {
            totalSeconds += 24 * 3600;
        }

        this.hours = Math.floor(totalSeconds / 3600);
        this.minutes = Math.floor((totalSeconds % 3600) / 60);
        this.seconds = totalSeconds % 60;
    }
};

time.showTime();

time.addSeconds(30);
time.showTime();

time.addMinutes(75);
time.showTime();

time.addHours(5);
time.showTime();
