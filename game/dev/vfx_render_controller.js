/**
 * VFXRenderController — Dev Mode HD-2D / Pixel Synchronization Engine for Khử Tà Diệt Ma
 * - Synchronizes 3D PBR VFX textures with 2D Pixel Art Main (~104px), Monsters, and Arena at runtime
 *   WITHOUT modifying or overwriting original asset files, 3D HUD Skill Icons, or combat/hitbox logic.
 * - Supports BOTH Canvas 2D (OffscreenCanvas LRU Texture Cache — ZERO per-frame getImageData!)
 *   AND WebGL / WebGL2 (Custom GLSL Fragment Shader separating Solid VFX vs Energy VFX).
 */
(function (global) {
  'use strict';

  var PRESETS = {
    A: {
      id: 'A',
      name: 'Preset A — Original 3D',
      pixelStrength: 0,
      celShading: 0,
      saturation: 100,
      brightness: 100,
      contrast: 100,
      glowIntensity: 100,
      contactLighting: 0,
      vfxOpacity: 100
    },
    B: {
      id: 'B',
      name: 'Preset B — Hybrid HD-2D',
      pixelStrength: 25,
      celShading: 15,
      saturation: 95,
      brightness: 100,
      contrast: 100,
      glowIntensity: 80,
      contactLighting: 20,
      vfxOpacity: 100
    },
    C: {
      id: 'C',
      name: 'Preset C — Pixel 2D',
      pixelStrength: 50,
      celShading: 35,
      saturation: 85,
      brightness: 100,
      contrast: 105,
      glowIntensity: 65,
      contactLighting: 15,
      vfxOpacity: 100
    }
  };

  // Optional WebGL Fragment Shader (used automatically when renderer === 'webgl')
  var WEBGL_VFX_FRAGMENT_SHADER = [
    'precision mediump float;',
    'varying vec2 v_texCoord;',
    'uniform sampler2D u_texture;',
    'uniform vec2 u_texSize;',
    'uniform float u_pixelStep;',
    'uniform float u_celStrength;',
    'uniform float u_saturation;',
    'uniform float u_brightness;',
    'uniform float u_contrast;',
    'uniform float u_glow;',
    'uniform float u_opacity;',
    'uniform float u_isSolid;',
    'void main() {',
    '  vec2 uv = v_texCoord;',
    '  if (u_pixelStep > 1.01) {',
    '    vec2 grid = max(vec2(8.0), floor(u_texSize / u_pixelStep));',
    '    uv = (floor(uv * grid) + 0.5) / grid;',
    '  }',
    '  vec4 tex = texture2D(u_texture, uv);',
    '  if (tex.a <= 0.004) { gl_FragColor = vec4(0.0); return; }',
    '  vec3 rgb = tex.rgb;',
    '  float luma = dot(rgb, vec3(0.299, 0.587, 0.114));',
    '  float coreMask = smoothstep(0.68, 0.94, luma) * (1.0 - 0.55 * u_isSolid);',
    '  if (u_celStrength > 0.005) {',
    '    float bands = mix(10.0, 3.5, u_celStrength) - u_isSolid * 1.0;',
    '    float qLuma = floor(luma * bands + 0.5) / max(1.0, bands);',
    '    float effCel = u_celStrength * (1.0 - coreMask * 0.82);',
    '    float scaleL = mix(1.0, qLuma / max(luma, 0.001), effCel);',
    '    rgb *= scaleL;',
    '  }',
    '  float gray = dot(rgb, vec3(0.299, 0.587, 0.114));',
    '  rgb = mix(vec3(gray), rgb, u_saturation);',
    '  rgb = (rgb - 0.5) * u_contrast + 0.5;',
    '  rgb *= u_brightness;',
    '  float emissive = smoothstep(0.52, 0.92, max(rgb.r, max(rgb.g, rgb.b)));',
    '  rgb += rgb * emissive * (u_glow - 1.0) * (u_isSolid > 0.5 ? 0.55 : 1.05);',
    '  float outA = tex.a * u_opacity;',
    '  if (u_isSolid > 0.5 && u_pixelStep > 1.8) {',
    '    outA = mix(outA, step(0.18, tex.a) * u_opacity, min(0.65, u_celStrength));',
    '  }',
    '  gl_FragColor = vec4(clamp(rgb, 0.0, 1.0), clamp(outA, 0.0, 1.0));',
    '}'
  ].join('\n');

  // Default Asset Classification Registry (Thiên Cương Môn pilot + extensible to all 6 sects)
  var DEFAULT_ASSET_META = {
    tc_hpk_a_shock:     { sect: 'thiencuong', category: 'ABC',       material: 'energy', layer: 'front'  },
    tc_hpk_b_arc:       { sect: 'thiencuong', category: 'ABC',       material: 'energy', layer: 'front'  },
    tc_hpk_c_sweep:     { sect: 'thiencuong', category: 'ABC',       material: 'energy', layer: 'front'  },
    tc_hit_spark:       { sect: 'thiencuong', category: 'ABC',       material: 'energy', layer: 'front'  },
    tc_hit_burst:       { sect: 'thiencuong', category: 'Passive',   material: 'energy', layer: 'front'  },
    tc_q_wave:          { sect: 'thiencuong', category: 'Q_F_C',     material: 'energy', layer: 'front'  },
    tc_q_burst:         { sect: 'thiencuong', category: 'Q_F_C',     material: 'energy', layer: 'front'  },
    tc_f_crater:        { sect: 'thiencuong', category: 'Q_F_C',     material: 'solid',  layer: 'ground' },
    tc_f_wave:          { sect: 'thiencuong', category: 'Q_F_C',     material: 'energy', layer: 'ground' },
    tc_c_lunge_trail:   { sect: 'thiencuong', category: 'Q_F_C',     material: 'energy', layer: 'front'  },
    tc_c2_rising_kick:  { sect: 'thiencuong', category: 'Q_F_C',     material: 'energy', layer: 'front'  },
    tc_dash_star_trail: { sect: 'thiencuong', category: 'Dash',      material: 'energy', layer: 'ground' },
    qc_puff:            { sect: 'thiencuong', category: 'Dash',      material: 'energy', layer: 'ground' },
    tc_dome:            { sect: 'thiencuong', category: 'V',         material: 'solid',  layer: 'split'  },
    tc_auto_roar:       { sect: 'thiencuong', category: 'AUTO',      material: 'energy', layer: 'ground' },
    tc_p2_burst:        { sect: 'thiencuong', category: 'Passive',   material: 'energy', layer: 'ground' },
    tc_p4_claws:        { sect: 'thiencuong', category: 'Passive',   material: 'solid',  layer: 'front'  },
    tc_x_arr:           { sect: 'thiencuong', category: 'X',         material: 'energy', layer: 'ground' },
    tc_x_palm:          { sect: 'thiencuong', category: 'X',         material: 'solid',  layer: 'front'  },
    tc_x_crater:        { sect: 'thiencuong', category: 'X',         material: 'solid',  layer: 'ground' },
    tc_x_pillar:        { sect: 'thiencuong', category: 'X',         material: 'energy', layer: 'front'  },
    tc_x_ring:          { sect: 'thiencuong', category: 'X',         material: 'energy', layer: 'ground' },
    tc_x_wake:          { sect: 'thiencuong', category: 'X',         material: 'energy', layer: 'front'  }
  };

  function createSurface(w, h) {
    var cw = Math.max(1, Math.round(w));
    var ch = Math.max(1, Math.round(h));
    if (typeof OffscreenCanvas !== 'undefined') {
      try {
        return new OffscreenCanvas(cw, ch);
      } catch (e) {}
    }
    var c = document.createElement('canvas');
    c.width = cw;
    c.height = ch;
    return c;
  }

  function cloneParams(p) {
    return {
      pixelStrength: Number(p.pixelStrength ?? 0),
      celShading: Number(p.celShading ?? 0),
      saturation: Number(p.saturation ?? 100),
      brightness: Number(p.brightness ?? 100),
      contrast: Number(p.contrast ?? 100),
      glowIntensity: Number(p.glowIntensity ?? 100),
      contactLighting: Number(p.contactLighting ?? 0),
      vfxOpacity: Number(p.vfxOpacity ?? 100)
    };
  }

  function VFXRenderController(options) {
    options = options || {};
    this.enabled = true;
    this.activePreset = 'B';
    this.rendererType = options.rendererType || 'canvas2d';
    this.mainTexelDensity = options.mainTexelDensity || 1.0;
    this.maxCacheEntries = options.maxCacheEntries || 180;

    this.globalConfig = cloneParams(PRESETS.B);
    this.overrides = {
      sects: {},
      materials: {},
      categories: {},
      assets: {}
    };
    this.assetMeta = Object.assign({}, DEFAULT_ASSET_META, options.assetMeta || {});
    this.cache = new Map();
    this.workCanvas = createSurface(64, 64);
    this.workCtx = this.workCanvas.getContext('2d', { willReadFrequently: true });

    this.stats = {
      cacheHits: 0,
      cacheMisses: 0,
      lastRenderMs: 0
    };
  }

  VFXRenderController.PRESETS = PRESETS;
  VFXRenderController.WEBGL_FRAGMENT_SHADER = WEBGL_VFX_FRAGMENT_SHADER;

  VFXRenderController.prototype.detectRenderer = function (canvasEl) {
    if (!canvasEl) return this.rendererType;
    try {
      var gl = canvasEl.__gl || null;
      if (gl) {
        this.rendererType = 'webgl';
        return 'webgl';
      }
    } catch (e) {}
    this.rendererType = 'canvas2d';
    return 'canvas2d';
  };

  VFXRenderController.prototype.clearCache = function () {
    this.cache.clear();
  };

  VFXRenderController.prototype.applyPreset = function (presetKey, scopeType, scopeId) {
    var base = PRESETS[presetKey] || PRESETS.B;
    if (!scopeType || scopeType === 'global') {
      this.activePreset = presetKey;
      this.globalConfig = cloneParams(base);
    } else if (scopeType === 'sect' && scopeId) {
      this.overrides.sects[scopeId] = cloneParams(base);
    } else if (scopeType === 'material' && scopeId) {
      this.overrides.materials[scopeId] = cloneParams(base);
    } else if (scopeType === 'category' && scopeId) {
      this.overrides.categories[scopeId] = cloneParams(base);
    } else if (scopeType === 'asset' && scopeId) {
      this.overrides.assets[scopeId] = cloneParams(base);
    }
    this.clearCache();
  };

  VFXRenderController.prototype.resolveConfig = function (assetId, explicitMeta) {
    if (!this.enabled) {
      return cloneParams(PRESETS.A);
    }
    var meta = Object.assign(
      { sect: 'thiencuong', category: 'Q_F_C', material: 'energy', layer: 'front' },
      this.assetMeta[assetId] || {},
      explicitMeta || {}
    );
    var cfg = Object.assign(
      {},
      this.globalConfig,
      this.overrides.sects[meta.sect] || {},
      this.overrides.materials[meta.material] || {},
      this.overrides.categories[meta.category] || {},
      this.overrides.assets[assetId] || {}
    );
    cfg._material = meta.material;
    cfg._layer = meta.layer;
    cfg._category = meta.category;
    cfg._sect = meta.sect;
    return cfg;
  };

  VFXRenderController.prototype.isNeutralConfig = function (cfg) {
    return (
      cfg.pixelStrength <= 0.5 &&
      cfg.celShading <= 0.5 &&
      Math.abs(cfg.saturation - 100) <= 0.5 &&
      Math.abs(cfg.brightness - 100) <= 0.5 &&
      Math.abs(cfg.contrast - 100) <= 0.5 &&
      Math.abs(cfg.glowIntensity - 100) <= 0.5
    );
  };

  VFXRenderController.prototype.getTexture = function (img, assetId, renderW, renderH, explicitMeta) {
    var cfg = this.resolveConfig(assetId, explicitMeta);
    if (!img || !img.width || this.isNeutralConfig(cfg)) {
      return { source: img, cfg: cfg, fromCache: true };
    }

    // Bake ONCE per asset at canonical display resolution so animated scale sweeps (0.4x->1.3x) hit 100% GPU cache with 0 re-bakes!
    var natW = img.naturalWidth || img.width;
    var natH = img.naturalHeight || img.height;
    var qw = Math.max(32, Math.min(384, natW));
    var qh = Math.max(32, Math.min(384, natH));
    var sig = [
      assetId,
      qw + 'x' + qh,
      cfg._material,
      Math.round(cfg.pixelStrength),
      Math.round(cfg.celShading),
      Math.round(cfg.saturation),
      Math.round(cfg.brightness),
      Math.round(cfg.contrast),
      Math.round(cfg.glowIntensity)
    ].join('|');

    if (this.cache.has(sig)) {
      this.stats.cacheHits++;
      var hit = this.cache.get(sig);
      this.cache.delete(sig);
      this.cache.set(sig, hit);
      return { source: hit, cfg: cfg, fromCache: true };
    }

    this.stats.cacheMisses++;
    var baked = this._bakeProcessedCanvas(img, qw, qh, cfg);
    if (this.cache.size >= this.maxCacheEntries) {
      var oldestKey = this.cache.keys().next().value;
      this.cache.delete(oldestKey);
    }
    this.cache.set(sig, baked);
    return { source: baked, cfg: cfg, fromCache: false };
  };

  VFXRenderController.prototype._bakeProcessedCanvas = function (img, targetW, targetH, cfg) {
    var isSolid = cfg._material === 'solid';
    // Pixel step matched to Main (~104px) texel grid: 0% -> 1.0px, 25% -> 2.1px, 50% -> 3.4px, 100% -> 6.4px
    var pxStrength = Math.max(0, Math.min(100, cfg.pixelStrength)) / 100;
    var pixelStep = (1.0 + pxStrength * 5.4) * this.mainTexelDensity;
    var gw = Math.max(12, Math.round(targetW / pixelStep));
    var gh = Math.max(12, Math.round(targetH / pixelStep));

    if (this.workCanvas.width < gw || this.workCanvas.height < gh) {
      this.workCanvas.width = Math.max(this.workCanvas.width, gw);
      this.workCanvas.height = Math.max(this.workCanvas.height, gh);
      this.workCtx = this.workCanvas.getContext('2d', { willReadFrequently: true });
    }

    var wctx = this.workCtx;
    wctx.clearRect(0, 0, gw, gh);
    wctx.imageSmoothingEnabled = pxStrength < 0.65;
    wctx.drawImage(img, 0, 0, gw, gh);

    var imgData = wctx.getImageData(0, 0, gw, gh);
    var d = imgData.data;

    var cel = Math.max(0, Math.min(100, cfg.celShading)) / 100;
    var sat = Math.max(0, cfg.saturation) / 100;
    var bri = Math.max(0, cfg.brightness) / 100;
    var con = Math.max(0, cfg.contrast) / 100;
    var glow = Math.max(0, cfg.glowIntensity) / 100;
    var bands = Math.max(3.0, (isSolid ? 8.5 : 10.5) - cel * 5.5);

    for (var i = 0, len = d.length; i < len; i += 4) {
      var a = d[i + 3];
      if (a <= 2) {
        d[i] = 0; d[i + 1] = 0; d[i + 2] = 0; d[i + 3] = 0;
        continue;
      }
      var af = a / 255.0;
      // Recover straight edge RGB to prevent grey/black downsample fringe!
      var unpremGuard = af < 0.65 ? Math.min(1.35, 1.0 / Math.max(af, 0.42)) : 1.0;
      var r = Math.min(1.0, (d[i] / 255.0) * (1.0 + (unpremGuard - 1.0) * 0.35));
      var g = Math.min(1.0, (d[i + 1] / 255.0) * (1.0 + (unpremGuard - 1.0) * 0.35));
      var b = Math.min(1.0, (d[i + 2] / 255.0) * (1.0 + (unpremGuard - 1.0) * 0.35));

      var luma = 0.299 * r + 0.587 * g + 0.114 * b;
      var maxC = r > g ? (r > b ? r : b) : (g > b ? g : b);
      // Protect white-hot energy cores from flat cel-crushing!
      var coreMask = isSolid
        ? Math.max(0, Math.min(1, (maxC - 0.80) / 0.18)) * 0.45
        : Math.max(0, Math.min(1, (maxC - 0.64) / 0.28)) * 0.88;

      if (cel > 0.005) {
        var qLuma = Math.round(luma * bands) / bands;
        var effCel = cel * (1.0 - coreMask);
        var ratio = luma > 0.004 ? (1.0 + (qLuma / luma - 1.0) * effCel) : 1.0;
        r *= ratio;
        g *= ratio;
        b *= ratio;
      }

      var gray = 0.299 * r + 0.587 * g + 0.114 * b;
      r = gray + (r - gray) * sat;
      g = gray + (g - gray) * sat;
      b = gray + (b - gray) * sat;

      r = ((r - 0.5) * con + 0.5) * bri;
      g = ((g - 0.5) * con + 0.5) * bri;
      b = ((b - 0.5) * con + 0.5) * bri;

      // Controlled Core Glow (zero shadowBlur, zero muddy outer halo)
      var peak = r > g ? (r > b ? r : b) : (g > b ? g : b);
      if (Math.abs(glow - 1.0) > 0.01) {
        var em = Math.max(0, Math.min(1, (peak - 0.46) / 0.46));
        var gBoost = (glow - 1.0) * em * (isSolid ? 0.52 : 0.95);
        r += r * gBoost + em * Math.max(0, gBoost) * 0.12;
        g += g * gBoost + em * Math.max(0, gBoost) * 0.09;
        b += b * gBoost + em * Math.max(0, gBoost) * 0.04;
      }

      // Crisp pixel silhouette edge quantization on Solid VFX when Pixel + Cel are raised
      var outAf = af;
      if (isSolid && pxStrength > 0.2 && cel > 0.15) {
        var stepA = af > 0.24 ? Math.min(1.0, af * 1.12) : af * 0.45;
        outAf = af + (stepA - af) * Math.min(0.6, cel);
      }

      d[i]     = r <= 0 ? 0 : (r >= 1 ? 255 : (r * 255 + 0.5) | 0);
      d[i + 1] = g <= 0 ? 0 : (g >= 1 ? 255 : (g * 255 + 0.5) | 0);
      d[i + 2] = b <= 0 ? 0 : (b >= 1 ? 255 : (b * 255 + 0.5) | 0);
      d[i + 3] = outAf <= 0 ? 0 : (outAf >= 1 ? 255 : (outAf * 255 + 0.5) | 0);
    }

    wctx.putImageData(imgData, 0, 0);

    var outSurface = createSurface(targetW, targetH);
    var octx = outSurface.getContext('2d');
    octx.clearRect(0, 0, targetW, targetH);
    // Nearest-neighbor upscale snaps VFX texels directly onto Main's 2D pixel grid!
    octx.imageSmoothingEnabled = pxStrength < 0.04;
    octx.drawImage(this.workCanvas, 0, 0, gw, gh, 0, 0, targetW, targetH);
    return outSurface;
  };

  /**
   * Renders a VFX sprite with pivot, rotation, optional ground perspective (scaleY),
   * split front/back depth pass, and records Contact Lighting emitters.
   */
  VFXRenderController.prototype.drawVFX = function (ctx, img, assetId, x, y, w, h, opts) {
    opts = opts || {};
    var entry = this.getTexture(img, assetId, w, h, opts.meta);
    var cfg = entry.cfg;
    var baseAlpha = opts.alpha !== undefined ? opts.alpha : 1.0;
    var finalAlpha = baseAlpha * (cfg.vfxOpacity / 100.0);
    if (finalAlpha <= 0.005) return cfg;

    var pxStrength = cfg.pixelStrength / 100.0;
    var prevSmooth = ctx.imageSmoothingEnabled;
    var prevAlpha = ctx.globalAlpha;

    ctx.save();
    // Snap world position to pixel grid when Pixel Strength >= 35%
    var dx = pxStrength >= 0.35 ? Math.round(x) : x;
    var dy = pxStrength >= 0.35 ? Math.round(y) : y;
    ctx.translate(dx, dy);
    if (opts.scaleX || opts.scaleY) {
      ctx.scale(opts.scaleX || 1.0, opts.scaleY || 1.0);
    }
    if (opts.rotation) {
      ctx.rotate(opts.rotation);
    }
    if (opts.clipHalf === 'back') {
      ctx.beginPath();
      ctx.rect(-w, -h, w * 2, h * 0.56);
      ctx.clip();
    } else if (opts.clipHalf === 'front') {
      ctx.beginPath();
      ctx.rect(-w, 0, w * 2, h);
      ctx.clip();
    }

    ctx.globalAlpha = Math.max(0, Math.min(1, finalAlpha));
    ctx.imageSmoothingEnabled = pxStrength < 0.06;
    var px = opts.pivotX !== undefined ? opts.pivotX : 0.5;
    var py = opts.pivotY !== undefined ? opts.pivotY : 0.5;
    ctx.drawImage(entry.source, -w * px, -h * py, w, h);
    ctx.restore();

    ctx.imageSmoothingEnabled = prevSmooth;
    ctx.globalAlpha = prevAlpha;
    return cfg;
  };

  /**
   * Subtle Ground & Character Contact Lighting (source-over warm pixel-stepped light pool, zero shadowBlur!)
   */
  VFXRenderController.prototype.drawContactGroundLight = function (ctx, x, y, radius, colorRgb, contactStrength) {
    if (!this.enabled || contactStrength <= 0.5) return;
    var strength = (contactStrength / 100.0) * 0.34;
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.scale(1.0, 0.58);
    var grad = ctx.createRadialGradient(0, 0, radius * 0.08, 0, 0, radius);
    var c = colorRgb || '255, 186, 68';
    grad.addColorStop(0.0, 'rgba(' + c + ',' + strength.toFixed(3) + ')');
    grad.addColorStop(0.55, 'rgba(' + c + ',' + (strength * 0.42).toFixed(3) + ')');
    grad.addColorStop(1.0, 'rgba(' + c + ',0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  VFXRenderController.prototype.exportJSON = function () {
    return JSON.stringify({
      version: '1.0.0',
      project: 'KhuTaDietMa_VFXStudio',
      enabled: this.enabled,
      activePreset: this.activePreset,
      globalConfig: this.globalConfig,
      overrides: this.overrides
    }, null, 2);
  };

  VFXRenderController.prototype.importJSON = function (jsonStr) {
    var parsed = typeof jsonStr === 'string' ? JSON.parse(jsonStr) : jsonStr;
    if (!parsed || !parsed.globalConfig) throw new Error('Invalid VFX preset JSON');
    this.enabled = parsed.enabled !== false;
    this.activePreset = parsed.activePreset || 'Custom';
    this.globalConfig = cloneParams(parsed.globalConfig);
    if (parsed.overrides) {
      this.overrides.sects = parsed.overrides.sects || {};
      this.overrides.materials = parsed.overrides.materials || {};
      this.overrides.categories = parsed.overrides.categories || {};
      this.overrides.assets = parsed.overrides.assets || {};
    }
    this.clearCache();
  };

  global.VFXRenderController = VFXRenderController;
})(typeof window !== 'undefined' ? window : this);
