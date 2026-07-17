// ===============================
// REFERENCIAS
// ===============================
const screens = document.querySelectorAll(".screen");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const dateBtn = document.getElementById("dateBtn");
const foodBtn = document.getElementById("foodBtn");
const calendar = document.getElementById("calendar");
const timeButtons = document.querySelectorAll(".time");
const foodButtons = document.querySelectorAll(".foodOption");
const badtzGif = document.getElementById("badtzGif");
const summaryDate = document.getElementById("summaryDate");
const summaryTime = document.getElementById("summaryTime");
const summaryFood = document.getElementById("summaryFood");

// ===============================
// VARIABLES
// ===============================
let selectedDate = "";
let selectedTime = "";
let selectedFood = "";

// ===============================
// CAMBIAR PANTALLAS
// ===============================
function showScreen(index){
    screens.forEach(screen => {
        screen.classList.remove("active");
    });
    screens[index].classList.add("active");
}

// ===============================
// CALENDARIO (Julio 2026)
// ===============================
const month = 6; // Julio (0-indexed)
const year = 2026;

const daysInMonth = new Date(year, month + 1, 0).getDate();

for(let day = 1; day <= daysInMonth; day++){
    const btn = document.createElement("button");
    btn.className = "day";
    btn.textContent = day;

    btn.addEventListener("click",()=>{
        document.querySelectorAll(".day").forEach(d=>{
            d.classList.remove("selected");
        });
        btn.classList.add("selected");

        // Formato seguro de texto ISO para evitar fallos de zona horaria con el día 31
        const mesFormateado = String(month + 1).padStart(2, '0');
        const diaFormateado = String(day).padStart(2, '0');
        const date = new Date(`${year}-${mesFormateado}-${diaFormateado}T00:00:00`);

        selectedDate = date.toLocaleDateString("es-MX",{
            weekday:"long",
            day:"numeric",
            month:"long"
        });
    });

    calendar.appendChild(btn);
}

// ===============================
// HORARIOS
// ===============================
timeButtons.forEach(btn=>{
    btn.addEventListener("click",()=>{
        timeButtons.forEach(b=>{
            b.classList.remove("selected");
        });
        btn.classList.add("selected");
        selectedTime = btn.innerText;
    });
});

// ===============================
// COMIDAS
// ===============================
foodButtons.forEach(btn=>{
    btn.addEventListener("click",()=>{
        foodButtons.forEach(b=>{
            b.classList.remove("selected");
        });
        btn.classList.add("selected");
        
        // Obtenemos limpiamente solo el texto de adentro del span
        selectedFood = btn.querySelector("span").innerText;
    });
});

// ===============================
// BOTÓN NO QUE ESCAPA
// ===============================
function moveNoButton(){
    const maxX = window.innerWidth - noBtn.offsetWidth - 30;
    const maxY = window.innerHeight - noBtn.offsetHeight - 30;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    // Mostrar el GIF burlón
    badtzGif.classList.remove("hidden");

    setTimeout(()=>{
        badtzGif.classList.add("hidden");
    }, 900);
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("touchstart",(e)=>{
    e.preventDefault();
    moveNoButton();
});

// ===============================
// BOTÓN SÍ
// ===============================
yesBtn.addEventListener("click",()=>{
    // Confeti de corazones al aceptar la salida
    confetti({
        particleCount:180,
        spread:90,
        origin:{y:0.6},
        shapes:["heart"],
        colors:[
            "#FF4D6D",
            "#FFB7C5",
            "#FFD6E0",
            "#FFFFFF"
        ]
    });

    setTimeout(()=>{
        showScreen(1);
    }, 700);
});

// ===============================
// PASAR A COMIDA
// ===============================
dateBtn.addEventListener("click",()=>{
    if(selectedDate==="" || selectedTime===""){
        alert("💕 Selecciona una fecha y una hora por fis.");
        return;
    }
    showScreen(2);
});

// ===============================
// PANTALLA FINAL
// ===============================
foodBtn.addEventListener("click",()=>{
    if(selectedFood===""){
        alert("🍴 Escoge algo rico jeje.");
        return;
    }

    summaryDate.textContent = selectedDate;
    summaryTime.textContent = selectedTime;
    summaryFood.textContent = selectedFood;

    confetti({
        particleCount:220,
        spread:120,
        origin:{y:.55},
        shapes:["heart"],
        colors:[
            "#FF4D6D",
            "#FFB7C5",
            "#FFFFFF"
        ]
    });

    showScreen(3);
});

// ===============================
// CORAZONES FLOTANTES
// ===============================
const hearts = document.getElementById("hearts");

function createHeart(){
    const heart = document.createElement("span");
    heart.className = "heartFloat";
    heart.innerHTML = "💖";
    heart.style.left = Math.random()*100+"vw";
    heart.style.animationDuration = (Math.random()*4+5)+"s";
    heart.style.fontSize = (Math.random()*20+18)+"px";

    hearts.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    }, 9000);
}
setInterval(createHeart, 400);

// ===============================
// EFECTO HUNDIRSE EN BOTONES
// ===============================
document.querySelectorAll("button").forEach(btn=>{
    btn.addEventListener("mousedown",()=>{
        btn.style.transform="scale(.95)";
    });
    btn.addEventListener("mouseup",()=>{
        btn.style.transform="";
    });
    btn.addEventListener("mouseleave",()=>{
        btn.style.transform="";
    });
});

// ===============================
// MENSAJE EN CONSOLA
// ===============================
console.log("💖 Hecho con mucho cariño para Leti.");
