# Dockerfile for a Next.js application

# STAGE 1: Build the application
# Use the official Node.js 20 image as a base.
FROM node:20-slim AS base

# Set the working directory in the container
WORKDIR /app

# Install dependencies required for the build process
# We use a separate layer for dependencies to leverage Docker's caching mechanism.
COPY package.json ./
COPY package-lock.json ./
RUN npm install

# Copy the rest of the application's source code
COPY . .

# Build the Next.js application for production
# This will create an optimized build in the .next folder.
RUN npm run build


# STAGE 2: Create the final production image
# Use a smaller, more secure base image for the final container.
FROM node:20-slim AS production

# Set the working directory
WORKDIR /app

# Copy the built application from the 'base' stage
# This includes the .next folder, public folder, and node_modules.
COPY --from=base /app/.next ./.next
COPY --from=base /app/public ./public
COPY --from=base /app/package.json ./package.json
COPY --from=base /app/node_modules ./node_modules

# Expose the port that the Next.js application will run on (default is 3000)
EXPOSE 3000

# Set the command to start the Next.js production server
CMD ["npm", "start"]
