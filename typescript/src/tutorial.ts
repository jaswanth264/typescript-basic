console.log("This is a TypeScript tutorial file.");
//type annotations and type inference
let greeting: string = "Hello, TypeScript!";
greeting=greeting.toUpperCase();
console.log(greeting);

let numbers: number = 25;
numbers = numbers * 2;
console.log("Doubled number:", numbers);

let isActive: boolean = true;
isActive = false;
console.log("Is active:", isActive);

//greeting=1

//union types and any type
//union types allow a variable to hold multiple types
let orderStatus: 'processing' | 'shipped' | 'delivered' = 'processing';
orderStatus = 'shipped'; // valid
orderStatus = 'delivered'; // valid
// orderStatus = 'cancelled'; // invalid

let discount: number | string = 20;// can be a number or a string
discount='20%' // valid

//any type can hold any value
let randomValue: any = "Hello";
randomValue = 42; // valid          
randomValue = true; // valid


//array types and object types
//array types can be defined with specific types
let numbersArray: number[] = [1, 2, 3, 4, 5];
let mixedArray: (number | string)[] = [1, "two", 3, "four"];
console.log("Numbers Array:", numbersArray);
console.log("Mixed Array:", mixedArray);
//object types can be defined with specific properties
type User = {
    name: string;
    age: number;
    isActive: boolean;
    };
let user: User = {
    name: "John Doe",
    age: 30,

    isActive: true
};
console.log("User Object:", user);

let car: {brand: string; year: number} = {brand: "Toyota", year: 2020};
let bike: {brand: string; year: number} = {brand: "Yamaha", year: 2019};
console.log("Car Object:", car);
console.log("Bike Object:", bike);

let book={title: "TypeScript Basics", cost: 50};
let magazine={title: "Tech Today", cost: 5};
let newspaper={title: "Daily News", };
let products:{title: string; cost?: number}[] = [book, magazine, newspaper];
console.log("Products Array:", products);

//function params and function return types
//function parameters can have type annotations

function add(a: number, b: number): number {
    return a + b;
}

console.log("Sum:", add(5, 10));
//function return types can also be specified
function greet(name: string) {
    return `Hello, ${name}!`;
}
console.log(greet("Alice"));

let names: string[] = ["Alice", "Bob", "Charlie"];
function isNameInList(name: string): boolean {
    return names.includes(name);
}
console.log("Is 'Alice' in list?", isNameInList("Alice"));

let nameTocheck: string = "Bob";
if (isNameInList(nameTocheck)) {
    console.log(`${nameTocheck} is in the list.`);
}
else {
    console.log(`${nameTocheck} is not in the list.`);
}

//optional and default and rest parameters
//optional parameters can be defined with a question mark
function greetUser(name: string, age?: number): string {
    if (age) {
        return `Hello, ${name}! You are ${age} years old.`;
    }
    return `Hello, ${name}!`;
}
console.log(greetUser("Alice"));
console.log(greetUser("Bob", 25));

//default parameters can be defined with an equals sign
function multiply(a: number, b: number = 1): number {
    return a * b;
}
console.log("Multiplication with default parameter:", multiply(5));
console.log("Multiplication with custom parameter:", multiply(5, 2));

//rest parameters can be defined with three dots
function sumAll(...numbers: number[]): number {
    return numbers.reduce((acc, num) => acc + num, 0);
}
console.log("Sum of all numbers:", sumAll(1, 2, 3, 4, 5));

//challange parameters
function processInput(input :string|number){
    if(typeof input === 'string'){
        console.log(input.toUpperCase())
    }
    else{
        console.log(input * 2)
    }

}

processInput('hello')
processInput(45)

//objects as parameters and excess property checks
//objects can be passed as parameters with type annotations
function printUserInfo(user: { name: string; age: number; isActive?: boolean }) {
    console.log(`Name: ${user.name}, Age: ${user.age}, Active: ${user.isActive ?? 'Unknown'}`);
}
printUserInfo({ name: "Alice", age: 30 });
//excess property checks prevent passing extra properties
// printUserInfo({ name: "Bob", age: 25, isActive: true, extraProp: "extra" }); // Error: excess property

//challange

function processData(input:string|number,config:{reverse:boolean}={reverse:false}):string|number{
    if(typeof input==='number'){
        return input * input
    }
    else{
        return config.reverse ? input.toUpperCase().split('').reverse().join(''):input.toUpperCase();
    }

}
console.log(processData(10))
console.log(processData('hello'))
console.log(processData('hello',{reverse:true}))

