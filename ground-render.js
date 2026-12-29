export const groundPaint = {
  pavers:{base:'#d7c2ac',light:'#f7e7d2',dark:'#b29a87',mark:'paver'},
  stones:{base:'#b5b8ac',light:'#dcded1',dark:'#858d7c',mark:'stone'},
  grass:{base:'#aeca7e',light:'#d2df9b',dark:'#739748',edge:'#7d9b57',mark:'grass'},
  chips:{base:'#c69f72',light:'#edcc92',dark:'#94704c',edge:'#947450',mark:'chip'},
  ivy:{base:'#729968',light:'#9cc77e',dark:'#427550',edge:'#507957',mark:'leaf'},
  soil:{base:'#b29376',light:'#d3b392',dark:'#886b56',edge:'#97795c',mark:'grain'},
  bed:{base:'#beab7c',light:'#dcc497',dark:'#948052',edge:'#9a875e',mark:'grain'},
  gravel:{base:'#b5b8ac',light:'#dcded1',dark:'#858d7c',mark:'grain'},
  concrete:{base:'#e4d7bb',light:'#fff2d8',dark:'#b4a78b',mark:'grain'},
  deck:{base:'#c8a47a',light:'#e2bd90',dark:'#98704f',mark:'board'}
};
const groundPatterns=new Map();

export function groundTexture(ctx,kind) {
  if(groundPatterns.has(kind))return groundPatterns.get(kind);
  const {base,light,dark,mark}=groundPaint[kind];
  const tile=document.createElement('canvas');
  tile.width=tile.height=192;
  const brush=tile.getContext('2d');
  brush.fillStyle=base;
  brush.fillRect(0,0,192,192);
  let seed=15683;
  function random(){
    seed=(Math.imul(1664525,seed)+1013904223)>>>0;
    return seed/4294967296;
  }
  const count=mark==='board'?840:mark==='grass'?1350:610;
  for(let i=0;i<count;i++){
    const x=random()*192,y=random()*192,a=random()*Math.PI;
    brush.fillStyle=brush.strokeStyle=i%2?light:dark;
    brush.globalAlpha=.18+random()*.37;
    brush.save();
    brush.translate(x,y);
    brush.rotate(mark==='grass'?-1.1+(a-1.5)*.75:a);
    if(mark==='chip')brush.fillRect(0,0,2+random()*7,1+random()*2);
    else if(mark==='leaf'){
      brush.beginPath();
      brush.ellipse(0,0,2+random()*4,1+random()*2.5,0,0,Math.PI*2);
      brush.fill();
    }else if(mark==='grass'){
      brush.beginPath();
      brush.moveTo(0,0);
      brush.quadraticCurveTo(2,0,2+random()*3,2);
      brush.lineWidth=.8+random();
      brush.stroke();
    }else brush.fillRect(0,0,1+random()*3,1+random()*2);
    brush.restore();
  }
  if(mark==='paver'){
    brush.globalAlpha=.95;brush.fillStyle='#907963';
    for(let y=0;y<192;y+=32){
      brush.fillRect(0,y,192,3);
      for(let x=y%64?32:0;x<192;x+=64)brush.fillRect(x,y,3,32);
    }
  }else if(mark==='stone'){
    brush.globalAlpha=1;brush.fillStyle='#e8deca';brush.strokeStyle='#797464';brush.lineWidth=3;
    for(let y=48;y<192;y+=96)for(let x=48;x<192;x+=96){
      brush.beginPath();brush.arc(x,y,36,0,Math.PI*2);brush.fill();brush.stroke();
    }
  }
  if(mark==='board'){
    brush.globalAlpha=.36;
    brush.fillStyle=dark;
    for(let y=0;y<192;y+=24){
      brush.fillRect(0,y,192,2);
      brush.fillRect(y%48?55:148,y,2,24);
    }
  }
  const pattern=ctx.createPattern(tile,'repeat');
  pattern.setTransform(new DOMMatrix().scale(1/12));
  groundPatterns.set(kind,pattern);
  return pattern;
}
