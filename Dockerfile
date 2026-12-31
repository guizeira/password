FROM nginx:alpine

# Pull the latest security patches for the Alpine base (busybox, openssl, …).
# nginx:alpine on Docker Hub lags Alpine's own package index by days to weeks.
RUN apk upgrade --no-cache

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY index.html /usr/share/nginx/html/index.html
COPY static /usr/share/nginx/html/static

EXPOSE 80
