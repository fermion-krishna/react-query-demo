/* eslint-disable @typescript-eslint/no-unused-vars */

import React = require("react")


// - to return react component from function use React.JSX.Element
// - use React.ReactNode for children prop type
// - use React.ReactElement for specific react element type

// union types in typescript
// union types are used to define a variable that can hold multiple types
// example-
type UserProps = {
    name: string | number
}
type StatusProps = {
    status: 'loading' | 'success' | 'error'
}

// tuples in typescript
// tuples are fixed length arrays with specified types for each element
// example-
type NamesProps = {
    name: [string, number]
}
interface PersonProps {
    name: [firstName: string, lastName: string]
}

// React.CSSProperties
// Used to define inline styles in react
// example-
// function Button({ style }: {style: React.CSSProperties}): React.JSX.Element {}
//     return <button style={style}>Click Me</button>
// }

// Record type in typescript
// Used to define an object with specific key-value pairs
// example- Record<Keys, Type>
// - Keys: a union of string (or number or symbol) keys.
// - Type: the type of the value associated with each key.
// Mostly used for - Imagine you want to define an object where you know the keys in advance, and you want TypeScript to enforce the type of the values for each key.
// Basic example
type Role = "admin" | "user" | "guest";
const permissions: Record<Role, boolean> = {
  admin: true,
  user: true,
  guest: false,
};

// Typing childrens in react component
type Button1Props = {
    children: React.ReactNode
}
function Button1 ({ children }: Button1Props) {
    return <button>{children}</button>
}

// React.ReactNode vs React.JSX.Elememt

// Typing useState setter funtion
type Button2Props = {
    setCount: React.Dispatch<React.SetStateAction<number>>;
}
function Button2 ({ setCount }: Button2Props) {
    return <button>Click me!</button>
}
function App2() {
    const [count, setCount] = React.useState(0);
    return <Button2 setCount={setCount} />
}

// type alias vs interface alias
// 1. type - anything, not just object v/s interface - mostly used for object 
// 2. Can extend? type --> ✅ Yes (via intersections) v/s interface --> ✅ Yes (via extends)
// 3. Merge declarations? type --> ❌ No v/s interface --> ✅ Yes (declaration merging)
// 4. Complex types? type --> ✅ Great for unions, tuples, etc. v/s interface --> 🚫 Not ideal
// 5. Recommended? type --> ✅ Use type for general use, ⛔ no hard rule v/s interface --> ✅ Use interface for object shapes and OOP patterns

// Recommended to,
// ✅ Use interface when defining object/class shapes
// ✅ Use type when working with unions, intersections, functions, or more complex types

// type – Type Alias
// Used to create a new name (alias) for any type — primitive, object, function, union, etc.
// Example
type User = {
  name: string;
  age: number;
};
type Status = "success" | "error" | "loading";
type Point = [number, number];
type Callback = (data: string) => void;
// (👉 Super flexible!)

// interface – Object Interface
// Used to describe the shape of an object (or a class structure). More familiar to people from OOP backgrounds.
interface Users {
  name: string;
  age: number;
}
// We can extend
interface Admin extends Users {
  role: "admin";
}
// We can even do declaration merging:
interface Users {
  email: string;
}
// Now `User` has name, age, AND email!


// key difference between type and interface alias

// 1. extension / inheritance
// Both interface and type alias can extend/inherit, but syntax is different
// example (with interface)
interface A {
  a: string;
}
interface B extends A {
  b: string;
}
// example (with type)
type AB = { a: string };
type BA = AB & { b: string }; // using intersection (&)

// 2. declaration merging
// declaration merging is useful for extending types from third-party libs (like React or Express).
// only interface supports this
interface UserProp {
    name: string;
}
interface UserProp {
  age: number;
}
// ✅ Merged into:
interface UserProp {
    name: string;
    age: number;
}

// 3. Complex types
// Interfaces can't express unions, tuples, etc.
// only type can do this:
type Response = "ok" | "error" | 404 | 500;
type Points = [number, number];
type Callbacks = () => void;



// ComponentProps in Typescript
// ComponentProps<T> is a TypeScript utility that extracts the props type from a React component.
// If you want to know what props a component expects — without manually retyping them use it
// Example 1 (This gives you the built-in HTML input props, as used in JSX.)
type InputProps = React.ComponentProps<'input'>;
const MyInput = (props: InputProps) => {
    // Now MyInput accepts all native HTML input props (like onChange, type, value, etc.) — no need to retype them.
    return <input {...props} />;
};

// ✅ Example 2: Extracting props from another React component
// Let’s say you have a component:
const MyButton = ({ label, onClick }: { label: string; onClick: () => void }) => {
  return <button onClick={onClick}>{label}</button>;
};
// Now you want to reuse its props elsewhere:
type MyButtonProps = React.ComponentProps<typeof MyButton>;
// ✔️ You now have the same prop type as MyButton!
function MButton({ mybutton }: { mybutton: MyButtonProps }) {
    return <button>click me</button>
}
// use it like this
function App3() {
    return <MButton mybutton={{ label: 'dad', onClick: () => {} }}  />
}

