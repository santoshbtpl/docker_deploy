FROM node:18-alpine

# Set work directory
WORKDIR /app

# Copy only package.json and package-lock.json first
COPY package*.json ./

# Install dependencies
RUN npm install --legacy-peer-deps

# Copy only required application files
COPY public ./public
COPY src ./src
COPY README.md ./

# Set environment variable
ENV PORT=4201

# Expose the port
EXPOSE 4201

# Start react app
CMD ["npm", "start"]

