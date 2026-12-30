// Original pixel landscape, drawn at low resolution then scaled using nearest neighbour.
function paint(canvas){
 if(!canvas)return
 const ctx=canvas.getContext('2d'),W=340,H=140;
 canvas.width=W;canvas.height=H;
 const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
 let seed=7142;const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#a5e4d5');sky.addColorStop(.58,'#eff3cb');sky.addColorStop(1,'#ffe4a0');rect(0,0,W,H,sky)
 function disc(x,y,r,c){for(let i=-r;i<=r;i++){let a=Math.round(Math.sqrt(r*r-i*i));rect(x-a,y+i,a*2+1,1,c)}}
 disc(267,41,28,'#fff4b1');disc(267,41,23,'#ffcf79')
 for(const [x,y,n] of [[175,17,14],[278,31,16],[123,59,21],[225,36,9],[316,11,9],[198,46,9],[293,48,14],[155,30,10]]){
  for(let i=0;i<n;i++)rect(x+i*2,y-Math.floor(Math.sin(i/n*Math.PI)*rand()*5),7,2+Math.floor(rand()*2),'#fffbdc')
  rect(x-5,y+2,n*2+14,1,'#fffbdc')
 }
 const curve=(p,x)=>{let i=1;while(i<p.length-1&&x>p[i][0])i++;let [a,b]=p[i-1],[d,e]=p[i];return b+(x-a)*(e-b)/(d-a)}
 const range=(points,light,shadow,snow)=>{
  let peak=0;for(let x=0;x<W;x++){
   let y=Math.round(curve(points,x)+Math.sin(x*.7)*1.1+Math.sin(x*.34)*1.3+rand()*1.6);
   if(curve(points,x-2)>curve(points,x))peak=x
   let shade=x>peak&&x-peak>2;
   rect(x,y,1,H-y,shade?shadow:light);
   if(snow&&y<57){let n=1+Math.floor((58-y)*(.34+rand()*.32)+2*Math.sin(x));rect(x,y,1,n,shade?'#bddece':'#fffbe1')}
   for(let t=0;t<3;t++)if(rand()<.7)rect(x,y+3+Math.floor(rand()*15),1,2,shade?light:shadow)
  }
 }
 range([[0,78],[142,78],[183,50],[195,57],[213,33],[234,60],[248,51],[262,63],[286,42],[312,60],[340,34]],'#93c7b9','#73b3a8',true)
 range([[0,91],[118,73],[154,84],[186,60],[199,68],[220,56],[244,80],[272,65],[289,70],[317,51],[340,69]],'#63ada0','#50958d',false)
 function pine(x,y,h,c,lit){
  rect(x-1,y-h,2,h,c);for(let j=0;j<4;j++){let t=j*.175;for(let k=0;k<h*.32;k++){let w=Math.floor(k*(.33+j*.052)+rand());rect(x-w,y-h+Math.floor(h*t)+k,w*2+1,1,c);if(lit&&w>0&&rand()<.7)rect(x-w,y-h+Math.floor(h*t)+k,Math.max(1,Math.floor(w*.85)),1,lit)}}
 }
 function hill(p,col,light,tree,h){
  for(let x=0;x<W;x++){let y=Math.round(curve(p,x)+Math.sin(x*.24)*1.3);rect(x,y,1,H-y,col);if(tree&&rand()<.38)pine(x,y+1,Math.floor(h*(rand()+.4)),col);if(rand()<.4)rect(x,y+Math.floor(rand()*9),3,1,light)}
 }
 hill([[0,78],[169,82],[230,94],[264,83],[314,74],[340,59]],'#3c8777','#68b58c',true,6)
 hill([[0,99],[162,76],[228,92],[256,99],[309,83],[340,86]],'#286e60','#5d9d72',true,9)
 hill([[0,106],[150,93],[201,99],[244,105],[282,97],[331,86],[340,81]],'#79b967','#a6d56b',false)
 hill([[0,122],[125,100],[172,103],[199,116],[244,107],[271,111],[322,92],[340,92]],'#4e9b61','#98c95c',false)
 for(let i=0;i<36;i++){
   let t=i/36,x=279-57*t+Math.sin(t*9)*t*26,w=2+Math.floor(t*t*24);
   rect(x-w,104+i,w*2,1,'#ffd47f');if(i>16)rect(x+w-4,104+i,6,1,'#e7ac63')
 }
 for(let a of [[146,119,44],[165,116,29],[182,127,36],[192,124,19],[312,115,44],[326,118,69],[336,119,53],[295,112,23],[304,109,30],[129,125,31]])pine(...a,'#18594b','#277559')
 hill([[0,121],[110,112],[164,117],[204,127],[230,145],[255,140],[294,115],[340,101]],'#194f42','#397557',true,5)
 for(let a of [[171,147,51],[195,153,33],[321,152,57],[339,155,87],[300,151,32]])pine(...a,'#103e38','#1e6049')
 for(let i=0;i<100;i++){let x=Math.floor(155+rand()*185),y=rand()*20+125;if((x<195||x>282)&&rand()<.45)rect(x,y,2,2,rand()>.35?'#ffce73':'#f58143')}
 // Backpacker
 const pixels=['     rrrr   ','    orrrro  ','    rrrrrrr ','    ddssds  ','     dsss   ','   bbddrr   ','  bbbrroor  ','  blbrrroo  ','  blbrrrro d','  bbbrroossd','  blbrrrr  d','  bbbdddd  d','   ddd dd  d','   dd  dd  d','  dd   dd  d','  dd    dd d',' ddd    dddd'];
 const palette={r:'#d94c22',o:'#ff8d37',s:'#ffcb8f',d:'#153643',b:'#76472f',l:'#d08945'}
 pixels.forEach((row,y)=>[...row].forEach((c,x)=>{if(palette[c])rect(235+2*x,90+y*2,2,2,palette[c])}))
 for(const [x,y] of [[228,22],[235,18],[248,25]]){rect(x,y,2,1,'#315e54');rect(x+2,y+1,2,1,'#315e54');rect(x+4,y,2,1,'#315e54')}
 const fog=ctx.createLinearGradient(0,0,W,0);fog.addColorStop(0,'#dbf4df');fog.addColorStop(.30,'#dbf4df');fog.addColorStop(.42,'#dbf4dfe8');fog.addColorStop(.62,'#dbf4df00');rect(0,0,W,H,fog)
}
