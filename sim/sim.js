// The animated Jahan. One 3D character, seven activities, on a small turning planet.
// Shapes come from shape.json. Every movement below is written by hand as poses over time.
import * as T from './three.min.js';
const {PI,sin,cos,min,max,abs,floor}=Math,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion();
const here=new URL('.',import.meta.url),clamp=(x,a=0,b=1)=>min(b,max(a,x)),ease=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
const C={navy:'#1c3f7c',deep:'#14305f',ink:'#0c1c3a',white:'#f4f6fb',sky:'#a9c5ea',hot:'#ff6a3d',skin:'#e6b28d',hair:'#1a1411',sand:'#c9b18c',leather:'#4a2a1b'};
// Smooth path through timed keys. Each key is [time, number or list].
const key=(t,K)=>{let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;const a=K[max(0,i-1)],b=K[i],c=K[i+1],d=K[min(K.length-1,i+2)],h=c[0]-b[0],u=clamp((t-b[0])/h),
 f=(p,q,r,s)=>{const m0=i?(r-p)/(c[0]-a[0])*h:0,m1=i<K.length-2?(s-q)/(d[0]-b[0])*h:0,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*q+(u3-2*u2+u)*m0*.8+(3*u2-2*u3)*r+(u3-u2)*m1*.8};
 return Array.isArray(b[1])?b[1].map((_,j)=>f(a[1][j],b[1][j],c[1][j],d[1][j])):f(a[1],b[1],c[1],d[1])};
const cloth=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.82,metalness:0,...o});

const canvas=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
// The face is painted, then wrapped round the head. a is metres across from the nose, b is metres up from the chin.
const face=()=>canvas(2048,1450,(x,w,h)=>{const X=a=>(Math.atan(a/.122)/4+.5)*w,Y=b=>(.32-b)/.34*h,k=h/.34,line='#1b1411';x.fillStyle=C.skin;x.fillRect(0,0,w,h);
 const blob=(a,b,rx,ry,c,o)=>{x.save();x.translate(X(a),Y(b));x.scale(rx*k,ry*k);const g=x.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,c+o);g.addColorStop(1,c+'00');x.fillStyle=g;x.fillRect(-1,-1,2,2);x.restore()};
 for(const s of[-1,1]){blob(s*.054,.115,.032,.022,'#dd6f52','4a');blob(s*.034,.148,.030,.024,'#a5674a','55')}blob(0,.118,.018,.014,'#dd6f52','33');
 let r=7;const rnd=()=>(r=r*16807%2147483647)/2147483647;
 // beard shadow: a soft layer, then short hairs. d(a,b) says how thick it is.
 const d=(a,b)=>{const c=abs(a),top=.074+.052*ease(.030,.105,c),jaw=ease(top+.008,top-.014,b)*ease(-.012,.012,b),lip=ease(.009,.003,abs(b-(.1005-c*.16)))*ease(.040,.030,c),gap=ease(.030,.022,c)*ease(.052,.060,b)*ease(.098,.092,b);return min(1,max(jaw*(1-gap),lip*.62))*ease(.165,.125,c)};
 const S=4;for(let i=0;i<w;i+=S)for(let j=Y(.15);j<Y(-.012);j+=S){const a=Math.tan((i/w-.5)*4)*.122;if(abs(i/w-.5)>.33)continue;const q=d(a,.32-j/h*.34);if(q>.02){x.fillStyle=`rgba(74,54,46,${q*.13})`;x.fillRect(i,j,S,S)}}
 x.lineCap='round';x.lineWidth=1.7;for(let i=0;i<11000;i++){const u=(rnd()-.5)*1.3,a=Math.tan(u*2)*.122,b=-.01+rnd()*.15;if(rnd()>d(a,b))continue;x.strokeStyle=`rgba(30,21,18,${.08+rnd()*.17})`;const X0=(u/2+.5)*w,Y0=Y(b);x.beginPath();x.moveTo(X0,Y0);x.lineTo(X0+(rnd()-.5)*4+a*30,Y0+4+rnd()*4);x.stroke()}
 // smile: full lips, a row of upper teeth
 const W=.0405,cy=.0865,mouth=(up,lo)=>{x.beginPath();x.moveTo(X(-W),Y(cy));x.quadraticCurveTo(X(0),Y(cy-up),X(W),Y(cy));x.bezierCurveTo(X(W*.62),Y(cy-lo),X(-W*.62),Y(cy-lo),X(-W),Y(cy));x.closePath()};
 x.lineJoin='round';x.beginPath();x.moveTo(X(-W-.001),Y(cy+.0005));x.bezierCurveTo(X(-.020),Y(cy+.0015),X(-.010),Y(cy+.0035),X(0),Y(cy-.0005));x.bezierCurveTo(X(.010),Y(cy+.0035),X(.020),Y(cy+.0015),X(W+.001),Y(cy+.0005));x.bezierCurveTo(X(W*.66),Y(cy-.0385),X(-W*.66),Y(cy-.0385),X(-W-.001),Y(cy+.0005));x.fillStyle='#cf8071';x.fill();
 x.save();x.beginPath();x.rect(0,Y(cy-.021),w,h);x.clip();blob(0,cy-.0255,.020,.005,'#f0aa9b','aa');x.restore();
 mouth(.008,.0275);x.fillStyle='#4a1917';x.fill();x.save();mouth(.008,.0275);x.clip();x.fillStyle='#fffdf9';x.beginPath();x.moveTo(X(-W),Y(cy+.004));x.lineTo(X(W),Y(cy+.004));x.lineTo(X(W*.9),Y(cy-.006));x.quadraticCurveTo(X(0),Y(cy-.0305),X(-W*.9),Y(cy-.006));x.fill();
 x.strokeStyle='#c9bfb466';x.lineWidth=2.2;for(const a of[0,.0078,.0148,.0212,.0268])for(const s of a?[-1,1]:[1]){x.beginPath();x.moveTo(X(s*a),Y(cy));x.lineTo(X(s*a*.97),Y(cy-.030));x.stroke()}x.restore();
 x.strokeStyle='#b0705633';x.lineWidth=.0019*k;for(const s of[-1,1]){x.beginPath();x.moveTo(X(s*.0195),Y(.1135));x.quadraticCurveTo(X(s*.043),Y(.107),X(s*.0475),Y(.086));x.stroke()}
 // brows: thick, nearly straight, built from short hairs
 for(const s of[-1,1]){const top=a=>.1790+.0034*sin((a-.012)/.052*PI*.72)-.0085*ease(.048,.070,a),bot=a=>.1668+.0040*sin((a-.012)/.052*PI*.70)-.0005*ease(.05,.068,a);x.fillStyle=line+'d8';x.beginPath();for(let i=0;i<=20;i++){const a=.0110+i*.00295;x.lineTo(X(s*a),Y(top(a)-.0008))}for(let i=20;i>=0;i--){const a=.0110+i*.00295;x.lineTo(X(s*a),Y(min(bot(a),top(a)-.001)))}x.fill();
  x.strokeStyle=line;x.lineWidth=2.4;for(let i=0;i<420;i++){const a=.0100+rnd()*.060,b=mix(bot(a),top(a),rnd()),g=ease(.012,.045,a);x.beginPath();x.moveTo(X(s*a),Y(b));x.lineTo(X(s*(a+mix(.0008,.0050,g))),Y(b+mix(.0042,-.0006,g)));x.stroke()}}});
const iris=()=>canvas(256,256,(x)=>{x.fillStyle='#f6f3ee';x.fillRect(0,0,256,256);const c=(r,f)=>{x.fillStyle=f;x.beginPath();x.arc(128,128,r,0,7);x.fill()};c(62,'#1d1611');c(57,'#3d2f20');c(45,'#54412a');c(36,'#5c4224');x.strokeStyle='#2a1f1566';x.lineWidth=2;for(let i=0;i<44;i++){const a=i/44*PI*2;x.beginPath();x.moveTo(128+cos(a)*32,128+sin(a)*32);x.lineTo(128+cos(a)*60,128+sin(a)*60);x.stroke()}c(29,'#0b0908');x.fillStyle='#fff';x.beginPath();x.arc(148,106,12,0,7);x.fill();x.beginPath();x.arc(112,146,5,0,7);x.fill()});

export async function load(progress){
 const j=await (await fetch(new URL('jahan.json',here))).json(),res=await fetch(new URL('shape.json',here));if(!res.ok)throw Error('shape.json '+res.status);
 const last=j.parts.at(-1),size=(last.ix+last.i*2)*4/3,rd=res.body.getReader(),td=new TextDecoder,got=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;got.push(td.decode(value,{stream:true}));n+=value.length;progress&&progress(min(1,n/size))}
 const t=atob(JSON.parse(got.join(''))[0]),all=new Uint8Array(t.length);for(let i=0;i<t.length;i++)all[i]=t.charCodeAt(i);return{j,buf:all.buffer}}

