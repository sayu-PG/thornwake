// All tuning lives here: biomes, missions, craft upgrades, enemy stats.
export const BIOMES={
  dawn:{sky:'forest_slope',name:'First Light',sun:[1.0,.70,.42],sunI:9,az:.62,el:.46,env:1.0,fog:[.50,.50,.40],fogSun:[1.55,1.02,.52],dens:.0040,low:.35,exp:1.0,density:.72,shroom:0,ruin:.10,tint:[1,1,1],wet:.25,embers:0,rain:0,lift:[1.0,.99,.95],sat:1.06},
  mire:{sky:'misty_pines',name:'Fogmire',sun:[.86,.92,1.0],sunI:2.6,az:-.5,el:.8,env:.95,fog:[.60,.68,.68],fogSun:[.86,.90,.86],dens:.0085,low:1.1,exp:.92,density:.66,shroom:0,ruin:.16,tint:[.86,1,.92],wet:1,embers:0,rain:0,lift:[.94,1.0,1.0],sat:.92},
  ember:{sky:'sunset_forest',name:'Ember Reach',sun:[1.0,.42,.16],sunI:9,az:-.42,el:.26,env:.72,fog:[.46,.20,.10],fogSun:[2.3,.80,.22],dens:.0058,low:.55,exp:.98,density:.74,shroom:0,ruin:.05,tint:[1,.80,.62],wet:.1,embers:1,rain:0,lift:[1.05,.96,.88],sat:1.05},
  glow:{sky:'dark_autumn_forest',name:'Glowdeep',sun:[.42,.62,1.0],sunI:2.4,az:.5,el:.72,env:.17,fog:[.018,.050,.075],fogSun:[.08,.16,.24],dens:.0060,low:.8,exp:1.25,density:.62,shroom:1,ruin:.14,tint:[.75,.92,1],wet:.8,embers:.35,rain:0,lift:[.92,1.0,1.06],sat:1.1},
  storm:{sky:'schachen_forest',name:'The Maw',sun:[.72,.82,1.0],sunI:2.6,az:.35,el:.6,env:.46,fog:[.20,.25,.29],fogSun:[.38,.44,.48],dens:.0062,low:.5,exp:1.05,density:.62,shroom:0,ruin:.08,tint:[.85,.95,1],wet:1,embers:0,rain:1,lift:[.95,1.0,1.04],sat:.88},
  desert:{sky:'goegap',name:'The Dune Cup',sun:[1.0,.83,.62],sunI:7.2,az:.95,el:.72,env:.62,fog:[.74,.60,.47],fogSun:[1.55,1.18,.78],dens:.00062,low:.5,exp:.92,density:0,shroom:0,ruin:0,tint:[1,1,1],wet:0,embers:0,rain:0,lift:[1.02,1.0,.97],sat:1.08}
};
export const MISSIONS=[
  {id:'m1',biome:'dawn',name:'First Light',type:'hunt',len:5600,target:6,brief:'A Swarm patrol has the dawn road. Break it before it reaches the relay.',goal:'Destroy 6 raiders and reach the relay',
   waves:[[860,'skiver',1,1],[1450,'skiver',2,1],[2150,'skiver',2,0],[2950,'ripper',1,0],[3500,'skiver',2,1],[4100,'skiver',3,0],[4700,'ripper',1,0],[5000,'skiver',2,1]],width:17,logs:.3,falls:0,ramp:.55,thin:.45,crate:520,
   radio:[[60,'MARA','Kestrel, you are clear of the pad. Steer with A and D. Keep the nose between the trees.'],[380,'MARA','Fallen trunk ahead. Space to hop it.'],[850,'MARA','Contact ahead. It has not seen you yet. Take the shot.'],[2160,'MARA','Pursuers behind you. Let the forest fall on them.'],[2960,'MARA','That one is a Ripper. It rams. Slam it into a tree before it does it to you.'],[3640,'MARA','Fly close to the trunks to build Flow.']],
   stars:[['time','Finish in under 1:25',85],['threads','Thread 20 trunks',20],['hull','Finish with 60% hull',60]]},
  {id:'m2',biome:'mire',name:'Ghost in the Mire',type:'chase',len:6800,brief:'A Sower has stolen the relay core. Run it down through the fog before it reaches the nest.',goal:'Destroy the thief before it escapes',
   ramp:.5,thin:.45,crate:560,waves:[[1100,'skiver',2,1],[1900,'ripper',1],[2700,'skiver',3],[3700,'ripper',2],[4700,'skiver',3]],width:17,logs:.26,falls:.1,
   radio:[[60,'MARA','The thief is ahead of you. It seeds mines when it panics. Watch the red.'],[800,'MARA','Escorts closing from behind.'],[2600,'MARA','Grenades arc over the mines. G or right click.'],[5200,'MARA','It is almost home. End this.']],
   stars:[['time','Kill the thief in under 1:10',70],['mines','Hit no mines',0],['kills','Destroy 9 escorts',9]]},
  {id:'m3',biome:'ember',name:'Outrun the Fire',type:'fire',len:6900,brief:'The Reach is burning and the front is moving faster than most craft can fly. Not yours.',goal:'Stay ahead of the firefront',
   ramp:.5,thin:.42,crate:560,waves:[[1100,'skiver',2,1],[2000,'skiver',2],[2900,'ripper',2],[3900,'skiver',3],[5000,'ripper',2]],width:17,logs:.26,falls:.7,
   radio:[[60,'MARA','It is right behind you. Hold W, use Shift to boost, and do not lift.'],[900,'MARA','Trees are coming down. Go over them or under them.'],[3200,'MARA','Halfway. The front is accelerating.'],[6000,'MARA','I can see your lights. Come on.']],
   stars:[['time','Finish in under 1:22',82],['gap','Never let the fire within 40 m',40],['threads','Thread 35 trunks',35]]},
  {id:'m4',biome:'glow',name:'Glowdeep',type:'siphon',len:7600,target:5,brief:'Swarm siphons are drinking the light out of the oldest part of the forest. Crack them open.',goal:'Destroy 5 of 9 siphons',
   ramp:.55,thin:.42,crate:560,waves:[[700,'skiver',2,1],[1700,'sower',1],[2500,'skiver',3],[3400,'warden',1],[4700,'ripper',3],[5700,'warden',1],[6500,'skiver',3]],width:17,logs:.28,falls:.15,
   radio:[[60,'MARA','Siphons stand beside the road. Grenades crack them fastest.'],[3300,'MARA','Warden gunship. Its shell shrugs off cannon fire. Use explosives.'],[6300,'MARA','Last stretch, Kestrel.']],
   stars:[['siphons','Destroy 7 siphons',7],['hull','Finish with 50% hull',50],['kills','Destroy 12 raiders',12]]},
  {id:'m5',biome:'storm',name:'The Harvester',type:'boss',len:1e9,brief:'The machine that is eating the forest. Three cores. One of you.',goal:'Destroy the Harvester',
   waves:[],width:18,logs:.15,falls:0,ramp:.55,thin:.4,
   radio:[[60,'MARA','There it is. It is cutting trees onto the road to stop you.'],[500,'MARA','The cores open one at a time. Hit them while they glow.']],
   stars:[['time','Win in under 2:30',150],['hull','Finish with 40% hull',40],['kills','Destroy 8 escorts',8]]},
  {id:'endless',biome:'dawn',name:'The Long Run',type:'endless',len:1e9,brief:'No relay, no end. The forest changes every three kilometres and the Swarm never stops coming.',goal:'Survive as far as you can',waves:[],width:17,logs:.38,falls:.3,thin:.6,radio:[[60,'MARA','No finish line on this one. See how deep you can go.']],stars:[['dist','Fly 6 km',6000],['dist','Fly 12 km',12000],['dist','Fly 20 km',20000]]},
  {id:'m6',biome:'desert',name:'The Dune Cup',type:'race',len:1e9,brief:'Three laps through canyons and stone spires at three hundred miles an hour. Seven rivals, weapons on, and a mechanic who thinks you are late.',goal:'Finish in the top three',waves:[],radio:[],width:20,logs:0,falls:0,crate:430,stars:[['pos','Win the race',1],['lap','Lap in under 0:40',40],['downs','Wreck 3 rivals',3]]}
];
// Pilot levels. dmg: damage taken, gap: time between enemy shots, assist: how hard the craft helps you miss trunks, aim: lock-on cone
export const DIFF={cadet:{name:'Cadet',note:'relaxed',dmg:.42,gap:1.8,hp:.75,assist:1,aim:.22,score:.75,auto:1},pilot:{name:'Pilot',note:'recommended',dmg:.78,gap:1.25,hp:.9,assist:.9,aim:.15,score:1},ace:{name:'Ace',note:'no assists',dmg:1.25,gap:.95,hp:1.1,assist:0,aim:.085,score:1.4}};
// Mission one teaches by doing: [distance, keys, words, action that completes it, slow time while waiting]
export const TIPS=[[70,'A D','Steer between the trees','steer',0],[372,'Space','Hop the fallen trunk','hop',1],[1010,'Mouse','Aim at the raider and hold left click','fire',0],[2290,'B','Raiders behind you. Drop a felling bomb','bomb',1],[3010,'G','Throw a grenade at the heavy one','gren',0],[3650,'F','Press for Flow and slow the world','flow',0],[4380,'Shift','Hold to boost','boost',0]];
export const UPG=[
  {id:'engine',name:'Turbines',desc:'Higher top speed and stronger boost',perk:'Mk V: boost refills on every kill'},
  {id:'gyro',name:'Gyros',desc:'Sharper steering and a higher hop',perk:'Mk V: hop again in mid-air'},
  {id:'hull',name:'Plating',desc:'More hull and softer trunk strikes',perk:'Mk V: survive one fatal hit per run'},
  {id:'shield',name:'Shield',desc:'Bigger shield, faster recharge',perk:'Mk V: shield break releases a shockwave'},
  {id:'cannon',name:'Pulse cannon',desc:'More damage, slower heat',perk:'Mk V: bolts pierce targets'},
  {id:'grenade',name:'Grenades',desc:'Carry more, wider blast',perk:'Mk III: splits into a cluster'},
  {id:'bomb',name:'Felling bomb',desc:'Carry more, fells a wider ring of trees',perk:'Mk III: falling trees topple others'},
  {id:'flow',name:'Flow',desc:'Slows time for longer, fills faster',perk:'Mk V: double damage while in Flow'}
];
export const COST=[0,250,600,1200,2200,4000];
export const PAINTS=[{id:'ochre',name:'Ochre',a:[.80,.20,.03],b:[.82,.76,.62],cost:0},{id:'fern',name:'Fern',a:[.05,.20,.09],b:[.80,.62,.20],cost:600},{id:'heron',name:'Heron',a:[.10,.20,.34],b:[.86,.88,.88],cost:900},{id:'bone',name:'Bone',a:[.72,.68,.58],b:[.50,.05,.04],cost:1400},{id:'night',name:'Nightjar',a:[.018,.02,.026],b:[.72,.42,.10],cost:2400}];
export const stats=u=>({top:80+u.engine*4.5,cruise:62+u.engine*2.2,boost:1.34+u.engine*.035,boostT:2.6+u.engine*.35,turn:1+u.gyro*.075,hop:13+u.gyro*.35,hull:100+u.hull*22,soft:1-u.hull*.08,shield:40+u.shield*16,regen:7+u.shield*2.4,dmg:10+u.cannon*2.8,rate:.105-u.cannon*.006,heat:.052-u.cannon*.0052,gren:4+u.grenade,grenR:12+u.grenade*1.6,grenD:90+u.grenade*18,bomb:3+Math.ceil(u.bomb*.6),bombR:24+u.bomb*3,flowT:2.6+u.flow*.5,flowG:1+u.flow*.14});
export const FOES={
  skiver:{hp:42,r:1.7,score:150,amber:14,fire:1.7,dmg:9,skill:.72,mass:.7},
  ripper:{hp:95,r:2.0,score:300,amber:26,fire:0,dmg:0,skill:.86,mass:1.3},
  sower:{hp:150,r:2.1,score:400,amber:34,fire:0,dmg:0,skill:.97,mass:1.4},
  thief:{hp:1000,r:2.3,score:2000,amber:160,fire:0,dmg:0,skill:1,mass:9},
  warden:{hp:420,r:3.4,score:900,amber:80,fire:1.05,dmg:12,skill:1,mass:9,armour:.4}
};
