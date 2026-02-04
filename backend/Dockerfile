# Use an official Python runtime as a parent image
FROM python:3.11-slim

# Set environment variables
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# Set work directory
WORKDIR /app

# Install system dependencies (including docker client for sibling containers)
# We need curl to install docker CLI
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    git \
    && rm -rf /var/lib/apt/lists/*

# Install Docker CLI (so we can use docker commands if needed, though we use python sdk)
# Useful for debugging or if we shell out
RUN curl -fsSL https://get.docker.com -o get-docker.sh && sh get-docker.sh

# Install python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy project
COPY . .

# Expose port
EXPOSE 8000

# Run the application
# Using uvicorn directly for now, or gunicorn with uvicorn workers for prod
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