export class Sim{
 constructor(cv,{j,buf},opt={}){this.cv=cv;this.opt=opt;
  const r=this.r=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'});r.toneMapping=T.NeutralToneMapping;r.toneMappingExposure=1.0;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
  const s=this.s=new T.Scene;this.cam=new T.PerspectiveCamera(26,1,.1,60);
  // light
  const es=new T.Scene,sky=new T.Mesh(new T.SphereGeometry(10,24,16),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){float h=p.y*.5+.5;vec3 c=mix(vec3(.05,.09,.2),vec3(.62,.72,.95),smoothstep(.25,.95,h));c+=vec3(2.6,2.4,2.2)*smoothstep(.86,.95,dot(p,normalize(vec3(-.6,.6,.7))));c+=vec3(.9,1.3,2.4)*smoothstep(.8,.95,dot(p,normalize(vec3(.9,.25,-.5))));gl_FragColor=vec4(c,1.);}'}));es.add(sky);
  const pm=new T.PMREMGenerator(r);s.environment=pm.fromScene(es,.03).texture;s.environmentIntensity=.62;
  const K=this.keyL=new T.DirectionalLight('#fff1e2',2.5);K.position.set(-2.4,4.2,3.6);K.castShadow=true;K.shadow.mapSize.set(1024,1024);Object.assign(K.shadow.camera,{left:-1.7,right:1.7,top:2.6,bottom:-1,near:1,far:10});K.shadow.radius=5;K.shadow.bias=-.0006;K.shadow.normalBias=.03;s.add(K,K.target);
  const rim=new T.DirectionalLight('#8fbaff',3.4);rim.position.set(3,2.6,-3.4);s.add(rim);const rim2=new T.DirectionalLight('#7ba6ff',1.7);rim2.position.set(-3.4,1.6,-2.6);s.add(rim2);
  this.rig(j,buf);this.world();this.props();this.now='';this.t=0;this.kit='';this.last=null;this.spin=0}
 geo(p,buf){const g=new T.BufferGeometry,n=p.v,a=new Uint16Array(buf,p.p,n*4),P=new Float32Array(n*3);for(let i=0;i<n;i++)for(let k=0;k<3;k++)P[i*3+k]=mix(p.lo[k],p.hi[k],a[i*4+k]/65535);
  g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.InterleavedBufferAttribute(new T.InterleavedBuffer(new Int8Array(buf,p.nn,n*4),4),3,0,true));g.setIndex(new T.BufferAttribute(new Uint16Array(buf,p.ix,p.i),1));
  if(p.c){const c=new Uint8Array(buf,p.c,n*4),f=new Float32Array(n*3);for(let i=0;i<n;i++)for(let k=0;k<3;k++)f[i*3+k]=(c[i*4+k]/255)**1.6;g.setAttribute('color',new T.BufferAttribute(f,3))}
  const si=p.si!==undefined?new Uint8Array(buf,p.si,n*4):new Uint8Array(n*4).fill(0).map((_,i)=>i%4?0:p.b||0),sw=p.sw!==undefined?new Uint8Array(buf,p.sw,n*4):new Uint8Array(n*4).map((_,i)=>i%4?0:255);
  g.setAttribute('skinIndex',new T.BufferAttribute(si,4));g.setAttribute('skinWeight',new T.BufferAttribute(sw,4,true));return g}
 rig(j,buf){const names=Object.keys(j.bones),par={spine:'hips',chest:'spine',neck:'chest',head:'neck',upL:'chest',upR:'chest',foL:'upL',foR:'upR',haL:'foL',haR:'foR',thL:'hips',thR:'hips',shL:'thL',shR:'thR',ftL:'shL',ftR:'shR'};
  const R=this.rest={},b=this.b={};names.forEach(n=>{R[n]=V(...j.bones[n]);b[n]=new T.Bone;b[n].name=n});this.names=names;const root=this.root=new T.Group;
  names.forEach(n=>{const p=par[n];b[n].position.copy(R[n]);if(p){b[n].position.sub(R[p]);b[p].add(b[n])}else root.add(b[n])});this.par=par;root.updateMatrixWorld(true);
  const sk=this.sk=new T.Skeleton(names.map(n=>b[n]));const G=this.G={};j.parts.forEach(p=>G[p.n]=this.geo(p,buf));
  const mats=this.mats={skin:new T.MeshPhysicalMaterial({color:C.skin,roughness:.56,sheen:.35,sheenRoughness:.5,sheenColor:'#ff8a5c'}),hair:new T.MeshStandardMaterial({color:C.hair,roughness:.62})};
  const M=this.M={},add=(n,m)=>{const o=new T.SkinnedMesh(G[n],m);o.bind(sk,new T.Matrix4);o.castShadow=o.receiveShadow=true;o.frustumCulled=false;root.add(o);return M[n]=o};
  // fine strands: shallow grooves that follow the way the hair falls, drawn in the shader
  mats.hair.onBeforeCompile=o=>{o.vertexShader='varying vec3 vH;\n'+o.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vH=(position-vec3('+R.head.toArray().map(v=>v.toFixed(4)).join(',')+'))/1.2-vec3(0.,.186,-.011);');
   o.fragmentShader=`varying vec3 vH;
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(fract(sin(i*127.1)*43758.5),fract(sin((i+1.)*127.1)*43758.5),f);}
float oct(float x,float k){return mix(n1(x*k),.5,smoothstep(.25,.7,fwidth(x)*k));}
float strand(vec3 p){vec3 q=p+.0035*vec3(sin(p.y*48.),sin(p.x*55.+p.z*20.),sin(p.x*50.+p.y*34.));float b=smoothstep(-.02,-.07,p.z),a=atan(q.z,q.y+.95*abs(q.x-.012)+.055)*30.,c=atan(q.x,-q.z)*26.;return mix(oct(a,1.)*.55+oct(a,2.3)*.45,oct(c+90.,1.)*.55+oct(c+90.,2.3)*.45,b);}
`+o.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {float h=strand(vH)*.0011;vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float D=dot(sx,r1);vec3 g=sign(D)*(dFdx(h)*r1+dFdy(h)*r2);normal=normalize(abs(D)*normal-g);}`).replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb*=.55+.9*strand(vH);')};
  add('neck',mats.skin);for(const n of['arms','legs','bare'])add(n,mats.skin);
  // head
  const hg=G.head,n=hg.attributes.position.count,uv=new Float32Array(n*2);for(let i=0;i<n;i++){const hx=hg.attributes.position.getX(i)/1.2,hy=(hg.attributes.position.getY(i)-R.head.y)/1.2,hz=(hg.attributes.position.getZ(i)-R.head.z)/1.2;uv[i*2]=clamp(Math.atan2(hx,hz+.03)/4+.5,.02,.98);uv[i*2+1]=(hy+.02)/.34}hg.setAttribute('uv',new T.BufferAttribute(uv,2));
  add('head',new T.MeshPhysicalMaterial({map:face(),roughness:.55,sheen:.12,sheenRoughness:.5,sheenColor:'#ff8a5c'}));this.hairG=new T.Group;b.head.add(this.hairG);this.hairG.position.set(0,.19,-.01);{const q=new T.Mesh(G.hair,mats.hair);q.position.copy(R.head).add(this.hairG.position).negate();q.castShadow=q.receiveShadow=true;this.hairG.add(q)}
  const hs=1.2,H=new T.Group;H.scale.setScalar(hs);b.head.add(H);this.eyes=[];
  const it=iris(),em=new T.MeshPhysicalMaterial({map:it,roughness:.12,clearcoat:1,clearcoatRoughness:.05}),lm=new T.MeshStandardMaterial({color:'#d39c77',roughness:.6}),dk=new T.MeshStandardMaterial({color:'#120d0b',roughness:.7});
  for(const s of[1,-1]){const e=new T.Group;e.position.set(s*.0360,.1495,.0760);const eg=new T.SphereGeometry(.0198,32,24);{const p=eg.attributes.position,u=eg.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getZ(i)>0?p.getX(i)/.041+.5:0,p.getZ(i)>0?p.getY(i)/.041+.5:0)}
   const ball=new T.Mesh(eg,em);const lid=new T.Group;lid.add(new T.Mesh(new T.SphereGeometry(.0218,32,16,0,PI*2,0,PI/2),lm));const lash=new T.Mesh(new T.TorusGeometry(.0218,.0013,8,40,PI),dk);lash.rotation.x=PI/2;lid.add(lash);lid.rotation.x=-.49;
   const low=new T.Mesh(new T.SphereGeometry(.0207,32,16,0,PI*2,0,PI/2),new T.MeshStandardMaterial({color:'#efbd98',roughness:.6}));low.rotation.x=PI+.22;e.add(ball,lid,low);H.add(e);this.eyes.push({ball,lid})}
  // glasses: a dark navy bar across the top, thin clear lenses below
  const gl=this.glasses=new T.Group,fm=new T.MeshPhysicalMaterial({color:'#0f1f3d',roughness:.28,clearcoat:.8}),wire=new T.MeshStandardMaterial({color:'#8b9bb8',metalness:.9,roughness:.25}),gz=a=>.1150-a*a*3.4;
  const tube=(pts,r,m)=>new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),40,r,10),m);
  const bar=(pts,rx,ry,m)=>{const o=tube(pts,1,m),p=o.geometry.attributes.position,n=o.geometry.attributes.normal;for(let i=0;i<p.count;i++){const X=n.getX(i),Y=n.getY(i),Z=n.getZ(i);p.setXYZ(i,p.getX(i)-X+X*rx,p.getY(i)-Y+Y*ry,p.getZ(i)-Z+Z*rx)}return o};
  for(const s of[1,-1]){const q=(a,y)=>V(s*a,y,gz(a)+(y-.15)*.10);gl.add(bar([q(.0095,.1625),q(.0125,.1655),q(.030,.1672),q(.050,.1670),q(.0660,.1650)],.0021,.0033,fm));gl.add(tube([q(.0660,.1650),q(.0668,.1585),q(.0665,.1520)],.0021,fm));gl.add(tube([q(.0112,.163),q(.0118,.156),q(.0132,.149)],.0020,fm));
   gl.add(tube([q(.0130,.150),q(.0175,.1365),q(.026,.1305),q(.044,.1290),q(.058,.1320),q(.0645,.1410),q(.0665,.1525)],.0006,wire));
   gl.add(tube([q(.0655,.1650),V(s*.083,.1655,.074),V(s*.0935,.164,.03),V(s*.0955,.160,-.010),V(s*.093,.145,-.030)],.0024,fm));
   const sh=new T.Shape;[[.0115,.164],[.030,.166],[.050,.166],[.0655,.164],[.0660,.152],[.0635,.140],[.057,.132],[.044,.1295],[.026,.131],[.018,.137],[.0132,.150]].forEach(([a,y],i)=>i?sh.lineTo(a,y):sh.moveTo(a,y));const g=new T.ShapeGeometry(sh),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i);p.setXYZ(i,s*a,p.getY(i),gz(a)+(p.getY(i)-.15)*.10)}g.computeVertexNormals();
   gl.add(new T.Mesh(g,new T.MeshPhysicalMaterial({color:'#e8f6ee',transparent:true,opacity:.09,roughness:.03,clearcoat:1,side:T.DoubleSide,depthWrite:false})))}
  gl.add(tube([V(.0095,.1625,gz(.0095)+.0015),V(0,.1650,.1175),V(-.0095,.1625,gz(.0095)+.0015)],.002,fm));gl.traverse(o=>o.castShadow=false);H.add(gl);
  // hands: the same shape on both sides, mirrored for the right
  this.hand={};for(const s of['L','R']){const hb=new T.Group,sg=s==='L'?1:-1,d=V(sg*.7071,-.7071,0),X=V(0,0,sg),Y=d.clone().negate(),Z=X.clone().cross(Y);if(sg<0){}hb.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,Z));b['ha'+s].add(hb);
   const mk=g=>{const o=new T.Mesh(G[g],mats.skin);if(sg<0)o.scale.x=-1;o.castShadow=o.receiveShadow=true;hb.add(o);return o};this.hand[s]={g:hb,open:mk('hopen'),fist:mk('hfist')}}
  // clothes
  const ts=canvas(256,256,(x)=>{x.fillStyle='#1d5fa8';x.fillRect(0,0,256,256);x.strokeStyle='#8fc1ee';x.lineWidth=5;for(let i=0;i<3;i++)for(let k=0;k<3;k++){x.beginPath();x.ellipse(43+i*85,43+k*85+(i%2)*30,14,24,.6,0,7);x.stroke()}});
  const tg=G.tie,tn=tg.attributes.position.count,tu=new Float32Array(tn*2);for(let i=0;i<tn;i++){tu[i*2]=tg.attributes.position.getX(i)*9;tu[i*2+1]=tg.attributes.position.getY(i)*9}ts.wrapS=ts.wrapT=T.RepeatWrapping;tg.setAttribute('uv',new T.BufferAttribute(tu,2));
  const suit=cloth('#1c3560',{roughness:.7});add('jacket',suit);add('lapel',cloth('#223f70',{roughness:.6}));add('shirt',cloth('#eef2f9'));add('tie',new T.MeshStandardMaterial({map:ts,roughness:.45}));add('slacks',suit);add('oxford',new T.MeshPhysicalMaterial({color:C.leather,roughness:.35,clearcoat:.4}));add('heel',cloth('#1b120e'));
  this.tee=cloth('#f3f6fc');add('tee',this.tee);this.trim=cloth(C.navy);add('trim',this.trim);add('shorts',cloth('#203f73'));add('shoe',cloth('#f2f4f8',{roughness:.6}));this.sole=cloth(C.hot,{roughness:.6});add('sole',this.sole);add('laces',cloth('#cfd9ea'));add('sock',cloth('#ffffff'));
  add('gi',cloth('#f5f6f8',{roughness:.95}));add('gilap',cloth('#ffffff',{roughness:.95}));add('belt',cloth('#14151a',{roughness:.6}));add('gipants',cloth('#eff1f5',{roughness:.95}));
  add('bomber',cloth('#33629f',{roughness:.62}));add('rib',cloth('#1b3560'));add('inner',cloth('#f4f6fb'));add('pack',cloth(C.hot,{roughness:.7}));add('straps',cloth('#c9431c'));add('chinos',cloth('#d3bd98'));
  this.kits={suit:['jacket','lapel','shirt','tie','slacks','oxford','heel'],sport:['arms','legs','tee','trim','shorts','shoe','sole','laces','sock'],gi:['arms','gi','gilap','belt','gipants','bare'],travel:['bomber','rib','inner','chinos','shoe','sole','laces','pack','straps'],casual:['bomber','rib','inner','chinos','shoe','sole','laces']};this.kits.run=this.kits.sport;
  this.s.add(root)}
 dress(k){if(k===this.kit)return;this.kit=k;const on=new Set([...this.kits[k],'neck','head']);for(const n in this.M)this.M[n].visible=on.has(n);
  this.tee.color.set(k==='run'?C.hot:'#f3f6fc');this.trim.color.set(k==='run'?'#ffffff':C.navy);this.sole.color.set(k==='travel'||k==='casual'?'#ffffff':C.hot);this.bib&&(this.bib.visible=k==='run')}
 // ---- the planet, its landmarks and the props
 mesh(g,m,p,r,to){const o=new T.Mesh(g,m);p&&o.position.set(...p);r&&o.rotation.set(...r);o.castShadow=o.receiveShadow=true;(to||this.s).add(o);return o}
 world(){const R=this.R=2.3,P=this.planet=new T.Group;P.position.y=-R;this.s.add(P);
  this.map=canvas(2048,1024,()=>{});this.ball=this.mesh(new T.SphereGeometry(R,96,64),new T.MeshStandardMaterial({map:this.map,roughness:.78}),0,0,P);this.ball.castShadow=false;this.paint();
  this.base=Q().setFromUnitVectors(V(cos(-79*PI/180)*cos(38*PI/180),sin(38*PI/180),-sin(-79*PI/180)*cos(38*PI/180)).normalize(),V(-.05,.93,.36).normalize());this.ball.quaternion.copy(this.base);
  this.floor=this.mesh(new T.PlaneGeometry(6,4),new T.ShadowMaterial({color:'#020817',opacity:.55}),0,[-PI/2,0,0]);this.floor.visible=false;
  // glow round the planet's edge
  const halo=new T.Mesh(new T.SphereGeometry(R*1.045,64,48),new T.ShaderMaterial({transparent:true,side:T.BackSide,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 n,v;void main(){float f=pow(clamp(-dot(n,v)*2.6,0.,1.),2.2);gl_FragColor=vec4(vec3(.35,.58,1.)*f,f*.55);}'}));P.add(halo)}
 async paint(){const c=this.map.image,x=c.getContext('2d'),w=2048,h=1024,g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1a3d78');g.addColorStop(.5,'#123064');g.addColorStop(1,'#0e2550');x.fillStyle=g;x.fillRect(0,0,w,h);
  x.strokeStyle='#7da6e026';x.lineWidth=1.5;for(let i=0;i<24;i++){x.beginPath();x.moveTo(i*w/24,0);x.lineTo(i*w/24,h);x.stroke()}for(let i=1;i<12;i++){x.beginPath();x.moveTo(0,i*h/12);x.lineTo(w,i*h/12);x.stroke()}this.map.needsUpdate=true;
  try{const W=await(await fetch(new URL('../globe/world.json',here))).json(),dr=(set,f,l)=>{x.beginPath();for(const rs of set)for(const r of rs){let a=0,b=0,o=0;for(let i=0;i<r.length;i+=2){a+=r[i];b+=r[i+1];const X=(a/20+180)/360*w,Y=(90-b/20)/180*h;i&&abs(X-o)<w/2?x.lineTo(X,Y):x.moveTo(X,Y);o=X}}x.fillStyle=f;x.fill();x.strokeStyle=l;x.lineWidth=2;x.stroke()};
   dr(W.other,'#3a66a8','#6d97d2');dr(W.visited,'#7fa9e0','#cfe0f8');dr(W.home,'#a9c8f0','#ffffff');x.fillStyle='#ff6a3d';x.strokeStyle='#fff';for(const[a,b]of PLACES){x.beginPath();x.arc((a+180)/360*w,(90-b)/180*h,5,0,7);x.fill();x.stroke()}this.map.needsUpdate=true;this.dirty=true}catch{}}
 props(){const S=this.set={},grp=n=>{const g=new T.Group;g.visible=false;this.s.add(g);return S[n]=g},m=cloth,me=(g,mat,p,r,to)=>this.mesh(g,mat,p,r,to),cyl=(a,b,h,n=20)=>new T.CylinderGeometry(a,b,h,n),box=(a,b,c)=>new T.BoxGeometry(a,b,c);
  const white=m('#eef3fb'),pale=m('#bcd0ee'),blue=m('#4a7cc0'),deep=m('#24457c'),hot=m(C.hot),dark=m('#101d38',{roughness:.5}),steel=new T.MeshStandardMaterial({color:'#aebdd6',metalness:.7,roughness:.35});
  // racket and shuttle
  {const g=this.racket=new T.Group,fr=new T.MeshPhysicalMaterial({color:C.hot,roughness:.3,clearcoat:1});me(cyl(.0135,.015,.17),dark,[0,.03,0],0,g);me(cyl(.0042,.0055,.24),steel,[0,.23,0],0,g);const o=me(new T.TorusGeometry(.108,.0058,10,48),fr,[0,.475,0],0,g);o.scale.y=1.24;
   const p=[];for(let i=-7;i<=7;i++){const a=i/7.6,b=Math.sqrt(1-a*a);p.push(a*.106,-b*.132,0,a*.106,b*.132,0,-b*.106,a*.132,0,b*.106,a*.132,0)}const lg=new T.BufferGeometry;lg.setAttribute('position',new T.BufferAttribute(new Float32Array(p),3));const ls=new T.LineSegments(lg,new T.LineBasicMaterial({color:'#ffffff',transparent:true,opacity:.75}));ls.position.y=.475;g.add(ls);g.visible=false;this.s.add(g)}
  {const g=this.shuttle=new T.Group;me(new T.SphereGeometry(.018,20,12,0,7,0,PI/2),white,0,[PI,0,0],g);me(cyl(.0182,.0182,.010),hot,[0,.005,0],0,g);me(new T.CylinderGeometry(.040,.017,.072,16,1,true),m('#ffffff',{side:T.DoubleSide,emissive:'#5f7fb5',emissiveIntensity:.35}),[0,.046,0],0,g);g.scale.setScalar(1.5);g.visible=false;this.s.add(g);
   const tg=new T.BufferGeometry;tg.setAttribute('position',new T.BufferAttribute(new Float32Array(60),3));this.trail=new T.Line(tg,new T.LineBasicMaterial({color:'#ffffff',transparent:true,opacity:.45}));this.trail.frustumCulled=false;this.trail.visible=false;this.s.add(this.trail)}
  {const g=grp('badminton'),n=new T.Group;g.add(n);n.position.set(-1.42,-.42,.62);n.rotation.set(0,.86,.0);for(const s of[-1,1])me(cyl(.017,.02,1.15),white,[s*1.05,.45,0],0,n);me(box(2.1,.045,.012),white,[0,1.0,0],0,n);const p=[];for(let i=0;i<=42;i++)p.push(-1.05+i*.05,.55,0,-1.05+i*.05,.98,0);for(let i=0;i<=9;i++)p.push(-1.05,.55+i*.048,0,1.05,.55+i*.048,0);const lg=new T.BufferGeometry;lg.setAttribute('position',new T.BufferAttribute(new Float32Array(p),3));n.add(new T.LineSegments(lg,new T.LineBasicMaterial({color:'#c9dcf8',transparent:true,opacity:.5})))}
  // bricks: each is two halves that split
  {const g=grp('karate');this.bricks=[];const bm=m('#c8573a',{roughness:.95}),b2=m('#b34a30',{roughness:.95});for(const s of[-1,1])me(box(.10,.16,.20),pale,[s*.17,.08,0],0,g);for(let i=0;i<4;i++)for(const s of[-1,1]){const o=me(box(.20,.045,.17),i%2?bm:b2,0,0,g);this.bricks.push({o,s,i})}
   this.bits=[];for(let i=0;i<26;i++){const o=me(box(.018,.014,.016),i%2?bm:b2,0,0,g);this.bits.push({o,a:i*2.4,r:.3+(i*37%10)/12,u:1.5+(i*53%10)/7})}}
  // suitcase
  {const g=grp('travel'),c=this.case=new T.Group;g.add(c);const sh=new T.Shape,w=.17,h=.25,r=.045;sh.moveTo(-w+r,-h);sh.lineTo(w-r,-h);sh.quadraticCurveTo(w,-h,w,-h+r);sh.lineTo(w,h-r);sh.quadraticCurveTo(w,h,w-r,h);sh.lineTo(-w+r,h);sh.quadraticCurveTo(-w,h,-w,h-r);sh.lineTo(-w,-h+r);sh.quadraticCurveTo(-w,-h,-w+r,-h);
   const cm=new T.MeshPhysicalMaterial({color:C.hot,roughness:.38,clearcoat:.5});me(new T.ExtrudeGeometry(sh,{depth:.17,bevelEnabled:true,bevelSize:.018,bevelThickness:.018,bevelSegments:4,curveSegments:10}),cm,[0,.33,-.085],0,c);for(let i=-2;i<=2;i++)me(box(.012,.40,.012),m('#e2542a'),[i*.055,.33,.105],0,c);
   for(const s of[-1,1]){me(cyl(.006,.006,.44),steel,[s*.075,.78,-.05],0,c);for(const z of[-.07,.07])me(cyl(.032,.032,.022),dark,[s*.13,.03,z],[0,0,PI/2],c)}me(cyl(.012,.012,.19),dark,[0,1.0,-.05],[0,0,PI/2],c);
   const st=(x,y,t,f,rot)=>{const t2=canvas(128,128,k=>{k.fillStyle=f;k.beginPath();k.arc(64,64,62,0,7);k.fill();k.fillStyle='#fff';k.font='800 44px "Hanken Grotesk",sans-serif';k.textAlign='center';k.textBaseline='middle';k.fillText(t,64,68)});me(new T.CircleGeometry(.047,32),new T.MeshStandardMaterial({map:t2,transparent:true,roughness:.6}),[x,y,.113],[0,0,rot],c)};st(-.082,.44,'GR','#1d5fa8',.3);st(.080,.33,'IN','#14305f',-.2);st(-.076,.20,'AU','#2a7a8c',-.25);
   const pl=this.plane=new T.Group;g.add(pl);const pw=m('#ffffff',{emissive:'#44618f',emissiveIntensity:.4});const f=me(new T.SphereGeometry(.05,20,14),pw,0,0,pl);f.scale.z=4;me(box(.62,.010,.10),pw,[0,0,.0],0,pl);me(box(.22,.008,.06),pw,[0,.01,-.17],0,pl);me(box(.010,.10,.07),hot,[0,.06,-.17],0,pl);
   const L=this.ring=new T.Group;g.add(L);L.position.y=-this.R;const marks=[];
   const A=()=>{const a=new T.Group;marks.push(a);return a};let a;
   a=A();me(new T.LatheGeometry([[.10,0],[.055,.12],[.032,.5],[.026,.86],[.085,.89],[.10,.93],[.085,.97],[.03,.99],[.022,1.12],[.036,1.14],[.012,1.18],[.004,1.5]].map(q=>new T.Vector2(...q)),28),white,0,0,a);me(cyl(.101,.101,.02,28),hot,[0,.93,0],0,a); // CN Tower
   a=A();{const im=m('#c79a6b');for(let k=0;k<4;k++){const cu=new T.CatmullRomCurve3([V(.27,0,.27),V(.15,.3,.15),V(.065,.66,.065),V(.018,1.12,.018)]);const o=me(new T.TubeGeometry(cu,20,.026,5),im,0,[0,k*PI/2,0],a)}for(const[y,s]of[[.30,.36],[.66,.18]])me(box(s,.04,s),im,[0,y,0],0,a);for(let k=0;k<4;k++)me(new T.TorusGeometry(.155,.014,6,20,PI),im,[k%2?(k-2)*.205:0,.10,k%2?0:(k-1)*.205],[0,k%2?PI/2:0,0],a);me(cyl(.004,.016,.2),im,[0,1.2,0],0,a)} // Eiffel Tower
   a=A();{const st=m('#efe3cd');me(box(1.0,.05,.60),st,[0,.025,0],0,a);me(box(.93,.05,.53),st,[0,.07,0],0,a);for(let i=0;i<7;i++)for(const z of[-.2,.2])me(cyl(.028,.034,.42,12),st,[-.39+i*.13,.30,z],0,a);for(const x of[-.39,.39])for(const z of[-.07,.07])me(cyl(.028,.034,.42,12),st,[x,.30,z],0,a);me(box(.93,.07,.53),st,[0,.545,0],0,a);const t=new T.Shape;t.moveTo(-.29,0);t.lineTo(.29,0);t.lineTo(0,.14);me(new T.ExtrudeGeometry(t,{depth:.95,bevelEnabled:false}),st,[-.475,.58,0],[0,PI/2,0],a)} // Parthenon
   a=A();me(box(1.05,.09,.5),m('#d9b79a'),[0,.045,0],0,a);[[-.34,.40,1],[-.10,.50,1],[.12,.38,1],[.36,.26,-1]].forEach(([x,r,d],i)=>{const o=me(new T.SphereGeometry(r,24,16,0,PI,0,PI/2),m('#f7f9fd',{side:T.DoubleSide}),[x,.09,0],[0,d>0?PI/2:-PI/2,0],a);o.scale.set(.42,1.05,.62)}); // Sydney Opera House
   a=A();{const st=m('#d8b98a');me(box(.2,.85,.2),st,[0,.425,0],0,a);me(box(.235,.22,.235),st,[0,.93,0],0,a);me(new T.ConeGeometry(.165,.34,4),deep,[0,1.21,0],[0,PI/4,0],a);for(let k=0;k<4;k++)me(new T.CircleGeometry(.082,28),white,[sin(k*PI/2)*.1185,.93,cos(k*PI/2)*.1185],[0,k*PI/2,0],a)} // Big Ben
   a=A();[[0,.95,.42],[-.38,.62,.34],[.36,.70,.36]].forEach(([x,h,r])=>{me(new T.ConeGeometry(r,h,7),blue,[x,h/2,0],[0,x*9,0],a);me(new T.ConeGeometry(r*.39,h*.39,7),white,[x,h*.81,0],[0,x*9,0],a)}); // northern mountains
   marks.forEach((q,i)=>{const h=new T.Group;h.rotation.x=i*PI*2/marks.length;q.position.y=this.R-.03;q.scale.setScalar(1.12);const o=new T.Group;o.rotation.z=.47;o.add(q);h.add(o);q.rotation.y=.9;L.add(h)});L.traverse(o=>o.castShadow=false)}
  // race bib
  {const t=canvas(256,192,k=>{k.fillStyle='#fff';k.fillRect(0,0,256,192);k.fillStyle='#1c3f7c';k.fillRect(0,0,256,40);k.fillStyle='#0c1c3a';k.font='800 96px Archivo,"Hanken Grotesk",sans-serif';k.textAlign='center';k.fillText('5301',128,148)});const g=new T.PlaneGeometry(.19,.14,8,1),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,-(p.getX(i)**2)*2.2);g.computeVertexNormals();this.bib=me(g,new T.MeshStandardMaterial({map:t,roughness:.8}),[0,-.035,.150],[-.03,0,0],this.b.chest);this.bib.visible=false}
  // the beagle
  {const g=grp('dogs'),d=this.dog=new T.Group;g.add(d);const dm=new T.MeshStandardMaterial({vertexColors:true,roughness:.8}),part=(n,at,to=d)=>{const o=new T.Group;o.position.set(...at);const q=new T.Mesh(this.G[n],dm);q.position.set(...at.map(v=>-v));q.castShadow=q.receiveShadow=true;o.add(q);to.add(o);return o};
   part('dbody',[0,0,0]);const h=this.dh=part('dhead',[0,.41,.20]);for(const n of['dear','dnose']){const q=new T.Mesh(this.G[n],n==='dnose'?m('#1a1413',{roughness:.3}):dm);q.position.set(0,-.41,-.20);q.castShadow=true;h.add(q)}
   for(const s of[-1,1]){const e=me(new T.SphereGeometry(.0105,16,12),new T.MeshPhysicalMaterial({color:'#1c0f08',roughness:.1,clearcoat:1}),[s*.031,.080,.098],0,h);const w=me(new T.SphereGeometry(.003,8,8),new T.MeshBasicMaterial({color:'#fff'}),[s*.031+.003,.085,.107],0,h)}
   const cl=me(new T.TorusGeometry(.066,.009,8,32),hot,[0,.405,.185],[1.05,0,0],d);this.dt=part('dtail',[0,.37,-.215]);const lg=(n,x,z)=>{const o=new T.Group;o.position.set(x,.27,z);const q=new T.Mesh(this.G[n],dm);q.position.y=-.27;q.castShadow=q.receiveShadow=true;o.add(q);d.add(o);return o};this.dl=[lg('dlegf',.052,.13),lg('dlegf',-.052,.13),lg('dlegb',.052,-.17),lg('dlegb',-.052,-.17)]}
  // the big screen
  {const g=grp('business'),f=new T.Group;g.add(f);f.position.set(.92,1.24,-.42);f.rotation.y=-.34;f.scale.setScalar(.92);const b=me(box(1.30,.76,.035),dark,0,0,f);this.screen=new T.MeshBasicMaterial({color:'#e9eff8'});const s=me(new T.PlaneGeometry(1.25,.703),this.screen,[0,0,.019],0,f);s.receiveShadow=false;me(cyl(.018,.018,1.0),steel,[0,-.85,-.02],0,f);
   new T.TextureLoader().load(new URL('../photos/card-relay.webp',here).href,t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;this.screen.map=t;this.screen.color.set('#fff');this.screen.needsUpdate=true;this.dirty=true})}
 }
 // ---- pose solver: hands and feet are placed, elbows and knees follow
 solve(p){const R=this.rest,o={hip:V(...p.hip).add(R.hips),q:{},w:{}},E=(a)=>Q().setFromEuler(new T.Euler(...a,'YXZ')),W=o.w,P={};
  W.hips=E(p.hr||[0,0,0]);const c=(p.ch||[0,0,0]).map(v=>v/2);W.spine=W.hips.clone().multiply(E(c));W.chest=W.spine.clone().multiply(E(c));W.head=E(p.hd||[0,0,0]);W.neck=W.chest.clone().slerp(W.head,.5);
  const off=(a,b,q)=>R[a].clone().sub(R[b]).applyQuaternion(q);P.spine=o.hip.clone().add(off('spine','hips',W.hips));P.chest=P.spine.clone().add(off('chest','spine',W.spine));
  const limb=(s,d,a,b,tgt,pole,w0)=>{const v=tgt.clone().sub(s);let L=v.length();const M=(a+b)*.998;if(L>M){v.multiplyScalar(M/L);L=M}const u=v.clone().normalize(),pp=pole.clone().addScaledVector(u,-pole.dot(u)).normalize(),x=(a*a-b*b+L*L)/(2*L),h=Math.sqrt(max(0,a*a-x*x)),e=s.clone().addScaledVector(u,x).addScaledVector(pp,h),end=s.clone().add(v);
   const H=u.clone().cross(pp.clone().negate()).normalize(),H0=d.clone().cross(w0).normalize(),bas=(d,h)=>new T.Matrix4().makeBasis(d,h,d.clone().cross(h)),q0=Q().setFromRotationMatrix(bas(d,H0)).invert(),f=(d)=>{const hh=H.clone().addScaledVector(d,-H.dot(d)).normalize();return Q().setFromRotationMatrix(bas(d,hh)).multiply(q0)};
   return{a:f(e.clone().sub(s).normalize()),b:f(end.clone().sub(e).normalize()),end,dir:end.clone().sub(e).normalize()}};
  o.hand={};for(const s of['L','R']){const g=s==='L'?1:-1,h=p[s],A=h.w?V(...h.p):V(...h.p).sub(R.chest).applyQuaternion(W.chest).add(P.chest),pole=V(...(h.e||[g*.6,-.5,-.7]));if(!h.w)pole.applyQuaternion(W.chest);
   const sh=P.chest.clone().add(off('up'+s,'chest',W.chest));const up=clamp((A.y-sh.y)/.4);sh.y+=up*.035;o['s'+s]=up*.035;const l=limb(sh,V(g*.7071,-.7071,0),.265,.25,A,pole,V(0,0,1));W['up'+s]=l.a;W['fo'+s]=l.b;let hq=l.b.clone();const hb=this.hand[s].g.quaternion;
   if(h.r){const r=V(...h.r).normalize();if(!h.w)r.applyQuaternion(W.chest);const X=r.clone().multiplyScalar(g),f=l.dir.clone().addScaledVector(r,-l.dir.dot(r));if(f.length()<.15)f.copy(V(0,0,1)).addScaledVector(r,-r.z);f.normalize();const Y=f.negate(),q=Q().setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,X.clone().cross(Y)));hq.slerp(q.multiply(hb.clone().invert()),h.k??.8);o.hand[s]={r}}
   else if(h.f){const f=V(...h.f).normalize(),n=V(...h.n);n.addScaledVector(f,-n.dot(f)).normalize();const Y=f.clone().negate(),q=Q().setFromRotationMatrix(new T.Matrix4().makeBasis(Y.clone().cross(n),Y,n));hq=q.multiply(hb.clone().invert())}
   W['ha'+s]=hq;
   const ft=p['f'+s],hj=o.hip.clone().add(off('th'+s,'hips',W.hips)),k=limb(hj,R['sh'+s].clone().sub(R['th'+s]).normalize(),.405,.405,V(...ft.p),V(...(ft.k||[g*.18,.1,1])),V(0,0,-1));W['th'+s]=k.a;W['sh'+s]=k.b;W['ft'+s]=E([ft.r?.[0]||0,ft.r?.[1]??g*.18,0])}
  for(const n of this.names)o.q[n]=this.par[n]?W[this.par[n]].clone().invert().multiply(W[n]):W[n].clone();return o}
 apply(o){const b=this.b;b.hips.position.copy(o.hip);for(const n of this.names)b[n].quaternion.copy(o.q[n]);for(const s of['L','R'])b['up'+s].position.copy(this.rest['up'+s]).sub(this.rest.chest).y+=o['s'+s]}
 blend(a,b,t){const o={hip:a.hip.clone().lerp(b.hip,t),q:{},sL:mix(a.sL,b.sL,t),sR:mix(a.sR,b.sR,t)};for(const n of this.names)o.q[n]=a.q[n].clone().slerp(b.q[n],t);return o}
 // ---- playing
 play(n,now){if(n===this.now)return;const A=ACTS[n],old=this.cur;this.now=n;this.act=A;const c=this.cur={n,A,t:A.start||0,S:{}};
  if(now||!old||this.still){this.turn=0;this.prev=null;this.dress(A.kit)}else{this.prev=old;this.turn=1;this.wait=true}}
 // Angles chase their target like a weight on a spring, so the body leads and the rest follows through.
 ease(c,name,v,dt,w=15,z=.62){const s=c.S[name]=c.S[name]||{x:[...v],v:v.map(()=>0)};if(this.still||dt<=0){s.x=[...v];s.v=v.map(()=>0);return s.x}const n=max(1,Math.ceil(dt/.008)),h=dt/n;for(let k=0;k<n;k++)for(let i=0;i<v.length;i++){s.v[i]+=(w*w*(v[i]-s.x[i])-2*z*w*s.v[i])*h;s.x[i]+=s.v[i]*h}return[...s.x]}
 pose(c,dt,k){const A=c.A;c.t+=dt;const t=c.t,u=A.loop?t%A.loop:t,p=A.pose.call(this,u,t,k),b=sin(t*1.9);
  p.hr=this.ease(c,'hr',p.hr||[0,0,0],dt,18,.7);p.ch=this.ease(c,'ch',(p.ch||[0,0,0]).map((v,i)=>v+(i?0:b*.010)),dt,15,.60);p.hd=this.ease(c,'hd',p.hd||[0,0,0],dt,11,.72);
  for(const s of['L','R'])if(p[s].f&&!p[s].w)p[s].f=this.ease(c,'f'+s,p[s].f,dt,16,.55);
  return{p,u,t}}
 hands(l,r){for(const[s,g]of[['L',l],['R',r]]){this.hand[s].open.visible=!g;this.hand[s].fist.visible=!!g}}
 frame(dt,at={}){const A=this.act;if(!A)return;const was=this.turn;let k=1;if(this.turn>0){this.turn=max(0,this.turn-dt/1.0);k=1-this.turn;if(k>.46&&this.wait){this.wait=false;this.dress(A.kit)}}
  const look=this.look=this.look||{x:0,y:0},near=min(1,1-Math.exp(-dt*5));look.x=mix(look.x,at.x||0,near);look.y=mix(look.y,at.y||0,near);
  for(const n in this.set){const on=n===this.now,g=this.set[n],s=clamp((g.userData.s||0)+(on?dt/.6:-dt/.3));g.userData.s=this.still?+on:s;g.visible=g.userData.s>0;const q=g.userData.s,e=on?1+2.2*(q-1)**3+1.2*(q-1)**2:ease(0,1,q);g.scale.setScalar(max(.001,q?e:0))}
  this.racket.visible=this.shuttle.visible=this.trail.visible=false;
  const c=this.cur,{p,u,t}=this.pose(c,dt,k);this.t=t;
  // changing activity: dip, jump, turn in the air, land softly. Both movements keep playing while they blend.
  const dip=k<1?-.085*sin(PI*ease(0,.24,k))*(k<.24)-.085*sin(PI*clamp((k-.76)/.24)):0,air=k<1?sin(PI*clamp((k-.16)/.64))**1.0:0;
  const live=A.look?1:.22;p.hd=[p.hd[0]+look.y*.28*live,p.hd[1]+look.x*.55*live,p.hd[2]-look.x*.05*live];p.hip[1]+=dip;
  let o=this.solve(p);this.hands(p.L.g,p.R.g);
  if(this.prev&&k<1){const q=this.pose(this.prev,dt,0).p;q.hip[1]+=dip;if(k<.46)this.hands(q.L.g,q.R.g);o=this.blend(this.solve(q),o,ease(.10,.82,k))}else this.prev=null;this.last=o;this.apply(o);
  const to=A.turns?(this.face||0):A.yaw;this.yaw??=to;this.yaw=this.still?to:mix(this.yaw,to,1-Math.exp(-dt*7));const e=clamp((k-.10)/.74),sp=k<1?(e*e*e*(e*(e*6-15)+10))*PI*2:0;this.root.rotation.y=this.yaw+sp;this.root.position.y=air*.20;
  this.root.updateMatrixWorld(true);A.after&&A.after.call(this,u,t,o,k,dt);
  // blinks at uneven times, small glances, and eyes that reach the pointer before the head does
  const bl=(t%5.3),sh=[.4,3.1,3.42].reduce((m,z)=>max(m,bl>z&&bl<z+.17?sin((bl-z)/.17*PI):0),0),gx=A.look?((at.x||0)-look.x*.45)*.42+.05*Math.sign(sin(t*.83))*(sin(t*.31)>.2):.06*sin(t*.7),gy=A.look?((at.y||0)-look.y*.5)*.25:0;this.gx=mix(this.gx||0,gx,this.still?1:1-Math.exp(-dt*22));this.gy=mix(this.gy||0,gy,this.still?1:1-Math.exp(-dt*22));
  for(const e of this.eyes){e.lid.rotation.x=-.49+sh*.91+this.gy*.4;e.ball.rotation.set(this.gy+(p.ey||0),this.gx+(p.ex||0),0)}
  // hair has a little weight of its own
  const hp=this.b.head.getWorldPosition(V()),hv=this.hp?hp.clone().sub(this.hp).divideScalar(max(dt,.004)):V();this.hp=hp;hv.applyQuaternion(this.root.quaternion.clone().invert());const hs=this.ease(c,'hair',[clamp(hv.y*.028,-.05,.05),clamp(hv.z*-.035-hv.y*.02,-.07,.07),clamp(hv.x*.035,-.06,.06)],dt,17,.38);
  if(this.still||hv.length()>12)this.hairG.rotation.set(0,0,0),this.hairG.scale.set(1,1,1);else{this.hairG.rotation.set(hs[1],0,hs[2]);this.hairG.scale.set(1+hs[0]*.3,1-hs[0]*.55,1+hs[0]*.3)}
  this.view(A,dt);this.r.render(this.s,this.cam)}
 size(w,h,dpr=1){this.w=w;this.h=h;this.r.setPixelRatio(dpr);this.r.setSize(w,h,false);this.cam.aspect=w/h}
 view(A,dt){const c=this.cam,f=this.fit||{x:0,y:0,z:1},v=A.cam,e=this.still||!this.cv0?1:1-Math.exp(-dt*3),g=this.cv0=this.cv0||[...v];for(let i=0;i<4;i++)g[i]=mix(g[i],v[i],e);
  const d=g[3]*f.z,a=g[0];c.position.set(sin(a)*d,g[1]+g[2]*d*.16,cos(a)*d);c.lookAt(0,g[1],0);c.setViewOffset(this.w,this.h,-f.x*this.w,-f.y*this.h,this.w,this.h);c.updateProjectionMatrix()}
 // turn a point beside the character into the world
 at(x,y,z){return V(x,y,z).applyMatrix4(this.root.matrixWorld)}
}
const stand={fL:{p:[.115,.085,.03]},fR:{p:[-.115,.085,-.02]}},hang=g=>({p:[g*.27,.90,.05],e:[g*.5,-.2,-.8]});
// One step: the foot rolls along the ground, then swings back through the air.
const herm=(a,b,ma,mb,u)=>{const v=u*u,w=v*u;return(2*w-3*v+1)*a+(w-2*v+u)*ma+(3*v-2*w)*b+(w-v)*mb};
const step=(u,len,lift,st=.6)=>{u=((u%1)+1)%1;const m=-2*len/st*(1-st);if(u<st){const v=u/st;return{z:mix(len,-len,v),y:.085+.055*ease(.62,1,v)**1.4,r:mix(-.30,0,ease(0,.22,v))+.62*ease(.55,1,v)}}const v=(u-st)/(1-st);return{z:herm(-len,len,m*.9,m*.9,v),y:.085+herm(.055,0,.12,-.02,v)+lift*sin(PI*v**.85)**1.5,r:herm(.62,-.30,1.1,.1,v)}};
const walk=(ph,o)=>{const a=step(ph,o.len,o.lift,o.st),b=step(ph+.5,o.len,o.lift,o.st),w=ph*PI*2,s=sin(w+.9),l=sin(w+.45);return{hip:[cos(w-.5)*.018*(o.sway??1),o.y+(.5-.5*cos(w*2-(o.run?2.3:.9)))*o.bob,0],hr:[o.lean*.4,-.13*o.tw*sin(w+1.2),cos(w-.3)*.045*(o.sway??1)],ch:[o.lean+.02*cos(w*2),s*.24*o.tw,-cos(w-.3)*.05*(o.sway??1)],hd:[.02-.015*cos(w*2-.6),-s*.05*o.tw,cos(w-.3)*.015],fL:{p:[.085,a.y,a.z],r:[a.r,.08]},fR:{p:[-.085,b.y,b.z],r:[b.r,-.08]},s,l,arm:sin(w+1.15),fore:sin(w+.65)}};
const PLACES=[[-81.2,43],[8.5,61],[-18.5,65],[15.3,49.8],[19.5,47.2],[77,23],[134,-25.5],[-1.5,52.6],[2.4,46.6],[8.2,46.8],[10.3,51],[23.7,38],[14.6,40.6],[14.1,47.6],[14.8,46.1],[-8.2,39.6],[-3.7,40.3],[-87.6,41.9],[-122.4,37.8],[-70.5,18.9]];
export const ACTS={
 hello:{kit:'suit',yaw:-.16,cam:[0,1.02,.35,5.4],look:true,pose(u,t){const b=sin(t*1.9)*.006,w=ease(.15,.85,t%7)*(1-ease(3.0,3.9,t%7)),f=ease(.4,1,t%7)*(1-ease(2.8,3.5,t%7)),x=sin(t*7.4),wv=x*.075*f,l=sin(t*7.4-.75)*f,g=sin(t*.55),o=sin(t*.55-.5);
  return{hip:[.022*g,-.016-.006*abs(g)+b,0],hr:[0,.05+.03*o,-.045*g],ch:[-.02,.07*w+.04*o,.06*g-.05*w],hd:[-.02,.05-.03*o,-.03*g-.06*w],...stand,L:{...hang(1),p:[.25+.008*o,.91+b,.07+.018*o]},R:{p:[mix(-.27,-.36+wv,w),mix(.90,1.60,w)+b+.012*abs(x)*f,mix(.05,.17,w)+.05*sin(PI*w)],e:[-.8,mix(-.2,-.8,w),mix(-.8,-.1,w)],f:[l*.38-.05*w,mix(-1,1,w),mix(.1,.07,w)+.5*sin(PI*w)],n:[mix(1,.15,w),0,mix(.02,1,w)]}}}},
 badminton:{kit:'sport',yaw:-.95,cam:[.06,1.27,.25,6.75],loop:2.3,pose(u){const T=[0,.5,.84,1.04,1.4,2.3],k=(v,lead=0)=>key((u+(this.still?0:lead))%2.3,v.map((x,i)=>[T[i],x])),lp=[k([[0,-.09,0],[-.03,-.07,-.07],[0,.075,.05],[.02,-.06,.12],[.01,-.10,.08],[0,-.09,0]])];
  return{hip:lp[0],hr:k([[.10,0,0],[0,-.45,0],[.02,.10,0],[.22,.30,0],[.16,.12,0],[.10,0,0]],.10),ch:k([[.16,-.08,0],[-.16,-.55,.05],[.05,.22,.02],[.38,.40,0],[.26,.18,0],[.16,-.08,0]],.075),hd:k([[-.10,0,0],[-.45,-.05,0],[-.42,0,0],[-.02,.05,0],[-.12,0,0],[-.10,0,0]]),
   R:{g:1,p:k([[-.27,1.13,.33],[-.36,1.55,-.02],[-.22,1.86,.16],[.02,1.12,.48],[.02,1.05,.38],[-.27,1.13,.33]]),e:[-1,-.35,-.25],r:k([[.15,.8,.55],[.25,.45,-.85],[.12,1,.22],[.35,-.45,.85],[.45,.1,.9],[.15,.8,.55]]),k:.55},
   L:{p:k([[.27,1.12,.33],[.20,1.78,.26],[.30,1.35,.30],[.34,1.02,.02],[.32,1.02,.16],[.27,1.12,.33]]),e:[.8,-.6,-.2]},
   fL:{p:k([[.19,.085,.12],[.17,.085,.20],[.18,.17,.10],[.18,.085,-.10],[.19,.085,-.02],[.19,.085,.12]]),r:[k([0,0,.5,.35,.05,0]),.25]},fR:{p:k([[-.19,.085,-.06],[-.20,.085,-.30],[-.17,.16,-.10],[-.16,.085,.34],[-.18,.085,.20],[-.19,.085,-.06]]),r:[k([.05,.1,.6,0,0,.05]),-.45]}}},
  after(u,t,o,k){const R=this.racket;if(k<.5)return;this.grip(R,o);R.visible=true;
   // the shuttle leaves on the hit, and the return arrives in time for the next one
   const h=.84,L=2.3,S=this.shuttle,H=this.still?V(-.10,2.36,.30):V(-.02,2.36,.58),f=v=>{v=((v-h)%L+L)%L;if(v<.95){const q=v/.95;return V(H.x-.2*q,H.y+1.0*q-1.9*q*q,H.z+5.2*q*(1-.25*q))}const q=(v-.95)/(L-.95),e=1-q;return V(H.x-.2*e,H.y+3.2*q*e-.9*e*e+.0,H.z+3.9*e)};
   S.visible=this.trail.visible=t>.5;const p=f(u),d=f(u+.02).sub(p);const w=this.at(p.x,p.y,p.z);S.position.copy(w);S.quaternion.setFromUnitVectors(V(0,-1,0),d.applyQuaternion(this.root.quaternion).normalize());const a=this.trail.geometry.attributes.position;for(let i=0;i<20;i++){let v=u-i*.014;const q=f(v),cut=((u-h)%L+L)%L<i*.014;const z=cut?w:this.at(q.x,q.y,q.z);a.setXYZ(i,z.x,z.y,z.z)}a.needsUpdate=true}},
 karate:{kit:'gi',yaw:-.72,cam:[.05,1.0,.28,5.8],loop:7.4,pose(u){const T=[0,.55,.75,1.15,1.35,1.9,2.15,2.55,2.8,3.3,4.0,4.45,4.62,5.5,6.5,7.4],k=(v,lead=0)=>key((u+(this.still?0:lead))%7.4,v.map((x,i)=>[T[i],x]));
   const g=[0,-.10,0],G=[.10,-.35,0],fg=[.11,.085,.24],bg=[-.15,.085,-.26];
   return{hip:k([g,g,[0,-.11,.06],g,[0,-.11,.07],[0,-.03,.06],[.03,.0,.02],[.03,.0,.02],[0,-.02,.05],g,[0,-.44,-.02],[0,-.43,-.04],[0,-.50,.08],[0,-.48,.03],g,g]),
    hr:k([[0,-.25,0],[0,-.3,0],[.03,.2,0],[0,-.2,0],[.03,-.35,0],[-.10,.15,0],[-.42,.45,-.05],[-.42,.45,-.05],[-.10,.2,0],[0,-.25,0],[.05,0,0],[-.05,-.10,0],[.40,.15,0],[.12,0,0],[0,-.25,0],[0,-.25,0]],.10),
    ch:k([[.06,-.15,0],[.02,-.35,0],[.08,.45,0],[.05,0,0],[.08,-.55,0],[.10,.1,0],[.18,.1,0],[.18,.1,0],[.1,0,0],[.06,-.15,0],[.12,0,0],[-.12,-.40,0],[.62,.35,0],[.1,0,0],[.06,-.15,0],[.06,-.15,0]],.075),
    hd:k([[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,.05,0],[-.05,.1,0],[-.05,.1,0],[0,.05,0],[0,0,0],[.35,0,0],[.40,0,0],[.55,0,0],[-.05,.35,0],[0,0,0],[0,0,0]]),
    L:{g:1,p:k([[.13,1.26,.40],[.14,1.24,.42],[.21,1.04,.05],[.21,1.06,.05],[.02,1.31,.55],[.14,1.26,.34],[.16,1.24,.30],[.16,1.24,.30],[.13,1.26,.36],[.13,1.26,.40],[.17,1.12,.38],[.15,1.15,.44],[.23,1.06,.06],[.24,1.0,.2],[.13,1.26,.40],[.13,1.26,.40]]),e:[.5,-.85,-.2]},
    R:{g:1,p:k([[-.11,1.18,.25],[-.21,1.04,.04],[-.02,1.31,.55],[-.10,1.2,.35],[-.21,1.04,.05],[-.12,1.24,.30],[-.24,1.0,.10],[-.24,1.0,.10],[-.12,1.2,.28],[-.11,1.18,.25],[-.16,1.2,.38],[-.27,1.68,.05],[-.04,1.02,.50],[-.23,1.0,.22],[-.11,1.18,.25],[-.11,1.18,.25]]),e:[-.6,-.75,-.2]},
    fL:{p:k([fg,fg,[.11,.085,.28],[.11,.085,.28],[.11,.085,.28],[.06,.085,.06],[.05,.085,.02],[.05,.085,.02],[.06,.085,.06],fg,[.16,.085,.26],[.16,.085,.26],[.16,.085,.26],[.16,.085,.26],fg,fg]),r:[0,k([.1,.1,.1,.1,.1,.5,.95,.95,.5,.1,.35,.35,.35,.35,.1,.1])]},
    fR:{p:k([bg,bg,bg,bg,bg,[-.10,.72,.26],[-.02,1.36,.66],[-.02,1.36,.66],[-.10,.75,.28],bg,[-.12,.10,-.44],[-.12,.10,-.44],[-.12,.10,-.44],[-.12,.10,-.44],bg,bg]),r:[k([.0,.1,.35,.2,.1,.5,-.75,-.75,.5,0,1.15,1.15,1.15,1.15,0,0]),k([-.6,-.6,-.3,-.5,-.6,-.2,0,0,-.2,-.6,-.1,-.1,-.1,-.1,-.6,-.6])],k:[-.18,.15,1]}}},
  after(u,t){const g=this.set.karate,h=4.6,e=u-h,s=ease(3.3,3.8,u)*(1-ease(6.0,6.5,u));const p=this.at(0,0,.60);g.position.set(p.x,-.07,p.z);g.rotation.y=this.yaw;g.scale.setScalar(max(.001,s*(this.set.karate.userData.s||0)));
   for(const{o,s:d,i}of this.bricks){const y=.185+i*.049;if(e<0){o.position.set(d*.101,y,0);o.rotation.set(0,0,0)}else{const f=min(1,e/.22),q=f*f;o.position.set(d*(.101-.035*q+.012*i*q),mix(y,.075+i*.043,q),i%2*.012*q);o.rotation.set(0,d*.05*q*i,-d*(.62-.05*i)*q)}}
   for(const{o,a,r,u:v}of this.bits){const q=max(0,e);o.visible=e>0&&e<1.0;o.position.set(cos(a)*r*q*1.5,max(.01,.30+v*q*1.2-4.9*q*q),sin(a)*r*q*1.5);o.rotation.set(a+q*9,q*7,0);o.scale.setScalar(max(.001,1-q))}}},
 travel:{kit:'travel',yaw:-.98,cam:[.10,1.02,.40,6.3],pose(u,t){const p=walk(t/1.15,{len:.25,lift:.08,y:-.03,bob:.022,lean:.05,tw:1});return{...p,ch:[p.ch[0],p.s*.12,p.ch[2]],hd:[-.03,.35+sin(t*.5)*.25,0],R:{g:1,p:[-.29,.93+p.fore*.008,-.13+p.arm*.018],e:[-.7,-.1,-.8]},L:{g:1,p:[.115,1.20,.165],e:[.9,-.6,-.1]}}},
  after(u,t,o,k,dt){const c=this.case;const h=this.at(-.29,0,-.13),b=this.at(-.33,0,-.55);const hy=this.b.haR.getWorldPosition(V()).y;c.position.set(b.x,.03,b.z);c.rotation.set(0,this.yaw,0);c.rotateX(.42);c.scale.setScalar(.90);this.roll(dt,.95);
   this.ring.rotation.set(0,0,0);this.ring.quaternion.copy(Q().setFromAxisAngle(V(0,1,0),this.yaw)).multiply(Q().setFromAxisAngle(V(1,0,0),-(this.rolled||0)-.25));
   const a=t*.42+2.2;this.plane.position.set(cos(a)*1.65,1.95+sin(t*.8)*.08,sin(a)*1.35-.3);this.plane.rotation.set(0,-a,.28)}},
 run:{kit:'run',yaw:-1.02,cam:[.04,.98,.25,5.7],pose(u,t){const ph=t/.70,p=walk(ph,{len:.33,lift:.30,st:.40,y:-.06,bob:.095,lean:.13,tw:1.3,run:1,sway:.7}),a=p.arm,q=p.fore;
   return{...p,hd:[.0,.10,0],L:{g:1,p:[.215+.03*a,1.10-.055*q+.035*a*a,.11-a*.25],e:[.55,-.3,-1]},R:{g:1,p:[-.215+.03*a,1.10+.055*q+.035*a*a,.11+a*.25],e:[-.55,-.3,-1]}}},after(u,t,o,k,dt){this.roll(dt,2.3)}},
 dogs:{kit:'casual',yaw:-.30,cam:[0,.72,.42,4.9],pose(u,t){const s=sin(t*3.2),b=sin(t*1.6)*.006;return{hip:[.03,-.47+b,-.04],hr:[.12,-.28,0],ch:[.30,-.22,-.03],hd:[.24,-.52,-.06+sin(t*.8)*.03],
   fL:{p:[.17,.085,.24],r:[0,.25],k:[.45,.2,1]},fR:{p:[-.10,.10,-.42],r:[1.15,-.1]},R:{w:1,p:[-.37,.655+s*.012,.30+s*.045],e:[-.7,.1,-.6],f:[-.45,-.25,.75],n:[0,-1,-.2]},L:{w:1,p:[.17,.60+b,.33],e:[.9,.1,-.4],f:[-.2,-.75,.6],n:[-.3,-.6,-.7]}}},
  after(u,t){const p=this.at(-.50,0,.30);this.dog.position.set(p.x,-.03,p.z);this.dog.rotation.y=.62;this.dog.scale.setScalar(1.12);this.dt.rotation.set(-.1,0,sin(t*13)*.5);this.dh.rotation.set(-.32+sin(t*3.2)*.03,.20+sin(t*.9)*.12,sin(t*.7)*.12);this.dl.forEach((l,i)=>l.rotation.x=i<2?.0:.0)}},
 business:{kit:'suit',yaw:.12,cam:[.08,1.08,.30,5.7],look:true,pose(u,t){const c=t%8,w=ease(.3,1.3,c)*(1-ease(4.6,5.6,c)),b=sin(t*1.9)*.006,g=sin(t*2.3)*.034+sin(t*3.7)*.012,q=sin(t*2.3-.6)*.12,o=sin(t*.6);
   return{hip:[-.03+.02*o,-.016+b,0],hr:[0,.08*w,-.035*o],ch:[.02*w,.28*w-.06*(1-w)*sin(t*1.15),.045*o],hd:[-.02+.03*(1-w)*sin(t*2.3-.3),.32*w-.05,-.03*o],...stand,L:{p:[mix(.17,.50,w),mix(1.10,1.37,w)+b+g*mix(.9,.6,w),mix(.30,.20,w)+.06*sin(PI*w)],e:[.55,-.9,-.3],f:[mix(-.4,1,w),mix(.1,.15,w)+q,mix(1,.2,w)],n:[mix(-.6,-.1,w),mix(-.1,.55,w),mix(-.3,1,w)]},R:{p:[-.21+.04*(1-w)-g*.4,1.08+g*(1-w*.6),.27+g*.3],e:[-.6,-.8,-.4],f:[.45,.12-q*(1-w*.5),1],n:[.7,.55,.2]}}}},
 stroll:{kit:'casual',turns:true,yaw:0,cam:[0,.95,.12,5.5],pose(u,t){const m=this.move||0,p=walk(this.phase||0,{len:.25*m,lift:.08*m,y:-.03*m,bob:.022*m,lean:.05*m,tw:m}),a=p.arm*m,q=p.fore*m;if(m<.03){p.fL={p:[.10,.085,.02]};p.fR={p:[-.10,.085,-.02]}}return{...p,hd:[0,-.45*(1-m),0],L:{p:[.26,.93+.02*abs(a)-q*.02,.06-a*.19],e:[.4,-.2,-1]},R:{p:[-.26,.93+.02*abs(a)+q*.02,.06+a*.19],e:[-.4,-.2,-1]}}}}
};
Sim.prototype.grip=function(g,o){const h=this.b.haR,p=h.localToWorld(V(-.053,-.053,0).add(V(.018,-.018,0)));g.position.copy(p);const r=o.hand?.R?.r?.clone().applyQuaternion(this.root.quaternion);if(!r)return;const f=V(0,0,1).applyQuaternion(this.root.quaternion),z=f.addScaledVector(r,-f.dot(r)).normalize();g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(r.clone().cross(z),r,z))};
Sim.prototype.roll=function(dt,v){const d=dt*v/this.R;this.rolled=(this.rolled||0)-d;const ax=V(1,0,0).applyQuaternion(Q().setFromAxisAngle(V(0,1,0),this.yaw));this.ball.quaternion.premultiply(Q().setFromAxisAngle(ax,-d))};
