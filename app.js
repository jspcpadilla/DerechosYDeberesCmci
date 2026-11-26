const chapters = [
  {
    title: "Mi visita a NeuroDesarrollo",
    subtitle: "Luna llega a su cita en Centro Médico Cognitivo e Investigación.",
    scenes: [
      {
        image: "assets/escena-1-1.jpeg",
        title: "Me reciben con respeto",
        bubbles: [
          ["SOFÍA", "Hola, Luna. Soy Sofía, tu terapeuta. Te voy a explicar cómo te voy a cuidar.", "sofia"],
          ["LUNA", "Aquí me llaman por mi nombre. Todas las personas merecemos respeto.", "luna"]
        ]
      },
      {
        image: "assets/escena-1-2.jpeg",
        title: "Mi voz cuenta",
        bubbles: [
          ["LUNA", "Me siento nerviosa. ¿Puedo mostrarlo en un dibujo? ¿Puede quedarse mi mamá?", "luna"],
          ["SOFÍA", "Claro, puedes señalar cómo te sientes. Hablemos de cómo te gustaría que te acompañe.", "sofia"]
        ]
      },
      {
        image: "assets/escena-1-3.jpeg",
        title: "Puedo preguntar",
        bubbles: [
          ["LUNA", "¿Para qué es esta actividad? Quiero entenderla antes de decir qué pienso.", "luna"],
          ["SOFÍA", "Te lo explico paso a paso. Tu opinión cuenta en las decisiones sobre tu cuidado.", "sofia"]
        ]
      }
    ]
  },
  {
    title: "Puedo pedir ayuda",
    subtitle: "Luna aprende qué puede hacer durante y después de su cita.",
    scenes: [
      {
        image: "assets/escena-2-1.jpeg",
        title: "Tengo derecho a la privacidad",
        bubbles: [
          ["LUNA", "Hay algo que quiero hablar en privado.", "luna"],
          ["SOFÍA", "Cuidamos tu cuerpo y lo que nos cuentas. Si estás en peligro, buscaremos ayuda para protegerte.", "sofia"]
        ]
      },
      {
        image: "assets/escena-2-2.jpeg",
        title: "Sé qué hacer al salir",
        bubbles: [
          ["SOFÍA", "Antes de irte, repasemos qué harás en casa, cuándo pedir ayuda y cuándo volver.", "sofia"],
          ["LUNA", "¡Ahora puedo explicárselo a mi mamá!", "luna"]
        ]
      },
      {
        image: "assets/escena-2-3.jpeg",
        title: "Puedo decir qué pasó",
        bubbles: [
          ["LUNA", "Si algo no me gusta, ¿puedo contarlo en Atención al Usuario?", "luna"],
          ["RECEPCIÓN", "Sí. Tu atención sigue. También te explicamos cómo pedir copia de tu historia clínica con ayuda de un adulto.", "recepcion"]
        ],
        note: "Sofía agrega: «Participar en un estudio es voluntario. Puedes decir que no y seguir recibiendo atención»."
      }
    ]
  },
  {
    title: "Así ayudo a cuidarme",
    subtitle: "Luna practica sus deberes con apoyo de los adultos.",
    scenes: [
      {
        image: "assets/escena-3-1.jpeg",
        title: "Cuento cómo me siento",
        bubbles: [
          ["LUNA", "Hoy me dolió la barriga.", "luna"],
          ["MAMÁ", "Gracias por contarlo. Yo ayudo al equipo diciendo qué medicinas tomaste.", "mama"]
        ]
      },
      {
        image: "assets/escena-3-2.jpeg",
        title: "Participo y aviso si algo cuesta",
        bubbles: [
          ["LUNA", "Quiero intentar la actividad. Si me cuesta o me duele, te lo cuento.", "luna"],
          ["SOFÍA", "Bien. Vamos a revisar juntas qué podemos cambiar.", "sofia"]
        ]
      },
      {
        image: "assets/escena-3-3.jpeg",
        title: "Respeto a los demás y cuido el lugar",
        bubbles: [
          ["LUNA", "Espero mi turno, trato bien a los demás y guardo lo que usé.", "luna"],
          ["MAMÁ", "Yo te ayudo a llegar a tiempo y aviso si no podemos venir.", "mama"]
        ]
      }
    ]
  }
];

const questions = [
  {
    q: "Luna está nerviosa. ¿Qué puede hacer para contar cómo se siente?",
    options: [
      ["A", "Guardárselo y no decir nada."],
      ["B", "Mostrarlo con un dibujo o señalar cómo se siente."],
      ["C", "Dejar que otra persona decida por ella."]
    ],
    correct: 1,
    good: "¡Muy bien! Luna puede expresarse de una forma que le resulte cómoda."
  },
  {
    q: "Si algo incomoda a Luna, ¿qué puede hacer?",
    options: [
      ["A", "Contarlo y pedir ayuda."],
      ["B", "Esperar hasta olvidarlo."],
      ["C", "No hablarlo con nadie."]
    ],
    correct: 0,
    good: "¡Correcto! Puede contarlo en Atención al Usuario y recibir orientación."
  },
  {
    q: "¿Cuál es una forma de cuidar el lugar?",
    options: [
      ["A", "Dejar los materiales donde estén."],
      ["B", "No esperar el turno de los demás."],
      ["C", "Tratar bien a los demás y guardar lo que usó."]
    ],
    correct: 2,
    good: "¡Excelente! Cuidar los materiales y respetar a los demás también ayuda."
  }
];

let currentChapter = 0;
let currentQuestion = 0;

