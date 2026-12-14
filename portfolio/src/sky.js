// dawn sky and the cloud deck under it, one fragment shader over the whole header.
// everything is in css pixels from the top left of the header, y grows down

const vertex = `
attribute vec2 corner;
void main() { gl_Position = vec4(corner, 0.0, 1.0); }`

const fragment = `
precision highp float;
uniform vec2 view;       // header size in css px
uniform float pixel;     // css px per canvas px
uniform float time;
uniform float deck;      // cloud deck height in css px
uniform float night;     // 1 once the header is only a strip: looking up, the sky there is darker
uniform vec4 holes[6];   // x, y, radius, strength of the last punches

const vec3 paper = vec3(0.992, 0.992, 0.988);

float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}

float fbm(vec2 p) {
    float sum = 0.0, weight = 0.5;
    for(int i = 0; i < 5; i++) {
        sum += weight * noise(p);
        p = mat2(1.6, 1.2, -1.2, 1.6) * p;
        weight *= 0.5;
    }
    return sum;
}

// low sun under the horizon on the left: warm at the bottom, night still up in the right corner
vec3 dawn(float t) {
    vec3 c = mix(vec3(1.00, 0.88, 0.71), vec3(1.00, 0.75, 0.63), smoothstep(0.00, 0.18, t));
    c = mix(c, vec3(0.96, 0.63, 0.67), smoothstep(0.18, 0.36, t));
    c = mix(c, vec3(0.79, 0.54, 0.73), smoothstep(0.36, 0.55, t));
    c = mix(c, vec3(0.54, 0.44, 0.71), smoothstep(0.55, 0.72, t));
    c = mix(c, vec3(0.29, 0.25, 0.53), smoothstep(0.72, 0.88, t));
    return mix(c, vec3(0.13, 0.11, 0.31), smoothstep(0.88, 1.05, t));
}

float fbm3(vec2 p) { return noise(p) * 0.57 + noise(p * 2.03 + 1.7) * 0.29 + noise(p * 4.1 + 3.1) * 0.14; }

// size of the big cloud masses, smaller on a phone
float massSize() { return clamp(view.x * 0.17, 130.0, 250.0); }

// top of the cloud deck at x: masses of different heights, now and then a tower
float deckTop(float x) {
    float size = massSize(), rise = min(size * 1.6, deck * 1.1);
    return view.y - deck - (fbm3(vec2(x / (size * 2.6), 3.7)) - 0.45) * rise - pow(noise(vec2(x / (size * 1.3), 9.1)), 3.0) * rise * 0.8;
}

// above 0 is cloud. warp bends the noise so the masses curl instead of repeating
float cloudField(vec2 p, vec2 warp) {
    float size = massSize(), inside = (p.y - deckTop(p.x)) / size;
    float body = fbm(p / size * 1.1 + warp) - 0.5 + min(inside, 0.6) * 0.8 + 0.1;
    float lumps = 0.25 - abs(fbm3(p / size * 2.4 + warp) - 0.5); //round billows on the masses
    float fray = fbm(p / size * 5.0 + warp * 2.0) - 0.5; //torn edges
    return (body + lumps * 0.6 + fray * 0.25) * 2.2;
}

// the same masses without the small detail, enough to work out how much cloud the sunlight has to cross
float density(vec2 p, vec2 warp) {
    float size = massSize(), inside = (p.y - deckTop(p.x)) / size;
    return clamp((fbm3(p / size * 1.1 + warp) - 0.4 + min(inside, 0.6) * 0.8) * 2.2, 0.0, 1.0);
}

// light through the deck: Beer-Lambert toward the low sun on the left, powder darkens the inside,
// thin edges toward the sun shine (silver lining), the sky fills the shadows. alpha in w
vec4 shadeDeck(vec2 p, vec3 sky) {
    float size = massSize();
    p.x += time * 5.0; //slow drift
    for(int i = 0; i < 6; i++) {
        vec2 hole = holes[i].xy + vec2(time * 5.0, 0.0), away = p - hole;
        float push = holes[i].w * exp(-dot(away, away) / (holes[i].z * holes[i].z));
        p += normalize(away + 0.001) * push * holes[i].z * 0.6; //the shockwave shoves the cloud aside
    }
    vec2 warp = vec2(fbm3(p / size * 0.7 + 1.3), fbm3(p / size * 0.7 + 7.1)) * 1.3;
    float field = cloudField(p, warp), here = clamp(field, 0.0, 1.0);
    if(here <= 0.0) return vec4(0.0);
    vec2 towardSun = normalize(vec2(-1.0, -0.45)) * size * 0.035;
    float depth = 0.0;
    for(int i = 1; i <= 5; i++) depth += density(p + towardSun * float(i), warp);
    depth *= 0.9;
    float beer = exp(-depth), powder = 1.0 - exp(-depth * 2.0 - here);
    float sunlight = beer * mix(1.0, powder, 0.6), silver = pow(1.0 - here, 2.0) * beer;
    float inside = clamp((p.y - deckTop(p.x)) / size, 0.0, 1.0);
    float facing = clamp((field - cloudField(p + towardSun * 2.0, warp)) * 1.5, -1.0, 1.0); //lumps inside the deck turned to the sun
    vec3 shadow = mix(mix(sky, vec3(0.78, 0.62, 0.78), 0.55), vec3(0.62, 0.5, 0.68), inside);
    vec3 colour = shadow * (0.85 + facing * 0.2) + vec3(1.0, 0.8, 0.6) * (sunlight * 0.75 + max(facing, 0.0) * 0.3) + vec3(1.0, 0.9, 0.78) * silver * 0.55;
    return vec4(min(colour, vec3(1.0)), 1.0 - exp(-here * 5.0));
}

// thin sheets floating above the deck, lit from below
vec4 sheets(vec2 p, vec3 sky) {
    float size = massSize(), level = deckTop(p.x) - size * 0.75;
    float sheet = fbm(vec2(p.x / (size * 3.0) + time * 0.004, p.y / (size * 0.16)));
    sheet = smoothstep(0.5, 0.78, sheet) * exp(-pow((p.y - level) / (size * 0.3), 2.0));
    float lit = smoothstep(level - size * 0.2, level + size * 0.2, p.y);
    return vec4(mix(mix(sky, vec3(1.0), 0.25), vec3(1.0, 0.84, 0.72), lit), sheet * 0.65);
}

void main() {
    vec2 p = vec2(gl_FragCoord.x, view.y / pixel - gl_FragCoord.y) * pixel;
    float height = 1.0 - p.y / view.y, across = p.x / view.x;
    vec2 sun = vec2(0.08 * view.x, view.y * 1.08);

    float t = height * 0.82 + across * 0.3 - 0.06 + night * 0.55;
    vec3 colour = dawn(t);
    colour += vec3(1.0, 0.7, 0.45) * 0.22 * exp(-length((p - sun) / view.y) * 2.6); //glow around the sun

    // faint stars where it is still night
    vec2 cell = floor(p / 7.0);
    float star = step(0.993, hash(cell)) * smoothstep(0.7, 1.0, t);
    colour += star * (0.35 + 0.35 * sin(time * 2.0 + hash(cell + 1.0) * 30.0)) * smoothstep(1.6, 0.0, length(fract(p / 7.0) - 0.5) * 7.0);

    // high thin streaks, lit pink from below
    float streak = fbm(vec2(p.x / 900.0 + time * 0.003, p.y / 70.0)) * fbm(vec2(p.x / 300.0, p.y / 40.0) + 4.0);
    streak = smoothstep(0.2, 0.45, streak) * smoothstep(0.25, 0.5, height) * smoothstep(0.95, 0.6, height);
    colour = mix(colour, mix(vec3(1.0, 0.84, 0.76), vec3(0.93, 0.7, 0.82), height), streak * 0.55);

    if(p.y > view.y - deck - massSize() * 2.6) {
        vec4 sheet = sheets(p, colour);
        colour = mix(colour, sheet.rgb, sheet.a);
        vec4 cloud = shadeDeck(p, colour);
        float fog = smoothstep(deck * 0.45, deck * 0.05, view.y - p.y); //deep in the deck it is only white
        colour = mix(colour, mix(cloud.rgb, paper, fog), max(cloud.a, fog));
    }
    gl_FragColor = vec4(colour, 1.0);
}`

