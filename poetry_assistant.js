var dictionary = [];
var pronunciation = [];
var reversed_pronunciation;
var userInput;
var userInputPronunciation;
var rhymes;
var userInputFound = false;
var syllable;


let fs = require("fs");

function readFile(file){
    var data = fs.readFileSync(file, 'utf8'); //Implementation according to the library https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
    data = data.split('\n');
    return data;
}

var data = readFile('pronunciation.txt'); //initialize an array with words in the txt file. Data set taken from CMU Pronouncing Dictionary http://www.speech.cs.cmu.edu/cgi-bin/cmudict
// vowels carry a lexical stress marker:
// 0    — No stress
// 1    — Primary stress
// 2    — Secondary stress
console.log(data)

//Separate the data from the file into the words array and their pronunciation array
for(var i = 0; i < data.length; i++){
    var element1 = data[i].split(" ", 1);
    var element2 = data[i].slice(element1[0].length);
    dictionary.push(element1[0]);
    pronunciation.push(element2);
}

reversed_pronunciation = pronunciation.slice(); // copy of the dictionary array for reversing the words

reversed_pronunciation = reverseWords(reversed_pronunciation);

askUser();
findRhymes();
generateOutput();

//Reversing each word in the dictionary using Stacks 
function reverseWords(arr){
    for(var i = 0; i < arr.length; i++){ 
        var stack = new Stack();
        var word = arr[i];
        for(var j = 0; j < word.length; j++){
            stack.push(word[j]);
        }
        var reverse = "";
        for(var k = 0; k < word.length; k++){
            reverse+=stack.pop();
        }
        arr[i] = reverse;
    }

    return arr;
}
//Finding the rhymes
function findRhymes(){
    rhymes = [];
    syllable = [];

    for(var i = 0; i < reversed_pronunciation.length; i++){
        var word = reversed_pronunciation[i];
        var length = word.length;

        if(userInput != dictionary[i]){
            l = 0;
            while (l < length){
            
                if((word[l] === "1" || word[l] === "2") &&  //stress on the vowel
                (userInputPronunciation[l] === "1" || userInputPronunciation[l] === "2")){
                    if(word.slice(l + 1, l + 3) == userInputPronunciation.slice(l + 1, l + 3)){ //compare the next 2 letters (i.e. the vowel) if it matches
                        rhymes.push(dictionary[i]);
                        syllable.push(syllableCounter(pronunciation[i]));        
                    }
                    break;
                }
    
                if(word[l] != userInputPronunciation[l]){
                    break;
                }

                l++;
            }
        }
    }
}

function syllableCounter(pronunciationString){
    var counterSyllable = 0;
    for(var i = 0; i < pronunciationString.length; i++){
        if(pronunciationString[i] === "0" || pronunciationString[i] === "1" || pronunciationString[i] === "2"){
            counterSyllable++;
        }
    }
    return counterSyllable;
}

//Printing the output to the console
function generateOutput(){
    if(rhymes.length != 0){
        BubbleSort();
        var curr = syllable[0];
        var string = "\n The rhymes for the word \"" + userInput + "\" with ";
        var temp = rhymes[0];
        for(var i = 1; i < syllable.length; i++){
            if (syllable[i] == curr){
                temp = temp.toLowerCase() + ', ' + rhymes[i].toLowerCase();            
            }
            else {            
                console.log(string  + curr + "-SYLLABLE(S) are: " + temp.toLowerCase());
                temp = rhymes[i];
                curr = syllable[i];
            }
    
        }
        console.log(string  + curr + "-SYLLABLE(S) are: " + temp.toLowerCase() + "\n");
    }
    else{
        console.log("There are no rhymes found!");
    }

}

//Asking the user for input
function askUser(){
    while(!userInputFound){
        //Start of code from https://www.codecademy.com/article/getting-user-input-in-node-js adapted per needs of poetry-assistant
        var prompt = require('prompt-sync')();
        if(userInput == null){
            userInput = prompt("Please provide a word: ");
        }
        else{
            userInput = prompt("The word was not found. Please provide another word: ");
        }

        userInput = userInput.toUpperCase();
        //End of code from https://www.codecademy.com/article/getting-user-input-in-node-js adapted per needs of poetry-assistant

        for(var i = 0; i < dictionary.length; i++){
            if(userInput == dictionary[i]){
                    userInputPronunciation = reversed_pronunciation[i];
                    userInputFound = true;
                    break;
            }
        }
    }
}

//Stack (LIFO) implemented as per content taught in the lectures
function Stack() {
    this.stackList = new LinkedList();
    this.push = function (value){
        return this.stackList.addElementStart(value);
    }
    this.pop = function (){
        return this.stackList.removeElementStart();
    }
}

function LinkedList() {
    this.head = null;
    this.length = 0;

    this.isEmpty = function(){
        return this.length === 0;
    }
    this.addElementStart = function(data){
        var node = new Node(data);

        if(!this.isEmpty()){
            node.pointer = this.head;
        }
        this.head = node;
        this.length++;
    }
    this.removeElementStart = function(){
        if(this.isEmpty()){
            return null;
        }
        else{
            var returnedValue = this.head.data;
            this.head = this.head.pointer;
            this.length--;
            return returnedValue;
        }
    }
}

function Node(data) {
    this.data = data;
    this.pointer = null;
}

//Bubble Sort implementation from the lecture adapted to cover 2 arrays simultaneously
function BubbleSort() {
	var length = syllable.length;
	for (var i = 0; i < length - 1; i++) {
		var counter = 0;
		for (var j = 0; j < length - 1; j++) {
			if (syllable[j+1]<syllable[j]) {
				swap(syllable, j, j + 1);
                swap(rhymes, j, j + 1);
				counter++;
			}
		}
		if (counter === 0) {
			break;
		}
	}
}

function swap(array, index1, index2) {
	var x = array[index2];
	array[index2] = array[index1];
	array[index1] = x;
}

