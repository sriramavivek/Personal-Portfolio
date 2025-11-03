# Srirama Vivek - Portfolio

A modern, responsive portfolio website built with React.js and Tailwind CSS, showcasing projects, skills, and experience.

## 🚀 Features

- **Fully Responsive Design** - Optimized for mobile, tablet, and desktop
- **Modern UI/UX** - Dark theme with purple accents and smooth animations
- **Interactive Elements** - Typing effects, hover animations, and parallax tilt
- **Project Showcase** - Detailed project cards with live demos and GitHub links
- **Skills Section** - Organized skill categories with visual icons
- **Experience Timeline** - Professional experience with company details
- **Education Timeline** - Academic background with institutions and grades

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px  
- **Desktop**: > 1024px

## 🛠️ Technologies Used

- React.js
- Tailwind CSS
- React Icons
- React Typing Effect
- React Parallax Tilt
- Vite (Build tool)

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd portfolio
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Build for production
```bash
npm run build
```

## 🌐 Deployment to Vercel

### Method 1: Vercel CLI (Recommended)

1. Install Vercel CLI globally
```bash
npm install -g vercel
```

2. Login to Vercel
```bash
vercel login
```

3. Deploy from project directory
```bash
vercel
```

4. Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - Project name: **srirama-vivek-portfolio** (or your preferred name)
   - In which directory is your code located? **./**

5. For production deployment
```bash
vercel --prod
```

### Method 2: Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Configure build settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Click "Deploy"

## 📁 Project Structure

```
src/
├── components/
│   ├── About/
│   ├── Education/
│   ├── Experience/
│   ├── Skills/
│   ├── Work/
│   ├── Contact/
│   ├── Footer/
│   └── Navbar/
├── assets/
│   ├── tech_logo/
│   ├── company_logo/
│   ├── education_logo/
│   └── work_logo/
├── constants.js
├── App.jsx
└── main.jsx
```

## 🎨 Customization

### Personal Information
Update personal details in:
- `src/components/About/About.jsx` - Name and introduction
- `src/components/Navbar/Navbar.jsx` - Navigation branding
- `src/constants.js` - Projects, experience, education, and skills data

### Styling
- Colors and themes: `tailwind.config.js`
- Custom styles: `src/index.css`

### Assets
Replace images in `src/assets/` directories with your own:
- Profile image: `src/assets/profile_2-.jpg`
- Company logos: `src/assets/company_logo/`
- Technology icons: `src/assets/tech_logo/`

## 📞 Contact

- **Email**: sriramavivek5@gmail.com
- **Phone**: +91-9110347598
- **Location**: Bengaluru, India
- **LinkedIn**: [LinkedIn Profile](https://linkedin.com/in/sriramavivek)
- **GitHub**: [GitHub Profile](https://github.com/sriramavivek)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).