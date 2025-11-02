# Quick Start Guide

## 30-Second Setup

```bash
# Install dependencies
pip install -r requirements.txt

# Start the server
python app.py

# In another terminal, test it
curl "http://localhost:5000/api/playlist?id=ml3399027968"
```

## Basic Usage

### Get BV IDs from a playlist
```bash
curl "http://localhost:5000/api/playlist?url=https://www.bilibili.com/list/ml3399027968"
```

or

```bash
curl "http://localhost:5000/api/playlist?id=ml3399027968"
```

### Save to file
```bash
curl -s "http://localhost:5000/api/playlist?id=ml3399027968" > bv_ids.txt
```

### Count videos
```bash
curl -s "http://localhost:5000/api/playlist?id=ml3399027968" | wc -l
```

## Docker Quick Start

```bash
# Build
docker build -t bilibili-parser .

# Run
docker run -p 5000:5000 bilibili-parser

# Test
curl "http://localhost:5000/api/playlist?id=ml3399027968"
```

Or use Docker Compose:

```bash
docker-compose up
```

## Testing

```bash
# Run unit tests
python test_api.py

# Run example script
chmod +x example_usage.sh
./example_usage.sh
```

## API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /` | API documentation page |
| `GET /api/playlist?url=URL` | Parse playlist by URL |
| `GET /api/playlist?id=ID` | Parse playlist by ID |
| `GET /health` | Health check |

## Response Format

Plain text, one BV ID per line:
```
BV1xx411c7mD
BV1yy411c7mE
BV1zz411c7mF
```

## Common Issues

### Port already in use
Change the port:
```bash
FLASK_PORT=8080 python app.py
```

### Connection timeout
Increase timeout:
```bash
REQUEST_TIMEOUT=30 python app.py
```

### Empty response
- Check if the playlist ID is correct
- Ensure the playlist is public
- Check if Bilibili API is accessible

## More Information

- Full documentation: See `README.md`
- Usage examples: See `USAGE_EXAMPLES.md`
- Implementation details: See `IMPLEMENTATION_NOTES.md`
