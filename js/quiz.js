// --- Evaluación Quiz Power BI ---
const quizData = [
    {
        question: "¿Qué es Microsoft Power BI?",
        options: [
            "Un procesador de texto de Microsoft",
            "Una herramienta para crear presentaciones",
            "Una plataforma de análisis y visualización de datos",
            "Un sistema operativo"
        ],
        answer: "Una plataforma de análisis y visualización de datos"
    },
    {
        question: "¿Cuál es la función principal de Power BI Desktop?",
        options: [
            "Publicar informes en la nube",
            "Diseñar y crear modelos de datos y reportes en el equipo local",
            "Administrar usuarios y licencias",
            "Crear bases de datos relacionales"
        ],
        answer: "Diseñar y crear modelos de datos y reportes en el equipo local"
    },
    {
        question: "¿Qué componente se usa para transformar y limpiar datos en Power BI?",
        options: [
            "Power Query",
            "Power Point",
            "Power Shell",
            "Power Service"
        ],
        answer: "Power Query"
    },
    {
        question: "¿Cuál de las siguientes opciones NO es una visualización típica en Power BI?",
        options: [
            "Gráfico de barras",
            "Gráfico de columnas",
            "Gráfico circular",
            "Editor de texto enriquecido"
        ],
        answer: "Editor de texto enriquecido"
    },
    {
        question: "¿Qué permite la vista de Modelo en Power BI Desktop?",
        options: [
            "Editar el código fuente del sistema",
            "Configurar relaciones entre tablas y revisar el modelo de datos",
            "Cambiar el idioma de la interfaz",
            "Exportar el informe a PDF"
        ],
        answer: "Configurar relaciones entre tablas y revisar el modelo de datos"
    },
    {
        question: "¿Para qué sirve un segmentador (slicer) en un dashboard?",
        options: [
            "Para ordenar las columnas de una tabla",
            "Para filtrar interactivamente los datos de varias visualizaciones",
            "Para cambiar el tema de colores del informe",
            "Para insertar imágenes en el reporte"
        ],
        answer: "Para filtrar interactivamente los datos de varias visualizaciones"
    },
    {
        question: "¿Cuál es el flujo de trabajo recomendado en Power BI?",
        options: [
            "Visualizar → Modelar → Transformar → Obtener datos",
            "Obtener datos → Transformar → Modelar → Visualizar",
            "Modelar → Obtener datos → Visualizar → Transformar",
            "Transformar → Visualizar → Obtener datos → Modelar"
        ],
        answer: "Obtener datos → Transformar → Modelar → Visualizar"
    },
    {
        question: "¿Qué diferencia hay entre Power BI Desktop y Power BI Service?",
        options: [
            "Desktop se usa para diseñar reportes y Service para publicarlos y compartirlos en la nube",
            "Service se instala en el computador y Desktop solo funciona en línea",
            "No existe ninguna diferencia, son lo mismo",
            "Desktop solo sirve para Excel"
        ],
        answer: "Desktop se usa para diseñar reportes y Service para publicarlos y compartirlos en la nube"
    },
    {
        question: "¿Qué tipo de archivo se utiliza con frecuencia como fuente de datos en Power BI?",
        options: [
            "Archivos .docx",
            "Archivos .xlsx o .csv",
            "Archivos .mp4",
            "Archivos .zip"
        ],
        answer: "Archivos .xlsx o .csv"
    },
    {
        question: "¿Qué es un dashboard en Power BI?",
        options: [
            "Una colección de visualizaciones e indicadores que resumen la información clave",
            "Un conjunto de archivos comprimidos",
            "Un algoritmo para limpiar datos",
            "Una base de datos externa"
        ],
        answer: "Una colección de visualizaciones e indicadores que resumen la información clave"
    }
];

const quizContainer = document.getElementById('quiz-container');
if (quizContainer) {
    quizData.forEach((q, index) => {
        const questionEl = document.createElement('div');
        questionEl.className = 'mb-6';
        questionEl.innerHTML = `<p class="font-semibold mb-2">${index + 1}. ${q.question}</p>`;

        const optionsContainer = document.createElement('div');
        optionsContainer.className = 'space-y-2';

        q.options.forEach(option => {
            const optionEl = document.createElement('div');
            optionEl.className = 'quiz-option p-3 border-2 border-slate-200 rounded-lg cursor-pointer';
            optionEl.textContent = option;
            optionEl.addEventListener('click', () => {
                questionEl.querySelectorAll('.quiz-option').forEach(el => el.classList.remove('selected'));
                optionEl.classList.add('selected');
            });
            optionsContainer.appendChild(optionEl);
        });

        questionEl.appendChild(optionsContainer);
        quizContainer.appendChild(questionEl);
    });
}

const submitQuizBtn = document.getElementById('submit-quiz-btn');
if (submitQuizBtn && quizContainer) {
    submitQuizBtn.addEventListener('click', () => {
        let score = 0;
        const questions = quizContainer.querySelectorAll('.mb-6');
        questions.forEach((q, index) => {
            const selectedOption = q.querySelector('.quiz-option.selected');
            if (selectedOption && selectedOption.textContent === quizData[index].answer) {
                score++;
            }
        });
        const resultEl = document.getElementById('quiz-result');
        resultEl.textContent = `Tu puntuación es: ${score} de ${quizData.length}.`;
        if (score / quizData.length >= 0.7) {
            resultEl.className = 'mt-4 text-lg font-bold text-green-700';
        } else {
            resultEl.className = 'mt-4 text-lg font-bold text-red-700';
        }
    });
}
