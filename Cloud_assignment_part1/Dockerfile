FROM nginxinc/nginx-unprivileged:alpine
# Remove default nginx config
RUN rm /etc/nginx/nginx.conf

# Copy our custom config
COPY nginx.conf /etc/nginx/nginx.conf

COPY ./index.html /usr/share/nginx/html/

EXPOSE 8080