#!/bin/bash

# Royal Chai - Quick Deployment Script
# This script automates the deployment process

echo "🍵 Royal Chai - Deployment Script"
echo "=================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Function to print colored output
print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Check if git is installed
if ! command -v git &> /dev/null; then
    print_error "Git is not installed. Please install Git first."
    echo "Visit: https://git-scm.com/downloads"
    exit 1
fi

print_success "Git is installed"

# Initialize git repository if not already initialized
if [ ! -d .git ]; then
    echo ""
    echo "📦 Initializing Git repository..."
    git init
    print_success "Git repository initialized"
else
    print_warning "Git repository already exists"
fi

# Add files to git
echo ""
echo "📝 Adding files to Git..."
git add .
print_success "Files added"

# Commit files
echo ""
echo "💾 Committing files..."
read -p "Enter commit message (or press Enter for default): " commit_message
if [ -z "$commit_message" ]; then
    commit_message="Initial commit: Royal Chai Coming Soon page"
fi

git commit -m "$commit_message"
print_success "Files committed"

# Get GitHub username and repository name
echo ""
echo "🐙 GitHub Setup"
echo "==============="
read -p "Enter your GitHub username: " github_username
read -p "Enter repository name (default: royal-chai-landing): " repo_name
if [ -z "$repo_name" ]; then
    repo_name="royal-chai-landing"
fi

# Check if remote already exists
if git remote | grep -q origin; then
    print_warning "Remote 'origin' already exists. Removing..."
    git remote remove origin
fi

# Add remote
echo ""
echo "🔗 Adding GitHub remote..."
git remote add origin "https://github.com/$github_username/$repo_name.git"
print_success "Remote added: https://github.com/$github_username/$repo_name"

# Push to GitHub
echo ""
echo "⬆️  Pushing to GitHub..."
echo ""
print_warning "You may be prompted for GitHub credentials"
print_warning "Use your Personal Access Token as password, not your account password"
echo ""

git branch -M main
if git push -u origin main; then
    print_success "Successfully pushed to GitHub!"
    echo ""
    echo "📦 Your repository: https://github.com/$github_username/$repo_name"
else
    print_error "Failed to push to GitHub"
    echo ""
    echo "Possible solutions:"
    echo "1. Make sure you've created the repository on GitHub first"
    echo "2. Use a Personal Access Token instead of password"
    echo "   Generate one at: https://github.com/settings/tokens"
    echo "3. Check your internet connection"
    exit 1
fi

# Ask about Vercel deployment
echo ""
echo "🚀 Vercel Deployment"
echo "===================="
read -p "Do you want to deploy to Vercel now? (y/n): " deploy_vercel

if [ "$deploy_vercel" = "y" ] || [ "$deploy_vercel" = "Y" ]; then
    # Check if Vercel CLI is installed
    if ! command -v vercel &> /dev/null; then
        print_warning "Vercel CLI is not installed"
        echo ""
        read -p "Do you want to install Vercel CLI? (y/n): " install_vercel
        
        if [ "$install_vercel" = "y" ] || [ "$install_vercel" = "Y" ]; then
            echo ""
            echo "📥 Installing Vercel CLI..."
            npm install -g vercel
            print_success "Vercel CLI installed"
        else
            print_warning "Skipping Vercel deployment"
            echo "You can deploy later by running: vercel"
            exit 0
        fi
    fi
    
    echo ""
    echo "🚀 Deploying to Vercel..."
    echo ""
    vercel --prod
    
    print_success "Deployment complete!"
else
    echo ""
    print_warning "Skipping Vercel deployment"
    echo ""
    echo "To deploy later, run:"
    echo "  npm install -g vercel"
    echo "  vercel --prod"
fi

echo ""
echo "=================================="
echo "🎉 Deployment Complete!"
echo "=================================="
echo ""
echo "📍 Your links:"
echo "   GitHub Repo: https://github.com/$github_username/$repo_name"
echo "   GitHub Pages: https://$github_username.github.io/$repo_name/ (if enabled)"
echo ""
echo "Next steps:"
echo "1. Add your logo.png file to the project"
echo "2. Update social media links in index.html"
echo "3. Customize colors and content as needed"
echo ""
print_success "Happy deploying! 🚀"
