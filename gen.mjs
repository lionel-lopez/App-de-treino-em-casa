import fs from "node:fs";
import path from "node:path";

const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const base = JSON.parse(fs.readFileSync(path.join(dir, "exercises.json"), "utf8"));

const PASSOS = {
  Dumbbell_Bench_Press: ["Deite no banco com um halter em cada mão, na linha do peito.", "Empurre para cima até os braços ficarem estendidos.", "Desça devagar até sentir o peito alongar."],
  Dumbbell_Flyes: ["Deite com os halteres acima do peito, palmas voltadas uma para a outra.", "Abra os braços em arco com os cotovelos quase fixos.", "Volte como se abraçasse, sem bater os halteres."],
  Incline_Dumbbell_Press: ["Ajuste o banco a uns 30 graus.", "Empurre os halteres acima da parte de cima do peito.", "Desça controlando até a linha do peito."],
  Dumbbell_Floor_Press: ["Deite no chão com os joelhos dobrados e os halteres ao lado do peito.", "Empurre para cima até estender os braços.", "Desça até o tríceps tocar de leve o chão."],
  Pushups: ["Mãos um pouco além dos ombros, corpo reto.", "Desça o peito até quase o chão.", "Empurre o chão e volte, sem deixar o quadril cair."],
  Around_The_Worlds: ["Deite com os halteres acima das coxas, braços quase retos.", "Leve os braços em arco até atrás da cabeça.", "Volte pelo mesmo caminho, devagar."],

  "Bent_Over_Two-Dumbbell_Row": ["Pés na largura do quadril, quadril para trás e costas retas.", "Puxe os halteres para o abdômen.", "Desça devagar, sem arredondar as costas."],
  "One-Arm_Dumbbell_Row": ["Apoie uma mão e um joelho no sofá, coluna reta.", "Puxe o halter em direção ao quadril.", "Desça até o braço esticar e troque de lado."],
  Dumbbell_Incline_Row: ["Deite de bruços no banco inclinado com um halter em cada mão.", "Puxe os cotovelos para trás e para baixo.", "Volte controlando o peso."],
  "Straight-Arm_Dumbbell_Pullover": ["Deite no banco segurando um halter com as duas mãos acima do peito.", "Leve o halter para trás da cabeça com os braços quase retos.", "Volte sentindo as costas trabalharem."],
  Dumbbell_Shrug: ["Em pé, halteres ao lado do corpo.", "Suba os ombros em direção às orelhas.", "Segure 1 segundo e desça."],
  Superman: ["Deite de bruços com os braços estendidos à frente.", "Levante braços, peito e pernas ao mesmo tempo.", "Segure 2 segundos e desça."],

  Dumbbell_Shoulder_Press: ["Halteres na altura das orelhas, palmas para frente.", "Empurre para cima até estender os braços.", "Desça até as orelhas sem arquear a lombar."],
  Arnold_Dumbbell_Press: ["Comece com as palmas voltadas para você, na altura do queixo.", "Gire as palmas para frente enquanto empurra para cima.", "Desça girando de volta."],
  Side_Lateral_Raise: ["Halteres ao lado do corpo, cotovelos de leve flexionados.", "Suba os braços para os lados até a linha dos ombros.", "Desça devagar em 2 ou 3 segundos."],
  Front_Dumbbell_Raise: ["Halteres na frente das coxas.", "Suba um braço até a altura do ombro.", "Desça controlando e alterne."],
  Reverse_Flyes: ["Tronco inclinado, halteres embaixo do peito.", "Abra os braços para os lados apertando as escápulas.", "Volte devagar."],
  Seated_Side_Lateral_Raise: ["Sentado na ponta do sofá, halteres ao lado do corpo.", "Suba os braços para os lados até a linha dos ombros.", "Desça sem deixar o peso cair."],
  Dumbbell_Scaption: ["Halteres à frente das coxas, polegares para cima.", "Suba os braços em diagonal, formando um Y.", "Desça devagar mantendo o polegar para cima."],
  Cuban_Press: ["Halteres na altura dos ombros, cotovelos dobrados.", "Gire os antebraços para cima e depois estenda os braços.", "Desça pelo mesmo caminho."],
  Standing_Dumbbell_Upright_Row: ["Halteres à frente das coxas.", "Puxe os halteres junto ao corpo até o peito.", "Desça controlando, cotovelos sempre por cima."],
  "Dumbbell_One-Arm_Shoulder_Press": ["Um halter na altura do ombro, outra mão na cintura.", "Empurre para cima até estender o braço.", "Desça devagar e troque de lado."],
  "Dumbbell_Lying_One-Arm_Rear_Lateral_Raise": ["Deite de lado, halter na mão de cima.", "Suba o braço quase reto até a linha do ombro.", "Desça devagar e troque de lado."],

  Dumbbell_Bicep_Curl: ["Em pé, halteres ao lado do corpo, palmas para frente.", "Dobre os cotovelos subindo os halteres.", "Desça devagar sem balançar o tronco."],
  Hammer_Curls: ["Palmas viradas uma para a outra.", "Suba os halteres mantendo os cotovelos parados.", "Desça controlando."],
  Alternate_Incline_Dumbbell_Curl: ["Sente no banco inclinado com os braços pendendo atrás.", "Suba um halter girando a palma para cima.", "Desça devagar e alterne."],
  Concentration_Curls: ["Sente, incline o tronco e apoie o cotovelo na coxa.", "Suba o halter até o ombro.", "Aperte no topo e desça devagar."],
  Cross_Body_Hammer_Curl: ["Halter na frente da coxa, palma para dentro.", "Suba na diagonal até o ombro oposto.", "Volte devagar e troque de lado."],
  Zottman_Curl: ["Suba o halter com a palma para cima.", "No topo, gire a palma para baixo.", "Desça devagar e gire de volta embaixo."],

  Standing_Dumbbell_Triceps_Extension: ["Segure um halter com as duas mãos acima da cabeça.", "Dobre os cotovelos levando o halter atrás da cabeça.", "Estenda os braços sem mover os cotovelos."],
  Lying_Dumbbell_Tricep_Extension: ["Deite com os halteres acima do peito.", "Dobre os cotovelos levando-os ao lado da cabeça.", "Estenda de volta sem abrir os braços."],
  Tricep_Dumbbell_Kickback: ["Tronco inclinado, cotovelo alto e dobrado.", "Estenda o braço para trás.", "Aperte o tríceps e volte."],
  "Dumbbell_One-Arm_Triceps_Extension": ["Braço estendido para o teto com o halter.", "Desça o halter atrás da cabeça dobrando o cotovelo.", "Estenda de volta sem abrir o cotovelo."],
  Bench_Dips: ["Mãos na beirada do sofá, dedos para frente.", "Desça o quadril dobrando os cotovelos até 90 graus.", "Empurre de volta."],
  "Push-Ups_-_Close_Triceps_Position": ["Mãos na largura dos ombros, corpo reto.", "Desça com os cotovelos rentes ao corpo.", "Empurre de volta."],

  Dumbbell_Squat: ["Halteres ao lado do corpo, pés na largura dos ombros.", "Desça o quadril para trás e para baixo.", "Suba empurrando o chão."],
  Dumbbell_Lunges: ["Dê um passo à frente com um halter em cada mão.", "Desça até o joelho de trás quase tocar o chão.", "Empurre pelo pé da frente e alterne."],
  Split_Squat_with_Dumbbells: ["Um pé à frente e outro atrás, bem afastados.", "Desça na vertical dobrando os dois joelhos.", "Suba sem projetar o joelho para frente."],
  Dumbbell_Step_Ups: ["Pé inteiro no degrau ou sofá.", "Suba estendendo o quadril.", "Desça controlando e alterne."],
  Bodyweight_Squat: ["Pés na largura dos ombros, braços à frente.", "Agache mantendo o peito aberto.", "Suba e aperte o glúteo."],
  Dumbbell_Rear_Lunge: ["Halteres ao lado do corpo.", "Dê um passo para trás e desça.", "Volte empurrando com o pé da frente."],

  "Stiff-Legged_Dumbbell_Deadlift": ["Halteres na frente das coxas, joelhos quase retos.", "Empurre o quadril para trás e desça os halteres.", "Suba apertando o glúteo."],
  Plie_Dumbbell_Squat: ["Pés bem abertos, pontas para fora.", "Desça entre as pernas com o tronco reto.", "Suba apertando os glúteos."],
  Butt_Lift_Bridge: ["Deitado, pés no chão e joelhos dobrados.", "Empurre o quadril para cima.", "Aperte o glúteo no topo e desça."],
  Single_Leg_Glute_Bridge: ["Uma perna estendida e a outra com o pé no chão.", "Suba o quadril.", "Desça controlando e troque."],
  "Step-up_with_Knee_Raise": ["Pé no degrau.", "Suba e leve o joelho de trás para cima.", "Desça e alterne."],
  Vertical_Swing: ["Halter no chão à frente do corpo.", "Empurre o quadril para trás e pegue o halter.", "Estenda o quadril e balance o halter até o peito."],

  Standing_Dumbbell_Calf_Raise: ["Halteres ao lado do corpo.", "Suba na ponta dos pés.", "Segure 1 segundo e desça alongando."],
  Calf_Raise_On_A_Dumbbell: ["Ponta dos pés no degrau, halter em uma mão.", "Desça o calcanhar abaixo do degrau.", "Suba o máximo que conseguir."],

  Plank: ["Antebraços e pontas dos pés no chão.", "Corpo em linha reta, abdômen firme.", "Respire sem deixar o quadril cair."],
  Side_Bridge: ["Deite de lado apoiando o antebraço.", "Levante o quadril formando uma linha reta.", "Segure o tempo e troque de lado."],
  Russian_Twist: ["Sente com os joelhos dobrados e o tronco levemente atrás.", "Segure o halter com as duas mãos.", "Gire de um lado para o outro."],
  Dead_Bug: ["Deitado, braços e pernas para cima.", "Estenda braço e perna opostos.", "Volte sem arquear a lombar."],
  Air_Bike: ["Deitado, mãos na cabeça e joelhos dobrados.", "Leve o cotovelo ao joelho oposto.", "Alterne em ritmo controlado."],
  Dumbbell_Side_Bend: ["Halter em uma mão e a outra na cintura.", "Incline o tronco para o lado do peso.", "Volte apertando o oblíquo."],
  Crunches: ["Deitado, joelhos dobrados e pés no chão.", "Tire os ombros do chão com o abdômen.", "Desça sem relaxar totalmente."],
  Flat_Bench_Lying_Leg_Raise: ["Deitado com as pernas estendidas.", "Suba as pernas até 90 graus.", "Desça sem tocar o chão."],

  Jumping_Jacks: ["Em pé, braços ao lado do corpo.", "Salte abrindo pernas e braços ao mesmo tempo.", "Volte e mantenha o ritmo."],
  Mountain_Climbers: ["Prancha com os braços estendidos.", "Traga os joelhos alternados para o peito.", "Mantenha o quadril baixo."],
  Burpees: ["Agache e apoie as mãos no chão.", "Vá para a prancha e volte.", "Salte no final."],
  Freehand_Jump_Squat: ["Agache com os pés na largura dos ombros.", "Salte o mais alto que conseguir.", "Aterrisse macio e repita."],
  Fast_Skipping: ["Corra no lugar em ritmo forte.", "Joelhos altos e braços soltos.", "Respire de forma controlada."],
  Star_Jump: ["Agache de leve.", "Salte abrindo braços e pernas em estrela.", "Aterrisse e junte tudo."],
  Knee_Tuck_Jump: ["Salte trazendo os joelhos para cima.", "Aterrisse na ponta dos pés.", "Mantenha o ritmo."],
  Rocket_Jump: ["Agache com os braços para trás.", "Salte estendendo braços e pernas.", "Aterrisse macio e emende a próxima."],
  Scissors_Jump: ["Em pé, salte trocando as pernas à frente e atrás.", "Deixe os braços acompanharem o movimento.", "Mantenha o ritmo sem travar os joelhos."],

  Kneeling_Hip_Flexor: ["Apoie um joelho no chão e o outro pé à frente.", "Aperte o glúteo de trás e empurre o quadril para frente.", "Segure 30 segundos e troque de lado."],
  Hug_Knees_To_Chest: ["Deitado, puxe um joelho até o peito.", "Segure com as mãos e relaxe a lombar no chão.", "Respire fundo e troque de perna."],
  Cat_Stretch: ["Fique de quatro, mãos sob os ombros.", "Arrede as costas olhando para o umbigo.", "Alterne arquear o peito para cima, devagar."],
  Childs_Pose: ["Sente nos calcanhares com os joelhos afastados.", "Estenda os braços à frente e apoie a testa no chão.", "Respire fundo e solte os ombros."],
  "90_90_Hamstring": ["Deitado, dobre uma perna com o pé no chão.", "Estenda a outra perna para o teto.", "Segure 30 segundos e troque."],
  Seated_Glute: ["Sentado, cruze um tornozelo sobre o joelho oposto.", "Incline o tronco à frente mantendo as costas retas.", "Segure e troque de lado."],
  Behind_Head_Chest_Stretch: ["Mãos atrás da cabeça, cotovelos abertos.", "Leve o peito à frente e abra os braços.", "Segure sem forçar o pescoço."],
  Overhead_Triceps: ["Leve um braço para cima e dobre o cotovelo atrás da cabeça.", "Com a outra mão, puxe o cotovelo de leve.", "Segure 30 segundos e troque."],
  Calf_Stretch_Hands_Against_Wall: ["Mãos na parede, uma perna estendida atrás.", "Empurre o calcanhar de trás no chão.", "Segure 30 segundos e troque."],
  Worlds_Greatest_Stretch: ["Dê um passo à frente e apoie as mãos no chão.", "Gire o tronco e abra um braço para o teto.", "Volte e repita do outro lado."],
  Standing_Pelvic_Tilt: ["Em pé, pés na largura do quadril.", "Aperte o glúteo e leve o quadril para frente, encaixando a lombar.", "Segure 2 segundos e relaxe."],
  Pelvic_Tilt_Into_Bridge: ["Deitado, encaixe a lombar no chão.", "Suba o quadril apertando o glúteo.", "Segure 2 segundos no topo e desça."],
};

