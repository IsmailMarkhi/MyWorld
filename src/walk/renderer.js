import { makeAtlas } from "./materials";
import { buildRiad } from "./world";
import { height, rise, clamp } from "./layout";

const vertex = `#version 300 es
layout(location=0) in vec3 pos;
layout(location=1) in vec2 tex;
layout(location=2) in vec3 tint;
layout(location=3) in vec2 material;
uniform vec3 eye;
uniform vec4 angle;
uniform vec2 scale;
out vec2 uv;
out vec4 shade;
out vec3 point;
flat out float tile;
void main(){
 vec3 p=pos-eye;
 float f=dot(p.xz,vec2(angle.x,-angle.y));
 float z=angle.w*f+angle.z*p.y;
 vec2 xy=vec2(dot(p.xz,angle.yx),angle.w*p.y-angle.z*f);
 gl_Position=vec4(xy*scale,z*1.0008-.07,z);
 uv=tex; tile=material.x; point=pos;
 shade=vec4(tint,material.y);
}`;
const fragment = `#version 300 es
precision highp float;
in vec2 uv;
in vec4 shade;
in vec3 point;
flat in float tile;
uniform sampler2D atlas;
uniform vec3 eye;
out vec4 pixel;
float falloff(vec3 d){return 1./(1.+dot(d,d));}
void main(){
 vec2 origin=vec2(mod(tile,4.),floor(tile/4.));
 vec2 st=(origin+clamp(fract(uv),0.003,0.997))*.25;
 vec4 t=textureGrad(atlas,st,dFdx(uv)*.25,dFdy(uv)*.25);

 vec3 albedo=t.rgb*shade.rgb;
 float power=shade.a;
 vec3 p=point;
 vec3 col=albedo*power;
 if(power<1.55 && tile!=8.){
   float h=p.y<4.13?p.y:p.y<8.32?p.y-4.2:p.y-8.4;
   vec3 local=vec3(abs(p.x),h,p.z);
   vec3 light=vec3(.52,.45,.44);
   float hall=falloff((local-vec3(0.,2.8,1.4))*.47);
   float nearWall=falloff((local-vec3(3.15,2.25,2.9))*.79)+falloff((local-vec3(3.15,2.25,-1.44))*.79);
   float lamp=falloff((local-vec3(7.4,2.6,.8))*.53);
   float rear=falloff((local-vec3(1.9,2.65,-5.6))*.55);
   float edge=smoothstep(0.,.2,min(abs(h),abs(4.-h)));
   light+=vec3(1.,.65,.32)*(hall*.87+nearWall*.94+rear*.77);
   light+=(p.x>4.&&p.y>4.13?vec3(.06,.85,1.35):vec3(1.18,.84,.54))*lamp;
   light+=vec3(.03,.085,.17)*max(0.,1.-abs(p.z-3.)*.3);
   if(p.y>=8.39)light=vec3(.75,.81,.95)+vec3(.87,.41,.09)*falloff((p-vec3(-5.,10.,1.))*.25);
   else if(tile!=4.&&tile!=5.)light*=.78+.22*edge;
   if(tile==4.)light*=.73+.27*smoothstep(0.,1.,min(abs(local.x-3.58),abs(p.z-4.95)));
   col*=light;
 }
 float d=distance(eye,point);
 float haze=smoothstep(5.,38.,d)*.44;
 col=mix(col,vec3(.38,.29,.41),haze);
 if(tile==8. && p.y>8.4)col=mix(col,vec3(.065,.1,.22),smoothstep(19.,31.,p.y));
 pixel=vec4(col,1.);
}`;

export function renderer(canvas) {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: true,
    powerPreference: "low-power",
  });
  if (!gl) throw Error("WebGL 2 unavailable");
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const compact = matchMedia("(pointer:coarse)").matches;
  const atlas = makeAtlas(compact);
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAX_LEVEL, compact ? 4 : 5);
  gl.generateMipmap(gl.TEXTURE_2D);
  atlas.width = atlas.height = 1;
  const data = buildRiad();
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data.vertices, gl.STATIC_DRAW);
  let offset = 0;
  [3, 2, 3, 2].forEach((size, i) => {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, size, gl.FLOAT, false, 40, offset * 4);
    offset += size;
  });
  const eye = gl.getUniformLocation(program, "eye"),
    angle = gl.getUniformLocation(program, "angle"),
    scale = gl.getUniformLocation(program, "scale");
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0.065, 0.1, 0.22, 1);
  // Render the nearest storey first so walls hide most distant fragments.
  const orders = data.ranges.map(({ level }) =>
    [...data.ranges].sort((a, b) => Math.abs(a.level - level) - Math.abs(b.level - level)),
  );
  function draw(p) {
    const y = height(p),
      ratio = canvas.width / canvas.height;
    const zoom = clamp(ratio * 0.84, 0.81, 1.26);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform3f(eye, p.x, y + 1.58, p.z);
    gl.uniform4f(angle, Math.sin(p.yaw), Math.cos(p.yaw), Math.sin(p.pitch), Math.cos(p.pitch));
    gl.uniform2f(scale, zoom / ratio, zoom);
    for (const { level, start, count } of orders[Math.round(y / rise)]) {
      if (Math.abs(level - y / rise) < 1.02) gl.drawArrays(gl.TRIANGLES, start, count);
    }
  }
  function dispose() {
    gl.deleteBuffer(buffer);
    gl.deleteTexture(texture);
    gl.deleteProgram(program);
  }
  return { draw, dispose };
}
