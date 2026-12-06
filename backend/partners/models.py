from django.db import models

CITIES = ['Saquarema','Arraial do Cabo','Búzios','Cabo Frio','Araruama','São Pedro da Aldeia']
TYPES = ['Hospedagem','Gastronomia','Passeio','Comércio']

class Listing(models.Model):
    name = models.CharField('Nome', max_length=80)
    city = models.CharField('Cidade', max_length=40, choices=[(s,s) for s in CITIES])
    category = models.CharField('Categoria', max_length=30, choices=[(s,s) for s in TYPES])
    description = models.CharField('Descrição', max_length=300)
    email = models.EmailField('E-mail privado')
    approved = models.BooleanField('Publicado', default=False)
    sponsored = models.BooleanField('Patrocinado', default=False)
    created = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'estabelecimento'
        ordering = ['-sponsored','name']

    def __str__(self):
        return self.name
