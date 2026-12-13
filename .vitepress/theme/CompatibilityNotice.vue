<script setup lang="ts">
import DefaultTheme from 'vitepress/theme';
import { withBase } from 'vitepress';
import versions from '../config/versions.json';
</script>

<template>
  <DefaultTheme.Layout>
    <template #doc-before>
      <aside class="compatibility-notice" aria-label="Documentation compatibility">
        <strong>Development documentation</strong>
        <span>Reviewed: {{ versions.reviewedAt }}</span>
        <a :href="withBase('/versions')">Component versions and compatibility</a>
      </aside>
    </template>
  </DefaultTheme.Layout>
</template>
