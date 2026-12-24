// Write a program that:
// 1. Declares marks = 82 and uses if/else if/else to print a grade:
//    - 90 or above: A
//    - 75–89: B
//    - 60–74: C
//    - Below 60: Needs improvement
// 2. Uses a for loop to print numbers from 1 to 10.
// 3. Uses a loop to print only the even numbers from 1 to 10.
// 4. Uses continue to skip number 3 while printing numbers from 1 to 5.
// 5. Uses break to stop a loop when the counter reaches 4.


//Q1.

let marks = 82;

if(marks>=90){
    console.log("A");
}else if(marks>=75){
    console.log("B");
}else if(marks >=60){
    console.log("c");
}else{
    console.log("Need improvement");
};


//Q2.
for(let i=1;i<=10;i++){
console.log(i);
};

//Q3.
for(let i=1;i<=10;i++){
if(i%2==0){
    console.log(i);
}
};

//Q4.
for(let i=1;i<=5;i++){
  if(i==3) continue; 
console.log(i);
};

//Q5.
for(let i=1;i<=10;i++){
     if(i==4) break; 
console.log(i);
};