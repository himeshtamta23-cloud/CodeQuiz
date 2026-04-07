let language = localStorage.getItem("language");

let questions = {
  python: [
    { q: "Which keyword defines a function in Python?", options:["func","def","function","define"], ans:1 },
    { q: "Which symbol is used for comment?", options:["//","#","/*","--"], ans:1 },
    { q: "Which is immutable?", options:["list","set","tuple","dict"], ans:2 },
    { q: "2**3 =", options:["5","6","8","9"], ans:2 },
    { q: "Which loop is used for sequence?", options:["while","for","do","repeat"], ans:1 }
  ],
  java: [
    { q: "The values true and false in Java must be written in lowercase.", options:["True","False"], ans:1 },
    { q: "Which keyword creates object?", options:["class","new","this","create"], ans:1 },
    { q: "Which is not primitive?", options:["int","float","String","char"], ans:2 },
    { q: "Inheritance keyword?", options:["super","extends","this","new"], ans:1 },
    { q: "Loop runs at least once?", options:["for","while","do-while","foreach"], ans:2 }
  ],
  javascript: [
    { q: "Which declares variable?", options:["var","int","float","define"], ans:0 },
    { q: "Strict equality?", options:["=","==","===","!="], ans:2 },
    { q: "Popup function?", options:["msg()","show()","alert()","prompt()"], ans:2 },
    { q: "Single line comment?", options:["#","\<'!--!'\>","//","/*"], ans:2 },
    { q: "Which is not JS type?", options:["Number","Boolean","Character","String"], ans:2 }
  ]
};

let quiz = questions[language];
let index = 0;
let score = 0;
let selected = null;

const questionBox = document.getElementById("question");
const optionsBox = document.getElementById("options");

function loadQuestion(){
  selected = null;
  questionBox.innerText = quiz[index].q;
  optionsBox.innerHTML = "";

  quiz[index].options.forEach((opt, i)=>{
    let div = document.createElement("div");
    div.className = "option";
    div.innerHTML = `<span>${i+1}</span> ${opt}`;
    div.onclick = () => selectOption(div, i);
    optionsBox.appendChild(div);
  });
}

function selectOption(element, choice){
  document.querySelectorAll(".option").forEach(o=>o.classList.remove("selected"));
  element.classList.add("selected");
  selected = choice;
}

function submitAnswer(){
  if(selected === null){
    alert("Select an option");
    return;
  }

  if(selected === quiz[index].ans){
    score++;
  }

  index++;
  if(index < quiz.length){
    loadQuestion();
  } else {
    localStorage.setItem("score", score);
    window.location.href = "result.html";
  }
}


loadQuestion();