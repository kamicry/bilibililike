# Usage Examples

## Starting the Server

### Using Python directly
```bash
python app.py
```

### Using Docker
```bash
docker build -t bilibili-parser .
docker run -p 5000:5000 bilibili-parser
```

### Using Docker Compose
```bash
docker-compose up
```

## API Endpoints

### 1. Health Check
Check if the API is running:
```bash
curl http://localhost:5000/health
```

Expected response:
```json
{"status": "ok"}
```

### 2. Parse Playlist by URL
```bash
curl "http://localhost:5000/api/playlist?url=https://www.bilibili.com/list/ml3399027968"
```

Expected response (plain text):
```
BV1xx411c7mD
BV1yy411c7mE
BV1zz411c7mF
```

### 3. Parse Playlist by ID
```bash
curl "http://localhost:5000/api/playlist?id=ml3399027968"
```

Expected response (same format as above)

### 4. Save to File
You can pipe the output to a file:
```bash
curl -s "http://localhost:5000/api/playlist?id=ml3399027968" > bv_ids.txt
```

### 5. Process with Other Tools
Count the number of videos:
```bash
curl -s "http://localhost:5000/api/playlist?id=ml3399027968" | wc -l
```

Download all videos using another tool (example):
```bash
curl -s "http://localhost:5000/api/playlist?id=ml3399027968" | while read bv_id; do
  echo "Processing $bv_id"
  # your download command here
done
```

## Error Handling

### Missing Parameter
```bash
curl "http://localhost:5000/api/playlist"
```
Returns: `Error: Missing required parameter. Provide either "url" or "id" parameter.` (HTTP 400)

### Invalid Format
```bash
curl "http://localhost:5000/api/playlist?url=invalid_url"
```
Returns: `Error: Invalid playlist URL or ID format.` (HTTP 400)

### Playlist Not Found
```bash
curl "http://localhost:5000/api/playlist?id=ml999999999"
```
Returns: `Error: No videos found in playlist or playlist does not exist.` (HTTP 404)

## Integration with Scripts

### Python Example
```python
import requests

response = requests.get('http://localhost:5000/api/playlist', params={'id': 'ml3399027968'})
if response.status_code == 200:
    bv_ids = response.text.strip().split('\n')
    for bv_id in bv_ids:
        print(f"Video ID: {bv_id}")
```

### JavaScript Example
```javascript
fetch('http://localhost:5000/api/playlist?id=ml3399027968')
  .then(response => response.text())
  .then(text => {
    const bvIds = text.trim().split('\n');
    bvIds.forEach(id => console.log(`Video ID: ${id}`));
  });
```

### Bash Example
```bash
#!/bin/bash
PLAYLIST_ID="ml3399027968"
BV_IDS=$(curl -s "http://localhost:5000/api/playlist?id=$PLAYLIST_ID")

if [ $? -eq 0 ]; then
  echo "Successfully fetched BV IDs:"
  echo "$BV_IDS"
else
  echo "Failed to fetch playlist"
  exit 1
fi
```
