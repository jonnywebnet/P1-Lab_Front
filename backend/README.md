# Diretório comercial

Use Python 3.12 em ambiente virtual. Instale com `pip install -r requirements.txt`. Para desenvolvimento, defina DJANGO_SECRET_KEY com um valor aleatório persistente. Sem DATABASE_URL, o Django usa SQLite local.

Execute `python manage.py migrate`, `python manage.py createsuperuser`, `python manage.py test` e `python manage.py runserver --insecure` (arquivos estáticos apenas no desenvolvimento). Abra /admin/ para revisar, aprovar ou suspender anúncios. A marca de patrocínio é manual e não processa pagamentos.

Em produção configure DATABASE_URL do PostgreSQL, DJANGO_SECRET_KEY e DJANGO_ALLOWED_HOSTS com os domínios separados por vírgula. Execute as migrações, sirva os estáticos administrativos via collectstatic e inicie `gunicorn tourism.wsgi` atrás de HTTPS. Encaminhe /api/partners/ na mesma origem do frontend. Restrinja o acesso ao admin, configure backups e publique as condições de tratamento dos dados antes de habilitar o envio público.
