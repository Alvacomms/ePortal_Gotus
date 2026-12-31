FROM nginx:1.27-alpine
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY CSS   /usr/share/nginx/html/CSS
COPY HTML  /usr/share/nginx/html/HTML
COPY Image /usr/share/nginx/html/Image
COPY JS    /usr/share/nginx/html/JS
COPY Video /usr/share/nginx/html/Video
EXPOSE 80
