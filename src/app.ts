// 1-Task
// interface Profile {
//   username: string;
//   bio: string;
//   avatarUrl?: string; // ixtiyoriy
// }

// function getAvatar(profile: Profile): string {
//   return profile.avatarUrl ? profile.avatarUrl : "default.png";
// }

// console.log(getAvatar({ username: "ali", bio: "developer" }));

// console.log(
//   getAvatar({ username: "vali", bio: "designer", avatarUrl: "vali.png" }),
// );

// 2--Task
// interface IConfig {
//   readonly host: string;
//   readonly port: number;
// }
// const config: IConfig = { host: "localhost", port: 3000 };
// consfig.host = "example.com";   // Xato berdi

// 3--Task

// type Status = "pending" | "active" | "inactive";

// const status: Status = "pending";

// const getStatusText = (status: Status): string => {
//   if (status === "pending") {
//     return "Kutilmoqda";
//   } else if (status === "active") {
//     return "Faol";
//   } else {
//     return "Nofaol";
//   }
// };

// console.log(getStatusText(status));

// 4--Task
// function getUserInfo(): [string, number] {
//   return ["Leo Ronaldo", 99];
// }
// const [name, age] = getUserInfo();
// console.log(name);
// console.log(age);
//  5-Task
// enum Day {
//   Monday,
//   Tuesday,
//   Wednesday,
//   Thursday,
//   Friday,
//   Saturday,
//   Sunday,
// }
// function isWeekend(day: Day): boolean {
//   return day === Day.Saturday || day === Day.Sunday;
// }
// console.log(isWeekend(Day.Saturday));
// console.log(isWeekend(Day.Friday));
// 6_Task

// function getFirst<T>(arr: T[]): T | undefined | null {
//   return arr.length > 0 ? arr[0] : null;
// }
// const num = getFirst([1, 2, 3]);
// const str = getFirst(["Ali", "Vali"]);
// const empty = getFirst([]);
// console.log(num);
// console.log(str);
// console.log(empty);
//  Task-7

// interface User {
//   name: string;
//   email: string;
//   age: number;
// }

// function updateUser(user: User, updates: Partial<User>): User {
//   return { ...user, ...updates };
// }
// const user: User = {
//   name: "Ali",
//   email: "ali@mail.com",
//   age: 22
// };

// const updatedUser = updateUser(user, { age: 23 });

// console.log(updatedUser);

// 8-Task 

// function wordCount(words: string[]): Record<string, number> {
//   const result: Record<string, number> = {};

//   for (const word of words) {
//     if (result[word]) {
//       result[word]++;
//     } else {
//       result[word] = 1;
//     }
//   }

//   return result;
// }

// const res = wordCount(["ali", "vali", "ali", "ali"]);

// console.log(res);

// 9_task 

// class Pair<T, U> {
//   constructor(public first: T, public second: U) {}

//   swap(): Pair<U, T> {
//     return new Pair(this.second, this.first);
//   }
// }

// const pair = new Pair("salom", 42);
// const swapped = pair.swap();

// console.log(swapped); 

// 10-Task 

// interface Animal {
//   name: string;
//   sound: string;
// }

// interface Pet extends Animal {
//   owner: string;
// }

// function describePet(pet: Pet): string {
//   return `${pet.owner}ning ${pet.name} isimli uy hayvoni bor, u ${pet.sound} deydi`;
// }

// console.log(
//   describePet({ name: "Mitti", sound: "miyov", owner: "Aziz" })
// );

// 11-Task 

// interface Flyable {
//   fly(): string;
// }

// interface Swimmable {
//   swim(): string;
// }

// class Duck implements Flyable, Swimmable {
//   fly(): string {
//     return "Men uchyapman!";
//   }

//   swim(): string {
//     return "Men suzayapman!";
//   }
// }

// const duck = new Duck();
// console.log(duck.fly());
// console.log(duck.swim());

// 12-Task 

// interface Product {
//   id: number;
//   name: string;
//   price: number;
//   description: string;
//   category: string;
// }

// type ProductPreview = Pick<Product, "name" | "price">;

// const preview: ProductPreview = {
//   name: "Kitob",
//   price: 25000,
// };
// console.log(preview);

// 13-Task 

// interface Product {
//   id: number;
//   name: string;
//   price: number;
//   description: string;
//   category: string;
// }

// type NewProduct = Omit<Product, "id">;

// let currentId = 1;

// function createProduct(product: NewProduct): Product {
//   return {
//     id: currentId++,
//     ...product,
//   };
// }
// const result = createProduct({
//   name: "Daftar",
//   price: 5000,
//   description: "...",
//   category: "Kantselyariya",
// });
// console.log(result);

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