const _ = {
  clamp(number, lower, upper) {
    let lowerClampedValue = Math.max(number, lower); // clamps the number by the lower bound - returns the maximum number btw the number and lower bound
    let clampedValue = Math.min(lowerClampedValue, upper); // Clamps the value of the lower clamped value with the upper bound
    return clampedValue;
  },

  // The inRange Method
  inRange(number, start, end) {
    if (end === undefined) {
      end = start;
      start = 0;
    }
    if (start > end) {
      const saveEndValue = end;
      end = start;
      start = saveEndValue;
    }

    if (number < start) {
      return false;
    } else if (number >= end) {
      return false;
    } else {
      return true;
    }
  },

  // The .words() method
  words(str) {
    const finalWords = str.split(" ");
    return finalWords;
  },

  // The .pad() method
  pad(string, length) {
    if (string.length >= length) {
      return string;
    }
    let lengthDiff = length - string.length;
    let startPaddingAmount = Math.floor(lengthDiff / 2);
    let endPaddingAmount = lengthDiff - startPaddingAmount;

    // Set an empty string for original padding
    let originalPadding = " ";
    let startPadding = originalPadding.repeat(startPaddingAmount);
    let endPadding = originalPadding.repeat(endPaddingAmount);

    return startPadding + string + endPadding;
  },

  // The .has() method
  has(obj, key) {
    const hasValue = key in obj;
    return hasValue;
  },

  // The .invert() method
  invert(object) {
    const invertedObject = {}; // The inverted object
    // to iterate through each key in the provided object
    for (let key in object) {
      const originalValue = object[key];
      invertedObject[originalValue] = key;
    }

    return invertedObject;
  },

  // The .findKey() method
  findKey(obj, func) {
    // To iterate throught each key / value pair in the object
    for (let key in obj) {
      if (func(obj[key])) {
        return key;
      } else {
        return undefined;
      }
    }
  },

  // Implementing the .drop() utility method
  drop(array, number) {
    if (typeof number === "undefined") {
      number = 1;
    }
    const newArray = array.slice(number);
    return newArray;
  },


  // Implementing the .dropWhile utility method
  dropWhile(arr, func){
    const dropNumber = arr.findIndex((element, index) => {
      return !(func(element, index, arr));
    })
    const droppedArray = this.drop(arr, dropNumber);
    return droppedArray;
  },

  // Implementing the .chunk() method
  chunk(array, size){
    if (typeof size === 'undefined'){
      size = 1;
    }
    const arrayChunks = [];
    for (let i = 0; i < array.length; i+=size){
      const arrayChunk = array.slice(i, i + size);
      arrayChunks.push(arrayChunk);
    };
    return arrayChunks;
  }
  
};

// Do not write or modify code below this line.
module.exports = _;
