import React from 'react'
import { createRoot } from 'react-dom/client'
import '../stylesheets/teplo/base.css'
import '../stylesheets/teplo/components.css'
import '../stylesheets/teplo/certificate.css'
import '../home/typography.css'
import setupMobileMenu from './mobile-menu.js'
import CertificateBuilder from './CertificateBuilder.jsx'

setupMobileMenu(document.querySelector('header'))
const designs = Array.from(
  document.querySelector('#gift-designs').content.querySelectorAll('img'),
  (img) => ({ title: img.alt, src: img.getAttribute('src') }),
)
const standalone = !!document.getElementById('tpl-home')
const designId = standalone
  ? location.hash.replace('#design', '')
  : new URLSearchParams(location.search).get('design')
const root = createRoot(document.getElementById('gift-builder'))
root.render(
  <CertificateBuilder
    designs={designs}
    initialDesign={Number(designId) || 0}
    giftsUrl={standalone ? '#gifts' : './gifts.html'}
    homeUrl={standalone ? '#home' : './home/index.html'}
  />,
)
