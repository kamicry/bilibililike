import os

class Config:
    DEBUG = os.environ.get('FLASK_DEBUG', 'False').lower() == 'true'
    HOST = os.environ.get('FLASK_HOST', '0.0.0.0')
    PORT = int(os.environ.get('FLASK_PORT', 5000))
    
    REQUEST_TIMEOUT = int(os.environ.get('REQUEST_TIMEOUT', 10))
    
    BILIBILI_API_URL = 'https://api.bilibili.com/x/v2/medialist/resource/list'
    BILIBILI_REFERER = 'https://www.bilibili.com'
    
    USER_AGENT = os.environ.get(
        'USER_AGENT',
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    )
    
    PAGE_SIZE = int(os.environ.get('PAGE_SIZE', 20))
