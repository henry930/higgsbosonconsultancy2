# Higgs Boson Consultancy Ltd. Website

A modern, professional Django website for Higgs Boson Consultancy Ltd., showcasing our innovative AI-powered software development approach.

## About Higgs Boson Consultancy

Higgs Boson Consultancy Ltd. is a software development firm with a revolutionary approach to building applications. We leverage artificial intelligence to dramatically reduce development costs, accelerate delivery times, and maintain high-quality standards with smaller teams.

### Our Innovation

Traditional software development requires:
- Large teams of high-salary developers
- Extensive management overhead
- Long development cycles
- Ongoing maintenance teams

Our AI-powered approach enables:
- 60-70% cost reduction
- 50-75% faster delivery
- Smaller, more efficient teams
- Focus on project management and technical leadership

## Features

- **Modern Design**: Professional, responsive design using Bootstrap 5
- **SEO Optimized**: Clean HTML structure with proper meta tags
- **Fast Loading**: Optimized assets and efficient Django configuration
- **Mobile Responsive**: Perfect display on all devices
- **Interactive Elements**: Smooth animations and user-friendly interface

## Pages

1. **Home**: Hero section with key benefits and call-to-action
2. **About**: Detailed explanation of our innovative approach
3. **Services**: Comprehensive list of our AI-powered development services
4. **Contact**: Contact form and business information

## Technology Stack

- **Backend**: Django 5.2.5
- **Frontend**: Bootstrap 5.3.2, HTML5, CSS3, JavaScript
- **Database**: SQLite (development) / PostgreSQL (production)
- **Static Files**: WhiteNoise for efficient static file serving
- **Icons**: Font Awesome 6.4.0

## Setup Instructions

### Prerequisites

- Python 3.8 or higher
- pip (Python package installer)

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd higgsbosonconsultancy
   ```

2. **Create a virtual environment**:
   ```bash
   python -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Run database migrations**:
   ```bash
   python manage.py migrate
   ```

5. **Collect static files**:
   ```bash
   python manage.py collectstatic
   ```

6. **Create a superuser (optional)**:
   ```bash
   python manage.py createsuperuser
   ```

7. **Start the development server**:
   ```bash
   python manage.py runserver
   ```

8. **Visit the website**:
   Open your browser and go to `http://127.0.0.1:8000/`

## Project Structure

```
higgsbosonconsultancy/
├── higgsbosonconsultancy/          # Main Django project
│   ├── settings.py                 # Django settings
│   ├── urls.py                     # Main URL configuration
│   ├── wsgi.py                     # WSGI configuration
│   └── asgi.py                     # ASGI configuration
├── main/                           # Main application
│   ├── views.py                    # View functions
│   ├── urls.py                     # App URL configuration
│   ├── models.py                   # Database models
│   └── admin.py                    # Admin configuration
├── templates/                      # HTML templates
│   ├── base.html                   # Base template
│   └── main/                       # Main app templates
│       ├── home.html
│       ├── about.html
│       ├── services.html
│       └── contact.html
├── static/                         # Static files
│   ├── css/
│   │   └── style.css              # Custom CSS
│   └── js/
│       └── script.js              # Custom JavaScript
├── requirements.txt                # Python dependencies
└── manage.py                      # Django management script
```

## Customization

### Updating Content

- **Company Information**: Edit the context dictionaries in `main/views.py`
- **Services**: Modify the services list in the `services` view
- **Styling**: Update `static/css/style.css` for custom styles
- **Contact Information**: Edit the contact details in `templates/main/contact.html`

### Adding New Pages

1. Add a new view function in `main/views.py`
2. Create a new template in `templates/main/`
3. Add the URL pattern in `main/urls.py`
4. Update the navigation in `templates/base.html`

## Deployment

### Production Settings

For production deployment, update the following settings:

1. **Secret Key**: Use a secure, randomly generated secret key
2. **Debug**: Set `DEBUG = False`
3. **Allowed Hosts**: Add your domain to `ALLOWED_HOSTS`
4. **Database**: Configure PostgreSQL or another production database
5. **Static Files**: Configure static file serving for your hosting platform

### Environment Variables

Create a `.env` file for sensitive settings:

```
SECRET_KEY=your-secret-key-here
DEBUG=False
ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com
DATABASE_URL=your-database-url
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Contact

For questions about this website or our services:

- **Email**: info@higgsbosonconsultancy.com
- **Phone**: +1 (555) 123-4567
- **Website**: [higgsbosonconsultancy.com](http://higgsbosonconsultancy.com)

## License

© 2025 Higgs Boson Consultancy Ltd. All rights reserved.
