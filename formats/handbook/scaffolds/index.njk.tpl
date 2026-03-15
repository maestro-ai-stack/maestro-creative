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
</style>
</head>
<body>

{# ═══ COVER ═══ #}
{% include "partials/cover-backcover--cover-html.njk" %}

__CHAPTER_INCLUDES__

{# ═══ BACKCOVER ═══ #}
{% include "partials/cover-backcover--backcover-html.njk" %}

</body>
</html>
