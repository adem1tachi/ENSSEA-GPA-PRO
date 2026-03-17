# 🎓 ENSSEA GPA PRO

A premium, fast, and highly responsive web application designed for students of the **National Higher School of Statistics and Applied Economics (ENSSEA)**. Calculate your semester average with precision, style, and ease.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer-0055FF?style=for-the-badge&logo=framer&logoColor=white)

---

## ✨ Features

- **🎯 Official Accuracy**: Pre-loaded with official ENSSEA modules and coefficients (1st Year to 5th Year Specializations).
- **🛠️ Dynamic Fallback**: No pre-loaded data for a specific semester? Add your own modules manually.
- **💾 Smart Persistence**: Your custom modules and coefficients are saved automatically to `localStorage`.
- **📊 Interactive UI**: Dynamic themes that change based on your GPA—from a "cooked" dark theme for failures to a golden "MashaAllah" theme for excellence.
- **�️ Beautiful Arabic Typography**: Features the **Amiri** font for a traditional and elegant prayer message (صدقة جارية).
- **📡 Real-time Notifications**: Integrated with Telegram Bot API to notify administrators of new GPA calculations and custom module configurations.
- **� Mobile First**: Fully responsive design that feels like a native app on your smartphone.

## 🛠️ Tech Stack

- **Core**: React 19 + Vite
- **Styling**: Tailwind CSS (Latest JIT engine)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Typography**: Google Fonts (Inter & Amiri)

## 🚀 Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/)

### 2. Installation
```bash
git clone https://github.com/your-username/gpa-pro.git
cd gpa-pro
npm install
```

### 3. Environment Variables
Create a `.env` file in the root directory and add your Telegram credentials:
```env
VITE_TELEGRAM_BOT_TOKEN=your_bot_token_here
VITE_TELEGRAM_CHAT_ID=your_chat_id_here
```

### 4. Running Locally
```bash
npm run dev
```

### 5. Building for Production
```bash
npm run build
```

## � Project Structure

- `src/data/`: Contains pre-defined subject data for all years.
- `src/pages/`: Main application views (Home, Calculator, Result).
- `src/utils/`: Telegram notification service.
- `src/styles/`: Global styles and Tailwind configuration.

## 🤝 Contributing

Contributions are welcome! If you find a bug or have a feature request, please open an issue or submit a pull request.

---

Designed and developed with ❤️ by **Adem Tachi**
*Built by students, for students • من الطلبة وللطلبة*
