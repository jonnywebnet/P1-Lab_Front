from rest_framework.test import APITestCase
from .models import Listing

class ReviewTest(APITestCase):
    def test_review(self):
        url = '/api/partners/'
        fields = dict(name='Teste',city='Saquarema',category='Passeio',email='test@example.org',
                      description='Teste',approved=True,sponsored=True)
        self.assertEqual(self.client.post(url, fields, format='json').status_code, 201)
        self.assertEqual(self.client.get(url).json(), [])
        Listing.objects.update(approved=True)
        item = self.client.get(url).json()[0]
        self.assertNotIn('email', item)
        self.assertFalse(item['sponsored'])
        fields['city'] = 'Paris'
        self.assertEqual(self.client.post(url, fields, format='json').status_code, 400)
