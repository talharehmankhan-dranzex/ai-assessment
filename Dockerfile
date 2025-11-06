# ==========================
# AI.SEE Assessment Container
# ==========================
FROM python:3.10-slim

# Prevent Python from writing .pyc files and forcing buffered output
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# Install system dependencies (no heavy OpenCV)
RUN apt-get update && apt-get install -y \
    git wget curl vim \
    libgl1 \
    libglib2.0-0 \
    && rm -rf /var/lib/apt/lists/*


# Create working directory
WORKDIR /app

# Copy requirement file
COPY requirements.txt .

# Install dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Copy all project files
COPY . .

# Default command when container starts
CMD ["bash"]
