#!/usr/bin/env python3
"""
Maestro Brand Assets Generator
智能生成完整的品牌资产套装，支持全渠道部署
"""

import os
import sys
from PIL import Image, ImageDraw, ImageFont, ImageOps
import numpy as np
from pathlib import Path
import json
from typing import Dict, List, Tuple, Union

# 配置常量
SOURCE_FILE = "maestro-logo.PNG"
ICON_ONLY_FILE = "maestro-icon-512.png"  # Pre-processed M icon (no text, transparent bg)
OUTPUT_BASE = Path("assets")

# 尺寸配置（按用途分类）
SIZE_SPECS = {
    "web": {
        "favicon": [16, 32, 48, 64],
        "pwa": [128, 192, 512],
        "general": [256]
    },
    "ios": {
        "notification": [20, 40, 60],  # @1x, @2x, @3x
        "settings": [29, 58, 87],
        "spotlight": [40, 80, 120],
        "app": [60, 120, 180],
        "ipad": [76, 152],
        "ipad_pro": [167],
        "app_store": [1024]
    },
    "android": {
        "mdpi": [48],
        "hdpi": [72],
        "xhdpi": [96],
        "xxhdpi": [144],
        "xxxhdpi": [192],
        "play_store": [512]
    },
    "social": {
        "profile": [400, 500],
        "large": [1200],
        "og_image": [(1200, 630)]  # Open Graph
    },
    "marketing": {
        "thumbnail": [200],
        "medium": [600],
        "large": [1200],
        "print": [2048, 4096]
    }
}

# 变体配置
VARIANTS = {
    "default": {
        "bg_color": (245, 245, 247, 255),  # 浅灰背景
        "logo_adjustments": None
    },
    "transparent": {
        "bg_color": (0, 0, 0, 0),  # 透明背景
        "logo_adjustments": None
    },
    "dark": {
        "bg_color": (28, 28, 30, 255),  # 深色背景
        "logo_adjustments": "lighten_text"  # 文字变亮
    },
    "light": {
        "bg_color": (255, 255, 255, 255),  # 纯白背景
        "logo_adjustments": None
    },
    "black": {
        "bg_color": (0, 0, 0, 255),  # 纯黑背景
        "logo_adjustments": "invert"
    }
}


