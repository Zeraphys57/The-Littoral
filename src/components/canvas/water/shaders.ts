/**
 * The bay. Gerstner swell in the vertex stage; deep↔shallow bathymetry mix,
 * atmospheric horizon fade, sun glitter and crest foam in the fragment stage.
 * All colours arrive as uniforms from the day LUT — no constants (§6).
 */

export const waterVertex = /* glsl */ `
  uniform float uTime;
  uniform float uChop;      // damped scroll-velocity boost to steepness

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vCrest;

  const float PI = 3.14159265358979;

  // wave: direction.xy, steepness, wavelength
  vec3 gerstner(vec4 wave, vec3 p, inout vec3 tangent, inout vec3 binormal) {
    float steepness = wave.z * (1.0 + uChop);
    float wavelength = wave.w;
    float k = 2.0 * PI / wavelength;
    float c = sqrt(9.8 / k);
    vec2 d = normalize(wave.xy);
    float f = k * (dot(d, p.xz) - c * uTime);
    float a = steepness / k;

    float sf = sin(f);
    float cf = cos(f);

    tangent += vec3(
      -d.x * d.x * (steepness * sf),
       d.x * (steepness * cf),
      -d.x * d.y * (steepness * sf)
    );
    binormal += vec3(
      -d.x * d.y * (steepness * sf),
       d.y * (steepness * cf),
      -d.y * d.y * (steepness * sf)
    );
    return vec3(d.x * (a * cf), a * sf, d.y * (a * cf));
  }

  void main() {
    vec3 p = position;
    // plane is rotated -90° about X, so local xy → world xz; work in local
    // space pre-rotation: local x stays x, local y becomes -z.
    vec3 worldGuess = vec3(p.x, 0.0, -p.y);

    vec3 tangent = vec3(1.0, 0.0, 0.0);
    vec3 binormal = vec3(0.0, 0.0, 1.0);
    vec3 disp = vec3(0.0);

    // calm bay: modest steepness, long wavelengths, varied directions
    disp += gerstner(vec4( 1.0,  0.25, 0.10, 22.0), worldGuess, tangent, binormal);
    disp += gerstner(vec4( 0.7, -0.55, 0.08, 13.0), worldGuess, tangent, binormal);
    disp += gerstner(vec4(-0.35, 0.8,  0.06,  7.0), worldGuess, tangent, binormal);
    disp += gerstner(vec4( 0.15, 1.0,  0.05,  3.5), worldGuess, tangent, binormal);

    vec3 displaced = worldGuess + disp;
    vCrest = disp.y;

    vec3 n = normalize(cross(binormal, tangent));
    vNormal = n;

    // back to local plane space (y_local = -z_world, z_local = height)
    vec3 localOut = vec3(displaced.x, -displaced.z, displaced.y);

    vec4 wp = modelMatrix * vec4(localOut, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const waterFragment = /* glsl */ `
  uniform vec3 uDeep;
  uniform vec3 uShallow;
  uniform vec3 uSky;
  uniform vec3 uSunColor;
  uniform vec3 uSun;       // world position of the sun; y < 0 = below horizon
  uniform float uTime;
  uniform vec2 uMouse;     // -1..1, very subtle normal tilt
  uniform vec2 uCursor;    // the cursor's point on the water (world xz)
  uniform float uCursorT;  // 0..1, fades in while the cursor is over the sea

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vCrest;

  // cheap hash noise for foam breakup
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec3 N = normalize(vNormal);
    N.xz += uMouse * 0.032; // the sea leans toward the cursor
    N = normalize(N);

    vec3 V = normalize(cameraPosition - vWorldPos);

    // bathymetry read: fresnel — looking across the water shows the shallow
    // band, looking down shows depth
    float fresnel = pow(1.0 - max(dot(V, N), 0.0), 3.0);
    vec3 col = mix(uDeep, uShallow, clamp(fresnel * 0.85 + vCrest * 0.18, 0.0, 1.0));

    // atmospheric fade to sky near the horizon
    float dist = length(vWorldPos.xz - cameraPosition.xz);
    float horizon = smoothstep(24.0, 110.0, dist);
    col = mix(col, uSky, horizon * 0.9);

    // sun glitter — a tight lane when the sun is low, scattered and soft
    // when it stands high, never blown out
    float sunVis = smoothstep(-1.2, 0.8, uSun.y);
    float sunHigh = smoothstep(0.6, 3.2, uSun.y);
    // the reflected sun slides toward the cursor's point on the water, so the
    // whole glitter path gathers under the pointer. uCursorT fades this in only
    // while the cursor is over the sea; otherwise sunAt == uSun (untouched).
    vec3 sunAt = vec3(
      mix(uSun.x, uCursor.x, uCursorT * 0.9),
      uSun.y,
      mix(uSun.z, uCursor.y, uCursorT * 0.45)
    );
    vec3 L = normalize(sunAt - vWorldPos);
    vec3 H = normalize(L + V);
    float spec = pow(max(dot(N, H), 0.0), mix(220.0, 80.0, sunHigh));
    // the low-sun glitter path along the view axis
    float lane = pow(max(dot(normalize(vec3(sunAt.x, 0.0, sunAt.z)),
                             normalize(vec3(vWorldPos.x, 0.0, vWorldPos.z))), 0.0), 8.0);
    float glint = spec * mix(1.1, 0.35, sunHigh) + spec * lane * 0.7 * (1.0 - sunHigh);
    col += uSunColor * min(glint, 0.85) * sunVis;

    // a soft gather of sun-light right where the cursor touches the water
    float dcur = length(vWorldPos.xz - uCursor);
    col += uSunColor * exp(-dcur * dcur * 0.012) * uCursorT * 0.16 * sunVis;

    // analytic bloom: a broad, soft specular lobe haloes the tight glitter, so
    // the highlight reads as luminous light bleeding into the water — the bloom
    // feel, done per-pixel with no post-processing pass and no transparent edge
    // to fringe. Widened along the low-sun glitter lane; the far water is left a
    // clean atmospheric fade so nothing bright rides the horizon.
    float glow = pow(max(dot(N, H), 0.0), mix(30.0, 14.0, sunHigh));
    float glowFall = 1.0 - smoothstep(85.0, 120.0, dist);
    col += uSunColor * glow * (0.12 + lane * 0.12) * sunVis * glowFall;

    // faint pre-dawn shimmer so the water never reads dead when the sun is under
    col += uSunColor * spec * 0.25 * (1.0 - sunVis);

    // crest foam, broken up with noise, kept quiet — this is a calm bay
    float foamNoise = noise(vWorldPos.xz * 1.6 + uTime * 0.35);
    float foam = smoothstep(0.32, 0.75, vCrest) * foamNoise;
    col = mix(col, mix(uShallow, uSky, 0.6), foam * 0.35);

    gl_FragColor = vec4(col, 1.0);
  }
`;
