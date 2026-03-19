# Local Text-to-Video Models — RTX 4090 Reference

> Models that fit a single RTX 4090 (24GB VRAM). Updated 2026-03.

---

## 1. Model Comparison

| Model | Params | VRAM (native) | VRAM (quantized) | Max Res | Duration | Speed (4090) | License | Loop | GitHub |
|-------|--------|--------------|-----------------|---------|----------|-------------|---------|------|--------|
| **Wan 2.2** | 14B MoE | ~24GB | ~12GB (GGUF Q5) | 720p | 5-10s | ~5-8 min | Apache 2.0 | FLF2V native | [Wan-Video/Wan2.2](https://github.com/Wan-Video/Wan2.2) |
| **Wan 2.1 14B** | 14B | ~40GB | ~24GB (offload) | 720p | 5s | ~10 min | Apache 2.0 | Via VACE | [Wan-Video/Wan2.1](https://github.com/Wan-Video/Wan2.1) |
| **Wan 2.1 1.3B** | 1.3B | 8.2GB | 4GB (GGUF) | 480p | 5s | ~4 min | Apache 2.0 | Via FLF2V | [Wan-Video/Wan2.1](https://github.com/Wan-Video/Wan2.1) |
| **LTX-Video 13B** | 13B | ~26GB | ~13GB (FP8) | 4K | 20s@50fps | 7-8 min | Proprietary | No | [Lightricks/LTX-Video](https://github.com/Lightricks/LTX-Video) |
| **LTX-Video 2B** | 2B | ~8GB | ~4GB (FP4) | 720p | ~8s | <1 min | Proprietary | No | [Lightricks/LTX-Video](https://github.com/Lightricks/LTX-Video) |
| **CogVideoX-5B** | 5B | 10GB (BF16) | ~7GB (INT8) | 768p | 5-10s | ~8 min | Proprietary | No | [THUDM/CogVideo](https://github.com/THUDM/CogVideo) |
| **CogVideoX-2B** | 2B | ~6GB | — | 720p | 6s | ~5 min | Proprietary | No | [THUDM/CogVideo](https://github.com/THUDM/CogVideo) |
| **HunyuanVideo** | 13B+ | 45-60GB | Not feasible | 720p | 5s | N/A | Community | No | [Tencent/HunyuanVideo](https://github.com/Tencent/HunyuanVideo) |
| **Open-Sora 2.0** | 11B | 44-60GB | Not feasible | 768p | 2-15s | N/A | Apache 2.0 | No | [hpcaitech/Open-Sora](https://github.com/hpcaitech/Open-Sora) |

### Image-to-Video Models

| Model | VRAM (4090) | Max Res | Duration | Loop | Best For |
|-------|------------|---------|----------|------|----------|
| **FramePack** | **6GB** | HD | 1 min+ | No native | Long atmospheric shots from stills |
| **Wan2.2 I2V (GGUF)** | 8-16GB | 720p | 5-10s | FLF2V native | Seamless loops from image |
| **SVD** | ~8GB | 576x1024 | ~2s | No | Short subtle animation |
| **AnimateDiff** | ~8-12GB | SD res | Variable | No | Stylized SD-based animation |
| **DynamiCrafter** | 12-18GB | 576x1024 | ~2s | No | Subtle water/wind from still |

---

## 2. RTX 4090 Tier List

| Tier | Model | Why |
|------|-------|-----|
| S | Wan 2.2 (GGUF) | Native loops, MoE, bilingual, Apache 2.0 |
| S | LTX-Video 13B (FP8) | 13GB, near-real-time, up to 4K |
| A | Wan 2.1 1.3B | 8GB, solid 480p, fast iteration |
| A | LTX-Video 2B | Real-time 720p, tiny footprint |
| B | CogVideoX-5B | 10GB, decent quality, English-only |
| C | FramePack | 6GB constant VRAM, I2V only, no native loop |

Cannot run on 4090: HunyuanVideo, Open-Sora 2.0, Step-Video, Mochi 1.

---

## 3. Install Commands

```bash
# Wan2.2 via ComfyUI (recommended)
cd ComfyUI/custom_nodes
git clone https://github.com/Wan-Video/Wan2.2-ComfyUI
# Download GGUF weights from HuggingFace

# LTX-Video via ComfyUI
# Built into ComfyUI natively — download model from Lightricks HF repo
# Enable FP8: set fp8_e4m3fn in model loader node

# FramePack (standalone Gradio)
git clone https://github.com/lllyasviel/FramePack
cd FramePack && pip install -r requirements.txt
python app.py  # auto-downloads HunyuanVideo weights

# diffusers (Python API for any model)
pip install diffusers[torch] transformers accelerate
```

---

## 4. Loop Generation Techniques

| Method | Quality | Approach |
|--------|---------|----------|
| **FLF2V (Wan2.2)** | Best | Same image as first + last frame → model generates seamless loop |
| **VACE (Wan2.1)** | Good | Feed last 15 + 51 blank + first 15 frames → model fills transition |
| **Ping-pong** | Fair | Play forward then reverse. Unnatural "breathing" motion |
| **Cross-fade** | Fair | Duplicate clip, offset 50%, blend overlap |
| **FramePack transition** | Good | Generate transition segment between last/first frames |

---

## 5. Web Delivery

### Format Strategy

```html
<video autoplay muted loop playsinline poster="hero.webp">
  <source src="hero.webm" type="video/webm">
  <source src="hero.mp4" type="video/mp4">
</video>
```

### Compression Targets

| Param | Target |
|-------|--------|
| File size | <5MB (ideal <3MB) |
| Resolution | 720p |
| Bitrate | 800-1500 kbps VBR |
| Frame rate | 24fps |
| Primary codec | VP9 (WebM) |
| Fallback codec | H.264 (MP4) |

### FFmpeg Commands

```bash
# VP9 WebM (primary)
ffmpeg -i input.mp4 -c:v libvpx-vp9 -b:v 1000k -an \
  -vf "scale=1280:720" -r 24 -pix_fmt yuv420p hero.webm

# H.264 MP4 (fallback)
ffmpeg -i input.mp4 -c:v libx264 -crf 28 -preset slow -an \
  -vf "scale=1280:720" -r 24 -movflags +faststart hero.mp4

# Ping-pong loop
ffmpeg -i in.mp4 -filter_complex "[0]split[a][b];[b]reverse[r];[a][r]concat" loop.mp4
```

---

## 6. ComfyUI Integration

| Node Pack | Models | Notes |
|-----------|--------|-------|
| Built-in | LTX-Video, SVD | Native support |
| Wan2.2-ComfyUI | Wan 2.1/2.2 | Official plugin |
| ComfyUI-CogVideoXWrapper | CogVideoX | Community maintained |
| ComfyUI-FramePackWrapper | FramePack | Community maintained |
| ComfyUI-AnimateDiff-Evolved | AnimateDiff | Mature, many workflows |

---

## 7. Gotchas

| Trap | Fix |
|------|-----|
| Wan 14B OOM on 4090 | Use GGUF Q5 (~12GB) or CPU offload mode |
| LTX proprietary license | Verify terms before commercial use |
| Loop seam visible | Use FLF2V (Wan2.2), not post-processing crossfade |
| Video too large for web | Target 720p 24fps VP9, not 1080p 30fps H.264 |
| Mobile autoplay blocked | Use poster image + lazy load, skip video on mobile |
| FramePack no T2V | I2V only — generate still with Flux first |
| GGUF slower than native | Expected. CPU-GPU offload trades speed for VRAM |
| Quality inconsistent | Generate 10x clips, curate manually. No auto-QA exists |