//type alias and intersection types
//A type alias in TypeScript is a new name or shorthand for an existing type, making it easier to reuse complex types. However, it's important to note that it doesn't create a new unique type - it's just an alias.All the same rules apply to the aliased type, including the ability to mark properties as optional or readonly.
type user = {
    id:number;
    name:string;
    isActive:boolean;
}

let John:user={
    id:1,
    name:'jhon',
    isActive:false
}

function createUser(user:user):user{
    console.log(`hello there ${user.name.toUpperCase()}`)
    return user;
}

type Theme = 'light' | 'dark'; // Type alias for theme

let theme: Theme;
theme = 'light'; // This is valid
theme = 'dark'; // This is also valid

// Function that accepts the Theme type alias
function setTheme(t: Theme) {
  theme = t;
}

setTheme('dark'); // This will set the theme to 'dark'

//challenge

type Employee = { id: number; name: string; department: string };

type Manage = { id: number; name: string; employees: Employee[] };

type Staff = Employee | Manage;

function printStaffDetails(staff: Staff): void {
  if ('employees' in staff) {
    // it's a Manager
    console.log(`${staff.name} is a manager of ${staff.employees.length} employees.`);
  } else {
    // it's an Employee
    console.log(`${staff.name} is an employee in the ${staff.department} department.`);
  }
}

const alice: Employee = { id: 1, name: 'Alice', department: 'Sales' };
const steve: Employee = { id: 1, name: 'Steve', department: 'HR' };
const bob: Manage = { id: 2, name: 'Bob', employees: [alice, steve] };

printStaffDetails(alice); // ✅ Alice is an employee in the Sales department.
printStaffDetails(bob);   // ✅ Bob is a manager of 2 employees.

//In TypeScript, an intersection type (TypeA & TypeB) is a way of combining multiple types into one. This means that an object of an intersection type will have all the properties of TypeA and all the properties of TypeB. It's a way of creating a new type that merges the properties of existing types.
type book={name:string;id:number}
type discount = book & {discount:number}

let kindle:discount={ name:'Kindle', id:1, discount:10} //valid example
console.log("Kindle Book:", kindle);

//Type Alias - Computed Properties
//Computed properties in JavaScript are a feature that allows you to dynamically create property keys on objects. This is done by wrapping an expression in square brackets [] that computes the property name when creating an object.

const propName = 'age';

type Animals = {
  [propName]: number;
};

let tiger: Animals = { [propName]: 5 };
console.log("Tiger Age:", tiger[propName]);

//interface fundementals
//An interface in TypeScript is a way to define the structure of an object, including its properties and methods. It allows you to create a contract for classes or objects, ensuring they adhere to a specific structure.

interface Book {
  readonly isbn: number;
  title: string;
  author: string;
  genre?: string;
}

const deepWork: Book = {
  isbn: 9781455586691,
  title: 'Deep Work',
  author: 'Cal Newport',
  genre: 'Self-help',
};

deepWork.title = 'New Title'; // allowed
// deepWork.isbn = 654321; // not allowed

//interface methods
interface Books {
  readonly isbn: number;
  title: string;
  author: string;
  genre?: string;
  // method
  printAuthor(): void;
  printTitle(message: string): string;
  printSomething: (someValue: number) => number;
}

const deepWor: Books = {
  isbn: 9781455586691,
  title: 'Deep Work',
  author: 'Cal Newport',
  genre: 'Self-help',
  printAuthor() {
    console.log(this.author);
  },
  printTitle(message) {
    return `${this.title} ${message}`;
  },
  // first option
  // printSomething: function (someValue) {
  //   return someValue;
  // },
  // second option
  printSomething: (someValue) => {
    // "this" gotcha
    console.log(deepWork.author);
    return someValue;
  },
  // third option
  // printSomething(someValue) {
  //   return someValue;
  // },
  // alternative
  // printAuthor: () => {
  //   console.log(deepWork.author);
  // },
};
console.log(deepWor.printSomething(34));

deepWor.printAuthor();
const result = deepWor.printTitle('is an awesome book');
console.log(result);

//challenge
interface computer{
    readonly id:number;
    brand:string;
    ram:number;
    storage?:number;
    upgradeRam(newram:number):number;

}

const loki:computer={
    id:1,
    brand:'lenovo',
    ram:8,
    upgradeRam(anount){
        this.ram += anount;
        return this.ram;
    }
    
}

