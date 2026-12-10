import fs from "node:fs";
import path from "node:path";

const dir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const all = JSON.parse(fs.readFileSync(path.join(dir, "data/all.json"), "utf8"));
const byId = new Map(all.map(e => [e.id, e]));

// id, nome PT, grupo, equipamento, dica curta
const CATALOG = [
  ["Dumbbell_Bench_Press", "Supino reto com halteres", "peito", "banco ou sofá", "Desça controlando até a linha do peito, cotovelos a uns 45 graus, e empurre sem travar os cotovelos."],
  ["Dumbbell_Flyes", "Crucifixo com halteres", "peito", "banco ou sofá", "Cotovelos levemente flexionados e fixos. Abra os braços até sentir o peito alongar e volte como se abraçasse."],
  ["Incline_Dumbbell_Press", "Supino inclinado", "peito", "banco inclinado", "Peito para cima e escápulas encaixadas. Empurre na linha da parte de cima do peito."],
  ["Dumbbell_Floor_Press", "Supino no chão", "peito", "só halteres", "Deitado no chão, cotovelos tocam o piso de leve. Ótima opção sem banco."],
  ["Pushups", "Flexão de braço", "peito", "corpo", "Corpo em prancha, mãos um pouco além dos ombros. Se pesar, apoie os joelhos."],
  ["Around_The_Worlds", "Círculo com halteres", "peito", "banco ou sofá", "Braços quase estendidos, desenhe um semicírculo até acima do peito. Carga leve."],

  ["Bent_Over_Two-Dumbbell_Row", "Remada curvada", "costas", "só halteres", "Costas retas e quadril para trás. Puxe os halteres para o abdômen e aperte as escápulas."],
  ["One-Arm_Dumbbell_Row", "Remada unilateral", "costas", "só halteres + apoio", "Apoie uma mão no sofá. Puxe o halter para o quadril, sem girar o tronco."],
  ["Dumbbell_Incline_Row", "Remada inclinada no banco", "costas", "banco", "Peito apoiado no banco inclinado, puxe os cotovelos para trás e para baixo."],
  ["Straight-Arm_Dumbbell_Pullover", "Pullover", "costas", "banco ou sofá", "Braços quase estendidos, leve o halter para trás da cabeça sentindo as costas. Carga leve."],
  ["Dumbbell_Shrug", "Encolhimento de ombros", "costas", "só halteres", "Suba os ombros em direção às orelhas, segure 1 segundo e desça devagar."],
  ["Superman", "Superman", "costas", "corpo", "Deitado de bruços, levante braços e pernas juntos. Segure 2 segundos no topo."],

  ["Dumbbell_Shoulder_Press", "Desenvolvimento com halteres", "ombros", "só halteres", "Comece na altura das orelhas e empurre para cima. Não arqueie a lombar."],
  ["Arnold_Dumbbell_Press", "Arnold press", "ombros", "só halteres", "Comece com as palmas para você e gire para frente ao empurrar. Movimento contínuo."],
  ["Side_Lateral_Raise", "Elevação lateral", "ombros", "só halteres", "Cotovelos de leve flexionados, suba até a linha dos ombros. Carga leve e sem balançar."],
  ["Front_Dumbbell_Raise", "Elevação frontal", "ombros", "só halteres", "Suba um braço por vez até a altura dos ombros, sem impulso do tronco."],
  ["Reverse_Flyes", "Crucifixo inverso", "ombros", "só halteres", "Tronco inclinado, abra os braços para os lados apertando a parte de trás do ombro."],
  ["Seated_Side_Lateral_Raise", "Elevação lateral sentado", "ombros", "só halteres", "Sentado, sem impulso de pernas. Suba até a linha dos ombros e desça devagar."],
  ["Dumbbell_Scaption", "Elevação em Y", "ombros", "só halteres", "Suba os braços em diagonal (polegar para cima), como um Y. Carga leve."],
  ["Cuban_Press", "Cuban press", "ombros", "só halteres", "Cotovelos na altura dos ombros, gire os antebraços para cima e depois empurre."],
  ["Standing_Dumbbell_Upright_Row", "Remada alta", "ombros", "só halteres", "Puxe os halteres junto ao corpo até a altura do peito, cotovelos para cima."],
  ["Dumbbell_One-Arm_Shoulder_Press", "Desenvolvimento unilateral", "ombros", "1 halter", "Um braço por vez, apoiando a mão livre na cintura. Suba sem inclinar o tronco."],
  ["Dumbbell_Lying_One-Arm_Rear_Lateral_Raise", "Elevação posterior deitado", "ombros", "banco ou chão", "Deitado de lado, suba o halter com o braço quase reto. Foco na parte de trás do ombro."],

  ["Dumbbell_Bicep_Curl", "Rosca direta", "biceps", "só halteres", "Cotovelos colados ao corpo. Suba sem balançar e desça em 3 segundos."],
  ["Hammer_Curls", "Rosca martelo", "biceps", "só halteres", "Palmas viradas uma para a outra o tempo todo. Pega mais o antebraço também."],
  ["Alternate_Incline_Dumbbell_Curl", "Rosca inclinada alternada", "biceps", "banco inclinado", "Braços atrás do corpo alongam o bíceps. Suba um lado por vez."],
  ["Concentration_Curls", "Rosca concentrada", "biceps", "só halteres", "Cotovelo apoiado na coxa, suba devagar e aperte no topo."],
  ["Cross_Body_Hammer_Curl", "Rosca martelo cruzada", "biceps", "só halteres", "Leve o halter na diagonal até o ombro oposto, sem girar o tronco."],
  ["Zottman_Curl", "Rosca Zottman", "biceps", "só halteres", "Suba com a palma para cima e desça com a palma para baixo. Trabalha bíceps e antebraço."],

  ["Standing_Dumbbell_Triceps_Extension", "Extensão de tríceps em pé", "triceps", "só halteres", "Cotovelos apontando para cima e fixos. Só o antebraço se move."],
  ["Lying_Dumbbell_Tricep_Extension", "Tríceps deitado", "triceps", "banco ou chão", "Traga os halteres ao lado da cabeça com os cotovelos parados. Estenda sem abrir os braços."],
  ["Tricep_Dumbbell_Kickback", "Coice de tríceps", "triceps", "só halteres", "Tronco inclinado, cotovelo alto e fixo. Estenda o braço para trás e aperte."],
  ["Dumbbell_One-Arm_Triceps_Extension", "Extensão unilateral acima da cabeça", "triceps", "só halteres", "Braço apontando para o teto, desça o halter atrás da cabeça devagar."],
  ["Bench_Dips", "Mergulho no sofá", "triceps", "sofá ou cadeira", "Mãos na beirada, desça o quadril até os cotovelos a 90 graus e empurre."],
  ["Push-Ups_-_Close_Triceps_Position", "Flexão fechada", "triceps", "corpo", "Mãos na largura dos ombros, cotovelos rentes ao corpo."],

  ["Dumbbell_Squat", "Agachamento com halteres", "pernas", "só halteres", "Pés na largura dos ombros, desça o quadril para trás mantendo o peito aberto."],
  ["Dumbbell_Lunges", "Afundo com halteres", "pernas", "só halteres", "Passo à frente, joelho de trás quase toca o chão. Empurre pelo pé da frente."],
  ["Split_Squat_with_Dumbbells", "Agachamento split", "pernas", "só halteres", "Um pé à frente do outro e desça na vertical. Quadril estável."],
  ["Dumbbell_Step_Ups", "Subida no degrau", "pernas", "degrau ou sofá", "Suba com o pé inteiro no degrau e estenda o quadril no topo. Desça controlando."],
  ["Bodyweight_Squat", "Agachamento livre", "pernas", "corpo", "Sem peso, desça até onde a coluna ficar neutra. Bom para aquecer."],
  ["Dumbbell_Rear_Lunge", "Afundo para trás", "pernas", "só halteres", "Passo para trás, joelho da frente alinhado ao pé. Mais amigável para o joelho."],

  ["Stiff-Legged_Dumbbell_Deadlift", "Stiff com halteres", "posterior", "só halteres", "Joelhos quase retos, empurre o quadril para trás e desça os halteres pelas pernas. Costas retas."],
  ["Plie_Dumbbell_Squat", "Agachamento plié", "posterior", "só halteres", "Pés bem abertos e pontas para fora. Desça entre as pernas apertando os glúteos na subida."],
  ["Butt_Lift_Bridge", "Ponte de glúteos", "posterior", "corpo", "Deitado, pés no chão. Empurre o quadril para cima e aperte o glúteo no topo."],
  ["Single_Leg_Glute_Bridge", "Ponte unilateral", "posterior", "corpo", "Uma perna no chão e a outra estendida. Suba o quadril sem deixar um lado cair."],
  ["Step-up_with_Knee_Raise", "Subida com joelho alto", "posterior", "degrau ou sofá", "Suba e leve o joelho livre para cima. Controle na descida."],
  ["Vertical_Swing", "Swing vertical", "posterior", "1 halter", "Segure um halter com as duas mãos e use o quadril para balançar. Não é agachamento."],

  ["Standing_Dumbbell_Calf_Raise", "Panturrilha em pé", "panturrilha", "só halteres", "Suba na ponta dos pés o máximo que conseguir e desça devagar, alongando."],
  ["Calf_Raise_On_A_Dumbbell", "Panturrilha no degrau", "panturrilha", "degrau + halter", "Ponta dos pés no degrau, desça o calcanhar abaixo do nível e suba."],

  ["Plank", "Prancha", "core", "corpo", "Cotovelos sob os ombros, corpo reto e abdômen firme. Não deixe o quadril cair."],
  ["Side_Bridge", "Prancha lateral", "core", "corpo", "Corpo em linha reta de lado, quadril alto. Segure o tempo indicado e troque de lado."],
  ["Russian_Twist", "Rotação russa", "core", "1 halter", "Tronco levemente para trás, gire o halter de um lado para o outro controlando."],
  ["Dead_Bug", "Dead bug", "core", "corpo", "Deitado, braços e pernas para cima. Estenda braço e perna opostos sem arquear a lombar."],
  ["Air_Bike", "Bicicleta no chão", "core", "corpo", "Cotovelo em direção ao joelho oposto, alternando devagar e sem puxar o pescoço."],
  ["Dumbbell_Side_Bend", "Inclinação lateral", "core", "1 halter", "Halter em uma mão, incline o tronco para o lado do peso e volte apertando o oblíquo."],
  ["Crunches", "Abdominal crunch", "core", "corpo", "Tire os ombros do chão com o abdômen, queixo longe do peito. Desça controlando."],
  ["Flat_Bench_Lying_Leg_Raise", "Elevação de pernas", "core", "corpo", "Deitado, pernas estendidas. Suba até 90 graus e desça sem tocar o chão."],

  ["Mountain_Climbers", "Escalador", "cardio", "corpo", "Em prancha, traga os joelhos alternados para o peito rápido, sem levantar o quadril."],
  ["Freehand_Jump_Squat", "Agachamento com salto", "cardio", "corpo", "Agache e salte. Aterrisse macio com os joelhos alinhados. Se doer, faça sem salto."],
  ["Fast_Skipping", "Corrida no lugar", "cardio", "corpo", "Joelhos altos e braços soltos, ritmo forte e respiração controlada."],
  ["Star_Jump", "Estrela", "cardio", "corpo", "Salte abrindo braços e pernas e volte juntando. Aterrisse com maciez."],
  ["Knee_Tuck_Jump", "Joelho alto com salto", "cardio", "corpo", "Salto curto trazendo os joelhos para cima. Aterrisse na ponta dos pés."],
  ["Rocket_Jump", "Salto foguete", "cardio", "corpo", "Agache e salte estendendo o corpo todo. Aterrisse macio e repita."],
  ["Scissors_Jump", "Tesoura no ar", "cardio", "corpo", "Salte trocando as pernas à frente e atrás, com os braços acompanhando."],

  ["Kneeling_Hip_Flexor", "Alongamento do flexor do quadril", "mobilidade", "corpo", "Um joelho no chão e o outro à frente. Aperte o glúteo e empurre o quadril para frente."],
  ["Hug_Knees_To_Chest", "Joelho no peito", "mobilidade", "corpo", "Deitado, puxe um joelho até o peito e segure. Relaxe a lombar no chão."],
  ["Cat_Stretch", "Gato-camelo", "mobilidade", "corpo", "De quatro, alterne arquear e arredondar as costas devagar, respirando."],
  ["Childs_Pose", "Postura da criança", "mobilidade", "corpo", "Sente nos calcanhares e estenda os braços à frente. Respire fundo e relaxe."],
  ["90_90_Hamstring", "Alongamento 90/90", "mobilidade", "corpo", "Deitado, uma perna no ar e a outra dobrada. Estenda a perna de cima devagar."],
  ["Seated_Glute", "Alongamento de glúteo sentado", "mobilidade", "corpo", "Sentado, cruze uma perna sobre a outra e incline o tronco à frente."],
  ["Behind_Head_Chest_Stretch", "Alongamento de peito", "mobilidade", "corpo", "Mãos atrás da cabeça, abra os cotovelos e leve o peito à frente."],
  ["Overhead_Triceps", "Alongamento de tríceps", "mobilidade", "corpo", "Um braço para cima, dobre o cotovelo e puxe-o com a outra mão."],
  ["Calf_Stretch_Hands_Against_Wall", "Panturrilha na parede", "mobilidade", "corpo", "Mãos na parede, uma perna atrás estendida. Empurre o calcanhar no chão."],
  ["Worlds_Greatest_Stretch", "Alongamento completo", "mobilidade", "corpo", "Passo à frente, mão no chão, gire o tronco e abra o braço para cima."],
  ["Standing_Pelvic_Tilt", "Báscula pélvica em pé", "mobilidade", "corpo", "Em pé, aperte o glúteo e leve o quadril para frente, encaixando a lombar."],
  ["Pelvic_Tilt_Into_Bridge", "Ponte com báscula", "mobilidade", "corpo", "Deitado, encaixe a lombar no chão, suba o quadril e aperte o glúteo."],
];

