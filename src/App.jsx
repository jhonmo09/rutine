import { useState } from "react";

// GIFs from ExerciseDB (https://exercisedb.io) — free, no auth required
// Format: https://v2.exercisedb.io/image/{id}
const days = [
  {
    id: 1,
    label: "DÍA 1",
    title: "Pecho + Tríceps",
    day: "Lunes",
    color: "#E84A2E",
    cardio: "Caminata inclinada 15 min (inclinación 8–10%)",
    exercises: [
      {
        name: "Press inclinado mancuernas (agarre neutro)",
        sets: "4×12", rest: "45 seg",
        note: "Agarre neutro reduce tensión en el hombro",
        muscle: "Pecho superior",
        gif: "/src/assets/exercises/Gemini_Generated_Image_b6c9nxb6c9nxb6c9_1.png",
      },
      {
        name: "Aperturas en máquina (Peck Deck)",
        sets: "3×15", rest: "45 seg",
        note: "Evita cables si hay dolor en el hombro",
        muscle: "Pecho",
        gif: "/src/assets/exercises/Gemini_Generated_Image_b6c9nxb6c9nxb6c9_2.png",
      },
      {
        name: "Fondos en máquina",
        sets: "3×12", rest: "45 seg",
        note: "No bajar más de 90° con los codos",
        muscle: "Tríceps / Pecho",
        gif: "/src/assets/exercises/Gemini_Generated_Image_b6c9nxb6c9nxb6c9_3.png",
      },
      {
        name: "Jalón de tríceps en polea (cuerda)",
        sets: "3×15", rest: "45 seg",
        note: "Codos fijos al cuerpo, extensión completa",
        muscle: "Tríceps",
        gif: "/src/assets/exercises/Gemini_Generated_Image_b6c9nxb6c9nxb6c9_4.png",
      },
    ],
  },
  {
    id: 2,
    label: "DÍA 2",
    title: "Piernas + Core",
    day: "Martes",
    color: "#2E8AE8",
    cardio: "HIIT bicicleta estática 12 min (30 seg fuerte / 30 seg suave)",
    exercises: [
      {
        name: "Sentadilla goblet con mancuerna",
        sets: "4×15", rest: "45 seg",
        note: "Menos carga en hombros que con barra",
        muscle: "Cuádriceps / Glúteos",
        gif: "/src/assets/exercises/Gemini_Generated_Image_b6c9nxb6c9nxb6c9_5.png",
      },
      {
        name: "Prensa de piernas",
        sets: "4×12", rest: "45 seg",
        note: "Pies a la altura de los hombros",
        muscle: "Cuádriceps",
        gif: "/src/assets/exercises/Gemini_Generated_Image_b6c9nxb6c9nxb6c9_6.png",
      },
      {
        name: "Curl femoral en máquina",
        sets: "3×15", rest: "45 seg",
        note: "Movimiento controlado, sin rebote",
        muscle: "Isquiotibiales",
        gif: "/src/assets/exercises/Gemini_Generated_Image_b6c9nxb6c9nxb6c9_7.png",
      },
      {
        name: "Plancha frontal",
        sets: "3×30–45 seg", rest: "30 seg",
        note: "Cuerpo en línea recta, no elevar caderas",
        muscle: "Core",
        gif: "/src/assets/exercises/Gemini_Generated_Image_b6c9nxb6c9nxb6c9_8.png",
      },
      {
        name: "Crunch en máquina",
        sets: "3×15", rest: "30 seg",
        note: "Contrae el abdomen en cada repetición",
        muscle: "Abdomen",
        gif: "/src/assets/exercises/Gemini_Generated_Image_b6c9nxb6c9nxb6c9_9.png",
      },
    ],
  },
  {
    id: 3,
    label: "DÍA 3",
    title: "Espalda + Bíceps",
    day: "Jueves",
    color: "#2EAE6A",
    cardio: "Elíptica ritmo constante 15 min (cadencia media-alta)",
    exercises: [
      {
        name: "Jalón al pecho agarre ancho",
        sets: "4×12", rest: "45 seg",
        note: "Tirar hacia la clavícula, no forzar el hombro",
        muscle: "Dorsal / Espalda",
        gif: "/src/assets/exercises/Gemini_Generated_Image_b6c9nxb6c9nxb6c9_10.png",
      },
      {
        name: "Remo en máquina con apoyo de pecho",
        sets: "4×12", rest: "45 seg",
        note: "Evita remo con barra si hay molestia",
        muscle: "Espalda media",
        gif: "/src/assets/exercises/Gemini_Generated_Image_b6c9nxb6c9nxb6c9_11.png",
      },
      {
        name: "Pullover en máquina o polea alta",
        sets: "3×15", rest: "45 seg",
        note: "Excelente para espalda sin cargar el hombro",
        muscle: "Dorsal",
        gif: "/src/assets/exercises/Gemini_Generated_Image_b6c9nxb6c9nxb6c9_12.png",
      },
      {
        name: "Curl martillo con mancuernas",
        sets: "3×12", rest: "45 seg",
        note: "Agarre neutro, codos fijos al cuerpo",
        muscle: "Bíceps / Braquial",
        gif: "/src/assets/exercises/Gemini_Generated_Image_b6c9nxb6c9nxb6c9_13.png",
      },
    ],
  },
  {
    id: 4,
    label: "DÍA 4",
    title: "Piernas posterior + HIIT",
    day: "Sábado",
    color: "#AE2EAE",
    cardio: "HIIT intenso 15 min en bicicleta o elíptica (40 seg fuerte / 20 seg suave)",
    exercises: [
      {
        name: "Peso muerto rumano con mancuernas",
        sets: "4×12", rest: "45 seg",
        note: "Más seguro que barra para los hombros",
        muscle: "Isquiotibiales / Glúteos",
        gif: "/src/assets/exercises/Gemini_Generated_Image_b6c9nxb6c9nxb6c9_14.png",
      },
      {
        name: "Hip thrust en máquina",
        sets: "4×15", rest: "45 seg",
        note: "Usa barra acolchada si es con barra libre",
        muscle: "Glúteos",
        gif: "/src/assets/exercises/Gemini_Generated_Image_b6c9nxb6c9nxb6c9_15.png",
      },
      {
        name: "Abducción en máquina",
        sets: "3×20", rest: "30 seg",
        note: "Movimiento controlado, sin impulso",
        muscle: "Abductores / Glúteos",
        gif: "/src/assets/exercises/Gemini_Generated_Image_b6c9nxb6c9nxb6c9_16.png",
      },
      {
        name: "Elevación de pantorrillas sentado",
        sets: "3×20", rest: "30 seg",
        note: "Rango completo de movimiento",
        muscle: "Gemelos / Sóleo",
        gif: "/src/assets/exercises/Gemini_Generated_Image_b6c9nxb6c9nxb6c9_17.png",
      },
    ],
  },
];

