import type { CategorySlug } from '../types/catalog';

export const siteImages = {
  hero: '/images/cafalana-lily-hero.png',
  about: "/17eeb0ef-2997-459a-980a-272f1e174bcf.jpg",
  login: "/a386985d-a06e-4dd8-9c70-d9417b630320.jpg"
};

export const categoryImages: Record<CategorySlug, {a: string;b: string;}> = {
  'papan-pernikahan': {
    a: "/f8e36b6c-988c-4f86-aac6-25b572ca10be.jpg",
    b: "/efde4fa5-89c8-471e-87a5-0376dc41aa86.jpg"
  },
  'papan-duka': {
    a: "/14a199b4-9258-4ebb-860f-06f6c28744eb.jpg",
    b: "/098d05cc-61af-434e-bfd2-27620f704e52.jpg"
  },
  'papan-selamat': {
    a: "/03d75d8d-aed3-422e-b355-820c90df30a0.jpg",
    b: "/dae0c9da-3856-4df2-81f5-3a7a93cff3d0.jpg"
  },
  'buket-wisuda': {
    a: "/9ee9b58e-3546-45fa-afa7-0a316f5f77d3.jpg",
    b: "/51b869b2-476e-4cf5-8cd1-8e3be8e26ff3.jpg"
  },
  'buket-romantis': {
    a: "/9d3bc910-11a5-47d7-be19-6d205a7b670b.jpg",
    b: "/f8cbc501-cb13-4345-a577-e5cfc0d03650.jpg"
  },
  'buket-perayaan': {
    a: "/1d1dd033-8ea4-418a-9b0a-f24fb19234f4.jpg",
    b: "/27b66ecd-2b41-4b9e-b96f-aeb0db84bb1f.jpg"
  },
  'standing-flower': {
    a: "/a688c6c9-b9af-4ec6-bf40-f23edd866b7b.jpg",
    b: "/3d94d328-f7a7-4048-adfb-24bf7974896d.jpg"
  },
  'bunga-meja': {
    a: "/4df9de49-05b4-46f6-9be8-c35f01a622be.jpg",
    b: "/a4df71d5-e078-4c97-b0a8-531ada96e505.jpg"
  },
  'buket-balon': {
    a: "/ce64657e-2247-4427-996c-92ada2c89d64.jpg",
    b: "/fa303272-69b3-49ec-a6a1-50ef380a69b9.jpg"
  },
  'buket-artificial': {
    a: "/e201f0c5-3991-495a-a9f9-1e7c0132bc29.jpg",
    b: "/f34927e0-9880-4694-80e0-a3cdb2290c0a.jpg"
  }
};