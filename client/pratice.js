// // const greet = function() {
// //     return "hello world"
// // } this is how your write a function as
// function greet() {
//     return 'hello world';
// }

// //6 kayu
// function duplicateEncode(word){
//     // Convert the word to lowercase and split it into an array of characters
//     const chars = word.toLowerCase().split('')
//     // Create a map to count occurrences of each character
//     const charcount = {}; //hasmap
//     // Iterate through the characters and count their occurrences
//     chars.forEach(char => {
//         charcount[char] = (charcount[char] || 0) + 1;
//     });
//     return chars.map(char => (charcount[char] > 1 ? ')' : '(')).join('');
// }
// duplicateEncode("din")//should return ")())())" because 'd' appears once, 'i' appears once, and 'n' appears twice.

//6 kayu
function encrypt(text, n) {
    if (text === null || n <= 0) {
        return text;
    }
    let result = text;
    for (let i = 0; i<n ; i++) {
        let odd = '';
        let even = ''
        for (let j = 0; j < result.length; j++) {
            if (j%2===0) {
                odd += result[j];
            } else {
                even += result[j];
            }
        }
        result = even + odd;
    }
    return result;

}

function decrypt(encryptedText, n) {
    if (encryptedText === null || n<=0) {
        return encryptedText;
    }
    let result = encryptedText;
    for (let i = 0; i<n ; i++) {
        const half = Math.ceil(result.length/2);
        let even = result.slice(0,half);
        let odd = result.slice(half);
        result = '';
        for (let j=0;j<even.length || j<odd.length; j++) {
            if (j<odd.length) {
                result += odd[j];
            }
            else {
                result += even[j];
            }
        
        }
        
    }
    return result;

}