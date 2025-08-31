# SkillFit - AI-Powered Skill Gap Analyzer

SkillFit is a prototype application that analyzes the match between your professional skills (from LinkedIn profile or résumé) and target job descriptions. It provides a comprehensive analysis including fit scores, skill comparisons, and learning recommendations.

## Features

- **Skill Analysis**: Extract and compare skills from résumé and job descriptions
- **Fit Score**: Visual percentage match with color-coded indicators
- **Skills Comparison**: Side-by-side view of matched vs. missing skills
- **Radar Chart**: Visual representation of skill coverage using Recharts
- **Learning Resources**: Curated links to help develop missing skills
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Clean, minimal design using Tailwind CSS

## Tech Stack

### Backend
- **Node.js** with Express.js
- **CORS** enabled for cross-origin requests
- **Helmet** for security headers
- **Compression** for response optimization

### Frontend
- **React.js** (JavaScript, not TypeScript)
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **Lucide React** for icons
- **Responsive design** with mobile-first approach

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

## Installation & Setup

### 1. Clone and Install Dependencies

```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### 2. Start the Application

#### Development Mode (Recommended)
```bash
# Terminal 1: Start backend server
npm run dev

# Terminal 2: Start frontend development server
npm run client
```

#### Production Mode
```bash
# Build frontend
npm run build

# Start production server
npm start
```

### 3. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## Usage

### 1. Input Your Information
- **Resume/Profile**: Paste your LinkedIn profile text, résumé, or professional summary
- **Job Description**: Paste the target job description, requirements, or role description

### 2. Analyze Skills
- Click "Analyze Skills" to process your information
- The system will extract skills and compare them automatically

### 3. Review Results
- **Fit Score**: Circular progress indicator showing overall match percentage
- **Matched Skills**: Skills you already have that match the job requirements
- **Missing Skills**: Skills you need to develop for the role
- **Radar Chart**: Visual comparison of your skill coverage
- **Learning Resources**: Curated links to help develop missing skills

## API Endpoints

### POST /api/analyze
Analyzes skills from résumé and job description.

**Request Body:**
```json
{
  "resume": "Your resume or profile text",
  "jobDescription": "Target job description"
}
```

**Response:**
```json
{
  "fitScore": 78,
  "matchedSkills": ["JavaScript", "React", "Teamwork"],
  "missingSkills": ["AWS", "Docker", "Leadership"],
  "suggestedResources": [
    {
      "skill": "AWS",
      "link": "https://aws.amazon.com/training/"
    }
  ]
}
```

## Skill Recognition

The system recognizes a wide range of skills including:

- **Programming Languages**: JavaScript, Python, Java, C++, C#, Ruby, PHP, Go, Rust, Swift
- **Web Technologies**: HTML, CSS, React, Angular, Vue.js, Node.js, Express, Django, Flask
- **Databases**: MySQL, PostgreSQL, MongoDB, Redis, SQLite, Oracle
- **Cloud & DevOps**: AWS, Azure, GCP, Docker, Kubernetes, Jenkins, Git, CI/CD
- **Soft Skills**: Leadership, Communication, Teamwork, Problem Solving, Time Management
- **Other**: Machine Learning, Data Analysis, API Design, Microservices, REST, GraphQL

## Customization

### Adding New Skills
Edit the `extractSkills` function in `server.js` to add new skills to the recognition system.

### Modifying Resource Links
Update the `getResourceLink` function in `server.js` to customize learning resource links.

### Styling Changes
Modify `client/tailwind.config.js` to customize colors, fonts, and other design elements.

## Project Structure

```
skillfit/
├── server.js                 # Express backend server
├── package.json             # Backend dependencies
├── client/                  # React frontend
│   ├── public/             # Static files
│   ├── src/                # React components
│   │   ├── components/     # UI components
│   │   ├── App.js         # Main app component
│   │   └── index.js       # App entry point
│   ├── package.json        # Frontend dependencies
│   └── tailwind.config.js  # Tailwind configuration
└── README.md               # This file
```

## Development

### Code Style
- Use consistent indentation (2 spaces)
- Follow React functional component patterns
- Use Tailwind CSS utility classes for styling
- Implement responsive design principles

### Adding New Features
1. Create new components in `client/src/components/`
2. Update routing in `App.js` if needed
3. Add new API endpoints in `server.js`
4. Update the README with new features

## Troubleshooting

### Common Issues

**Port Already in Use**
```bash
# Kill process using port 5000
lsof -ti:5000 | xargs kill -9
```

**Frontend Build Issues**
```bash
cd client
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Backend Connection Issues**
- Ensure backend is running on port 5000
- Check CORS configuration
- Verify proxy setting in client/package.json

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Future Enhancements

- **AI Integration**: Implement more sophisticated skill extraction using NLP
- **Skill Scoring**: Add confidence scores for skill matches
- **Learning Paths**: Create personalized learning roadmaps
- **Progress Tracking**: Track skill development over time
- **Export Options**: PDF reports and skill gap summaries
- **Integration**: LinkedIn API integration for automatic profile import

---

Built with ❤️ for career development and skill assessment.
