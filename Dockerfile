# Stage 1: Build the React application
# Use the official Node.js 24 Alpine image as a lightweight base to reduce image size
FROM node:24-alpine AS builder

# Set the working directory inside the container to /app
WORKDIR /app

# Copy the package.json and package-lock.json first to leverage Docker's layer caching mechanism
COPY package*.json ./

# Install project dependencies using npm ci for reliable, exact builds from the lockfile
RUN npm ci

# Copy the rest of the application source code into the container
COPY . .

# Build the Vite application for production (creates static files in the 'dist' directory)
RUN npm run build

# Stage 2: Serve the application with Nginx
# Use the lightweight Nginx Alpine image for high-performance static file serving
FROM nginx:alpine

# Copy custom nginx configuration for routing
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the built React assets from the builder stage into Nginx's default public folder
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port 80 to allow external HTTP traffic to access the web server (used by AWS ECS)
EXPOSE 80

# Start Nginx in the foreground so the Docker container does not exit
CMD ["nginx", "-g", "daemon off;"]
