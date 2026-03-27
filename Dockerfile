FROM nginx:alpine

# Copy the frontend files
COPY index.html /usr/share/nginx/html/
COPY style.css /usr/share/nginx/html/
COPY script.js /usr/share/nginx/html/

# Copy the Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the SSL certificates
COPY certs/nginx-selfsigned.crt /etc/nginx/ssl/
COPY certs/nginx-selfsigned.key /etc/nginx/ssl/

# Expose ports
EXPOSE 80
EXPOSE 443
