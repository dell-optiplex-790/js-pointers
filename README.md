# JavaScript Pointers
## What is this?
This is a library that lets you use `Pointer` objects, which let you store data in a modifiable manner.
For example, you could use this if you want to write code like this:
```js
var x = 2;
function a(y) {
    y++;
}
a(x);
console.log('value: %d', x); // value: 2
```
With JS pointers, that is actually possible:
```js
var x = Pointer(2);
function a(y) {
    y.set(y + 1);
}
a(x);
console.log('value: %d', x); // value: 3
```
## How to import this library
* Browser: `<script src="pointer.js"></script>`.
* CommonJS: `var Pointer = require('./pointer.js');`
* ES modules: [not supported]
* Anywhere else: run the js file in your current context
## TypeScript
This library has a `pointer.d.ts` that you can use for type definitions.
## Documentation
Read the type definitions, it's not that hard. The `Pointer` constructor is of the type `PointerFunc`.