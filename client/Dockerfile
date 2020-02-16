# build environment
FROM node:latest as build
WORKDIR /client
COPY . ./
ENV PATH /client/node_modules/.bin:$PATH
RUN yarn
RUN yarn build

# production environment
FROM nginx:latest
COPY --from=build /client/build /usr/share/nginx/html
EXPOSE 443
CMD ["nginx", "-g", "daemon off;"]