// Utility -->	What it does
// ComponentProps<'tag'>  -->	Gets JSX props for HTML tag like 'button', 'div'
// ComponentProps<typeof Comp>  --> 	Gets props of a React component
// ComponentPropsWithRef<T>	--> Gets props including ref support
// ComponentPropsWithoutRef<T>   -->	Gets props excluding ref
// Omit, Pick, etc.	  -->  Used with these to modify/extend types cleanly



// spread or rest in react component
// MyButton.tsx
type ButtonProps = React.ComponentPropsWithoutRef<typeof Button1>;
export const MyButtons = ({ children, ...rest }: ButtonProps) => {
  return (
    <Button1 {...rest}>
      {children}
    </Button1>
  );
};


// intersection (&) and interface extends in TypeScript
// - Both intersection types (&) and interface extension (extends) are used to combine multiple types or interfaces into one.
// - But they work a little differently and have different use cases.

// intersection (&):
type AC = { name: string };
type BC = { age: number };
type Person = AC & BC;
// Person = { name: string; age: number }
// - This combines both AC and BC into one type — now Person must have both name and age.
// ✅ Works with:
// - Object types
// - Unions
// - Primitive types (yes, but rare in practice)
// Real example
type PropsA = { color: string };
type PropsB = { size: number };
type CombinedProps = PropsA & PropsB;
const Button10 = (props: CombinedProps) => {
  // props.color and props.size are available
  return <div>{props.color} - {props.size}</div>;
};


// interface (extends):
interface AD {
  name: string;
}
interface BD extends AD {
  age: number;
}
// - Now B has both name and age — just like intersection types, but with interface syntax.
// ✅ Used for:
// - Building object shapes
// - Class-like inheritance
// - React component props (common)
// Real example
interface PropsAD {
  color: string;
}
interface PropsBD extends PropsAD {
  size: number;
}
const Buttonn = (props: PropsBD) => {
  return <div>{props.color} - {props.size}</div>;
};


// Difference between interface extends and type intersection &
// | Feature                      | `interface extends`              | `type A & B`                        |
// | ---------------------------- | -------------------------------- | ----------------------------------- |
// | Use with                     | `interface` only                 | `type` (with objects, unions, etc.) |
// | Syntax                       | `interface B extends A {}`       | `type C = A & B`                    |
// | Merge declarations?          | ✅ Yes (interfaces can be merged) | ❌ No                                |
// | Use with unions / functions? | ❌ No                             | ✅ Yes                               |
// | Most common use case         | Object/class shapes              | Combining complex/varied types      |



// typing event handler function in react
const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
  console.log(event.currentTarget); // typed as HTMLButtonElement
};
<button onClick={handleClick}>Click Me</button>
 
const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  console.log(event.target.value); // typed as string
};
<input type="text" onChange={handleChange} />

// as const in typescript
// | Part                    | Meaning                                    |
// | ----------------------- | ------------------------------------------ |
// | `as const`              | Freeze values to be literal + readonly     |
// | `typeof buttonVariants` | Gives you the **type of the array**        |
// | `[number]`              | Access type of array **elements**          |
// | `typeof X[number]`      | Creates a union of all values in the array |


// typing useState
// typing useRef
// typing useContext
// omit utility
// 'as' type asertion


// generic easy
// generics in react

// function convertToArray<T>(input: T): T[] {
//     return [input];
// }

// const convertToArray = <T,>(input: T): T[] => [input];

// convertToArray(20);

// function getIndexofArrayItem<T>(array: T[], item: T) {
//     return array.findIndex(e  => e === item);
// }

// const arr = [30, 39, 93];
// getIndexofArrayItem(arr, 39);

// function createArrayPair<T, K>(input1: T, input2: K): [T, K] {
//     return [input1, input2];
// }

// createArrayPair('hello', 20); // ['hello', 20]


function Themes() {
    const [selectedTheme, setSelectedTheme] = React.useState('light');
    const themeOptions = ['light', 'dark', 'auto'];

    return (
        <section>
            <h1>Themes</h1>
            <ThemeOptions 
                onThemeClick={(theme) => setSelectedTheme(theme)}
                themeOptions={themeOptions}
                selectedTheme={selectedTheme}
            />
            <p>Selected Theme: <strong>{selectedTheme}</strong></p>
        </section>
    )
}

type ThemeOptionsProps<T> = {
    selectedTheme: T;
    themeOptions: T[];
    onThemeClick: (theme: T) => void;
}

function ThemeOptions<T>({themeOptions, selectedTheme, onThemeClick}: ThemeOptionsProps<T>) {
    return (
         <ul>
            {themeOptions.map((theme, index) => (
                <li key={index}>
                    <button onClick={() => onThemeClick(theme)} style={{ fontWeight: selectedTheme === theme ? 'bold' : 'normal' }}>{theme}</button>
                </li>
            ))}
        </ul>
    )
}

// index.d.ts v/s types.ts
// import type
// unknown type
// zod
// ts-reset library
// third party types --> '@types' / definitelyTyped
// tsconfig.json
// next-env.d.ts
