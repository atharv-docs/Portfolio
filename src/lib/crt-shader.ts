export const CRT_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const CRT_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uHeroWeight;
  uniform float uGlitch;
  uniform float uReducedMotion;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  // CRT barrel curvature + subtle cursor-responsive fisheye lens warp
  vec2 applyCrtFisheye(vec2 uv, vec2 mouse, float reduced) {
    vec2 centered = uv * 2.0 - 1.0;
    float r2 = dot(centered, centered);

    // Barrel glass curvature
    vec2 curved = centered * (1.0 + 0.095 * r2 + 0.03 * r2 * r2);

    // Subtle local fisheye lens pull toward pointer
    if (reduced < 0.5) {
      vec2 mCentered = mouse * 2.0 - 1.0;
      vec2 dMouse = centered - mCentered;
      float mDist = length(dMouse);
      float lens = exp(-mDist * 2.6) * 0.055;
      curved -= dMouse * lens;
    }

    return curved * 0.5 + 0.5;
  }

  // Procedural vertical neon RGB light streaks fading into deep charcoal
  vec3 sampleStreaks(vec2 uv, float time, float heroWeight) {
    float yFade = smoothstep(0.02, 0.45, uv.y) * (1.0 - smoothstep(0.55, 0.98, uv.y));
    float intensity = mix(0.14, 1.0, heroWeight) * yFade;

    float x = uv.x;
    float drift = sin(time * 0.22) * 0.03;

    // 5 vertical harmonic light columns: red, green, cyan, blue, magenta
    float sRed     = exp(-pow((x - (0.18 + drift)) * 11.0, 2.0)) * (0.65 + 0.35 * sin(time * 0.9 + uv.y * 4.0));
    float sGreen   = exp(-pow((x - (0.34 - drift * 0.7)) * 13.0, 2.0)) * (0.65 + 0.35 * cos(time * 1.1 - uv.y * 3.0));
    float sCyan    = exp(-pow((x - (0.50 + sin(time * 0.4) * 0.025)) * 10.0, 2.0)) * (0.7 + 0.3 * sin(time * 0.8 + uv.y * 5.0));
    float sBlue    = exp(-pow((x - (0.67 + drift * 0.8)) * 12.0, 2.0)) * (0.65 + 0.35 * cos(time * 1.0 + uv.y * 3.5));
    float sMagenta = exp(-pow((x - (0.83 - drift)) * 11.0, 2.0)) * (0.65 + 0.35 * sin(time * 1.2 - uv.y * 4.2));

    // Fine vertical sub-filaments
    float filaments = pow(0.5 + 0.5 * sin(x * 86.0 + time * 0.45), 6.0) * 0.28;

    vec3 col = vec3(0.0);
    col += vec3(1.00, 0.16, 0.16) * (sRed + filaments * 0.35);
    col += vec3(0.13, 1.00, 0.40) * (sGreen + filaments * 0.35);
    col += vec3(0.00, 0.94, 1.00) * (sCyan + filaments * 0.45);
    col += vec3(0.15, 0.39, 0.92) * (sBlue + filaments * 0.40);
    col += vec3(1.00, 0.12, 0.56) * (sMagenta + filaments * 0.35);

    return col * intensity * 0.78;
  }

  void main() {
    float t = uReducedMotion > 0.5 ? 0.0 : uTime;
    vec2 crtUv = applyCrtFisheye(vUv, uMouse, uReducedMotion);

    // Dark bezel outside curved CRT tube
    if (crtUv.x < 0.0 || crtUv.x > 1.0 || crtUv.y < 0.0 || crtUv.y > 1.0) {
      gl_FragColor = vec4(0.015, 0.015, 0.02, 1.0);
      return;
    }

    // VHS tracking distortion band
    float bandPos = fract(t * 0.11);
    float bandMask = smoothstep(0.0, 0.02, abs(crtUv.y - bandPos)) < 1.0
      ? (1.0 - smoothstep(0.0, 0.035, abs(crtUv.y - bandPos)))
      : 0.0;
    float vhsShift = (bandMask * 0.012 * sin(crtUv.y * 140.0 + t * 24.0))
      + (uGlitch * 0.016 * sin(crtUv.y * 90.0 + t * 40.0));
    if (uReducedMotion > 0.5) vhsShift = 0.0;

    vec2 sampleUv = vec2(crtUv.x + vhsShift, crtUv.y);

    // Radial + glitch chromatic aberration
    vec2 centerVec = sampleUv - 0.5;
    float edgeDist = length(centerVec);
    float caOffset = (0.003 + edgeDist * 0.009 + uGlitch * 0.01) * (1.0 - uReducedMotion * 0.7);

    float r = sampleStreaks(sampleUv + vec2(caOffset, 0.0), t, uHeroWeight).r;
    float g = sampleStreaks(sampleUv, t, uHeroWeight).g;
    float b = sampleStreaks(sampleUv - vec2(caOffset, 0.0), t, uHeroWeight).b;

    vec3 baseCharcoal = vec3(0.027, 0.027, 0.034);
    vec3 color = baseCharcoal + vec3(r, g, b);

    // Horizontal CRT scanlines
    float scanline = 0.90 + 0.10 * sin(crtUv.y * uResolution.y * 1.45);
    color *= scanline;

    // Analog film grain + subtle vertical scratches
    float grain = (hash12(crtUv * uResolution + fract(t * 60.0) * 100.0) - 0.5) * 0.055;
    float scratchSeed = hash12(vec2(floor(crtUv.x * 420.0), floor(t * 8.0)));
    float scratch = step(0.9965, scratchSeed) * 0.07;
    color += vec3(grain + scratch) * (1.0 - uReducedMotion * 0.6);

    // Subtle CRT glass vignette
    float vig = 1.0 - smoothstep(0.45, 0.98, edgeDist * 1.18);
    color *= mix(0.45, 1.0, vig);

    gl_FragColor = vec4(max(color, 0.0), 1.0);
  }
`;
