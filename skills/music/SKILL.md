---
name: creative-music
description: |
  AI music generation via ACE-Step 1.5 on RTX 4090 (SSH). Triggers: 音乐, music, soundtrack, 主题曲, theme song, ambient, brand music, 配乐, BGM, ACE-Step.
  Do NOT use for: sound effects → creative-motion, video encoding → creative-video.
  Part of maestro-creative toolkit.
---

# maestro-creative · Music Generation

**Model**: ACE-Step 1.5 (3.5B params, 48kHz stereo, <6GB VRAM)
**GPU**: RTX 4090 via SSH (`ssh -i ~/.ssh/id_ed25519 ding@ding`)
**Speed**: 60s audio → ~9s generation. 240s → ~35s.

## When to Use

- Brand ambient/background music
- Theme songs with vocals (50+ languages)
- Cinematic scores, orchestral pieces
- Electronic/ambient soundscapes
- Any text-to-music generation

## When NOT to Use

- Sound effects → `creative-motion` or Stable Audio Open
- Voice cloning/TTS → `fish-speech` or `GPTSoVits` envs on same machine
- Video encoding → `creative-video`

## Quick Reference

```bash
# SSH to 4090 machine
ssh -i ~/.ssh/id_ed25519 ding@ding

# Run generation (from ~/ACE-Step-1.5/)
cd ~/ACE-Step-1.5
~/.local/bin/uv run python /path/to/script.py

# Rsync results back to Mac
rsync -avz -e "ssh -i ~/.ssh/id_ed25519" ding@ding:/tmp/output/ ./local/
```

## Environment

- **Path**: `~/ACE-Step-1.5/` (git cloned)
- **Package manager**: `uv` (`~/.local/bin/uv`)
- **Run command**: `~/.local/bin/uv run python script.py`
- **Model checkpoints**: `~/ACE-Step-1.5/checkpoints/` (auto-downloaded on first run)
  - DiT: `acestep-v15-turbo`
  - VAE: `vae/`
  - Text encoder: `Qwen3-Embedding-0.6B`
  - LM (optional): `acestep-5Hz-lm-0.6B` (not yet downloaded — enhances prompt understanding)
- **Output format**: FLAC 48kHz stereo → convert to MP3 with ffmpeg

## Python Script Template

```python
import sys, os, time
sys.path.insert(0, os.path.expanduser('~/ACE-Step-1.5'))
os.chdir(os.path.expanduser('~/ACE-Step-1.5'))

from acestep.inference import generate_music, GenerationParams, GenerationConfig
from acestep.handler import AceStepHandler

# Init (takes ~15s first time, ~5s cached)
handler = AceStepHandler()
status, ok = handler.initialize_service(
    project_root=os.path.expanduser('~/ACE-Step-1.5'),
    config_path='acestep-v15-turbo',
    device='cuda',
)

config = GenerationConfig(batch_size=1)

# Instrumental track
params = GenerationParams(
    caption='Ambient electronic, deep space drone, ethereal pads, cinematic, melancholic',
    lyrics='[Instrumental]',
    instrumental=True,
    duration=120,        # seconds (max 480 on 4090)
    bpm=70,
    keyscale='A minor',
    timesignature='4',
)

# Vocal track
params_vocal = GenerationParams(
    caption='Epic cinematic theme, powerful female vocal, orchestral, soaring chorus',
    lyrics='[Verse 1]\nLyrics here...\n\n[Chorus]\nChorus here...',
    instrumental=False,
    duration=240,
    bpm=95,
    keyscale='B minor',
    timesignature='4',
    vocal_language='zh',  # or 'en', 'ja', etc.
)

result = generate_music(handler, None, params, config, save_dir='/tmp/output')
# Result attrs: audios, success, error, status_message, extra_outputs
# Audio files saved to save_dir as UUID.flac
```

## Key Parameters

| Parameter | Values | Notes |
|-----------|--------|-------|
| `caption` | English comma-separated tags | Genre, instruments, mood, tempo, atmosphere |
| `lyrics` | Structured with `[Section]` tags | `[Verse 1]`, `[Chorus]`, `[Bridge]`, `[Outro]` |
| `instrumental` | True/False | True forces no vocals even if lyrics provided |
| `duration` | 10–480 seconds | Max 480s (8min) on 24GB 4090 |
| `bpm` | 30–300 | Beats per minute |
| `keyscale` | e.g. 'A minor', 'C Major' | Musical key |
| `timesignature` | '2', '3', '4', '6' | 2/4, 3/4, 4/4, 6/8 |
| `vocal_language` | 'zh', 'en', 'ja', etc. | 50+ languages supported |

## FLAC to MP3 Conversion

```bash
# On GPU machine (has ffmpeg)
ffmpeg -y -i input.flac -codec:a libmp3lame -b:a 320k -ar 48000 output.mp3
```

## Result Object

```python
# result.audios — not result.audio_files!
# Files auto-saved to save_dir as UUID.flac
# Check save_dir for output files
```

## Gotchas

1. **Import path**: Must `sys.path.insert(0, '~/ACE-Step-1.5')` AND `os.chdir()` to project root
2. **Result attribute**: `result.audios` not `result.audio_files` — files saved to `save_dir` automatically
3. **LLM handler**: Pass `None` as second arg to `generate_music()` if LM not loaded — works fine without it
4. **uv not on PATH**: Always use `~/.local/bin/uv run python` not just `python`
5. **Background jobs**: Use `nohup ... > /tmp/log.log 2>&1 &` for long generations
6. **VRAM coexistence**: Uses ~6GB, can run alongside other GPU tasks using ≤18GB
7. **First run**: Model auto-downloads (~2min) to `checkpoints/` directory
8. **Caption language**: Always write captions in English even for Chinese vocal tracks

## Cloud API Alternative

If 4090 is unavailable, use WaveSpeedAI API:
- Price: $0.0003/sec (~$0.018/min)
- Endpoint: `https://api.wavespeed.ai/api/v3/wavespeed-ai/ace-step-1.5`
- Needs `WAVESPEED_API_KEY`