const GRUPOS = [
  ["peito", "Peito"], ["costas", "Costas"], ["ombros", "Ombros"],
  ["biceps", "Bíceps"], ["triceps", "Tríceps"], ["pernas", "Pernas"],
  ["posterior", "Posterior e glúteos"], ["panturrilha", "Panturrilha"],
  ["core", "Core"], ["cardio", "Cardio"], ["mobilidade", "Mobilidade e alongamento"],
];

const EX = base.map(e => ({ ...e, passos: PASSOS[e.id] || [] }));
const faltando = EX.filter(e => !e.passos.length);
if (faltando.length) throw new Error("sem passos: " + faltando.map(e => e.id).join(", "));

// treinos: [id, sets, reps] ou [id, sets, {sec}]
const T = (id, sets, reps) => ({ id, sets, reps });

const TREINOS = [
  {
    id: "corpo-a", nome: "Corpo inteiro A", foco: "Todos os grupos", nivel: "Iniciante",
    desc: "O treino base da semana: empurrar, puxar, agachar e segurar o core.",
    itens: [T("Dumbbell_Squat", 4, 12), T("Dumbbell_Bench_Press", 4, 10), T("Bent_Over_Two-Dumbbell_Row", 4, 10),
      T("Dumbbell_Shoulder_Press", 3, 10), T("Dumbbell_Bicep_Curl", 3, 10), T("Standing_Dumbbell_Triceps_Extension", 3, 12),
      T("Plank", 3, { sec: 40 }), T("Star_Jump", 2, { sec: 45 })],
    descanso: 60,
  },
  {
    id: "corpo-b", nome: "Corpo inteiro B", foco: "Todos os grupos", nivel: "Iniciante",
    desc: "Variação do treino A, com mais foco em posterior de coxa e costas.",
    itens: [T("Stiff-Legged_Dumbbell_Deadlift", 4, 10), T("One-Arm_Dumbbell_Row", 4, 10), T("Incline_Dumbbell_Press", 3, 10),
      T("Side_Lateral_Raise", 3, 15), T("Hammer_Curls", 3, 12), T("Lying_Dumbbell_Tricep_Extension", 3, 12),
      T("Air_Bike", 3, 20), T("Mountain_Climbers", 2, { sec: 40 })],
    descanso: 60,
  },
  {
    id: "superior", nome: "Superior completo", foco: "Peito, costas, ombros e braços", nivel: "Intermediário",
    desc: "Um passeio por todos os músculos da parte de cima, em 8 estações.",
    itens: [T("Dumbbell_Floor_Press", 4, 12), T("Bent_Over_Two-Dumbbell_Row", 4, 10), T("Arnold_Dumbbell_Press", 3, 10),
      T("Dumbbell_Flyes", 3, 12), T("Reverse_Flyes", 3, 15), T("Dumbbell_Bicep_Curl", 3, 10),
      T("Tricep_Dumbbell_Kickback", 3, 15), T("Dumbbell_Shrug", 3, 15)],
    descanso: 55,
  },
  {
    id: "inferior", nome: "Inferior e glúteos", foco: "Pernas, glúteos e panturrilha", nivel: "Iniciante",
    desc: "Quadríceps, posterior e glúteo com o mesmo par de halteres.",
    itens: [T("Dumbbell_Squat", 4, 12), T("Stiff-Legged_Dumbbell_Deadlift", 4, 10), T("Dumbbell_Lunges", 3, 12),
      T("Plie_Dumbbell_Squat", 3, 12), T("Single_Leg_Glute_Bridge", 3, 12), T("Standing_Dumbbell_Calf_Raise", 4, 20),
      T("Dumbbell_Side_Bend", 3, 15)],
    descanso: 55,
  },
  {
    id: "ombros-12", nome: "Ombro: 12 movimentos", foco: "Ombros", nivel: "Intermediário",
    desc: "Inspirado no reel: 12 movimentos, 1 par de halteres, zero desculpa.",
    itens: [T("Dumbbell_Shoulder_Press", 3, 10), T("Arnold_Dumbbell_Press", 3, 10), T("Seated_Side_Lateral_Raise", 3, 15),
      T("Side_Lateral_Raise", 3, 15), T("Front_Dumbbell_Raise", 3, 12), T("Dumbbell_Scaption", 3, 12),
      T("Cuban_Press", 3, 12), T("Standing_Dumbbell_Upright_Row", 3, 12), T("Reverse_Flyes", 3, 15),
      T("Dumbbell_One-Arm_Shoulder_Press", 3, 10), T("Dumbbell_Lying_One-Arm_Rear_Lateral_Raise", 3, 12),
      T("Dumbbell_Shrug", 3, 15)],
    descanso: 45,
  },
  {
    id: "cardio-15", nome: "Cardio 15 minutos", foco: "Cardio em casa", nivel: "Iniciante",
    desc: "Seis movimentos, 3 séries de 40 segundos em cada. Sem equipamento.",
    itens: [T("Star_Jump", 3, { sec: 40 }), T("Mountain_Climbers", 3, { sec: 40 }), T("Freehand_Jump_Squat", 3, { sec: 40 }),
      T("Rocket_Jump", 3, { sec: 30 }), T("Fast_Skipping", 3, { sec: 40 }), T("Scissors_Jump", 3, { sec: 30 })],
    descanso: 20, circuito: true,
  },
  {
    id: "core-10", nome: "Core 10 minutos", foco: "Abdômen e lombar", nivel: "Iniciante",
    desc: "Prancha, rotação e elevação de pernas para fechar o dia.",
    itens: [T("Plank", 3, { sec: 40 }), T("Side_Bridge", 3, { sec: 30 }), T("Dead_Bug", 3, 10),
      T("Russian_Twist", 3, 20), T("Air_Bike", 3, 20), T("Flat_Bench_Lying_Leg_Raise", 3, 12)],
    descanso: 30,
  },
  {
    id: "postura-10", nome: "Postura: anteversão pélvica", foco: "Quadril e lombar", nivel: "Iniciante",
    desc: "O circuito do reel: ponte de glúteo, flexor do quadril, elevação de pernas e joelho no peito. Faça por 30 dias.",
    itens: [T("Butt_Lift_Bridge", 3, 15), T("Kneeling_Hip_Flexor", 3, { sec: 30 }), T("Flat_Bench_Lying_Leg_Raise", 3, 12),
      T("Hug_Knees_To_Chest", 3, { sec: 30 }), T("Dead_Bug", 2, 10), T("Standing_Pelvic_Tilt", 2, 10)],
    descanso: 25,
  },
  {
    id: "alongar-12", nome: "Alongar e relaxar", foco: "Corpo todo", nivel: "Iniciante",
    desc: "Sequência leve de alongamentos para soltar o corpo depois do treino ou no fim do dia.",
    itens: [T("Cat_Stretch", 2, { sec: 30 }), T("Childs_Pose", 2, { sec: 40 }), T("90_90_Hamstring", 2, { sec: 30 }),
      T("Seated_Glute", 2, { sec: 30 }), T("Behind_Head_Chest_Stretch", 2, { sec: 30 }), T("Overhead_Triceps", 2, { sec: 30 }),
      T("Calf_Stretch_Hands_Against_Wall", 2, { sec: 30 }), T("Hug_Knees_To_Chest", 2, { sec: 30 }),
      T("Worlds_Greatest_Stretch", 2, { sec: 30 })],
    descanso: 10,
  },
  {
    id: "ela-pernas", nome: "Pernas e glúteos", foco: "Glúteos, posterior e quadríceps", nivel: "Iniciante",
    desc: "Agachar, empurrar o quadril e subir com controle. O foco é glúteo e perna, com carga que dá para sustentar.",
    publico: "mulher",
    itens: [T("Dumbbell_Squat", 4, 12), T("Stiff-Legged_Dumbbell_Deadlift", 4, 10), T("Plie_Dumbbell_Squat", 3, 12),
      T("Dumbbell_Lunges", 3, 10), T("Butt_Lift_Bridge", 3, 15), T("Single_Leg_Glute_Bridge", 3, 12),
      T("Standing_Dumbbell_Calf_Raise", 3, 20), T("Seated_Glute", 2, { sec: 30 })],
    descanso: 50,
  },
  {
    id: "ela-corpo", nome: "Corpo inteiro", foco: "Todos os grupos", nivel: "Iniciante",
    desc: "Uma volta completa pelo corpo, sem pressa, para criar constância na semana.",
    publico: "mulher",
    itens: [T("Dumbbell_Squat", 3, 12), T("Pushups", 3, 8), T("One-Arm_Dumbbell_Row", 3, 10),
      T("Dumbbell_Shoulder_Press", 3, 10), T("Hammer_Curls", 2, 12), T("Bench_Dips", 2, 10),
      T("Plank", 3, { sec: 30 }), T("Star_Jump", 2, { sec: 40 })],
    descanso: 55,
  },
  {
    id: "ela-superior", nome: "Superior e postura", foco: "Costas, ombros e braços", nivel: "Iniciante",
    desc: "Costas fortes e ombros alinhados, com carga leve e movimento controlado.",
    publico: "mulher",
    itens: [T("Dumbbell_Incline_Row", 3, 12), T("Reverse_Flyes", 3, 15), T("Side_Lateral_Raise", 3, 12),
      T("Dumbbell_Floor_Press", 3, 10), T("Hammer_Curls", 3, 12), T("Tricep_Dumbbell_Kickback", 3, 15),
      T("Dumbbell_Shrug", 2, 15), T("Cat_Stretch", 2, { sec: 30 })],
    descanso: 45,
  },
  {
    id: "ela-core", nome: "Core e cintura", foco: "Abdômen, lombar e oblíquos", nivel: "Iniciante",
    desc: "Circuito curto para o centro do corpo. Bom para fechar o treino ou fazer nos dias leves.",
    publico: "mulher",
    itens: [T("Plank", 3, { sec: 40 }), T("Side_Bridge", 3, { sec: 30 }), T("Dead_Bug", 3, 10),
      T("Butt_Lift_Bridge", 3, 15), T("Russian_Twist", 3, 20), T("Flat_Bench_Lying_Leg_Raise", 3, 12),
      T("Hug_Knees_To_Chest", 2, { sec: 30 })],
    descanso: 30,
  },
];

const hedge = (s) => JSON.stringify(s);
const elaDir = path.join(dir, "img", "ela");
const ELA_IMG = fs.existsSync(elaDir)
  ? fs.readdirSync(elaDir, { withFileTypes: true }).filter(d => d.isDirectory() && fs.existsSync(path.join(elaDir, d.name, "0.jpg"))).map(d => d.name)
  : [];
const js = `window.GRUPOS=${JSON.stringify(GRUPOS)};\nwindow.EXER=${JSON.stringify(EX)};\nwindow.TREINOS=${JSON.stringify(TREINOS)};\nwindow.ELA_IMG=${JSON.stringify(ELA_IMG)};\n`;
fs.mkdirSync(path.join(dir, "data"), { recursive: true });
fs.writeFileSync(path.join(dir, "data", "data.js"), js);
console.log("data.js:", EX.length, "exercicios,", TREINOS.length, "treinos,", (js.length / 1024).toFixed(0), "KB");
