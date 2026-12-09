# This file is the main docker file configurations

# Official Node JS LTS runtime as a parent image
FROM node:22-alpine

# Set the working directory to /app
WORKDIR /app

# Copy package manifests first for layer caching
COPY package*.json ./

# Install exact locked dependencies
RUN npm ci

# Bundle app source
COPY . /app

# Make port 3000 available to the world outside this container
EXPOSE 3000

# Run the dev server when the container launches
CMD ["npm", "start", "--", "--host"]