loki.storage = 512;

console.log(loki.upgradeRam(4)); // upgrades RAM by 4GB
console.log(loki);

//Interface - Merging, Extend, TypeGuard
//In TypeScript, interfaces can be merged, allowing you to define multiple interfaces with the same name, and TypeScript will combine their properties. This is useful for extending existing interfaces or adding new properties without modifying the original interface.
// Extending an interface in TypeScript is a way to create a new interface that inherits the properties and methods of an existing interface. You use the extends keyword to do this. When you extend an interface, the new interface will have all the members of the base interface, plus any new members that you add.

interface Person{
    name:string;
}

interface DogOwner extends Person{
    dogName:string;
}

interface Manager extends Person{
    managePeople():void;
    delegateTasks():void;
}

const employee: Person | DogOwner | Manager = getEmployee();
console.log(employee);


function getEmployee(): Person | DogOwner | Manager {
    const random = Math.random();
    if (random < 0.33){
        return {
            name:'John'
        }
    }
    else if (random < 0.66){
        return {
            name:'John',
            dogName:'Rex'
        }
    }
    else{
        return {
            name:'John',
             managePeople: () => console.log('Managing people...'),
            delegateTasks: () => console.log('Delegating tasks...'),
        }
    }
}

//tuples and enum 
//A tuple in TypeScript is a special type of array that allows you to define an array with a fixed number of elements, where each element can have a different type. Tuples are useful when you want to group related values together, but still maintain the ability to access them by index.

const nick:[number,string,boolean]=[1,'nick',true]

console.log(nick[1])
console.log(nick[2])

function getPerson(): [string, number] {
  return ['john', 25];
}

let randomPerson = getPerson();
console.log(randomPerson[0]); // Outputs: john
console.log(randomPerson[1]);

// let susan: [string, number] = ['susan', 25];
// susan[0] = 'bob';
// susan.push('some random value');

let susan: readonly [string, number] = ['susan', 25];
// susan[0] = 'bob';
// susan.push('some random value');
console.log(susan);

//enum is a special "class" that represents a group of constants (unchangeable variables). Enums allow you to define a set of named values, which can be used to represent a collection of related constants. Enums can be numeric or string-based.


//type Assertion , Type Unkonowwn and type Never
//Type assertion in TypeScript is a way to tell the compiler about the type of a variable when you have more information about its type than the compiler does. It's a way to override the inferred type and specify a more specific type for a variable. Type assertions are done using the "as" keyword or angle bracket syntax.

let someValue: unknown = "Hello, TypeScript!";
let strLength: number = (someValue as string).length; // Using 'as'     
// or
let strLength2: number = (<string>someValue).length; // Using angle brackets    
console.log("String Length:", strLength);

//Type unknown is a type-safe counterpart to any. It allows you to assign any value to it, but you must perform some type checking before performing operations on it. This makes it safer than any, as it prevents runtime errors by ensuring that the value is of the expected type before using it.
if (typeof someValue === 'string') {
    console.log("String Length with type check:", someValue.length);
}


//Type never is a type that represents values that never occur. It is used to indicate that a function will never return, or that a variable will never hold a value. This can be useful for functions that always throw an error or for cases where you want to ensure that a certain code path is unreachable.
function throwError(message: string): never {
    throw new Error(message);
}


//es6 modules

//Modules - Global Scope "Gotcha"
//If your TypeScript files aren't modules (i.e., they don't have any import or export statements), they're treated as scripts in the global scope. In this case, declaring the same variable in two different files would cause a conflict.

//tutorial.ts

let name = 'shakeAdnBake';

const susa = 'susan';

export let somethin = 'something';
//actions.ts

const sus = 'susan';

export const something = 'something';
//tsconfig.json

//"moduleDetection": "force",
//output
//tsconfig.json

//"module": "ESNext",
//Modules - Imports/Exports (including types)
export function sayHello(name: string): void {
  console.log(`Hello ${name}!`);
}

export let person = 'susan';

export type Student = {
  name: string;
  age: number;
};

const newStudent: Student = {
  name: 'peter',
  age: 24,
};

export default newStudent;
//import newStudent, { sayHello, person, type Student } from './actions';

sayHello('TypeScript');
console.log(person);
console.log(newStudent);

const anotherStudent: Student = {
  name: 'bob',
  age: 23,
};

