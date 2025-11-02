import unittest
from app import extract_playlist_id, app

class TestBilibiliParser(unittest.TestCase):
    
    def setUp(self):
        self.app = app.test_client()
        self.app.testing = True
    
    def test_extract_playlist_id_from_url(self):
        url = "https://www.bilibili.com/list/ml3399027968?spm_id_from=333.1387.0.0"
        result = extract_playlist_id(url)
        self.assertEqual(result, "ml3399027968")
    
    def test_extract_playlist_id_from_simple_url(self):
        url = "https://www.bilibili.com/list/ml123456"
        result = extract_playlist_id(url)
        self.assertEqual(result, "ml123456")
    
    def test_extract_playlist_id_from_id(self):
        playlist_id = "ml3399027968"
        result = extract_playlist_id(playlist_id)
        self.assertEqual(result, "ml3399027968")
    
    def test_extract_playlist_id_invalid(self):
        invalid = "invalid_input"
        result = extract_playlist_id(invalid)
        self.assertIsNone(result)
    
    def test_api_missing_parameter(self):
        response = self.app.get('/api/playlist')
        self.assertEqual(response.status_code, 400)
        self.assertIn(b'Missing required parameter', response.data)
    
    def test_api_invalid_format(self):
        response = self.app.get('/api/playlist?url=invalid_url')
        self.assertEqual(response.status_code, 400)
        self.assertIn(b'Invalid playlist URL or ID format', response.data)
    
    def test_health_endpoint(self):
        response = self.app.get('/health')
        self.assertEqual(response.status_code, 200)
        self.assertIn(b'ok', response.data)
    
    def test_index_endpoint(self):
        response = self.app.get('/')
        self.assertEqual(response.status_code, 200)
        self.assertIn(b'Bilibili Playlist Parser API', response.data)

if __name__ == '__main__':
    unittest.main()
