<template>
  <div class="categories-page">
    <div class="container">
      <h1 class="sr-only">Категории</h1>
      <nav class="crumbs" aria-label="Хлебные крошки">
        <NuxtLink to="/">Главная /</NuxtLink>
        <span>Категории</span>
      </nav>

      <div class="categories-board">
        <div class="categories-row categories-row--living">
          <NuxtLink
            v-for="item in livingRow"
            :key="item.slug"
            :to="`/categories/${item.slug}`"
            class="cat-tile"
          >
            <img :src="item.image" :alt="item.title">
            <span class="cat-tile__label">
              <span>{{ item.title }}</span>
            </span>
            <div class="cat-go-wrap"><span class="cat-go" aria-hidden="true">
              <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M0.724609 23.3345L1.4493 24.0235L22.6859 1.68911L21.9613 1.00004L21.2366 0.310966L-8.32677e-05 22.6454L0.724609 23.3345ZM22.9609 0.974851C22.947 0.422741 22.4882 -0.013555 21.9361 0.000355323L12.9389 0.227043C12.3868 0.240953 11.9505 0.699803 11.9644 1.25191C11.9783 1.80402 12.4372 2.24032 12.9893 2.22641L20.9868 2.02491L21.1883 10.0224C21.2022 10.5745 21.661 11.0108 22.2131 10.9969C22.7652 10.983 23.2015 10.5241 23.1876 9.972L22.9609 0.974851Z" fill="#35271E" />
              </svg>
            </span></div>
          </NuxtLink>
        </div>

        <NuxtLink :to="`/categories/${banners[0].slug}`" class="cat-banner">
          <div class="cat-banner__head">
            <span>{{ banners[0].title }}</span>
            <div class="cat-go-wrap"><span class="cat-go" aria-hidden="true">
              <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M0.724609 23.3345L1.4493 24.0235L22.6859 1.68911L21.9613 1.00004L21.2366 0.310966L-8.32677e-05 22.6454L0.724609 23.3345ZM22.9609 0.974851C22.947 0.422741 22.4882 -0.013555 21.9361 0.000355323L12.9389 0.227043C12.3868 0.240953 11.9505 0.699803 11.9644 1.25191C11.9783 1.80402 12.4372 2.24032 12.9893 2.22641L20.9868 2.02491L21.1883 10.0224C21.2022 10.5745 21.661 11.0108 22.2131 10.9969C22.7652 10.983 23.2015 10.5241 23.1876 9.972L22.9609 0.974851Z" fill="#35271E" />
              </svg>
            </span></div>
          </div>
          <div class="cat-banner__photo">
            <img :src="banners[0].image" :alt="banners[0].title">
          </div>
        </NuxtLink>

        <div class="categories-row categories-row--hall">
          <NuxtLink
            v-for="item in hallRow"
            :key="item.slug"
            :to="`/categories/${item.slug}`"
            class="cat-tile"
            :class="{ 'cat-tile--top': item.label === 'top' }"
          >
            <img :src="item.image" :alt="item.title">
            <span class="cat-tile__label">
              <span>{{ item.title }}</span>
            </span>
            <div class="cat-go-wrap"><span class="cat-go" aria-hidden="true">
              <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M0.724609 23.3345L1.4493 24.0235L22.6859 1.68911L21.9613 1.00004L21.2366 0.310966L-8.32677e-05 22.6454L0.724609 23.3345ZM22.9609 0.974851C22.947 0.422741 22.4882 -0.013555 21.9361 0.000355323L12.9389 0.227043C12.3868 0.240953 11.9505 0.699803 11.9644 1.25191C11.9783 1.80402 12.4372 2.24032 12.9893 2.22641L20.9868 2.02491L21.1883 10.0224C21.2022 10.5745 21.661 11.0108 22.2131 10.9969C22.7652 10.983 23.2015 10.5241 23.1876 9.972L22.9609 0.974851Z" fill="#35271E" />
              </svg>
            </span></div>
          </NuxtLink>
        </div>

        <NuxtLink :to="`/categories/${banners[1].slug}`" class="cat-banner cat-banner--olive">
          <div class="cat-banner__head">
            <span>{{ banners[1].title }}</span>
            <div class="cat-go-wrap"><span class="cat-go" aria-hidden="true">
              <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M0.724609 23.3345L1.4493 24.0235L22.6859 1.68911L21.9613 1.00004L21.2366 0.310966L-8.32677e-05 22.6454L0.724609 23.3345ZM22.9609 0.974851C22.947 0.422741 22.4882 -0.013555 21.9361 0.000355323L12.9389 0.227043C12.3868 0.240953 11.9505 0.699803 11.9644 1.25191C11.9783 1.80402 12.4372 2.24032 12.9893 2.22641L20.9868 2.02491L21.1883 10.0224C21.2022 10.5745 21.661 11.0108 22.2131 10.9969C22.7652 10.983 23.2015 10.5241 23.1876 9.972L22.9609 0.974851Z" fill="#35271E" />
              </svg>
            </span></div>
          </div>
          <div class="cat-banner__photo">
            <img :src="banners[1].image" :alt="banners[1].title">
          </div>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { categoryBoard } from '~/utils/catalog'

useHead({ title: 'Категории — Виктория' })

const livingRow = categoryBoard.filter(item => !item.banner).slice(0, 2)
const hallRow = categoryBoard.filter(item => !item.banner).slice(2)
const banners = categoryBoard.filter(item => item.banner)
</script>
