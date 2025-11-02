from flask import Flask, request, Response
import requests
import re
import json
from urllib.parse import urlparse, parse_qs
from config import Config

app = Flask(__name__)
config = Config()

def extract_playlist_id(input_str):
    """Extract playlist ID from URL or return the ID directly"""
    if input_str.startswith('http'):
        match = re.search(r'/list/(ml\d+)', input_str)
        if match:
            return match.group(1)
        return None
    elif input_str.startswith('ml'):
        return input_str
    return None

def fetch_playlist_videos(playlist_id):
    """Fetch videos from Bilibili playlist"""
    headers = {
        'User-Agent': config.USER_AGENT,
        'Referer': config.BILIBILI_REFERER
    }
    
    api_url = config.BILIBILI_API_URL
    
    bv_ids = []
    page_num = 1
    page_size = config.PAGE_SIZE
    
    while True:
        params = {
            'type': 1,
            'oid': playlist_id.replace('ml', ''),
            'otype': 2,
            'biz_id': playlist_id.replace('ml', ''),
            'ps': page_size,
            'pn': page_num,
            'platform': 'web'
        }
        
        try:
            response = requests.get(api_url, params=params, headers=headers, timeout=config.REQUEST_TIMEOUT)
            response.raise_for_status()
            data = response.json()
            
            if data.get('code') != 0:
                break
            
            media_list = data.get('data', {}).get('media_list', [])
            
            if not media_list:
                break
            
            for item in media_list:
                bv_id = item.get('bv_id') or item.get('bvid')
                if bv_id:
                    bv_ids.append(bv_id)
            
            has_more = data.get('data', {}).get('has_more', False)
            if not has_more:
                break
            
            page_num += 1
            
        except Exception as e:
            print(f"Error fetching page {page_num}: {e}")
            break
    
    return bv_ids

@app.route('/')
def index():
    return '''
    <h1>Bilibili Playlist Parser API</h1>
    <p>Usage: <code>/api/playlist?url=PLAYLIST_URL</code> or <code>/api/playlist?id=PLAYLIST_ID</code></p>
    <p>Example: <code>/api/playlist?url=https://www.bilibili.com/list/ml3399027968</code></p>
    <p>Or: <code>/api/playlist?id=ml3399027968</code></p>
    <p>Returns: Plain text with one BV ID per line</p>
    '''

@app.route('/api/playlist')
def parse_playlist():
    playlist_url = request.args.get('url')
    playlist_id_param = request.args.get('id')
    
    if not playlist_url and not playlist_id_param:
        return Response(
            'Error: Missing required parameter. Provide either "url" or "id" parameter.\n',
            status=400,
            mimetype='text/plain'
        )
    
    input_str = playlist_url or playlist_id_param
    playlist_id = extract_playlist_id(input_str)
    
    if not playlist_id:
        return Response(
            'Error: Invalid playlist URL or ID format.\n',
            status=400,
            mimetype='text/plain'
        )
    
    try:
        bv_ids = fetch_playlist_videos(playlist_id)
        
        if not bv_ids:
            return Response(
                'Error: No videos found in playlist or playlist does not exist.\n',
                status=404,
                mimetype='text/plain'
            )
        
        result = '\n'.join(bv_ids) + '\n'
        return Response(result, mimetype='text/plain')
        
    except Exception as e:
        return Response(
            f'Error: Failed to fetch playlist: {str(e)}\n',
            status=500,
            mimetype='text/plain'
        )

@app.route('/health')
def health():
    return {'status': 'ok'}

if __name__ == '__main__':
    app.run(host=config.HOST, port=config.PORT, debug=config.DEBUG)
