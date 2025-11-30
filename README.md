# Interactive Flipbook Portfolio

A modern, aesthetic React application that transforms PDF documents into interactive, shoppable flipbooks.

## Features

- **Realistic Flipbook**: Smooth page-turning animations with a 2-page spread view.
- **Interactive Elements**: 
  - Clickable links (open in new tab).
  - Fillable PDF forms.
  - **"Click-to-Add" Services**: Links with `product://?name=Service&price=100` automatically add items to the cart.
- **Service Cart**: Manage selected services and view total estimates.
- **Smart Order System**: Collects client details and sends orders via email (using EmailJS) without opening a mail client.
- **Persistence**: Automatically saves the uploaded PDF to browser storage.
- **Responsive Design**: Optimized for both desktop and mobile viewing.

## Setup & Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure EmailJS**
   To enable background email sending, open `src/components/Flipbook.jsx` and update the following constants with your EmailJS credentials:
   ```javascript
   const SERVICE_ID = 'YOUR_SERVICE_ID';
   const TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
   const PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
   ```

3. **Run Locally**
   ```bash
   npm run dev
   ```

## Usage

1. **Upload a PDF**: Drag and drop your service menu or portfolio PDF.
2. **Interact**: Flip through pages, fill out forms, or click service links.
3. **Order**: Review your cart and click "Complete Order" to submit.

## Technologies

- React + Vite
- TailwindCSS v4
- react-pdf & react-pageflip
- Framer Motion
- EmailJS
- Sonner (Toast Notifications)
