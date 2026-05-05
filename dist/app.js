"use strict";
// 1-Task
// interface Profile {
//   username: string;
//   bio: string;
//   avatarUrl?: string; // ixtiyoriy
// }
Object.defineProperty(exports, "__esModule", { value: true });
let currentId = 1;
function createProduct(product) {
    return {
        id: currentId++,
        ...product,
    };
}
const result = createProduct({
    name: "Daftar",
    price: 5000,
    description: "...",
    category: "Kantselyariya",
});
console.log(result);
// 14-Task 
// interface Car {
//   brand: string;
//   speed: number;
// }
// interface Bike {
//   brand: string;
//   gears: number;
// }
// function isCar(vehicle: Car | Bike): vehicle is Car {
//   return "speed" in vehicle;
// }
// function describe(vehicle: Car | Bike) {
//   if (isCar(vehicle)) {
//     console.log(`Mashina: ${vehicle.brand}, tezlik: ${vehicle.speed}`);
//   } else {
//     console.log(`Velosiped: ${vehicle.brand}, viteslar: ${vehicle.gears}`);
//   }
// }
// describe({ brand: "BMW", speed: 240 });
// describe({ brand: "Trek", gears: 18 });
//# sourceMappingURL=app.js.map