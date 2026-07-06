# BMI Calculator App

A user-friendly Body Mass Index (BMI) calculator that collects Age, Gender, Height (cm), and Weight (kg) and displays BMI results along with classification.

## Features

- Responsive UI with a sleek dark theme
- BMI calculation using weight and height
- Automatic weight category classification
- Reset form functionality
- Docker-ready static web application

## BMI Classification

- Severe Thinness: BMI < 16
- Moderate Thinness: 16 - 17
- Mild Thinness: 17 - 18.5
- Normal: 18.5 - 25
- Overweight: 25 - 30
- Obese Class I: 30 - 35
- Obese Class II: 35 - 40
- Obese Class III: > 40

## Project Structure

- `index.html` — user interface and form
- `styles.css` — layout, styling, and theme
- `script.js` — BMI calculation logic and display
- `Dockerfile` — container image build instructions
- `.gitignore` — ignored files for Git

## Setup Instructions

1. Clone the repository or download the project files.
2. Open `index.html` in a browser to run locally.

### Local development

No build step is required. Simply open `index.html` with any web browser.

## Docker Documentation

### Build the Docker image

```bash
docker build -t bmi-calculator-app .
```

### Run the image as a container

```bash
docker run -d --name bmi-calculator-container -p 8080:80 bmi-calculator-app
```

### Create a container from the image

```bash
docker create --name bmi-calculator-created bmi-calculator-app
```

### Start a stopped container

```bash
docker start bmi-calculator-created
```

### Stop a running container

```bash
docker stop bmi-calculator-container
```

### Remove the container

```bash
docker rm bmi-calculator-container
```

### Pull the Docker image

If the image is published to a registry, use:

```bash
docker pull <registry>/<username>/bmi-calculator-app:latest
```

Replace `<registry>` and `<username>` with your Docker registry path.

## Notes

This app runs purely in the browser and does not store user data. Use the BMI result as a general guide and consult a healthcare professional for personalized recommendations.