class BrandAssetsGenerator:
    def __init__(self, source_file: str):
        self.source_file = source_file
        self.source_image = None
        self.cropped_image = None
        self.icon_only_image = None
        self.crop_info = {}

    def load_and_analyze(self):
        """加载并分析源文件"""
        print(f"📥 加载源文件: {self.source_file}")
        self.source_image = Image.open(self.source_file).convert("RGBA")

        img_array = np.array(self.source_image)

        # 检测logo内容边界（使用较宽松的阈值以包含渐变色）
        is_background = np.all(img_array[:,:,:3] > 200, axis=2)
        is_logo = ~is_background

        rows_with_logo = np.any(is_logo, axis=1)
        cols_with_logo = np.any(is_logo, axis=0)

        if not (rows_with_logo.any() and cols_with_logo.any()):
            raise ValueError("无法检测到logo内容边界")

        top = np.argmax(rows_with_logo)
        bottom = len(rows_with_logo) - np.argmax(rows_with_logo[::-1])
        left = np.argmax(cols_with_logo)
        right = len(cols_with_logo) - np.argmax(cols_with_logo[::-1])

        content_w = right - left
        content_h = bottom - top

        logo_pixels = np.sum(is_logo)
        total_pixels = self.source_image.width * self.source_image.height

        self.crop_info = {
            "original_size": (self.source_image.width, self.source_image.height),
            "content_bbox": (left, top, right, bottom),
            "content_size": (content_w, content_h),
            "logo_coverage": logo_pixels / total_pixels * 100
        }

        print(f"✅ 分析完成:")
        print(f"   原始尺寸: {self.crop_info['original_size']}")
        print(f"   内容边界: {self.crop_info['content_bbox']}")
        print(f"   内容尺寸: {self.crop_info['content_size']}")
        print(f"   Logo占比: {self.crop_info['logo_coverage']:.2f}%")

    def smart_crop(self, padding_percent: float = 0.06):
        """智能裁剪，保留指定padding"""
        print(f"\n✂️  智能裁剪 (padding: {padding_percent*100:.0f}%)")

        left, top, right, bottom = self.crop_info["content_bbox"]
        content_w, content_h = self.crop_info["content_size"]

        # 计算padding
        padding = int(max(content_w, content_h) * padding_percent)

        # 计算裁剪区域
        new_left = max(0, left - padding)
        new_top = max(0, top - padding)
        new_right = min(self.source_image.width, right + padding)
        new_bottom = min(self.source_image.height, bottom + padding)

        new_w = new_right - new_left
        new_h = new_bottom - new_top

        # 确保正方形（以较大边为准）
        max_dim = max(new_w, new_h)
        center_x = (new_left + new_right) / 2
        center_y = (new_top + new_bottom) / 2

        square_left = int(center_x - max_dim/2)
        square_top = int(center_y - max_dim/2)
        square_right = int(center_x + max_dim/2)
        square_bottom = int(center_y + max_dim/2)

        # 边界调整
        if square_left < 0:
            square_right -= square_left
            square_left = 0
        if square_top < 0:
            square_bottom -= square_top
            square_top = 0
        if square_right > self.source_image.width:
            square_left -= (square_right - self.source_image.width)
            square_right = self.source_image.width
        if square_bottom > self.source_image.height:
            square_top -= (square_bottom - self.source_image.height)
            square_bottom = self.source_image.height

        # 执行裁剪
        self.cropped_image = self.source_image.crop((
            square_left, square_top, square_right, square_bottom
        ))

        print(f"   裁剪区域: ({square_left}, {square_top}, {square_right}, {square_bottom})")
        print(f"   裁剪尺寸: {self.cropped_image.size}")
        print(f"   缩小比例: {(1 - self.cropped_image.width/self.source_image.width)*100:.1f}%")

    def create_icon_only(self):
        """Load pre-processed icon-only image (M logo, no text, transparent bg).
        Falls back to heuristic crop if the pre-processed file is missing."""
        print(f"\n  Creating icon-only version")

        icon_path = Path(ICON_ONLY_FILE)
        if icon_path.exists():
            self.icon_only_image = Image.open(icon_path).convert("RGBA")
            print(f"   Loaded pre-processed icon: {self.icon_only_image.size}")
            return

        # Fallback: heuristic crop from full logo
        print(f"   {ICON_ONLY_FILE} not found, using heuristic crop")
        img_array = np.array(self.cropped_image)
        gray = np.mean(img_array[:,:,:3], axis=2)
        row_darkness = np.mean(gray < 200, axis=1)

        text_start = len(row_darkness) - 1
        for i in range(len(row_darkness) - 1, int(len(row_darkness) * 0.4), -1):
            if row_darkness[i] > 0.1 and row_darkness[i-1] < 0.05:
                text_start = i
                break

        icon_height = int(text_start * 0.95)
        width = self.cropped_image.width
        icon_size = min(icon_height, width)

        left = (width - icon_size) // 2
        self.icon_only_image = self.cropped_image.crop(
            (left, 0, left + icon_size, min(icon_height, icon_size))
        )

        max_size = max(self.icon_only_image.size)
        square_icon = Image.new('RGBA', (max_size, max_size), (0, 0, 0, 0))
        offset = ((max_size - self.icon_only_image.width) // 2,
                  (max_size - self.icon_only_image.height) // 2)
        square_icon.paste(self.icon_only_image, offset, self.icon_only_image)
        self.icon_only_image = square_icon

        print(f"   Icon size: {self.icon_only_image.size}")

    def apply_variant(self, image: Image.Image, variant_config: dict) -> Image.Image:
        """应用变体配置"""
        bg_color = variant_config["bg_color"]
        adjustments = variant_config.get("logo_adjustments")

        # 创建新背景
        result = Image.new('RGBA', image.size, bg_color)

        # 如果需要调整logo
        if adjustments == "lighten_text":
            # 文字区域变亮（简化处理：整体提亮）
            img_array = np.array(image)
            # 只提亮暗色像素
            mask = np.all(img_array[:,:,:3] < 100, axis=2)
            img_array[mask, :3] = np.minimum(255, img_array[mask, :3] + 150)
            adjusted_image = Image.fromarray(img_array, 'RGBA')
            result.paste(adjusted_image, (0, 0), adjusted_image)
        elif adjustments == "invert":
            # 反色处理
            img_array = np.array(image)
            img_array[:,:,:3] = 255 - img_array[:,:,:3]
            adjusted_image = Image.fromarray(img_array, 'RGBA')
            result.paste(adjusted_image, (0, 0), adjusted_image)
        else:
            # 直接粘贴
            result.paste(image, (0, 0), image)

        return result

    def generate_size(self, image: Image.Image, size: Union[int, Tuple[int, int]],
                     quality: int = 95) -> Image.Image:
        """生成指定尺寸的图片"""
        if isinstance(size, int):
            target_size = (size, size)
        else:
            target_size = size

        # 使用高质量重采样
        resized = image.resize(target_size, Image.Resampling.LANCZOS)
        return resized

    def save_asset(self, image: Image.Image, category: str, name: str,
                   formats: List[str] = None):
        """保存资产文件"""
        if formats is None:
            formats = ['png']

        category_dir = OUTPUT_BASE / category
        category_dir.mkdir(parents=True, exist_ok=True)

        saved_files = []

        for fmt in formats:
            if fmt == 'png':
                filepath = category_dir / f"{name}.png"
                image.save(filepath, 'PNG', optimize=True)
                saved_files.append(filepath)
            elif fmt == 'webp':
                filepath = category_dir / f"{name}.webp"
                image.save(filepath, 'WEBP', quality=90, method=6)
                saved_files.append(filepath)
            elif fmt == 'jpg' or fmt == 'jpeg':
                # 转换为RGB（移除alpha通道）
                rgb_image = Image.new('RGB', image.size, (255, 255, 255))
                if image.mode == 'RGBA':
                    rgb_image.paste(image, mask=image.split()[3])
                else:
                    rgb_image = image.convert('RGB')
                filepath = category_dir / f"{name}.jpg"
                rgb_image.save(filepath, 'JPEG', quality=90, optimize=True)
                saved_files.append(filepath)

        return saved_files

    def generate_all_assets(self):
        """生成所有品牌资产"""
        print("\n" + "="*60)
        print("🚀 开始生成完整品牌资产套装")
        print("="*60)

        total_files = 0

        # 1. 保存源文件
        print("\n📁 保存源文件...")
        source_dir = OUTPUT_BASE / "source"
        source_dir.mkdir(parents=True, exist_ok=True)

        self.cropped_image.save(source_dir / "maestro-logo-cropped.png", 'PNG')
        if self.icon_only_image:
            self.icon_only_image.save(source_dir / "maestro-icon-only.png", 'PNG')

        # 也保存超高分辨率版本
        hires = self.cropped_image.resize((4096, 4096), Image.Resampling.LANCZOS)
        hires.save(source_dir / "maestro-logo-4096.png", 'PNG')
        total_files += 3

        # 2. 生成各用途的资产
        for category, subcategories in SIZE_SPECS.items():
            print(f"\n📱 生成 {category.upper()} 资产...")

            for subcat, sizes in subcategories.items():
                for size in sizes:
                    # 判断是否为特殊尺寸（非正方形）
                    is_special_size = isinstance(size, tuple)
                    size_name = f"{size[0]}x{size[1]}" if is_special_size else f"{size}x{size}"

                    # 根据类别选择基础图片
                    if category == "web" and size <= 64:
                        # 小尺寸用纯图标
                        base_image = self.icon_only_image if self.icon_only_image else self.cropped_image
                    else:
                        base_image = self.cropped_image

                    # 生成不同变体
                    for variant_name, variant_config in VARIANTS.items():
                        # 某些场景跳过某些变体
                        if category == "social" and variant_name in ["black"]:
                            continue
                        if category == "marketing" and variant_name == "transparent":
                            continue

                        # 应用变体
                        variant_image = self.apply_variant(base_image, variant_config)

                        # 调整尺寸
                        resized = self.generate_size(variant_image, size)

                        # 确定文件名
                        variant_suffix = "" if variant_name == "default" else f"-{variant_name}"
                        filename = f"maestro-{subcat}-{size_name}{variant_suffix}"

                        # 确定格式
                        formats = ['png']
                        if variant_name == "transparent":
                            formats = ['png', 'webp']
                        elif category == "marketing" and not is_special_size and size >= 600:
                            formats = ['png', 'jpg', 'webp']
                        elif category == "web":
                            formats = ['png', 'webp']

                        # 保存
                        saved = self.save_asset(resized, category, filename, formats)
                        total_files += len(saved)

        # 3. 生成特殊格式
        print(f"\n🎁 生成特殊格式...")

        # ICO (favicon)
        ico_sizes = [(16,16), (32,32), (48,48), (64,64)]
        ico_images = []
        for size in ico_sizes:
            img = self.generate_size(
                self.apply_variant(self.icon_only_image or self.cropped_image,
                                 VARIANTS["transparent"]),
                size
            )
            ico_images.append(img)

        ico_path = OUTPUT_BASE / "web" / "favicon.ico"
        ico_images[0].save(ico_path, format='ICO', sizes=[img.size for img in ico_images])
        total_files += 1

        # 4. 生成manifest.json (PWA)
        print(f"\n📝 生成配置文件...")
        manifest = {
            "name": "Maestro",
            "short_name": "Maestro",
            "icons": [
                {
                    "src": "maestro-pwa-192x192.png",
                    "sizes": "192x192",
                    "type": "image/png",
                    "purpose": "any maskable"
                },
                {
                    "src": "maestro-pwa-512x512.png",
                    "sizes": "512x512",
                    "type": "image/png",
                    "purpose": "any maskable"
                }
            ],
            "theme_color": "#5B8BF5",
            "background_color": "#F5F5F7",
            "display": "standalone"
        }

        with open(OUTPUT_BASE / "web" / "manifest.json", 'w') as f:
            json.dump(manifest, f, indent=2)
        total_files += 1

        # 5. 生成使用文档
        self.generate_documentation()
        total_files += 1

        print("\n" + "="*60)
        print(f"✅ 生成完成！共 {total_files} 个文件")
        print(f"📂 输出目录: {OUTPUT_BASE.absolute()}")
        print("="*60)

    def generate_documentation(self):
        """生成使用文档"""
        docs_dir = OUTPUT_BASE / "docs"
        docs_dir.mkdir(parents=True, exist_ok=True)

        doc_content = f"""# Maestro 品牌资产使用指南

## 📊 资产概览

本资产包包含Maestro品牌的完整视觉资产，适用于全渠道部署。

### 生成信息
- 源文件: {self.crop_info['original_size']}
- 裁剪后: {self.cropped_image.size}
- Logo占比: {self.crop_info['logo_coverage']:.2f}%
- 生成日期: {pd.Timestamp.now().strftime('%Y-%m-%d %H:%M:%S') if 'pd' in dir() else 'N/A'}

## 📁 目录结构

```
assets/
├── source/          # 高分辨率源文件（2048px, 4096px）
├── web/             # Web应用资产（favicon, PWA等）
├── ios/             # iOS应用图标（所有尺寸）
├── android/         # Android应用图标（各密度）
├── social/          # 社交媒体资产
├── marketing/       # 营销物料
└── docs/            # 本文档
```

## 🎨 变体说明

### default
- 用途: 浅色界面、标准展示
- 背景: 浅灰色 (#F5F5F7)

### transparent
- 用途: 叠加在任何背景上
- 背景: 完全透明
- 格式: PNG, WebP

### dark
- 用途: 深色模式、暗色界面
- 背景: 深灰色 (#1C1C1E)
- 调整: 文字部分已优化为更亮的颜色

### light
- 用途: 纯白背景场景
- 背景: 纯白 (#FFFFFF)

### black
- 用途: 特殊设计需求
- 背景: 纯黑 (#000000)
- 调整: Logo反色处理

## 📱 使用场景

### Web应用

#### Favicon
```html
<link rel="icon" type="image/x-icon" href="/assets/web/favicon.ico">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/web/maestro-favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/assets/web/maestro-favicon-16x16.png">
```

#### PWA Manifest
```html
<link rel="manifest" href="/assets/web/manifest.json">
```

#### Apple Touch Icon
```html
<link rel="apple-touch-icon" href="/assets/ios/maestro-app-180x180.png">
```

### iOS应用

在 `Assets.xcassets/AppIcon.appiconset/` 中使用对应尺寸:
- 20pt (@1x, @2x, @3x): `ios/maestro-notification-*`
- 29pt: `ios/maestro-settings-*`
- 40pt: `ios/maestro-spotlight-*`
- 60pt: `ios/maestro-app-*`
- 76pt/83.5pt: `ios/maestro-ipad-*`
- 1024pt: `ios/maestro-app_store-1024x1024.png`

### Android应用

在 `res/` 目录下创建对应密度文件夹:
```
res/
  mipmap-mdpi/ic_launcher.png      (48x48)
  mipmap-hdpi/ic_launcher.png      (72x72)
  mipmap-xhdpi/ic_launcher.png     (96x96)
  mipmap-xxhdpi/ic_launcher.png    (144x144)
  mipmap-xxxhdpi/ic_launcher.png   (192x192)
```

### 社交媒体

- **头像**: `social/maestro-profile-400x400.png`
- **大尺寸展示**: `social/maestro-large-1200x1200.png`
- **Open Graph分享卡片**: `social/maestro-og_image-1200x630.png`

```html
<!-- Meta标签 -->
<meta property="og:image" content="/assets/social/maestro-og_image-1200x630.png">
<meta name="twitter:image" content="/assets/social/maestro-large-1200x1200.png">
```

### 营销物料

- **缩略图**: 200×200
- **中等尺寸**: 600×600
- **大尺寸**: 1200×1200
- **印刷品**: 2048×2048 或 4096×4096

## 🎯 最佳实践

1. **优先使用透明背景版本**，除非特定场景需要背景色
2. **深色模式**自动使用 `-dark` 变体
3. **小尺寸图标** (≤64px) 优先使用纯图标版本
4. **Web场景**优先使用 WebP 格式（更小体积）
5. **印刷品**使用最高分辨率版本（4096px）

## 🔧 技术规格

- **格式**: PNG (主), WebP (优化), JPEG (无需透明), ICO (favicon)
- **色彩空间**: sRGB
- **Alpha通道**: 支持（PNG, WebP）
- **压缩**: 优化压缩，平衡质量与体积

## 📄 授权

本资产包仅供Maestro官方使用。未经授权不得用于其他用途。

---

Generated by Maestro Brand Assets Generator
"""

        with open(docs_dir / "README.md", 'w', encoding='utf-8') as f:
            f.write(doc_content)


def main():
    """主函数"""
    if not os.path.exists(SOURCE_FILE):
        print(f"❌ 错误: 找不到源文件 {SOURCE_FILE}")
        sys.exit(1)

    try:
        generator = BrandAssetsGenerator(SOURCE_FILE)

        # 加载和分析
        generator.load_and_analyze()

        # 智能裁剪
        generator.smart_crop(padding_percent=0.06)

        # 创建纯图标版本
        generator.create_icon_only()

        # 生成所有资产
        generator.generate_all_assets()

        print("\n✨ 所有资产已成功生成！")
        print(f"📂 请查看 {OUTPUT_BASE.absolute()} 目录")

    except Exception as e:
        print(f"\n❌ 错误: {str(e)}")
        import traceback
        traceback.print_exc()
        sys.exit(1)


if __name__ == "__main__":
    main()
