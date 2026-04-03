# My Portfolio Website

A modern, attractive React portfolio website with multiple sections, project showcase, and contact functionality.

## 🎨 Features

- ✨ **Modern & Attractive UI** - Beautiful gradient backgrounds with smooth animations
- 🏠 **Home Section** - Eye-catching landing page with hero section and skills showcase
- 📁 **Projects Section** - Display your projects with ability to add new ones dynamically
- 📞 **Contact Section** - Contact form and social media links (GitHub, LinkedIn)
- 📱 **Responsive Design** - Fully responsive on mobile, tablet, and desktop devices
- 🎯 **Smooth Navigation** - Smooth scrolling and navigation between sections
- 🌟 **Interactive Elements** - Hover effects, animations, and form validations

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory:**
```bash
cd c:\Users\pc\Desktop\port
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm start
```

The portfolio will open in your browser at `http://localhost:3000`

## 📝 Customization

### Update Personal Information

1. **Home Section** - Edit [src/components/Home.js](src/components/Home.js)
   - Change your name
   - Update description
   - Modify skills and statistics

2. **Contact Section** - Edit [src/components/Contact.js](src/components/Contact.js)
   - Add your email address
   - Update phone number
   - Change GitHub and LinkedIn links

3. **Navbar** - Edit [src/components/Navbar.js](src/components/Navbar.js)
   - Update social media links
   - Change logo text

### Add Your Projects

Click the "+ Add Project" button on the Projects page to add new projects with:
- Project title
- Description
- Technologies used
- Project link

## 📁 Project Structure

```
port/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Navbar.css
│   │   ├── Home.js
│   │   ├── Home.css
│   │   ├── Projects.js
│   │   ├── Projects.css
│   │   ├── Contact.js
│   │   └── Contact.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🎯 Key Sections

### Home
- Hero section with attractive gradient
- Skills and technologies showcase
- Statistics of work experience
- Call-to-action buttons (Download CV, Let's Talk)

### Projects
- Display all your projects
- Add new projects with a form
- Delete projects
- Show technologies used
- Direct links to project demos

### Contact
- Contact form with validation
- Multiple ways to connect (email, phone, LinkedIn, GitHub)
- Social media links
- Responsive contact cards

## 🎨 Design Features

- **Gradient Backgrounds** - Beautiful purple gradient theme
- **Glass Morphism** - Frosted glass effect on cards
- **Smooth Animations** - Fade-in, float, and pulse animations
- **Responsive Grid** - Mobile-first approach with media queries
- **Modern Typography** - Poppins font family for clean look
- **Interactive Hover Effects** - Smooth transitions and transforms

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🚀 Deployment

To build for production:

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

You can deploy to:
- **Vercel** - `vercel deploy`
- **Netlify** - Drag and drop the build folder
- **GitHub Pages** - Push to GitHub and enable GitHub Pages
- **Any static hosting** - Upload the build folder

## 💡 Tips

- Update portfolio links with your actual GitHub and LinkedIn profiles
- Replace placeholder email with your real email
- Add your own projects to showcase your work
- Customize colors by editing the gradient values in CSS files
- Add more sections if needed (Blog, Services, etc.)

## 📄 License

Feel free to use this portfolio template for your personal use.

## 🤝 Support

For any questions or issues, feel free to reach out!

---

**Made with ❤️ using React**
