// Raw WebGL black hole: light rays are bent step by step, so the disc wraps over and under the shadow. No libraries.
const FS = `precision highp float;
uniform vec2 res; uniform float time, dist, tilt, alphaSky;
float hash(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.55);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(vec3(i,0)),hash(vec3(i+vec2(1,0),0)),f.x),mix(hash(vec3(i+vec2(0,1),0)),hash(vec3(i+1.,0)),f.x),f.y);}
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*res)/min(res.x,res.y);
 vec3 ro=vec3(0.,sin(tilt),cos(tilt))*dist, fw=-normalize(ro), rt=normalize(cross(fw,vec3(0,1,0))), up=cross(rt,fw);
 vec3 p=ro, v=normalize(fw*1.1+uv.x*rt+uv.y*up);
 vec3 h=cross(p,v); float h2=dot(h,h), a=0.; vec3 col=vec3(0.); bool fell=false;
 for(int i=0;i<220;i++){
  float r=length(p); if(r<1.){fell=true;break;} if(r>max(30.,dist+2.))break;
  float dt=clamp((r-.9)*.12,.02,1.2);
  v+=-1.5*h2*p/pow(r,5.)*dt; vec3 q=p+v*dt;
  if(p.y*q.y<0.){ vec3 x=mix(p,q,p.y/(p.y-q.y)); float d=length(x.xz);
   if(d>2.2&&d<9.){ float ang=atan(x.z,x.x)+time*9./pow(d,1.5);
    float n=noise(vec2(d*4.+cos(ang)*2.,sin(ang)*4.))*.6+noise(vec2(d*11.+sin(ang),cos(ang)*6.))*.4;
    float e=smoothstep(2.2,2.8,d)*smoothstep(9.,4.,d)*(.35+n);
    float dop=pow(1.+.45*dot(normalize(vec3(-x.z,0.,x.x)),normalize(v)),3.);
    vec3 c=mix(vec3(.55,.16,.05),vec3(1.,.55,.25),smoothstep(7.,3.5,d)); c=mix(c,vec3(1.,.93,.82),smoothstep(3.6,2.4,d));
    float k=clamp(e,0.,1.)*(1.-a); col+=c*e*dop*(1.-a); a+=k; }}
  p=q; }
 if(!fell){ vec3 g=floor(normalize(v)*260.); float s=step(.9975,hash(g))*hash(g+1.); col+=vec3(s)*(1.-a)*alphaSky; a=max(a,s*alphaSky); }
 else a=1.;
 col=1.-exp(-col*1.5);
 gl_FragColor=vec4(col,max(a,alphaSky));
}`;
export function createBlackHole(canvas: HTMLCanvasElement, lite = false) {
  const src = lite ? FS.replace('i<220', 'i<110').replace('(r-.9)*.12', '(r-.9)*.2') : FS;
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, src)); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  const res = u('res'), time = u('time'), dist = u('dist'), tilt = u('tilt'), sky = u('alphaSky');
  return (t: number, d: number, tl: number, alphaSky: number) => {
    gl.viewport(0, 0, canvas.width, canvas.height); gl.uniform2f(res, canvas.width, canvas.height);
    gl.uniform1f(time, t); gl.uniform1f(dist, d); gl.uniform1f(tilt, tl); gl.uniform1f(sky, alphaSky); gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
