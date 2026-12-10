const fs=require('fs');
let s=fs.readFileSync('gen.mjs','utf8');
const keys=['Bent_Over_Two-Dumbbell_Row','One-Arm_Dumbbell_Row','Straight-Arm_Dumbbell_Pullover','Dumbbell_One-Arm_Shoulder_Press','Dumbbell_Lying_One-Arm_Rear_Lateral_Raise','Dumbbell_One-Arm_Triceps_Extension','Step-up_with_Knee_Raise'];
for(const k of keys){ s=s.split('\n  '+k+': [').join('\n  "'+k+'": ['); }
fs.writeFileSync('gen.mjs',s);