const scenesEl = document.querySelector("#scenes");
const chapterTitle = document.querySelector("#chapterTitle");
const chapterSubtitle = document.querySelector("#chapterSubtitle");
const progressText = document.querySelector("#progressText");
const progressBar = document.querySelector("#progressBar");
const prevChapter = document.querySelector("#prevChapter");
const nextChapter = document.querySelector("#nextChapter");

function renderChapter() {
  const chapter = chapters[currentChapter];
  chapterTitle.textContent = chapter.title;
  chapterSubtitle.textContent = chapter.subtitle;
  progressText.textContent = `${currentChapter + 1} de ${chapters.length}`;
  progressBar.style.width = `${((currentChapter + 1) / chapters.length) * 100}%`;

  document.querySelectorAll(".tab").forEach((tab, i) => {
    tab.classList.toggle("active", i === currentChapter);
  });

  scenesEl.innerHTML = chapter.scenes.map((scene, i) => `
    <article class="scene" style="animation-delay:${i * 80}ms">
      <img src="${scene.image}" alt="${scene.title}">
      <div class="scene-content">
        <h3>${scene.title}</h3>
        ${scene.bubbles.map(([speaker,text,kind]) => `
          <div class="bubble ${kind}">
            <span class="speaker">${speaker}</span>
            ${text}
          </div>
        `).join("")}
        ${scene.note ? `<div class="bubble sofia"><span class="speaker">SOFÍA</span>${scene.note}</div>` : ""}
      </div>
    </article>
  `).join("");

  prevChapter.disabled = currentChapter === 0;
  nextChapter.textContent = currentChapter === chapters.length - 1 ? "Volver al inicio ↑" : "Siguiente capítulo →";
}

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    currentChapter = Number(tab.dataset.chapter);
    renderChapter();
    document.querySelector("#story").scrollIntoView({behavior:"smooth", block:"start"});
  });
});

prevChapter.addEventListener("click", () => {
  if (currentChapter > 0) {
    currentChapter--;
    renderChapter();
    document.querySelector("#story").scrollIntoView({behavior:"smooth", block:"start"});
  }
});

nextChapter.addEventListener("click", () => {
  if (currentChapter < chapters.length - 1) {
    currentChapter++;
    renderChapter();
    document.querySelector("#story").scrollIntoView({behavior:"smooth", block:"start"});
  } else {
    document.querySelector(".hero").scrollIntoView({behavior:"smooth"});
  }
});

document.querySelectorAll("[data-scroll]").forEach(btn => {
  btn.addEventListener("click", () => document.getElementById(btn.dataset.scroll).scrollIntoView({behavior:"smooth"}));
});

const modalData = {
  respeto: ["💗","Me reciben con respeto","Aquí me llaman por mi nombre. Todas las personas merecemos respeto."],
  voz: ["🗣️","Mi voz cuenta","Puedes señalar cómo te sientes, hacer preguntas y expresar tu opinión sobre tu cuidado."],
  privacidad: ["🔐","Mi privacidad importa","Hay cosas que puedes querer hablar en privado. Tu cuerpo y lo que cuentas deben ser cuidados."],
  ayuda: ["🤝","Puedo pedir ayuda","Si algo no te gusta o te incomoda, puedes contarlo y pedir orientación."],
  cuidado: ["🩷","Cuido mi salud","Cuenta cómo te sientes, participa en las actividades y avisa si algo cuesta o duele."],
  lugar: ["🌈","Cuido el lugar","Espera tu turno, trata bien a los demás y guarda lo que usaste."]
};

const modal = document.querySelector("#modal");
document.querySelectorAll(".learn-card").forEach(card => {
  card.addEventListener("click", () => {
    const [icon,title,text] = modalData[card.dataset.modal];
    document.querySelector("#modalIcon").textContent = icon;
    document.querySelector("#modalTitle").textContent = title;
    document.querySelector("#modalText").textContent = text;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden","false");
  });
});
document.querySelectorAll("[data-close-modal]").forEach(el => el.addEventListener("click", closeModal));
function closeModal(){ modal.classList.remove("open"); modal.setAttribute("aria-hidden","true"); }

function renderQuestion() {
  const q = questions[currentQuestion];
  document.querySelector("#quizQuestion").textContent = q.q;
  document.querySelector("#quizFeedback").textContent = "";
  document.querySelector("#nextQuestion").classList.add("hidden");
  document.querySelector("#quizOptions").innerHTML = q.options.map(([letter,text],i) => `
    <button class="option" data-answer="${i}">
      <strong>${letter}</strong><br>${text}
    </button>
  `).join("");

  document.querySelectorAll(".option").forEach(btn => {
    btn.addEventListener("click", () => {
      const answer = Number(btn.dataset.answer);
      document.querySelectorAll(".option").forEach(b => b.disabled = true);
      if (answer === q.correct) {
        btn.classList.add("correct");
        document.querySelector("#quizFeedback").textContent = "⭐ " + q.good;
      } else {
        btn.classList.add("wrong");
        document.querySelector("#quizFeedback").textContent = "💡 Casi. Mira de nuevo la historia y piensa en lo que Luna puede hacer para participar y pedir ayuda.";
        document.querySelector(`.option[data-answer="${q.correct}"]`).classList.add("correct");
      }
      document.querySelector("#nextQuestion").classList.remove("hidden");
    });
  });
}
document.querySelector("#nextQuestion").addEventListener("click", () => {
  currentQuestion = (currentQuestion + 1) % questions.length;
  renderQuestion();
});
renderChapter();
renderQuestion();