function compile(gl, type, source) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if(!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader))
    return shader
}

// null when there is no webgl, the css gradient behind the canvas stays then
export function createSky(canvas) {
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false })
    if(!gl) return null
    const program = gl.createProgram()
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertex))
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragment))
    gl.linkProgram(program)
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW) //one triangle covers the screen
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
    gl.enable(gl.SCISSOR_TEST)
    const at = name => gl.getUniformLocation(program, name)
    const uniform = { view: at('view'), pixel: at('pixel'), time: at('time'), deck: at('deck'), night: at('night'), holes: at('holes') }
    let width = 0, height = 0, pixel = 2

    return {
        // clouds are soft, so half the css resolution is plenty
        resize(cssWidth, cssHeight) {
            width = cssWidth; height = cssHeight
            pixel = cssWidth > 900 ? 2 : 1.5
            canvas.width = Math.ceil(width / pixel); canvas.height = Math.ceil(height / pixel)
            gl.viewport(0, 0, canvas.width, canvas.height)
        },

        // only the rows of the header that are on screen get drawn
        draw({ time, deck, night, holes, visibleTop, visibleBottom }) {
            const flat = new Float32Array(24).map((_, i) => i % 4 == 2 ? 1 : 0) //unused holes: radius 1, strength 0
            holes.slice(0, 6).forEach((h, i) => flat.set([h.x, h.y, h.radius, h.strength], i * 4))
            const top = Math.floor(Math.max(0, visibleTop) / pixel), bottom = Math.ceil(Math.min(height, visibleBottom) / pixel)
            if(bottom <= top) return
            gl.scissor(0, canvas.height - bottom, canvas.width, bottom - top)
            gl.uniform2f(uniform.view, width, height)
            gl.uniform1f(uniform.pixel, pixel)
            gl.uniform1f(uniform.time, time / 1000)
            gl.uniform1f(uniform.deck, deck)
            gl.uniform1f(uniform.night, night)
            gl.uniform4fv(uniform.holes, flat)
            gl.drawArrays(gl.TRIANGLES, 0, 3)
        },
    }
}