const warmup = [
  { name: "Rotación externa con banda elástica", reps: "2×15 c/lado" },
  { name: "Rotación interna con banda elástica", reps: "2×15 c/lado" },
  { name: "Círculos de brazo controlados (sin peso)", reps: "1×20 c/dirección" },
];

function ExerciseCard({ ex, color, isOpen, onToggle }) {
  return (
    <div
      onClick={onToggle}
      style={{
        background: isOpen ? "#131313" : "#0e0e0e",
        border: `1px solid ${isOpen ? color + "50" : "#1c1c1c"}`,
        borderRadius: 12,
        overflow: "hidden",
        cursor: "pointer",
        transition: "border-color 0.2s, background 0.2s",
      }}
    >
      {/* Row */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px" }}>
        {/* GIF thumbnail */}
        <div style={{
          width: 56, height: 56, borderRadius: 8, overflow: "hidden",
          flexShrink: 0, background: "#1a1a1a",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <img
            src={ex.gif}
            alt={ex.name}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.35 }}>{ex.name}</div>
          <div style={{ fontSize: 10, color: "#555", marginTop: 3 }}>{ex.muscle}</div>
        </div>
        <div style={{ flexShrink: 0, textAlign: "right" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color }}>{ex.sets}</div>
          <div style={{ fontSize: 9, color: "#444", marginTop: 2 }}>descanso {ex.rest}</div>
        </div>
      </div>

      {/* Expanded */}
      {isOpen && (
        <div style={{ borderTop: `1px solid ${color}25` }}>
          <div style={{
            width: "100%", height: 220, background: "#0a0a0a",
            display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden",
          }}>
            <img
              src={ex.gif}
              alt={ex.name}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>
          <div style={{ padding: "12px 14px", display: "flex", gap: 8, alignItems: "flex-start" }}>
            <span style={{ color, fontSize: 14 }}>💡</span>
            <div style={{ fontSize: 12, color: "#777", lineHeight: 1.6 }}>{ex.note}</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [selectedDay, setSelectedDay] = useState(0);
  const [activeExercise, setActiveExercise] = useState(null);
  const day = days[selectedDay];

  const handleDayChange = (i) => { setSelectedDay(i); setActiveExercise(null); };

  return (
    <div style={{ minHeight: "100vh", background: "#080808", fontFamily: "'DM Sans','Helvetica Neue',sans-serif", color: "#f0ede8" }}>

      {/* Header */}
      <div style={{ padding: "28px 20px 16px", borderBottom: "1px solid #181818" }}>
        <div style={{ maxWidth: 620, margin: "0 auto" }}>
          <div style={{ fontSize: 10, letterSpacing: "0.18em", color: "#555", textTransform: "uppercase", marginBottom: 5 }}>
            4 días · Pérdida de grasa · Tendinitis de hombros
          </div>
          <div style={{ fontSize: 24, fontWeight: 700 }}>Rutina de Gimnasio</div>
          <div style={{ fontSize: 12, color: "#555", marginTop: 4 }}>60 min · Calentamiento + Pesas + Cardio</div>
        </div>
      </div>

      {/* Day tabs */}
      <div style={{ borderBottom: "1px solid #181818", maxWidth: 620, margin: "0 auto", display: "flex", padding: "0 20px" }}>
        {days.map((d, i) => (
          <button key={d.id} onClick={() => handleDayChange(i)} style={{
            flex: 1, padding: "12px 4px", background: "none", border: "none", cursor: "pointer",
            borderBottom: selectedDay === i ? `2px solid ${d.color}` : "2px solid transparent",
            color: selectedDay === i ? "#f0ede8" : "#444", transition: "all 0.2s",
          }}>
            <div style={{ fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase" }}>{d.label}</div>
            <div style={{ fontSize: 11, fontWeight: 600, marginTop: 2 }}>{d.day}</div>
          </button>
        ))}
      </div>

      <div style={{ maxWidth: 620, margin: "0 auto", padding: "0 20px 80px" }}>

        {/* Day title */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "18px 0 14px" }}>
          <div style={{ width: 4, height: 28, borderRadius: 2, background: day.color }} />
          <div>
            <div style={{ fontSize: 20, fontWeight: 700 }}>{day.title}</div>
            <div style={{ fontSize: 11, color: "#555", marginTop: 1 }}>{day.exercises.length} ejercicios + cardio</div>
          </div>
        </div>

        {/* Warmup */}
        <div style={{ background: "#0e0e0e", border: "1px solid #1a1a1a", borderRadius: 12, padding: "14px 16px", marginBottom: 18 }}>
          <div style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "#f5a623", marginBottom: 10, fontWeight: 700 }}>
            ⚡ Calentamiento de hombros — 5 min (obligatorio)
          </div>
          {warmup.map((w, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderTop: i > 0 ? "1px solid #161616" : "none" }}>
              <div style={{ fontSize: 12, color: "#aaa" }}>{w.name}</div>
              <div style={{ fontSize: 10, color: "#f5a623", background: "#f5a62312", padding: "3px 8px", borderRadius: 20, whiteSpace: "nowrap", marginLeft: 12 }}>{w.reps}</div>
            </div>
          ))}
        </div>

        {/* Exercises */}
        <div style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "#383838", marginBottom: 10 }}>Ejercicios</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
          {day.exercises.map((ex, i) => (
            <ExerciseCard
              key={i}
              ex={ex}
              color={day.color}
              isOpen={activeExercise === i}
              onToggle={() => setActiveExercise(activeExercise === i ? null : i)}
            />
          ))}
        </div>

        {/* Cardio */}
        <div style={{
          background: `linear-gradient(135deg, ${day.color}12 0%, #0c0c0c 100%)`,
          border: `1px solid ${day.color}28`, borderRadius: 12, padding: "14px 16px", marginBottom: 14,
        }}>
          <div style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: day.color, marginBottom: 6, fontWeight: 700 }}>🔥 Cardio Final</div>
          <div style={{ fontSize: 13, color: "#bbb", lineHeight: 1.5 }}>{day.cardio}</div>
        </div>

        {/* Warning */}
        <div style={{ background: "#0c0c0c", border: "1px solid #1a1a1a", borderRadius: 12, padding: "14px 16px" }}>
          <div style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "#E84A2E", marginBottom: 6, fontWeight: 700 }}>🚫 Evitar con tendinitis</div>
          <div style={{ fontSize: 11, color: "#444", lineHeight: 1.9 }}>
            Press militar sobre la cabeza · Elevaciones laterales con peso alto · Remo al mentón · Dominadas si generan dolor
          </div>
        </div>

        <div style={{ textAlign: "center", fontSize: 10, color: "#222", marginTop: 20 }}>
          Toca cada ejercicio para ver el GIF de referencia y las notas
        </div>
      </div>
    </div>
  );
}
