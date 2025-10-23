const GEMINI_API_KEY = "";
const API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent";

document.getElementById("storyForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const age = document.getElementById("age").value;
  const theme = document.getElementById("theme").value;
  const values = document.getElementById("values").value;
  const protagonist = document.getElementById("protagonist").value;
  const role = document.getElementById("role").value;

  document.getElementById("loading").classList.remove("hidden");
  document.getElementById("storyContainer").classList.add("hidden");

  try {
    const story = await generateStory(age, theme, values, protagonist, role);
    const validation = validateStory(story, age, theme, values);

    document.getElementById("story").textContent = story;
    displayValidation(validation);

    document.getElementById("storyContainer").classList.remove("hidden");
  } catch (error) {
    console.error("Error:", error);
    alert("Hubo un error al generar el cuento. Por favor, intenta de nuevo.");
  } finally {
    document.getElementById("loading").classList.add("hidden");
  }
});

async function generateStory(age, theme, values, protagonist, role) {
  const prompt = `Por favor, genera un cuento infantil con las siguientes características:
    - Longitud aproximada: 500 palabras
    - Edad del público objetivo: ${age} años
    - Temática/Ambientación: ${theme}
    - Valores a resaltar: ${values}
    ${protagonist ? `- Protagonista: ${protagonist}` : ""}
    ${role ? `- Rol del protagonista: ${role}` : ""}
    
    El cuento debe ser apropiado para la edad especificada, entretenido y educativo.`;

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${GEMINI_API_KEY}`,
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error("Error al comunicarse con la API de Gemini");
  }

  const data = await response.json();
  return data.candidates[0].content.parts[0].text;
}

function validateStory(story, age, theme, values) {
  const validation = {
    isValid: true,
    messages: [],
  };

  const wordCount = story.split(/\s+/).length;
  if (wordCount < 450 || wordCount > 550) {
    validation.isValid = false;
    validation.messages.push(
      `La longitud del cuento es de ${wordCount} palabras (debería ser cercana a 500)`
    );
  }

  if (!story.toLowerCase().includes(theme.toLowerCase())) {
    validation.isValid = false;
    validation.messages.push(
      "No se detectó claramente la temática solicitada en el cuento"
    );
  }

  const valuesArray = values
    .toLowerCase()
    .split(",")
    .map((v) => v.trim());
  const missingValues = valuesArray.filter(
    (value) => !story.toLowerCase().includes(value)
  );
  if (missingValues.length > 0) {
    validation.isValid = false;
    validation.messages.push(
      `No se detectaron los siguientes valores: ${missingValues.join(", ")}`
    );
  }

  if (validation.isValid) {
    validation.messages.push(
      "El cuento cumple con todos los requisitos solicitados"
    );
  }

  return validation;
}

function displayValidation(validation) {
  const validationDiv = document.getElementById("validation");
  validationDiv.innerHTML = validation.messages
    .map((msg) => `<p>${msg}</p>`)
    .join("");
  validationDiv.className = validation.isValid
    ? "validation-success"
    : "validation-error";
}