const seen = new Set();
const out = [];
for (const [id, pt, grupo, equip, dica] of CATALOG) {
  if (seen.has(id)) throw new Error("dup " + id);
  seen.add(id);
  const src = byId.get(id);
  if (!src) throw new Error("nao achou " + id);
  out.push({
    id, nome: pt, grupo, equip, dica,
    nivel: src.level,
    musculos: src.primaryMuscles,
    imagens: src.images,
  });
}

const IMG_BASE = "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/";
const imgDir = path.join(dir, "img");
let total = 0;
for (const ex of out) {
  const d = path.join(imgDir, ex.id);
  fs.mkdirSync(d, { recursive: true });
  for (let i = 0; i < ex.imagens.length; i++) {
    const p = path.join(d, i + ".jpg");
    if (!fs.existsSync(p)) {
      const r = await fetch(IMG_BASE + ex.imagens[i]);
      if (!r.ok) throw new Error("img " + ex.id + " " + r.status);
      fs.writeFileSync(p, Buffer.from(await r.arrayBuffer()));
    }
    total += fs.statSync(p).size;
  }
}
console.log("exercicios:", out.length, "imgs MB:", (total / 1048576).toFixed(1));
fs.writeFileSync(path.join(dir, "exercises.json"), JSON.stringify(out, null, 1));
