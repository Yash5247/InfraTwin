FROM nginx/nginx-unprivileged:alpine

LABEL org.opencontainers.image.title="InfraTwin"
LABEL org.opencontainers.image.authors="Yash Mathur"

COPY index.html /usr/share/nginx/html/index.html

USER 101:101

EXPOSE 8080