console.log(anotherStudent);
//Modules - Javascript Files
//When you set "allowJs": true in your tsconfig.json, TypeScript will process JavaScript files and can infer types to a certain extent based on the structure and usage of your JavaScript code.

//However, TypeScript's ability to infer types from JavaScript is not as robust as when working with TypeScript files. For example, it might not be able to infer complex types or types that depend on runtime behavior.

//create example.js
//export someValue, import in tutorial
//  "allowJs": true,


//typeguarding
//Type guarding is a term in TypeScript that refers to the ability to narrow down the type of an object within a certain scope. This is usually done using conditional statements that check the type of an object.

//In the context of TypeScript, a type guard is some expression that performs a runtime check that guarantees the type in some scope.

type ValueType = string | number | boolean;

let value: ValueType;
const random = Math.random();
value = random < 0.33 ? 'Hello' : random < 0.66 ? 123.456 : true;

function checkValue(val: ValueType){
    if (typeof val === 'string'){
        console.log(val.toLowerCase())
        return;
    }
    if (typeof val === 'number'){
        console.log(val.toFixed(2))
        return;
    }
    console.log(`boolean value ${val}`);
    
}

checkValue(value);

//In TypeScript, equality narrowing is a form of type narrowing that occurs when you use equality checks like === or !== in your code
type Dog = { type: 'dog'; name: string; bark: () => void };
type Cat = { type: 'cat'; name: string; meow: () => void };
type Animal = Dog | Cat;

function makeSound(animal:Animal){
    if (animal.type === 'dog'){
        animal.bark();
    }else{
        animal.meow();
    }
}

makeSound({ type: 'dog', name: 'Buddy', bark: () => console.log('Woof!') });

//Truthy / falsy

function PrintLength(str:string|null|undefined){
    if (str){
        console.log(str.length);
        
    }else{
        console.log('no string provided');
        
    }
}

PrintLength('hello')
PrintLength(null)
PrintLength(undefined)

//The instanceof type guard is a way in TypeScript to check the specific class or constructor function of an object at runtime. It returns true if the object is an instance of the class or created by the constructor function, and false otherwise.
try {
  // Some code that may throw an error
  throw new Error('This is an error');
} catch (error) {
  if (error instanceof Error) {
    console.log('Caught an Error object: ' + error.message);
  } else {
    console.log('Caught an unknown error');
  }
}


function checkInput(input: Date | string): string {
  if (input instanceof Date) {
    return input.getFullYear().toString();
  }
  return input;
}

const year = checkInput(new Date());
const rando = checkInput('2020-05-05');
console.log(year);
console.log(rando);


//A type predicate is a function whose return type is a special kind of type that can be used to narrow down types within conditional blocks.

type Students = {
  name: string;
  study: () => void;
};

type Users = {
  name: string;
  login: () => void;
};

type Persons = Students | Users;

const randomPersons = (): Persons => {
  return Math.random() > 0.5
    ? { name: 'john', study: () => console.log('Studying') }
    : { name: 'mary', login: () => console.log('Logging in') };
};

const persons = randomPersons();

function isStudent(Persons:Persons):Persons is Students{
    return (persons as Students).study !== undefined;
}

if (isStudent(persons)) {
  persons.study(); // This is safe because TypeScript knows that 'person' is a Student.
} else {
  persons.login();
}


//generics
//Generics in TypeScript are a way to create reusable code components that work with a variety of types as opposed to a single one.

//In other words, generics allow you to write a function or a class that can work with any data type. You can think of generics as a kind of variable for types.
//
function createString(arg: string): string {
  return arg;
}
function createNumber(arg: number): number {
  return arg;
}

// Define a generic function
function genericFunction<T>(arg: T): T {
  return arg;
}

const someStringValue = genericFunction<string>('Hello World');
const someNumberValue = genericFunction<number>(2);

// Define a generic interface
interface GenericInterface<T> {
  value: T;
  getValue: () => T;
}

const genericString: GenericInterface<string> = {
  value: 'Hello World',
  getValue() {
    return this.value;
  },
};

//Generics - Promise Example
// A Promise in JavaScript (and thus TypeScript) is an object representing the eventual completion or failure of an asynchronous operation.

async function someFunc(): Promise<string> {
  return 'Hello World';
}

const results = someFunc();

//Generics - Generate Array
// generate an array of strings
function generateStringArray(length: number, value: string): string[] {
  let result: string[] = [];
  result = Array(length).fill(value);
  return result;
}

