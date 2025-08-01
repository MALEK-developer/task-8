let appVar = document.querySelector('.apply');
let nameVar = document.querySelector('.name');
let ageVar = document.querySelector('.age');
let dropVar = document.querySelector('.drop');
let whileVar = document.querySelector('.while');
let dowhileVar = document.querySelector('.dowhile');
let forVar = document.querySelector('.for');
let textVar = document.querySelector('.text');

appVar.addEventListener('click', () => {
    if (nameVar.value === '' && ageVar.value === '' && dropVar.value === '') {
        alert('Enter Value : ');
    }
    else {
        let a = prompt('Enter Exparience : ');
        alert(`Your Age is : ${ageVar.value} \n And Good Experiance of : ${a}`);
    }
    switch (true) {
        case (dropVar.value === 'Designer'):
            alert('Design isn’t just what I do — it’s how I express ideas, solve problems, and shape experiences. My career as a designer is driven by curiosity, creativity, and a passion for meaningful visuals.');
            break;
        case (dropVar.value === 'Developer'):
            alert('As a developer, I turn ideas into interactive, functional solutions through clean and efficient code. My passion lies in building user-friendly applications that make a real-world impact.');
            break;
        case (dropVar.value === 'Manager'):
            alert('As a manager, I lead with strategy, empathy, and clear communication to drive team success. My focus is on aligning goals, optimizing performance, and delivering impactful results.');
            break;
    }
});

whileVar.addEventListener('click', () => {
    let i = 1;
    while (i <= 5) {
        textVar.innerHTML += `Keep learning... <nr>`;
        i++;
    }
});

dowhileVar.addEventListener('click', () => {
    let i = 1;
    do {
        alert('You Can Do it.')
        i++;
    } while (i > 5);
});

forVar.addEventListener('click', () => {
    for (let i = 3; i > 0; i--) {
        console.log(i);
    }
});