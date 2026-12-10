F=require('fs')
i=F.readdirSync(p='/input/')[0]
F.writeFileSync('/output/'+i.slice(0,-2)+'out',(''+F.readFileSync(p+i)).replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
