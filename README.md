# ClipLink 🔗

A fast and efficient URL shortening service built with Node.js, Express, and MongoDB.

## ✨ Features

- **URL Shortening**: Convert long URLs to 6-character short codes
- **Access Tracking**: Monitor how many times each shortened URL is accessed
- **RESTful API**: Clean and intuitive API endpoints
- **Rate Limiting**: Built-in protection with Arcjet
- **MongoDB Storage**: Persistent data storage with Mongoose ODM
- **Error Handling**: Comprehensive error handling middleware

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- MongoDB database
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd ClipLink
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Start the server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:3000` (or your configured PORT)

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api/v1/urls
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/shorten` | Create a new shortened URL |
| `GET` | `/` | Get all shortened URLs |
| `GET` | `/shorten/:shortCode` | Get original URL by short code |
| `PUT` | `/shorten/:shortCode/edit` | Update a shortened URL |
| `DELETE` | `/shorten/:shortCode/` | Delete a shortened URL |

### Example Usage

#### Create Shortened URL
```bash
curl -X POST http://localhost:3000/api/v1/urls/shorten \
  -H "Content-Type: application/json" \
  -d '{"originalUrl": "https://example.com/very/long/url/that/needs/shortening"}'
```

#### Access Shortened URL
```bash
curl http://localhost:3000/api/v1/urls/shorten/ABC123
```

## 🏗️ Project Structure

```
ClipLink/
├── app.js                 # Main application entry point
├── config/               # Configuration files
│   ├── arcjet.js        # Arcjet configuration
│   └── env.js           # Environment variables
├── controllers/          # Request handlers
│   └── url.controller.js # URL operations logic
├── database/            # Database connection
│   └── mongodb.js       # MongoDB connection setup
├── middleware/          # Custom middleware
│   ├── arcjet.middleware.js # Rate limiting
│   └── error.middleware.js  # Error handling
├── models/              # Data models
│   └── url.model.js     # URL schema and model
└── routes/              # API route definitions
    └── url.routes.js    # URL endpoints
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/cliplink
NODE_ENV=development
```

## 📦 Dependencies

- **Express**: Web framework
- **MongoDB**: Database driver
- **Mongoose**: MongoDB ODM
- **Nanoid**: Unique ID generation
- **Arcjet**: Rate limiting and security
- **CORS**: Cross-origin resource sharing
- **Dotenv**: Environment variable management

## 🧪 Development

```bash
# Run in development mode with auto-reload
npm run dev

# Run tests
npm test
```

## 📝 License

This project is licensed under the ISC License.

## 👨‍💻 Author

**Sudip Khatiwada**

---

⭐ Star this repository if you find it helpful!

Project Url : https://roadmap.sh/projects/url-shortening-service


