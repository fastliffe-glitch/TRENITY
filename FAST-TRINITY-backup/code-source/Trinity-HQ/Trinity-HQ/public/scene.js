function renderHQ(g,bg,t,cam,selected,activities,voice){
 const {sin,cos,PI}=Math,T=2*PI,cyan='#56f6ff',ink='#030912',silver='#a2bac9'
 const stroke=(color,w=1)=>{g.strokeStyle=color;g.lineWidth=w;g.stroke()}
 const fill=color=>{g.fillStyle=color;g.fill()}
 function line(color,w,...p){g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);stroke(color,w)}
 function oval(x,y,r,h,color,edge,w=1,a=0){g.beginPath();g.ellipse(x,y,r,h,a,0,T);if(color)fill(color);if(edge)stroke(edge,w)}
 function box(x,y,w,h,r,color,edge){g.beginPath();g.roundRect(x,y,w,h,r);fill(color);if(edge)stroke(edge)}
 function grad(y,h,...colors){let l=g.createLinearGradient(0,y,0,y+h);colors.forEach((v,i)=>l.addColorStop(i/(colors.length-1),v));return l}
 const alloy=(y,h)=>grad(y,h,'#f4fcff','#91b3c9','#364658','#121e2b','#73a3ba')
 function glow(x,y,r,color){let l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,color);l.addColorStop(1,'#00cbff00');oval(x,y,r,r,l)}
 g.save();g.translate(225,450);g.scale(cam.z,cam.z);g.translate(cam.x-225,cam.y-450)
 g.drawImage(bg,0,0,450,900)
 for(let i=0;i<120;i++){
 let x=i*137%451,y=60+(i*83+t*(80+i%9*13))%225
 if(x<146||x>306)line('#a4eaff54',.55,x,y,x-1,y+4+i%8)
 }
 for(let i=0;i<3;i++){let x=(i*163+t*(12+i*4))%550-50,y=172+24*i;line('#60eaff88',1,x-16,y,x,y);oval(x,y,4,1.3,ink,cyan,.6)}
 function globe(x,y,R){
 g.save();g.translate(x,y);g.scale(R/58,R/58)
 glow(0,0,95,'#00cbff77');oval(0,0,58,58,'#0074a435',cyan,1.3)
 for(let j=0;j<20;j++){let v=j*PI/10+t*.46
 if(cos(v)>0)oval(0,0,Math.abs(58*sin(v)),58,null,'#65eaff70',.65)}
 for(let i=-5;i<=5;i++){let w=Math.sqrt(58**2-(i*10)**2);line('#95ebff88',.55,-w,i*10,w,i*10)}
 for(let k=0;k<5;k++){let a=k*.67+t*.14,b=t*(1+k*.13)+k
 oval(0,0,69,21,null,'#63e5ff99',.7,a)
 let X=69*cos(b)*cos(a)-21*sin(b)*sin(a),Y=69*cos(b)*sin(a)+21*sin(b)*cos(a)
 glow(X,Y,9,cyan);oval(X,Y,1.9,1.9,'white')}
 for(let j=-15;j<=15;j++)for(let i=0;i<80;i++){
 let u=j*.091,v=i*T/80,l=v+t*.46
 if(cos(l)<0||sin(v*4+u*2)+cos(u*7-v*2)+.55*sin(v*9+u*13)<.55)continue
 oval(57*cos(u)*sin(l),57*sin(u),1.2,1.2,'#acffffce')}
 g.restore()}
 glow(244,138,20+6*sin(3*t),voice?'white':'#00edffad')
 if(voice)for(let i=-16;i<=16;i++){let b=2+7*(1+sin(19*t+i))*cos(i*.094);line(cyan,1.8,225+i*3,209-b/2,225+i*3,209+b/2)}
 globe(225,261+4*sin(2*t),49)
 const names=['CODE','DATA','RECHERCHE','TESTS','SÉCURITÉ','MÉMOIRE']
 for(let i=0;i<6;i++){
 const row=i>>1,scale=[.72,.92,1.14][row],Y=[347,475,631][row],X=[128,133,139][row],dir=i%2?-1:1,active=activities[i],focus=selected===i
 const q=t*(1+i*.047)+i*4.5,lean=3*sin(q*2.7),look=focus?1:Math.pow((1+sin(q*1.45))/2,4)
 g.save();g.translate(dir===1?X:450-X,Y);g.scale(dir*scale,scale)
 oval(-39,120,105,19,'#000b');glow(-65,76,108,active?'#00ff9990':'#0684bd69')
 // swivel chair and base
 line(ink,12,16,73,16,113);line('#668796',3,13,73,13,113)
 for(let j=-1;j<2;j++){line(ink,8,16,107,16+36*j,121-6*Math.abs(j));oval(16+36*j,122-6*Math.abs(j),6,4,ink,'#465766')}
 box(-23,78,70,17,8,alloy(78,17));box(15,19,33,68,12,alloy(19,68),ink);box(20,23,25,60,8,ink);line(cyan,2,41,38,41,64)
 // console
 box(-158,47,105,65,6,grad(47,65,'#143044',ink,'#071323'),ink)
 box(-167,45,119,20,6,alloy(45,20));box(-165,43,117,15,4,ink,'#84b0cc')
 line(cyan,1.6,-155,58,-62,58)
 for(let j=0;j<12;j++)for(let k=0;k<3;k++)line('#56ccf9',1,-145+j*7+k,46+k*3,-141+j*7+k,46+k*3)
 g.save();g.transform(1,.13,-.09,1,-101,5)
 box(-56,-39,112,74,7,alloy(-39,74),ink);box(-53,-36,106,68,6,ink)
 box(-50,-33,100,60,4,grad(-33,60,'#17506e','#021c35','#05283b'),cyan)
 for(let j=-4;j<=4;j++)line('#356482',.45,j*10,-31,j*10,26)
 for(let j=-2;j<=2;j++)line('#356482',.45,-48,j*10,48,j*10)
 for(let j=0;j<6;j++)line('#8cd8ff',1,-45,-24+4*j,-41+12*(1+sin(j*3+q)),-24+4*j)
 if(i%3===0){for(let j=0;j<5;j++)oval(12,-5,19,3+j*3,null,cyan,.9,q+j*.2)}
 else if(i%3===1){for(let j=0;j<16;j++)line(cyan,2,-14+j*3.6,15,-14+j*3.6,-4-13*sin(q*2+j*.8))}
 else for(let j=0;j<3;j++){g.save();g.translate(10,j*9-14);g.rotate(.15*sin(q));line(cyan,1,-21,0,0,-8,21,0,0,8,-21,0);g.restore()}
 line('#a2ffff',1,-48,20,44,20);line('#70d9ff99',1,-46,24-(t*18)%53,46,24-(t*18)%53)
 g.restore()
 function joint(x,y,r){oval(x,y,r,r,alloy(y-r,r*2),ink,2);oval(x,y,r*.67,r*.67,ink,'#759da4');oval(x,y,r*.34,r*.34,'#1c344b',cyan,.9)}
 function bone(x,y,X,Y,w){g.save();g.translate(x,y);g.rotate(Math.atan2(Y-y,X-x));let len=Math.hypot(X-x,Y-y);box(0,-w/2,len,w,w*.3,ink);box(5,-w*.52,len-10,w,w*.27,alloy(-w*.5,w),ink);line('#9bdaff',.8,9,-w*.27,len-10,-w*.27);g.restore()}
 function arm(side){
 let phase=q*5+side*2,reach=side===1?Math.max(0,sin(q*1.7))**5:0
 let x=side*14+lean,y=34+lean*.4,hx=-67+side*7+6*sin(phase*.6)-7*reach,hy=45+3*side-7*Math.abs(sin(phase*(active?2:1)))-43*reach
 let dx=hx-x,dy=hy-y,L=Math.hypot(dx,dy),bend=Math.sqrt(Math.max(0,46**2-L*L/4))
 let ex=x+dx/2+dy/L*bend,ey=y+dy/2-dx/L*bend
 bone(x,y,ex,ey,17);bone(ex,ey,hx,hy,14);joint(ex,ey,8);joint(x,y,11);joint(hx,hy,5)
 for(let j=0;j<3;j++){let a=hy+3*j-4;line(ink,3,hx,a,hx-9,a-2,hx-14,a+1);line(silver,1.2,hx,a,hx-9,a-2,hx-14,a+1)}
 }
 arm(-1)
 g.save();g.translate(lean,lean*.4)
 bone(-1,63,-29,78,21);bone(-29,78,-35,115,17);joint(-29,78,9);box(-56,108,30,12,5,alloy(108,12),ink)
 box(-17,21,38,55,14,alloy(21,55),ink);box(-24,23,36,37,11,alloy(23,37),ink);line(ink,7,-4,10,-4,26)
 // helmet with moving visor and optical shutters
 g.translate(-7,1+2*sin(q*2));g.rotate(-.16+.2*look+.12*sin(q*2.2))
 box(-34,-29,68,55,21,alloy(-29,55),ink)
 box(-31,-28,59,48,17,grad(-28,48,'#ecffff','#b0c6d6','#64778d','#233548'),ink)
 line('#d8ffff',1,-16,-25,9,-25,21,-19)
 let width=44+14*look,front=-36+6*look,ear=18+12*look
 box(front,-19,width,39,13,grad(-19,39,'#26465a','#020810','#05121c'),ink)
 box(front+2,-17,width-4,33,11,grad(-17,33,'#0e2939','#010810','#020718'),'#305466')
 for(let j=0;j<2;j++){let x=front+8+j*(width-19),h=sin(q*4)>.985?1:5
 glow(x,0,12,active?'#31ffae':'#15eaffbb');box(x-4,-h/2,9,h,1,active?'#59ffb8':'#a0ffff')}
 joint(ear,2,12-4*look);line(ink,2,ear-4,15,ear-9,21)
 g.restore();arm(1)
 g.restore()
 g.save();g.translate(i%2?370:80,Y-51*scale)
 let w=names[i].length*8+32
 box(-w/2,-12,w,23,8,'#020a13eb',focus?cyan:'#3f657a')
 oval(-w/2+12,0,3.3,3.3,active?'#45ff99':focus?cyan:'#90acbc')
 g.fillStyle='white';g.font='bold 12px sans-serif';g.textAlign='left';g.fillText(names[i],-w/2+21,4)
 g.restore()
 }
 g.restore()
}