console.log(generateStringArray(3, 'hello'));

function createArray<T>(length: number, value: T): Array<T> {
  let result: T[] = [];
  result = Array(length).fill(value);
  return result;
}

let arrayStrings = createArray<string>(3, 'hello'); // ["hello", "hello", "hello"]
let arrayNumbers = createArray<number>(4, 100); // [100, 100, 100, 100]

console.log(arrayStrings);
console.log(arrayNumbers);

function pair<T, U>(param1: T, param2: U): [T, U] {
  return [param1, param2];
}

// Usage
let resul = pair<number, string>(123, 'Hello');
console.log(result); // Output: [123, "Hello"]

//Generics - Inferred Type and Type Constraints
function pairs<T, U>(param1: T, param2: U): [T, U] {
  return [param1, param2];
}

// Usage
let resulti = pairs(123, 'Hello');

//  const [name,setName] = useState('')
//  const [products,setProducts] = useState<Product[]>([])

// type constraint on the generic type T, generic type can be either a number or a string.

function processValue<T extends number | string>(value: T): void {
  console.log(value);
}

processValue('hello');
processValue(12);
//processValue(true);

//Generics - Type Constraints 2
type Car = {
  brand: string;
  model: string;
};

const cars: Car = {
  brand: 'ford',
  model: 'mustang',
};

type Product = {
  name: string;
  price: number;
};

const product: Product = {
  name: 'shoes',
  price: 1.99,
};

type Studenti = {
  name: string;
  age: number;
};

const Student: Studenti = {
  name: 'peter',
  age: 20,
};

// T extends Student is a type constraint on the generic type T. It means that the type T can be any type, but it must be a subtype of Student or Student itself. In other words, T must have at least the same properties and methods that Student has.

// function printName<T extends Student>(input: T): void {
//   console.log(input.name);
// }

// printName(student);

// function printName<T extends Student | Product>(input: T): void {
//   console.log(input.name);
// }

// printName(product);

// The extends { name: string } part is a type constraint on T. It means that T can be any type, but it must be an object that has at least a name property of type string.
// In other words, T must have at least the same properties and methods that { name: string } has.
function printName<T extends { name: string }>(input: T): void {
  console.log(input.name);
}

//printName(student);
printName(product);

//Generics - Default Value
interface StoreData<T = any> {
  data: T[];
}

const storeNumbers: StoreData<number> = {
  data: [1, 2, 3, 4],
};

const randomStuff: StoreData = {
  data: ['random', 1],
};

//main example
// data is located in the data property

/*const { data } = axios.get(someUrl);

axios.get<{ name: string }[]>(someUrl);

export class Axios {
  get<T = any, R = AxiosResponse<T>, D = any>(
    url: string,
    config?: AxiosRequestConfig<D>
  ): Promise<R>;
}

export interface AxiosResponse<T = any, D = any> {
  data: T;
  status: number;
  statusText: string;
  headers: RawAxiosResponseHeaders | AxiosResponseHeaders;
  config: InternalAxiosRequestConfig<D>;
  request?: any;
}*/

//fetch data and declaration files
//fetch data from an API endpoint and specify the expected response type using a generic type parameter.

const url = 'https://www.scourse-api.com/react-tours-project';

type Tour = {
    id: string;
  name: string;
  info: string;
  image: string;
  price: string;
}

async function fetchData(url: string): Promise<Tour[]> {
  try {
    const response = await fetch(url);

    // Check if the request was successful.
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: Tour[] = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    const errMsg =
      error instanceof Error ? error.message : 'there was an error...';
    console.error(errMsg);

    // throw error;
    return [];
  }
}

const tours = await fetchData(url);
tours.map((tour) => {
  console.log(tour.name);
});

//ZOD Library
//npm install zod
/*import { z } from 'zod';
import { z } from 'zod';
const url = 'https://www.course-api.com/react-tours-project';

const tourSchema = z.object({
  id: z.string(),
  name: z.string(),
  info: z.string(),
  image: z.string(),
  price: z.string(),
  somethign: z.string(),
});

// extract the inferred type
type Tour = z.infer<typeof tourSchema>;

async function fetchData(url: string): Promise<Tour[]> {
  try {
    const response = await fetch(url);

    // Check if the request was successful.
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const rawData: Tour[] = await response.json();
    const result = tourSchema.array().safeParse(rawData);
    if (!result.success) {
      throw new Error(`Invalid data: ${result.error}`);
    }
    return result.data;
  } catch (error) {
    const errMsg =
      error instanceof Error ? error.message : 'there was an error...';
    console.log(errMsg);

    // throw error;
    return [];
  }
}

const tours = await fetchData(url);
tours.map((tour) => {
  console.log(tour.name);
});*/

