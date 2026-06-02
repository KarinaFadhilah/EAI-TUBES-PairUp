# Use node:20-alpine as the base image
FROM node:20-alpine

# Set the working directory to /app
WORKDIR /app

# Copy package.json and package-lock.json if available
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the source code
COPY . .

# Expose port 4002
EXPOSE 4002

# Set the default command to npm start
CMD ["npm", "start"]
