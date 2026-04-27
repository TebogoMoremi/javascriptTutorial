// const array = new Array("Tebogo", "Mpho", "Thabo", "Palesa", "Kabelo");
// array[array.length] = "Mokgadi";
// array.push("Modjadji");

// array.unshift("Manane");

// const cloneArray = array.slice();
// const secondCopy=[...cloneArray]
// let [first, second, third] = array;
// console.log(second);

// console.log(secondCopy)

// let first="happy";
// let second="sad";
// [first,second]=[second,first]

// console.log(2**32-1);


// let first=[1,2,3,4,5];
// let second=[6,7,8,9,10];
// let third=[11,12,13,14,15];

// first.fill(0,0,4); // index and length
// console.log(first);
const names=["Tebogo", "Mpho", "Thabo", "Palesa", "Kabelo"];

// console.log(names.includes("Tebogo"));

//indexof() abd lastindexof() are used to find the index of the first and last occurrence of a value in an array.   
// it gives the first occurrence of the first and return -1 if it doesnt find and thing.

// console.log(names.lastIndexOf("Tebogo"));

// reverse() method is used to reverse the order of the elements in an array. it modifies the original array and returns the reversed array.

// const reversedNames=names.reverse();
// console.log(reversedNames);
// console.log(names);

//sort() method is used to sort the elements of an array in place and returns the sorted array. it modifies the original array and returns the sorted array.
//methods converts the elements of the array to strings and then compares their sequences of UTF-16 code units values.
//the default sort order is ascending, built upon converting the elements into strings, then comparing their sequences of UTF-16 code units values.

// names.sort(function(a,b){
//    return a===b?0:a>b?-1:1;
// }) 
// console.log(names);
// let numbers=[2,3,4,5,6,10,8,9,10,1];  
// names.sort(function(a,b){
//     return a==b?0:a>b?-1:1;
// })
// console.log(names);

//splice() method is used to add or remove elements from an array. it modifies the original array and returns an array containing the removed elements. it takes three parameters: the starting index, the number of elements to remove, and the elements to add (optional).
//splice() method can be used to add elements to an array at a specific index, remove elements from an array, or replace elements in an array. it modifies the original array and returns an array containing the removed elements.
//splice(start, deleteCount, item1, item2, ...))
// console.log(names.splice(0,1));
// console.log(names);

//at() method is used to access the element at a specific index in an array. it takes a single parameter, which is the index of the element to access. it returns the element at the specified index, or undefined if the index is out of bounds. it can also take negative indices, which count from the end of the array.
// console.log(names.at(0));
// console.log(names.at(-5));

//copyWithin() method is used to copy a sequence of elements within an array to another position in the same array. it modifies the original array and returns the modified array. it takes three parameters: the target index, the start index, and the end index (optional).

let numbers=[1,2,3,4,5,6,7,8,9,10];
numbers.copyWithin(0,5,10);

//flat() method is used to flatten a nested array. it returns a new array with all sub-array elements concatenated into it recursively up to the specified depth. the default depth is 1, which means that it will only flatten one level of nesting. if you want to flatten all levels of nesting, you can use Infinity as the depth parameter.
// const nestedArray=[1,2,[3,4],[5,6,[7,8]]];
// const flattenedArray=nestedArray.flat(Infinity);
// console.log(flattenedArray);

//groupby() method is used to group the elements of an array based on a specified criterion. it returns an object where the keys are the group names and the values are arrays of the elements that belong to each group. it takes a callback function as a parameter, which is used to determine the group name for each element.
// {const people=[
//     {name:"Tebogo", age:30},
//     {name:"Mpho", age:25},
//     {name:"Thabo", age:20},
//     {name:"Thabo", age:30},
//     {name:"Palesa", age:25},
//     {name:"Kabelo", age:30}];

//     const groupedByAge=Object.groupBy(people,({age})=>
//     age>=30?"30 and above":"below 30");

//     console.log(groupedByAge);

// }

// let array=[1,2,3,4,5,6,7,8,9,10];
// let emptyArray=[];
// for(let i=0;i<array.length;i++){
//     emptyArray.push(array[array.length-1-i]);
    
// }
// console.log(emptyArray.join(" "));

//immutability is a concept in programming that refers to the idea that once a data structure is created, it cannot be changed. instead of modifying the original data structure, you create a new one with the desired changes. this can help to prevent bugs and make code easier to reason about, as it eliminates the possibility of unintended side effects from modifying shared data. in JavaScript, strings and numbers are immutable, while objects and arrays are mutable. however, you can create immutable versions of objects and arrays using libraries like Immutable.js or by using techniques like Object.freeze() or the spread operator to create new copies of the data structure with the desired changes.
//toSorted() method is used to sort the elements of an array and return a new array with the sorted elements. it does not modify the original array and returns a new array with the sorted elements. it takes a callback function as a parameter, which is used to determine the sort order of the elements. if no callback function is provided, the elements are sorted in ascending order based on their string representation.
// const sortedNames=names.toSorted(function(a,b){
//     return a===b?0:a>b?-1:1;
// })
// console.log(sortedNames);
// console.log(names);

//toReversed() method is used to reverse the order of the elements in an array and return a new array with the reversed elements. it does not modify the original array and returns a new array with the reversed elements.
// const reversedNames=names.toReversed();
// console.log(reversedNames);
// console.log(names);

//toSpliced() method is used to add or remove elements from an array and return a new array with the added or removed elements. it does not modify the original array and returns a new array with the added or removed elements. it takes three parameters: the starting index, the number of elements to remove, and the elements to add (optional).
// const splicedNames=names.toSpliced(0,1);
// console.log(splicedNames);
// console.log(names);

//with() method is used to create a new array with the specified element replaced at the specified index. it does not modify the original array and returns a new array with the specified element replaced at the specified index. it takes two parameters: the index of the element to replace and the new element to replace it with.
// const newNames=names.with(0,"Mokgadi");
// console.log(newNames);
// console.log(names);
// let array=[1,2,3,4,5];
// let newArray=array.with(1,10);
// console.log(newArray);
// console.log(array);

// learning about the array like

const arrayLike={
    0:"Tebogo",
    1:"Mpho", 
    length:2
};

console.log(arrayLike[0]);
console.log(arrayLike.length);

console.log(Array.isArray(arrayLike));
console.log(arrayLike instanceof Object);


function Args(){
    console.log(arguments);     
};

Args(1,2,3,4,5);

