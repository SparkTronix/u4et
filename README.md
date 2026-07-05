# u4et
Индивидуальный учет расходов по счетчикам

Помогает вести учет расходов по приборам учета. Возможно вести учет по нескольким объектам.
Данные хранятся локально поэтому нужно делать почаще резервную копию. В будущем дополнится бэкэнд хранилищем.
При первом запуске нужно сменить пароль от учетной записи, стандартные креды при первом запуске admin \ admin

Развертывание

npm ci 
npm run build

Скопируйте содержимое build/ на сервер, например в /var/www/meter-app/build


Пример конфига Nginx (SPA c fallback на index.html):

server {
  listen 80;
  server_name example.com;

  root /var/www/meter-app/build;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }

  # (опционально) отключить кэш для HTML
  location = /index.html {
    add_header Cache-Control "no-store";
  }
}

Перезагрузите Nginx:

sudo nginx -t && sudo systemctl reload nginx
