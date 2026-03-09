/* CO4 – JavaScript Interactivity, DOM */

function login(){

let name=document.getElementById("name").value.trim();
let phone=document.getElementById("phone").value.trim();

/* CO3 – JavaScript Programming Essentials */

let namePattern=/^[A-Za-z ]+$/;
let phonePattern=/^[0-9]{10}$/;

if(!namePattern.test(name)){
alert("Name should contain only letters");
return;
}

if(!phonePattern.test(phone) || phone==="0000000000"){
alert("Enter a valid 10 digit phone number");
return;
}

/* CO4 – JavaScript Interactivity, DOM */

document.getElementById("loginPage").style.display="none";
document.getElementById("systemPage").style.display="block";

}


/* CO2 – Abstract Data Types */

const recommendations={
low:[
"Maintain your healthy routine",
"Continue physical activity",
"Stay hydrated"
],

moderate:[
"Take short breaks",
"Practice breathing exercises",
"Reduce screen time",
"Listen to calming music"
],

high:[
"Sleep at least 7-8 hours",
"Reduce workload immediately",
"Try meditation or yoga",
"Talk to a trusted person"
]
};


/* CO1 – Algorithm Analysis */

function calculateStress(){

let sleep=parseInt(document.getElementById("sleep").value);
let work=parseInt(document.getElementById("work").value);
let mood=document.getElementById("mood").value;

if(isNaN(sleep)||isNaN(work)){
alert("Please enter valid inputs");
return;
}

let score=0;

/* CO3 – JavaScript Programming Essentials */

if(sleep>=7) score+=0;
else if(sleep>=5) score+=1;
else score+=2;

if(work<=6) score+=0;
else if(work<=9) score+=1;
else score+=2;

if(mood==="happy") score+=0;
else if(mood==="neutral") score+=1;
else score+=2;

showResult(score);

}


/* CO3 – Stacks and Queues */

function showResult(score){

let level;
let suggestionList;
let color;

if(score<=2){
level="Low Stress";
suggestionList=recommendations.low;
color="green";
}

else if(score<=4){
level="Moderate Stress";
suggestionList=recommendations.moderate;
color="orange";
}

else{
level="High Stress";
suggestionList=recommendations.high;
color="red";
}

/* CO4 – Hash Based Data Structures */

let percentage=(score/6)*100;

let progressBar=document.getElementById("progressBar");
progressBar.style.width=percentage+"%";
progressBar.style.background=color;

let resultDiv=document.getElementById("result");

resultDiv.innerHTML=`
<h3 style="color:${color}">${level}</h3>
<p><strong>Stress Score:</strong> ${score}/6</p>
<h4>Recommendations:</h4>
<ul>
${suggestionList.map(item=>`<li>${item}</li>`).join("")}
</ul>
`;

}