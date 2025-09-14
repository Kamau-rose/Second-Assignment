const task3Element = document.getElementById('task-3');
function message(){

    alert('This is empty');
}

function myName(name){
    alert('name');
}
message();
myName('Rose');
statement('I', 'love', 'rice');

function statement(a, b, c){
alert(a + " " + b + " " + c);
} 
task3Element.addEventListener('click',message);