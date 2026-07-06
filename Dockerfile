FROM nginx:alpine

# Copy static site files into nginx html folder
COPY . /usr/share/nginx/html

# Set working directory
WORKDIR /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