//Typescript Declaration File
//A TypeScript declaration file is a file with a .d.ts extension that contains type information about an existing JavaScript codebase. Declaration files are used to provide type information for libraries or modules that are written in plain JavaScript, allowing TypeScript to understand the types and structures of the code when it is used in a TypeScript project.
//Declaration files can be created manually or generated automatically using tools like the TypeScript compiler (tsc) or third-party tools like dts-gen or tsd-jsdoc.
//When you install a library using npm, it may come with its own declaration files. If  
//the library does not include declaration files, you can often find them on DefinitelyTyped, a repository of high-quality TypeScript type definitions for popular JavaScript libraries. You can install these type definitions using npm with the @types scope. For example, to install type definitions for the lodash library, you would run:
//npm install --save-dev @types/lodash


//classes
//Classes in JavaScript are a blueprint for creating objects. They encapsulate data with code to manipulate that data. Classes in JavaScript support inheritance and can be used to create more complex data structures.

//A constructor in a class is a special method that gets called when you create a new instance of the class. It's often used to set the initial state of the object.

class Book {
  title: string;
  author: string;
  constructor(title: string, author: string) {
    this.title = title;
    this.author = author;
  }
}

const deepWorks = new Book('deep work ', 'cal newport');

//Classes - Instance Property / Default Property
//The checkedOut property in Book class is an instance property (or member variable). It's not specifically set in the constructor, so it could also be referred to as a default property or a property with a default value.
class Booke {
  title: string;
  author: string;
  checkedOut: boolean = false;
  constructor(title: string, author: string) {
    this.title = title;
    this.author = author;
  }
}

const deepWorki = new Booke('deep work ', 'cal newport');
deepWorki.checkedOut = true;
// deepWork.checkedOut = 'something else';

/*Classes - Private and Public Modifiers
In TypeScript, the private and public modifiers are used to control the accessibility of class members (properties and methods). By default, all class members are

class Book {
  public readonly title: string;
  public author: string;
  private checkedOut: boolean = false;
  constructor(title: string, author: string) {
    this.title = title;
    this.author = author;
  }
  public checkOut() {
    this.checkedOut = this.toggleCheckedOutStatus();
  }
  public isCheckedOut() {
    return this.checkedOut;
  }
  private toggleCheckedOutStatus() {
    return !this.checkedOut;
  }
}

const deepWork = new Book('Deep Work', 'Cal Newport');
deepWork.checkOut();
console.log(deepWork.isCheckedOut()); // true
// deepWork.toggleCheckedOutStatus(); // Error: Property 'toggleCheckedOutStatus' is private and only accessible within class 'Book'.*/

/*Classes - Getters and Setters
Getters and setters are special methods in a class that allow you to control how a property is accessed and modified.They are used like properties, not methods, so you don't use parentheses to call them.
class Book {
  private checkedOut: boolean = false;
  constructor(public readonly title: string, public author: string) {}
  get info() {
    return `${this.title} by ${this.author}`;
  }

  private set checkOut(checkedOut: boolean) {
    this.checkedOut = checkedOut;
  }
  get checkOut() {
    return this.checkedOut;
  }
  public get someInfo() {
    this.checkOut = true;
    return `${this.title} by ${this.author}`;
  }
}

const deepWork = new Book('deep work', 'cal newport');
console.log(deepWork.info);
// deepWork.checkOut = true;
console.log(deepWork.someInfo);
console.log(deepWork.checkOut);*/

/*Classes - Implement Interface
In TypeScript, an interface is a way to define a contract for a certain structure of an object. This contract can then be used by a class to ensure it adheres to the structure defined by the interface.

When a class implements an interface, it is essentially promising that it will provide all the properties and methods defined in the interface. If it does not, TypeScript will throw an error at compile time.

interface IPerson {
  name: string;
  age: number;
  greet(): void;
}

class Person implements IPerson {
  constructor(public name: string, public age: number) {}

  greet() {
    console.log(
      `Hello, my name is ${this.name} and I'm ${this.age} years old.`
    );
  }
}

const hipster = new Person('shakeAndBake', 100);
hipster.greet();*/