---
title: "__TITLE_ZH__ · __TITLE_EN__"
permalink: /index.html
---
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{{ title }}</title>
<link rel="stylesheet" href="/assets/fonts.css">
<link rel="stylesheet" href="/assets/design.css">
<link rel="stylesheet" href="/assets/theme.css">
<style>
{% include "partials/base.css" %}
{% include "partials/pages.css" %}
__USECASE_CSS__
</style>
</head>
<body class="__BODY_CLASS__">

{# ═══ COVER ═══ #}
__COVER_INCLUDE__

__CHAPTER_INCLUDES__

{# ═══ BACKCOVER ═══ #}
__BACKCOVER_INCLUDE__

</body>
</html>
