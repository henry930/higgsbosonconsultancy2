from django.shortcuts import render
from django.http import HttpResponse

def home(request):
    context = {
        'page_title': 'Home',
        'company_name': 'Higgs Boson Consultancy Ltd.',
        'tagline': 'Revolutionizing Software Development with AI',
    }
    return render(request, 'main/home.html', context)

def about(request):
    context = {
        'page_title': 'About Us',
        'company_name': 'Higgs Boson Consultancy Ltd.',
    }
    return render(request, 'main/about.html', context)

def services(request):
    context = {
        'page_title': 'Our Services',
        'company_name': 'Higgs Boson Consultancy Ltd.',
        'services': [
            {
                'title': 'AI-Powered Development',
                'description': 'Leverage artificial intelligence to accelerate your software development process.',
                'icon': 'fas fa-robot'
            },
            {
                'title': 'Cost-Effective Solutions',
                'description': 'Reduce development costs while maintaining high-quality standards.',
                'icon': 'fas fa-dollar-sign'
            },
            {
                'title': 'Rapid Deployment',
                'description': 'Deploy large-scale software solutions faster than traditional methods.',
                'icon': 'fas fa-rocket'
            },
            {
                'title': 'Team Management',
                'description': 'Expert project managers and technical leads to guide your projects.',
                'icon': 'fas fa-users'
            }
        ]
    }
    return render(request, 'main/services.html', context)

def contact(request):
    context = {
        'page_title': 'Contact Us',
        'company_name': 'Higgs Boson Consultancy Ltd.',
    }
    return render(request, 'main/contact.html', context)
