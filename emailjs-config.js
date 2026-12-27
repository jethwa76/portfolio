/**
 * EmailJS client-side configuration.
 *
 * Replace the empty strings below with your EmailJS identifiers from:
 * https://dashboard.emailjs.com/
 *
 * SECURITY NOTE:
 * - Service ID, Template ID, and Public Key are client-side identifiers meant for browser use.
 * - NEVER put your EmailJS Private Key / Access Token in this file or any frontend code.
 *
 * Static hosting note:
 * This portfolio uses plain HTML/CSS/JS (GitHub Pages / VS Code Live Server) with no build
 * step to inject `.env` files automatically. The matching variable names are documented in
 * `.env.example` for reference if you later add a Vite build or CI injection step.
 */
window.EMAILJS_CONFIG = window.EMAILJS_CONFIG || {
    VITE_EMAILJS_SERVICE_ID: '',
    VITE_EMAILJS_TEMPLATE_ID: '',
    VITE_EMAILJS_PUBLIC_KEY: ''
};
