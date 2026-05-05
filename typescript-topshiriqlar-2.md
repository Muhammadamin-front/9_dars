# TypeScript — 14 ta Topshiriq

---

## 1. Ixtiyoriy Maydon

`Profile` interfeysini yarat: `username: string`, `bio: string`, `avatarUrl?: string`. `avatarUrl` ixtiyoriy bo'lsin. Agar `avatarUrl` berilmagan bo'lsa `"default.png"` qaytaradigan `getAvatar` funksiyasini yoz.

```ts
getAvatar({ username: "ali", bio: "developer" });
// "default.png"

getAvatar({ username: "vali", bio: "designer", avatarUrl: "vali.png" });
// "vali.png"
```

---

## 2. Faqat O'qish

`Config` interfeysini yarat: `readonly host: string`, `readonly port: number`. Obyekt yaratgandan keyin `host` ni o'zgartirishga urinib ko'r — TypeScript xato berishi kerak.

```ts
const config: Config = { host: "localhost", port: 3000 };
config.host = "example.com"; // ❌ TypeScript xato beradi
```

---

## 3. Union Type

`Status` turini yarat: `"pending" | "active" | "inactive"`. Shu turni qabul qilib o'zbekcha ma'no qaytaradigan `getStatusText` funksiyasini yoz.

```ts
getStatusText("pending"); // "Kutilmoqda"
getStatusText("active"); // "Faol"
getStatusText("inactive"); // "Nofaol"
```

---

## 4. Tuple

Ism va yoshni `[string, number]` tuple sifatida qaytaradigan `getUserInfo` funksiyasini yoz.

```ts
const [name, age] = getUserInfo();
// ["Ali Karimov", 25]
```

---

## 5. Enum — Kunlar

`Day` enum ini yarat: `Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday`. Ish kuni yoki dam olish kunini aniqlaydigan `isWeekend(day: Day)` funksiyasini yoz.

```ts
isWeekend(Day.Saturday); // true
isWeekend(Day.Monday); // false
```

---

## 6. Generic Funksiya

`getFirst<T>(arr: T[]): T | null` funksiyasini yoz — massivning birinchi elementini qaytarsin, bo'sh massiv bo'lsa `null` qaytarsin.

```ts
getFirst([10, 20, 30]); // 10
getFirst(["ali", "vali"]); // "ali"
getFirst([]); // null
```

---

## 7. Partial — Yangilash

`User` interfeysini yarat: `name`, `email`, `age`. `updateUser` funksiyasini yoz — u mavjud userni `Partial<User>` bilan yangilaydi.

```ts
const user = { name: "Ali", email: "ali@mail.com", age: 22 };

updateUser(user, { age: 23 });
// { name: "Ali", email: "ali@mail.com", age: 23 }
```

---

## 8. Record

`Record<string, number>` tipidagi `wordCount` funksiyasini yoz — berilgan massivdagi har bir so'z necha marta uchrashini sanaydi.

```ts
wordCount(["ali", "vali", "ali", "ali"]);
// { ali: 3, vali: 1 }
```

---

## 9. Generic Klass

`Pair<T, U>` klassini yoz. Konstruktorda `first: T` va `second: U` qabul qilsin. `swap()` metodi ikkalasini almashtirsin.

```ts
const pair = new Pair("salom", 42);
pair.swap(); // Pair { first: 42, second: "salom" }
```

---

## 10. Kengaytirilgan Interfeys

`Animal` interfeysini yarat: `name: string`, `sound: string`. `Pet` interfeysi `Animal` ni kengaytirsin va `owner: string` qo'shsin. `describePet` funksiyasini yoz.

```ts
describePet({ name: "Mitti", sound: "miyov", owner: "Aziz" });
// "Azizning Mitti isimli uy hayvoni bor, u miyov deydi"
```

---

## 11. Intersection Type

`Flyable` — `fly(): string` metodli interfeys. `Swimmable` — `swim(): string` metodli interfeys. Ikkalasini birlashtirgan `Duck` klassi yoz.

```ts
const duck = new Duck();
duck.fly(); // "Men uchyapman!"
duck.swim(); // "Men suzayapman!"
```

---

## 12. Utility — Pick

`Product` interfeysini yarat: `id`, `name`, `price`, `description`, `category`. `Pick` yordamida faqat `name` va `price` ni o'z ichiga olgan `ProductPreview` turini yarat.

```ts
const preview: ProductPreview = { name: "Kitob", price: 25000 };
```

---

## 13. Omit

Yuqoridagi `Product` interfeysidan `Omit` yordamida `id` ni olib tashlab `NewProduct` turini yarat. Yangi mahsulot qo'shadigan `createProduct` funksiyasini yoz — u `id` ni avtomatik qo'shsin.

```ts
createProduct({
  name: "Daftar",
  price: 5000,
  description: "...",
  category: "Kantselyariya",
});
// { id: 1, name: "Daftar", price: 5000, ... }
```

---

## 14. Type Guard

`Car` interfeysini yarat: `brand`, `speed`. `Bike` interfeysini yarat: `brand`, `gears`. `isCar(vehicle)` type guard funksiyasini yoz — transport vositasini aniqlasin.

```ts
function describe(vehicle: Car | Bike) {
  if (isCar(vehicle)) {
    console.log(`Mashina: ${vehicle.brand}, tezlik: ${vehicle.speed}`);
  } else {
    console.log(`Velosiped: ${vehicle.brand}, viteslar: ${vehicle.gears}`);
  }
}
```
